import { tierRank } from "./storage.js";

const SYNC_TOKEN_KEY = "yokocho:gh-sync-token:v1";
const SYNC_GIST_ID_KEY = "yokocho:gh-sync-gist-id:v1";
const SYNC_LAST_AT_KEY = "yokocho:gh-sync-last-at:v1";
const GIST_FILENAME = "yokocho-progress.json";
const GIST_DESCRIPTION = "Yokocho — Private Japanese Learning Progress Sync";

export function getSyncConfig() {
  try {
    return {
      token: localStorage.getItem(SYNC_TOKEN_KEY) || "",
      gistId: localStorage.getItem(SYNC_GIST_ID_KEY) || "",
      lastSyncedAt: localStorage.getItem(SYNC_LAST_AT_KEY) || ""
    };
  } catch {
    return { token: "", gistId: "", lastSyncedAt: "" };
  }
}

export function saveSyncConfig({ token, gistId, lastSyncedAt }) {
  try {
    if (token !== undefined) {
      const clean = (token || "").trim();
      if (clean) localStorage.setItem(SYNC_TOKEN_KEY, clean);
      else localStorage.removeItem(SYNC_TOKEN_KEY);
    }
    if (gistId !== undefined) {
      const cleanId = (gistId || "").trim();
      if (cleanId) localStorage.setItem(SYNC_GIST_ID_KEY, cleanId);
      else localStorage.removeItem(SYNC_GIST_ID_KEY);
    }
    if (lastSyncedAt !== undefined) {
      if (lastSyncedAt) localStorage.setItem(SYNC_LAST_AT_KEY, lastSyncedAt);
      else localStorage.removeItem(SYNC_LAST_AT_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function clearSyncConfig() {
  saveSyncConfig({ token: "", gistId: "", lastSyncedAt: "" });
}

function ghHeaders(token) {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };
}

async function findExistingSyncGist(token) {
  const res = await fetch("https://api.github.com/gists?per_page=50", {
    headers: ghHeaders(token)
  });
  if (res.status === 401) {
    throw new Error('Invalid GitHub token. Make sure it has the "gist" scope.');
  }
  if (!res.ok) throw new Error(`GitHub API error (HTTP ${res.status}).`);
  const gists = await res.json();
  const match = (Array.isArray(gists) ? gists : []).find(
    (g) => g?.files && Boolean(g.files[GIST_FILENAME])
  );
  return match?.id || "";
}

/**
 * Merges local and remote Yokocho saves without losing stamps, yen, or mastery.
 */
export function mergeSaves(local, remote) {
  if (!remote || typeof remote !== "object") return local;

  const mergedStamps = { ...(local.stamps || {}) };
  for (const [stopId, rStamp] of Object.entries(remote.stamps || {})) {
    const lStamp = mergedStamps[stopId];
    if (!lStamp) {
      mergedStamps[stopId] = { ...rStamp };
    } else {
      mergedStamps[stopId] = {
        tier: tierRank(rStamp.tier) > tierRank(lStamp.tier) ? rStamp.tier : lStamp.tier,
        bestScore: Math.max(lStamp.bestScore || 0, rStamp.bestScore || 0),
        visits: Math.max(lStamp.visits || 0, rStamp.visits || 0)
      };
    }
  }

  const mergedStats = { ...(local.itemStats || {}) };
  for (const [itemId, rStat] of Object.entries(remote.itemStats || {})) {
    const lStat = mergedStats[itemId];
    if (!lStat) {
      mergedStats[itemId] = { ...rStat };
    } else if ((rStat.lastSeen || 0) >= (lStat.lastSeen || 0)) {
      mergedStats[itemId] = {
        correct: Math.max(lStat.correct || 0, rStat.correct || 0),
        wrong: Math.max(lStat.wrong || 0, rStat.wrong || 0),
        streak: rStat.streak ?? lStat.streak ?? 0,
        lastSeen: rStat.lastSeen || lStat.lastSeen || 0
      };
    } else {
      mergedStats[itemId] = {
        correct: Math.max(lStat.correct || 0, rStat.correct || 0),
        wrong: Math.max(lStat.wrong || 0, rStat.wrong || 0),
        streak: lStat.streak ?? rStat.streak ?? 0,
        lastSeen: lStat.lastSeen || rStat.lastSeen || 0
      };
    }
  }

  const mergedSouvenirs = Array.from(
    new Set([...(local.ownedSouvenirs || []), ...(remote.ownedSouvenirs || [])])
  );

  return {
    settings: { ...(remote.settings || {}), ...(local.settings || {}) },
    yen: Math.max(local.yen || 0, remote.yen || 0),
    xp: Math.max(local.xp || 0, remote.xp || 0),
    bestStreak: Math.max(local.bestStreak || 0, remote.bestStreak || 0),
    ownedSouvenirs: mergedSouvenirs,
    bag: {
      hint: Math.max(local.bag?.hint ?? 0, remote.bag?.hint ?? 0),
      onigiri: Math.max(local.bag?.onigiri ?? 0, remote.bag?.onigiri ?? 0)
    },
    stamps: mergedStamps,
    itemStats: mergedStats
  };
}

export async function pullProgressFromGist(tokenOverride = null, gistIdOverride = null) {
  const cfg = getSyncConfig();
  const token = (tokenOverride ?? cfg.token).trim();
  let gistId = (gistIdOverride ?? cfg.gistId).trim();
  if (!token) throw new Error("Connect a GitHub token first.");

  if (!gistId) {
    gistId = await findExistingSyncGist(token);
    if (!gistId) return { remoteSave: null, gistId: "" };
  }

  const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
    headers: ghHeaders(token)
  });
  if (res.status === 401) {
    throw new Error('Invalid GitHub token. Make sure it has the "gist" scope.');
  }
  if (!res.ok) throw new Error(`Could not load from GitHub Gist (HTTP ${res.status}).`);

  const data = await res.json();
  saveSyncConfig({ token, gistId: data.id });

  const file = data?.files?.[GIST_FILENAME];
  if (!file) return { remoteSave: null, gistId: data.id };

  let rawText = file.content || "";
  if (file.truncated && file.raw_url) {
    const rawRes = await fetch(file.raw_url);
    rawText = await rawRes.text();
  }

  const parsed = JSON.parse(rawText);
  return {
    remoteSave: parsed,
    gistId: data.id,
    updatedAt: data.updated_at
  };
}

export async function pushProgressToGist(saveObj, tokenOverride = null, gistIdOverride = null) {
  const cfg = getSyncConfig();
  const token = (tokenOverride ?? cfg.token).trim();
  let gistId = (gistIdOverride ?? cfg.gistId).trim();
  if (!token) throw new Error("Connect a GitHub token first.");

  if (!gistId) {
    gistId = await findExistingSyncGist(token);
  }

  const payload = {
    description: GIST_DESCRIPTION,
    public: false,
    files: {
      [GIST_FILENAME]: {
        content: JSON.stringify(saveObj, null, 2)
      }
    }
  };

  const url = gistId
    ? `https://api.github.com/gists/${encodeURIComponent(gistId)}`
    : "https://api.github.com/gists";

  const res = await fetch(url, {
    method: gistId ? "PATCH" : "POST",
    headers: ghHeaders(token),
    body: JSON.stringify(payload)
  });

  if (res.status === 401) {
    throw new Error('Invalid GitHub token. Make sure it has the "gist" scope.');
  }
  if (!res.ok) throw new Error(`Could not save to GitHub Gist (HTTP ${res.status}).`);

  const data = await res.json();
  const nowIso = data.updated_at || new Date().toISOString();
  if (data?.id) {
    saveSyncConfig({ token, gistId: data.id, lastSyncedAt: nowIso });
  }
  return { gistId: data.id, updatedAt: nowIso };
}

/**
 * Two-way sync: pulls existing Gist (if any), merges with local progress, then pushes merged state.
 */
export async function syncProgressWithGist(localSave, tokenOverride = null) {
  const pulled = await pullProgressFromGist(tokenOverride);
  const merged = pulled.remoteSave ? mergeSaves(localSave, pulled.remoteSave) : localSave;
  const pushed = await pushProgressToGist(merged, tokenOverride, pulled.gistId || null);
  return { merged, gistId: pushed.gistId, updatedAt: pushed.updatedAt };
}
