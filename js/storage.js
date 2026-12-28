const STORAGE_KEY = "yokocho_save_v1";

const DEFAULT_STATE = {
  settings: {
    lang: "en",
    furigana: true,
    romaji: false,
    sound: true
  },
  yen: 0,
  xp: 0,
  bestStreak: 0,
  ownedSouvenirs: [],
  bag: {
    hint: 2,
    onigiri: 1
  },
  stamps: {}, // { [stopId]: { tier: 'bronze'|'silver'|'gold', bestScore: number, visits: number } }
  itemStats: {} // { [itemId]: { correct: number, wrong: number, streak: number, lastSeen: number } }
};

export function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
      yen: typeof parsed.yen === "number" ? parsed.yen : 0,
      xp: typeof parsed.xp === "number" ? parsed.xp : 0,
      bestStreak: typeof parsed.bestStreak === "number" ? parsed.bestStreak : 0,
      ownedSouvenirs: Array.isArray(parsed.ownedSouvenirs) ? parsed.ownedSouvenirs : [],
      bag: {
        hint: typeof parsed.bag?.hint === "number" ? parsed.bag.hint : DEFAULT_STATE.bag.hint,
        onigiri: typeof parsed.bag?.onigiri === "number" ? parsed.bag.onigiri : DEFAULT_STATE.bag.onigiri
      },
      stamps: parsed.stamps || {},
      itemStats: parsed.itemStats || {}
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function persistSave(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function resetSave() {
  const fresh = structuredClone(DEFAULT_STATE);
  persistSave(fresh);
  return fresh;
}

export function tierRank(tier) {
  if (tier === "gold") return 3;
  if (tier === "silver") return 2;
  if (tier === "bronze") return 1;
  return 0;
}

export function scoreToTier(accuracyPct) {
  if (accuracyPct >= 100) return "gold";
  if (accuracyPct >= 80) return "silver";
  if (accuracyPct >= 60) return "bronze";
  return null;
}

export function recordItemResult(save, itemId, isCorrect) {
  const prev = save.itemStats[itemId] || { correct: 0, wrong: 0, streak: 0, lastSeen: 0 };
  if (isCorrect) {
    prev.correct += 1;
    prev.streak += 1;
  } else {
    prev.wrong += 1;
    prev.streak = 0;
  }
  prev.lastSeen = Date.now();
  save.itemStats[itemId] = prev;
}

export function isItemMastered(stat) {
  if (!stat) return false;
  return stat.streak >= 2 || (stat.correct >= 3 && stat.correct > stat.wrong);
}

export function isItemWeak(stat) {
  if (!stat) return false;
  return stat.wrong > 0 && stat.streak < 2;
}
