import { STOPS, ITEMS } from "./data.js";
import { UI_STRINGS } from "./i18n.js";
import { renderHeroArt, renderStopScene, renderSakuraLayer, renderTokyoMapSvg } from "./art.js";
import {
  loadSave,
  persistSave,
  resetSave,
  scoreToTier,
  tierRank,
  recordItemResult,
  isItemMastered,
  isItemWeak
} from "./storage.js";
import {
  playTap,
  playCorrect,
  playWrong,
  playStamp,
  speakJapanese
} from "./audio.js";
import {
  getSyncConfig,
  clearSyncConfig,
  syncProgressWithGist
} from "./cloudSync.js";
import {
  POWERUPS,
  SOUVENIRS,
  getRankInfo,
  computePerks
} from "./shop.js";

// ==========================================
// STATE
// ==========================================
let save = loadSave();

const appState = {
  view: "map", // 'map' | 'play' | 'results' | 'notebook' | 'stamps'
  mapFilter: "all", // 'all' | 'N5' | 'N4'
  mapDisplay: "map", // 'map' | 'cards'
  selectedStopId: "konbini",
  notebookFilter: "all", // 'all' | 'weak' | 'mastered' | 'vocab' | 'grammar' | 'builder'
  run: null,
  syncModalOpen: false,
  syncBusy: false,
  syncMessage: "",
  syncError: ""
};

const STOP_MAP_COORDS = {
  konbini: { x: 12.2, y: 22.5 },
  station: { x: 32.0, y: 17.1 },
  cafe: { x: 51.8, y: 27.9 },
  izakaya: { x: 70.7, y: 18.3 },
  asakusa: { x: 87.8, y: 30.8 },
  shrine: { x: 86.8, y: 65.6 },
  akihabara: { x: 69.0, y: 77.5 },
  shibuya: { x: 50.2, y: 66.3 },
  tower: { x: 32.0, y: 78.3 },
  onsen: { x: 13.2, y: 66.7 }
};

const rootEl = document.getElementById("app");

// ==========================================
// HELPERS
// ==========================================
function t(key) {
  return UI_STRINGS[save.settings.lang]?.[key] ?? UI_STRINGS.en[key] ?? key;
}

function localized(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[save.settings.lang] ?? obj.en ?? "";
}

function escapeHtml(str = "") {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Convert "食[た]べる" -> "<ruby>食<rt>た</rt></ruby>べる" (when furigana ON) or "食べる" (when OFF)
function renderJp(text = "") {
  const escaped = escapeHtml(text);
  const regex = /([一-龯々ヶ]+)\[([^\]]+)\]/g;
  if (save.settings.furigana) {
    return escaped.replace(regex, "<ruby>$1<rt>$2</rt></ruby>");
  }
  return escaped.replace(regex, "$1");
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getStopById(id) {
  return STOPS.find((s) => s.id === id);
}

function getStopItems(stopId) {
  return ITEMS.filter((item) => item.stopId === stopId);
}

function getStopMastery(stopId) {
  const stopItems = getStopItems(stopId);
  if (!stopItems.length) return 0;
  let mastered = 0;
  stopItems.forEach((item) => {
    if (isItemMastered(save.itemStats[item.id])) mastered += 1;
  });
  return Math.round((mastered / stopItems.length) * 100);
}

function getWeakItems() {
  const weak = ITEMS.filter((item) => isItemWeak(save.itemStats[item.id]));
  if (weak.length > 0) return weak;
  // Fallback: items seen with streak < 2
  return ITEMS.filter((item) => {
    const st = save.itemStats[item.id];
    return st && !isItemMastered(st);
  });
}

function totalStampsEarned() {
  return Object.values(save.stamps).filter((s) => s && s.tier).length;
}

// ==========================================
// GAME RUN LOGIC
// ==========================================
function startStopRun(stopId) {
  playTap(save.settings.sound);
  const stop = getStopById(stopId);
  const items = shuffle(getStopItems(stopId));
  launchRun({
    mode: "stop",
    stopId,
    title: localized(stop.name),
    subtitle: stop.jpName,
    accent: stop.color,
    questions: items.map(prepareQuestion)
  });
}

function startRushRun() {
  playTap(save.settings.sound);
  const pool = shuffle(ITEMS).slice(0, 10);
  launchRun({
    mode: "rush",
    stopId: null,
    title: t("quickRush"),
    subtitle: "N5–N4 ミックス",
    accent: "#F5A623",
    questions: pool.map(prepareQuestion)
  });
}

function startWeakReviewRun() {
  const weak = getWeakItems();
  if (!weak.length) return;
  playTap(save.settings.sound);
  const pool = shuffle(weak).slice(0, 10);
  launchRun({
    mode: "review",
    stopId: null,
    title: t("reviewWeak"),
    subtitle: "復習モード",
    accent: "#E85D4A",
    questions: pool.map(prepareQuestion)
  });
}

function prepareQuestion(item) {
  if (item.type === "vocab") {
    return {
      item,
      shuffledOptionIndices: shuffle([0, 1, 2, 3])
    };
  }
  if (item.type === "grammar") {
    return {
      item,
      shuffledChoices: shuffle(item.choices)
    };
  }
  // builder
  const allTiles = [...item.tiles, ...(item.distractors || [])].map((text, idx) => ({
    id: `tile_${idx}`,
    text
  }));
  return {
    item,
    tilePool: shuffle(allTiles)
  };
}

let speedTimerId = null;

function stopSpeedTimer() {
  if (speedTimerId) {
    clearInterval(speedTimerId);
    speedTimerId = null;
  }
}

function startSpeedTimer() {
  stopSpeedTimer();
  const run = appState.run;
  if (!run || run.answered) return;
  const durationMs = run.speedDurationSec * 1000;
  run.questionStartedAt = Date.now();
  run.speedRatio = 1;

  speedTimerId = setInterval(() => {
    if (!appState.run || appState.run.answered || appState.view !== "play") {
      stopSpeedTimer();
      return;
    }
    const elapsed = Date.now() - appState.run.questionStartedAt;
    const ratio = Math.max(0, 1 - elapsed / durationMs);
    appState.run.speedRatio = ratio;
    const fill = document.getElementById("speed-bonus-fill");
    if (fill) {
      fill.style.width = `${Math.round(ratio * 100)}%`;
      fill.classList.toggle("low", ratio > 0 && ratio < 0.3);
      fill.classList.toggle("expired", ratio <= 0);
    }
    if (ratio <= 0) {
      stopSpeedTimer();
    }
  }, 80);
}

const NPC_PRAISE = ["すごい！", "いいね！", "完璧！", "さすが！", "最高！"];
const NPC_RETRY = ["ドンマイ！", "惜しい！", "次いこう！"];

function launchRun({ mode, stopId, title, subtitle, accent, questions }) {
  const perks = computePerks(save.ownedSouvenirs);
  const startRank = getRankInfo(save.xp).current.level;
  appState.run = {
    mode,
    stopId,
    title,
    subtitle,
    accent,
    questions,
    index: 0,
    correctCount: 0,
    combo: 0,
    bestCombo: 0,
    earnedYen: 0,
    earnedXp: 0,
    hearts: perks.maxHearts,
    maxHearts: perks.maxHearts,
    speedDurationSec: perks.speedDurationSec,
    speedRatio: 1,
    questionStartedAt: Date.now(),
    startRankLevel: startRank,
    leveledUp: false,
    outOfHearts: false,
    answered: false,
    wasCorrect: false,
    lastYenGain: 0,
    lastXpGain: 0,
    lastWasFast: false,
    npcReaction: "",
    selectedChoice: null,
    builtTileIds: [],
    eliminatedChoices: [],
    hintUsedThisQ: false,
    stampResult: null
  };
  appState.view = "play";
  render();
  startSpeedTimer();
}

function submitChoiceAnswer(choiceValue, isCorrect) {
  const run = appState.run;
  if (!run || run.answered) return;

  stopSpeedTimer();
  const perks = computePerks(save.ownedSouvenirs);
  const q = run.questions[run.index];
  run.answered = true;
  run.selectedChoice = choiceValue;
  run.wasCorrect = isCorrect;

  recordItemResult(save, q.item.id, isCorrect);

  if (isCorrect) {
    run.correctCount += 1;
    run.combo += 1;
    if (run.combo > run.bestCombo) run.bestCombo = run.combo;
    if (run.combo > save.bestStreak) save.bestStreak = run.combo;

    const fastBonusYen = run.speedRatio > 0.1 ? Math.round(25 + run.speedRatio * 55) : 0;
    const fastBonusXp = run.speedRatio > 0.1 ? Math.round(8 + run.speedRatio * 14) : 0;
    run.lastWasFast = fastBonusYen > 0;

    const baseYen = 100 + (run.combo - 1) * 25 + fastBonusYen;
    const finalYen = Math.round(baseYen * perks.yenMult);
    const baseXp = 25 + (run.combo - 1) * 8 + fastBonusXp;
    const finalXp = Math.round(baseXp * perks.xpMult);

    run.lastYenGain = finalYen;
    run.lastXpGain = finalXp;
    run.earnedYen += finalYen;
    run.earnedXp += finalXp;
    save.yen += finalYen;
    save.xp += finalXp;

    if (getRankInfo(save.xp).current.level > run.startRankLevel) {
      run.leveledUp = true;
    }

    run.npcReaction = NPC_PRAISE[Math.min(run.combo - 1, NPC_PRAISE.length - 1)];
    playCorrect(run.combo, save.settings.sound);
  } else {
    run.combo = 0;
    run.lastYenGain = 0;
    run.lastXpGain = 0;
    run.lastWasFast = false;
    run.hearts = Math.max(0, run.hearts - 1);
    run.npcReaction = NPC_RETRY[Math.floor(Math.random() * NPC_RETRY.length)];
    playWrong(save.settings.sound);
  }

  persistSave(save);
  render();
}

function useHintPowerup() {
  const run = appState.run;
  if (!run || run.answered || run.hintUsedThisQ || (save.bag?.hint || 0) <= 0) return;

  const q = run.questions[run.index];
  const item = q.item;

  if (item.type === "vocab") {
    const langOpts = item.options[save.settings.lang] || item.options.en;
    const correctText = localized(item.meaning);
    const wrongOpts = langOpts.filter((o) => o !== correctText);
    run.eliminatedChoices = shuffle(wrongOpts).slice(0, 2);
  } else if (item.type === "grammar") {
    const wrongOpts = q.shuffledChoices.filter((c) => c !== item.answer);
    run.eliminatedChoices = shuffle(wrongOpts).slice(0, 2);
  } else if (item.type === "builder") {
    const firstNeeded = item.tiles[0];
    const matchTile = q.tilePool.find((tile) => tile.text === firstNeeded);
    if (matchTile) {
      run.builtTileIds = [matchTile.id];
    }
  }

  save.bag.hint -= 1;
  run.hintUsedThisQ = true;
  playTap(save.settings.sound);
  persistSave(save);
  render();
}

function useOnigiriHeal() {
  const run = appState.run;
  if (!run || run.hearts >= run.maxHearts || (save.bag?.onigiri || 0) <= 0) return;
  save.bag.onigiri -= 1;
  run.hearts = Math.min(run.maxHearts, run.hearts + 1);
  run.npcReaction = "元気出た！🍙";
  playStamp(save.settings.sound);
  persistSave(save);
  render();
}

function handleBuilderTileTap(tileId) {
  const run = appState.run;
  if (!run || run.answered) return;
  playTap(save.settings.sound);

  const pos = run.builtTileIds.indexOf(tileId);
  if (pos >= 0) {
    run.builtTileIds.splice(pos, 1);
  } else {
    run.builtTileIds.push(tileId);
  }
  render();
}

function clearBuilderTiles() {
  const run = appState.run;
  if (!run || run.answered) return;
  playTap(save.settings.sound);
  run.builtTileIds = [];
  render();
}

function checkBuilderAnswer() {
  const run = appState.run;
  if (!run || run.answered || run.builtTileIds.length === 0) return;

  const q = run.questions[run.index];
  const chosenText = run.builtTileIds
    .map((id) => q.tilePool.find((tile) => tile.id === id)?.text || "")
    .join("");
  const targetText = q.item.tiles.join("");
  const isCorrect = chosenText === targetText;

  submitChoiceAnswer(chosenText, isCorrect);
}

function nextQuestion() {
  const run = appState.run;
  if (!run) return;
  playTap(save.settings.sound);
  stopSpeedTimer();

  if (run.hearts <= 0) {
    run.outOfHearts = true;
    appState.view = "results";
    render();
    autoSyncIfConnected();
    return;
  }

  if (run.index + 1 < run.questions.length) {
    run.index += 1;
    run.answered = false;
    run.wasCorrect = false;
    run.selectedChoice = null;
    run.builtTileIds = [];
    run.eliminatedChoices = [];
    run.hintUsedThisQ = false;
    run.npcReaction = "";
    render();
    startSpeedTimer();
    return;
  }

  // Finish run
  const accuracy = Math.round((run.correctCount / run.questions.length) * 100);
  if (run.mode === "stop" && run.stopId) {
    const newTier = scoreToTier(accuracy);
    const prev = save.stamps[run.stopId] || { tier: null, bestScore: 0, visits: 0 };
    const upgraded = tierRank(newTier) > tierRank(prev.tier);
    const firstUnlock = !prev.tier && Boolean(newTier);

    save.stamps[run.stopId] = {
      tier: upgraded ? newTier : prev.tier,
      bestScore: Math.max(prev.bestScore, accuracy),
      visits: prev.visits + 1
    };

    if (firstUnlock || upgraded) {
      run.stampResult = { type: firstUnlock ? "unlocked" : "upgraded", tier: newTier };
      playStamp(save.settings.sound);
    } else if (newTier) {
      run.stampResult = { type: "kept", tier: save.stamps[run.stopId].tier };
      playStamp(save.settings.sound);
    } else {
      run.stampResult = { type: "none", tier: null };
    }
    persistSave(save);
  } else if (accuracy >= 60) {
    playStamp(save.settings.sound);
  }

  appState.view = "results";
  render();
  autoSyncIfConnected();
}

async function autoSyncIfConnected() {
  const cfg = getSyncConfig();
  if (!cfg.token || appState.syncBusy) return;
  try {
    appState.syncBusy = true;
    const { merged } = await syncProgressWithGist(save);
    save = merged;
    persistSave(save);
  } catch {
    // stay quiet on background sync errors (offline, etc.)
  } finally {
    appState.syncBusy = false;
    if (appState.view !== "play") render();
  }
}

async function handleManualSync(tokenInput = null) {
  if (appState.syncBusy) return;
  appState.syncBusy = true;
  appState.syncError = "";
  appState.syncMessage = "";
  render();
  try {
    const { merged } = await syncProgressWithGist(save, tokenInput);
    save = merged;
    persistSave(save);
    appState.syncMessage = t("syncSuccess");
  } catch (err) {
    appState.syncError = err?.message || "Sync failed.";
  } finally {
    appState.syncBusy = false;
    render();
  }
}

// ==========================================
// RENDERING
// ==========================================
function renderTopBar() {
  const { lang, furigana, romaji, sound } = save.settings;
  return `
    <header class="topbar">
      <div class="brand" data-action="go-map" role="button" tabindex="0">
        <img class="brand-lantern-img" src="icons/icon-192.png" alt="Yokocho lantern" />
        <div>
          <div class="brand-title">${t("appName")} <span class="brand-jp">横丁</span></div>
          <div class="brand-sub">${t("appSubtitle")}</div>
        </div>
      </div>

      <div class="topbar-controls">
        <div class="stat-pill yen-pill" title="${t("yen")}">
          <span class="pill-icon">¥</span>
          <span>${save.yen.toLocaleString()}</span>
        </div>

        <button class="chip-toggle ${furigana ? "active" : ""}" data-action="toggle-furigana" title="${t("furigana")}">
          ふり
        </button>
        <button class="chip-toggle ${romaji ? "active" : ""}" data-action="toggle-romaji" title="${t("romaji")}">
          Aa
        </button>
        <button class="chip-toggle ${getSyncConfig().token ? "sync-connected" : ""}" data-action="open-sync" title="${t("syncTitle")}" aria-label="${t("syncTitle")}">
          ☁️
        </button>
        <button class="chip-toggle ${sound ? "active" : ""}" data-action="toggle-sound" title="${t("soundOn")}" aria-label="${t("soundOn")}">
          ${sound ? "🔊" : "🔇"}
        </button>
        <button class="lang-toggle" data-action="toggle-lang" aria-label="Switch language">
          <span class="${lang === "en" ? "active" : ""}">EN</span>
          <span class="sep">/</span>
          <span class="${lang === "th" ? "active" : ""}">ไทย</span>
        </button>
      </div>
    </header>
  `;
}

function renderBottomNav() {
  if (appState.view === "play") return "";
  const weakCount = getWeakItems().length;
  return `
    <nav class="bottom-nav" aria-label="Primary navigation">
      <button class="nav-btn ${appState.view === "map" ? "active" : ""}" data-action="nav" data-view="map">
        <span class="nav-icon">🏮</span>
        <span>${t("navMap")}</span>
      </button>
      <button class="nav-btn ${appState.view === "notebook" ? "active" : ""}" data-action="nav" data-view="notebook">
        <span class="nav-icon">📖</span>
        <span>${t("navReview")}${weakCount > 0 ? ` <em class="nav-badge">${weakCount}</em>` : ""}</span>
      </button>
      <button class="nav-btn ${appState.view === "shop" ? "active" : ""}" data-action="nav" data-view="shop">
        <span class="nav-icon">🛍️</span>
        <span>${t("navShop")}</span>
      </button>
      <button class="nav-btn ${appState.view === "stamps" ? "active" : ""}" data-action="nav" data-view="stamps">
        <span class="nav-icon">💮</span>
        <span>${t("navStamps")} <em class="nav-count">${totalStampsEarned()}/${STOPS.length}</em></span>
      </button>
    </nav>
  `;
}

function renderStopCard(stop, isFeatured = false) {
  const stamp = save.stamps[stop.id];
  const mastery = getStopMastery(stop.id);
  const count = getStopItems(stop.id).length;
  const tierBadge = stamp?.tier
    ? `<span class="stamp-mini tier-${stamp.tier}" title="${t("tier" + capitalize(stamp.tier))}">${stop.kanjiMark}</span>`
    : `<span class="stamp-mini tier-none">${stop.kanjiMark}</span>`;

  return `
    <article class="stop-card ${isFeatured ? "stop-card-featured" : ""}" style="--stop-color: ${stop.color}; --stop-accent: ${stop.accent};">
      <div class="stop-scene-banner">
        ${renderStopScene(stop.id)}
        <div class="stop-scene-overlay"></div>
        <div class="noren-tag">
          <span class="noren-level">${stop.level}</span>
          <span class="noren-kanji">${stop.stampText}</span>
        </div>
        ${tierBadge}
      </div>

      <div class="stop-card-body">
        <div class="stop-card-top">
          <div class="stop-meta">
            <div class="stop-badges">
              <span class="jlpt-tag level-${stop.level.toLowerCase()}">${stop.level}</span>
              <span class="stop-jp">${stop.jpName}</span>
            </div>
            <h3 class="stop-title">${localized(stop.name)}</h3>
            <p class="stop-tagline">${localized(stop.tagline)}</p>
          </div>
        </div>

        <div class="stop-card-footer">
          <div class="mastery-wrap">
            <div class="mastery-labels">
              <span>${t("mastery")}</span>
              <span>${mastery}% · ${count} ${t("questions")}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${mastery}%"></div>
            </div>
          </div>
          <button class="btn-primary stop-enter-btn" data-action="start-stop" data-stop="${stop.id}">
            ${stamp?.visits ? t("replayStop") : t("startStop")} →
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderInteractiveMap(filteredStops) {
  let selected = getStopById(appState.selectedStopId);
  if (!selected || !filteredStops.some((s) => s.id === selected.id)) {
    selected = filteredStops[0] || STOPS[0];
    appState.selectedStopId = selected.id;
  }

  const pinsHtml = STOPS.map((stop) => {
    const pos = STOP_MAP_COORDS[stop.id] || { x: 50, y: 50 };
    const stamp = save.stamps[stop.id];
    const isSelected = stop.id === selected.id;
    const isDimmed = appState.mapFilter !== "all" && stop.level !== appState.mapFilter;
    const tierCls = stamp?.tier ? `tier-${stamp.tier}` : "tier-none";

    return `
      <button
        class="map-pin ${isSelected ? "selected" : ""} ${isDimmed ? "dimmed" : ""} ${tierCls}"
        style="left: ${pos.x}%; top: ${pos.y}%; --pin-color: ${stop.color}; --pin-accent: ${stop.accent};"
        data-action="select-stop"
        data-stop="${stop.id}"
        aria-label="${localized(stop.name)} (${stop.level})"
      >
        <span class="pin-pulse"></span>
        <span class="pin-node">
          <span class="pin-order">${stop.order}</span>
          <span class="pin-kanji">${stop.kanjiMark}</span>
        </span>
        <span class="pin-label">
          <span class="pin-jp">${stop.stampText}</span>
          <span class="pin-name">${localized(stop.name)}</span>
        </span>
      </button>
    `;
  }).join("");

  return `
    <section class="tokyo-map-wrapper">
      <div class="tokyo-map-board">
        ${renderTokyoMapSvg(appState.mapFilter)}
        <div class="map-pins-layer">
          ${pinsHtml}
        </div>
      </div>
      <div class="map-hint-bar">
        <span>🏮 ${t("mapTapHint")}</span>
      </div>
      <div class="map-selected-preview">
        ${renderStopCard(selected, true)}
      </div>
    </section>
  `;
}

function renderMapView() {
  const weakCount = getWeakItems().length;
  const filteredStops = STOPS.filter((s) => appState.mapFilter === "all" || s.level === appState.mapFilter);
  const rank = getRankInfo(save.xp);
  const ownedIcons = SOUVENIRS.filter((s) => (save.ownedSouvenirs || []).includes(s.id))
    .map((s) => `<span class="shelf-charm" title="${localized(s.name)}">${s.emoji}</span>`)
    .join("");

  const stopsSectionHtml =
    appState.mapDisplay === "map"
      ? renderInteractiveMap(filteredStops)
      : `<section class="stops-grid">${filteredStops.map((s) => renderStopCard(s, false)).join("")}</section>`;

  return `
    <main class="container map-view">
      <section class="hero-banner illustrated">
        ${renderHeroArt()}
        <div class="hero-vertical-sign" aria-hidden="true">東京横丁</div>
        <div class="hero-content">
          <div class="hero-heading">
            <div class="hero-kicker">${rank.current.icon} Lv.${rank.current.level} ${rank.current.jp} · ${localized(rank.current)}</div>
            <h1 class="hero-title">${t("appSubtitle")}</h1>
          </div>

          <div class="rank-xp-row">
            <div class="rank-xp-track">
              <div class="rank-xp-fill" style="width: ${rank.pct}%"></div>
            </div>
            <span class="rank-xp-label">${save.xp} XP${rank.next ? ` / ${rank.next.minXp}` : " MAX"}</span>
            ${ownedIcons ? `<span class="hero-charms">${ownedIcons}</span>` : ""}
          </div>

          <div class="hero-stats">
            <div class="hero-stat">
              <div class="hero-stat-val">${totalStampsEarned()} / ${STOPS.length}</div>
              <div class="hero-stat-lbl">${t("stampsEarned")}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-val">${Object.keys(save.itemStats).length} / ${ITEMS.length}</div>
              <div class="hero-stat-lbl">${t("itemsLearned")}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-val">${save.bestStreak}🔥</div>
              <div class="hero-stat-lbl">${t("bestCombo")}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="quick-modes">
        <button class="quick-card rush-card" data-action="start-rush">
          <div class="quick-icon">⚡</div>
          <div class="quick-text">
            <div class="quick-title">${t("quickRush")}</div>
            <div class="quick-desc">${t("quickRushDesc")}</div>
          </div>
        </button>

        <button class="quick-card review-card ${weakCount === 0 ? "disabled" : ""}" data-action="start-review" ${weakCount === 0 ? "disabled" : ""}>
          <div class="quick-icon">🎯</div>
          <div class="quick-text">
            <div class="quick-title">${t("reviewWeak")} ${weakCount > 0 ? `<span class="inline-count">${weakCount}</span>` : ""}</div>
            <div class="quick-desc">${weakCount > 0 ? t("reviewWeakDesc") : t("noWeakItems")}</div>
          </div>
        </button>
      </section>

      <section class="map-toolbar">
        <div class="level-filter-bar no-margin">
          ${["all", "N5", "N4"]
            .map((lvl) => {
              const label = lvl === "all" ? t("jlptAll") : lvl === "N5" ? t("levelN5") : t("levelN4");
              return `<button class="filter-pill ${appState.mapFilter === lvl ? "active" : ""}" data-action="map-filter" data-filter="${lvl}">${label}</button>`;
            })
            .join("")}
        </div>
        <div class="view-mode-switch" role="group" aria-label="Map display mode">
          <button class="mode-btn ${appState.mapDisplay === "map" ? "active" : ""}" data-action="map-display" data-mode="map">
            🗺️ ${t("viewModeMap")}
          </button>
          <button class="mode-btn ${appState.mapDisplay === "cards" ? "active" : ""}" data-action="map-display" data-mode="cards">
            📋 ${t("viewModeCards")}
          </button>
        </div>
      </section>

      ${stopsSectionHtml}
    </main>
  `;
}

function renderPlayView() {
  const run = appState.run;
  if (!run) return "";

  const q = run.questions[run.index];
  const item = q.item;
  const stop = getStopById(item.stopId);
  const progressPct = Math.round(((run.index + (run.answered ? 1 : 0)) / run.questions.length) * 100);

  const typeLabel =
    item.type === "vocab" ? t("typeVocab") : item.type === "grammar" ? t("typeGrammar") : t("typeBuilder");

  const ttsText = item.type === "vocab" ? item.jp : item.fullJp;

  let challengeHtml = "";

  if (item.type === "vocab") {
    const langOpts = item.options[save.settings.lang] || item.options.en;
    const correctText = localized(item.meaning);
    challengeHtml = `
      <div class="prompt-card">
        <div class="prompt-label">${t("promptVocab")}</div>
        <div class="jp-showcase">${renderJp(item.jp)}</div>
        ${save.settings.romaji ? `<div class="romaji-line">${escapeHtml(item.romaji)}</div>` : ""}
        <button class="audio-btn" data-action="speak" data-text="${escapeHtml(ttsText)}">
          🔊 ${t("listen")}
        </button>
      </div>
      <div class="choices-grid">
        ${q.shuffledOptionIndices
          .map((optIdx) => {
            const text = langOpts[optIdx];
            const isEliminated = run.eliminatedChoices.includes(text);
            let cls = "choice-btn";
            if (isEliminated && !run.answered) cls += " eliminated";
            if (run.answered) {
              if (text === correctText) cls += " correct";
              else if (text === run.selectedChoice) cls += " wrong";
              else cls += " dimmed";
            }
            return `
              <button class="${cls}" data-action="answer-vocab" data-value="${escapeHtml(text)}" data-correct="${text === correctText ? "1" : "0"}" ${run.answered || isEliminated ? "disabled" : ""}>
                ${escapeHtml(text)}
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  } else if (item.type === "grammar") {
    const blankContent = run.answered
      ? `<span class="blank-filled ${run.wasCorrect ? "is-correct" : "is-wrong"}">${escapeHtml(item.answer)}</span>`
      : `<span class="blank-slot">？</span>`;

    challengeHtml = `
      <div class="prompt-card">
        <div class="prompt-label">${t("promptGrammar")}</div>
        <div class="meaning-hint">“${escapeHtml(localized(item.meaning))}”</div>
        <div class="jp-sentence">
          ${renderJp(item.sentenceBefore)}${blankContent}${renderJp(item.sentenceAfter)}
        </div>
        ${save.settings.romaji && run.answered ? `<div class="romaji-line">${escapeHtml(item.romaji)}</div>` : ""}
        ${
          run.answered
            ? `<button class="audio-btn" data-action="speak" data-text="${escapeHtml(item.fullJp)}">🔊 ${t("listen")}</button>`
            : ""
        }
      </div>
      <div class="choices-grid grammar-choices">
        ${q.shuffledChoices
          .map((choice) => {
            const isEliminated = run.eliminatedChoices.includes(choice);
            let cls = "choice-btn grammar-btn";
            if (isEliminated && !run.answered) cls += " eliminated";
            if (run.answered) {
              if (choice === item.answer) cls += " correct";
              else if (choice === run.selectedChoice) cls += " wrong";
              else cls += " dimmed";
            }
            return `
              <button class="${cls}" data-action="answer-grammar" data-value="${escapeHtml(choice)}" data-correct="${choice === item.answer ? "1" : "0"}" ${run.answered || isEliminated ? "disabled" : ""}>
                ${escapeHtml(choice)}
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  } else if (item.type === "builder") {
    const chosenTilesHtml = run.builtTileIds.length
      ? run.builtTileIds
          .map((id) => {
            const tile = q.tilePool.find((x) => x.id === id);
            return `<button class="word-tile placed" data-action="tap-tile" data-id="${id}" ${run.answered ? "disabled" : ""}>${renderJp(tile.text)}</button>`;
          })
          .join("")
      : `<span class="builder-placeholder">${t("tapToBuild")}</span>`;

    const poolTilesHtml = q.tilePool
      .map((tile) => {
        const used = run.builtTileIds.includes(tile.id);
        return `
          <button class="word-tile ${used ? "used" : ""}" data-action="tap-tile" data-id="${tile.id}" ${run.answered || used ? "disabled" : ""}>
            ${renderJp(tile.text)}
          </button>
        `;
      })
      .join("");

    challengeHtml = `
      <div class="prompt-card">
        <div class="prompt-label">${t("promptBuilder")}</div>
        <div class="meaning-hint large">“${escapeHtml(localized(item.meaning))}”</div>
        <div class="builder-tray ${run.answered ? (run.wasCorrect ? "tray-correct" : "tray-wrong") : ""}">
          ${chosenTilesHtml}
        </div>
        ${
          !run.answered
            ? `
          <div class="builder-pool">${poolTilesHtml}</div>
          <div class="builder-actions">
            <button class="btn-ghost" data-action="clear-builder" ${run.builtTileIds.length === 0 ? "disabled" : ""}>
              ${t("clearTiles")}
            </button>
            <button class="btn-primary" data-action="check-builder" ${run.builtTileIds.length === 0 ? "disabled" : ""}>
              ${t("checkAnswer")}
            </button>
          </div>
        `
            : `
          <div class="builder-revealed">
            <div class="jp-sentence small">${renderJp(item.fullJp)}</div>
            ${save.settings.romaji ? `<div class="romaji-line">${escapeHtml(item.romaji)}</div>` : ""}
            <button class="audio-btn" data-action="speak" data-text="${escapeHtml(item.fullJp)}">🔊 ${t("listen")}</button>
          </div>
        `
        }
      </div>
    `;
  }

  const heartsHtml = Array.from({ length: run.maxHearts }, (_, i) =>
    `<span class="heart-icon ${i < run.hearts ? "alive" : "lost"}">${i < run.hearts ? "❤️" : "🖤"}</span>`
  ).join("");

  const hintCount = save.bag?.hint || 0;
  const onigiriCount = save.bag?.onigiri || 0;

  const feedbackHtml = run.answered
    ? `
      <section class="feedback-sheet ${run.wasCorrect ? "is-correct" : "is-wrong"}">
        <div class="feedback-header">
          <div class="feedback-title">${run.wasCorrect ? t("correctTitle") : t("wrongTitle")}</div>
          ${
            run.wasCorrect
              ? `<div class="reward-pills">
                  ${run.lastWasFast ? `<span class="fast-pill">⚡ ${t("fastReply")}</span>` : ""}
                  <span class="yen-gain">+¥${run.lastYenGain}</span>
                  <span class="xp-gain">+${run.lastXpGain} XP</span>
                </div>`
              : `<span class="heart-loss-pill">-1 ❤️</span>`
          }
        </div>
        ${
          !run.wasCorrect
            ? `<div class="feedback-correction"><span>${t("correctAnswerLabel")}</span> <strong>${
                item.type === "vocab" ? escapeHtml(localized(item.meaning)) : renderJp(item.fullJp)
              }</strong></div>`
            : ""
        }
        <div class="feedback-note">
          <span class="note-badge">${t("grammarNote")}</span>
          <p>${escapeHtml(localized(item.note))}</p>
        </div>
        <button class="btn-primary full-width" data-action="next-question">
          ${run.hearts <= 0 || run.index + 1 >= run.questions.length ? t("finishStop") : t("nextQuestion")} →
        </button>
      </section>
    `
    : "";

  return `
    <main class="container play-view ${run.answered && !run.wasCorrect ? "shake-miss" : ""}" style="--stop-color: ${run.accent};">
      <div class="play-header">
        <button class="btn-ghost small" data-action="quit-run">← ${t("quitRun")}</button>
        <div class="play-progress-wrap">
          <div class="play-progress-meta">
            <span>${run.title}</span>
            <span>${run.index + 1} ${t("questionOf")} ${run.questions.length}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${progressPct}%"></div>
          </div>
        </div>
        <div class="combo-badge ${run.combo >= 2 ? "hot" : ""}">
          ${run.combo >= 2 ? `🔥 x${run.combo}` : `★ ${run.correctCount}`}
        </div>
      </div>

      <div class="game-hud-bar">
        <div class="hearts-row" aria-label="Hearts">${heartsHtml}</div>
        <div class="speed-meter" title="${t("speedBonus")}">
          <span class="speed-icon">⚡</span>
          <div class="speed-track">
            <div id="speed-bonus-fill" class="speed-fill" style="width: ${Math.round(run.speedRatio * 100)}%"></div>
          </div>
        </div>
        <div class="powerup-bar">
          <button
            class="powerup-btn"
            data-action="use-hint"
            ${run.answered || run.hintUsedThisQ || hintCount <= 0 ? "disabled" : ""}
            title="${t("useHint")}"
          >
            💡 <span>${hintCount}</span>
          </button>
          <button
            class="powerup-btn"
            data-action="use-heal"
            ${run.hearts >= run.maxHearts || onigiriCount <= 0 ? "disabled" : ""}
            title="${t("useHeal")}"
          >
            🍙 <span>${onigiriCount}</span>
          </button>
        </div>
      </div>

      <section class="scene-strip illustrated">
        <div class="scene-backdrop">${renderStopScene(stop.id)}</div>
        <div class="scene-backdrop-shade"></div>
        <div class="npc-avatar ${run.answered ? (run.wasCorrect ? "npc-happy" : "npc-oops") : ""}" title="${localized(stop.npc)}">${stop.npc.emoji}</div>
        <div class="scene-text">
          <div class="scene-top">
            <span class="npc-name">${localized(stop.npc)} (${stop.npc.jp})</span>
            ${run.npcReaction ? `<span class="npc-bubble">${run.npcReaction}</span>` : `<span class="type-pill">${typeLabel} · ${item.level}</span>`}
          </div>
          <p class="scene-desc">${escapeHtml(localized(item.scene))}</p>
        </div>
      </section>

      ${challengeHtml}
      ${feedbackHtml}
    </main>
  `;
}

function renderResultsView() {
  const run = appState.run;
  if (!run) return renderMapView();

  const accuracy = Math.round((run.correctCount / run.questions.length) * 100);
  const stop = run.stopId ? getStopById(run.stopId) : null;

  let stampBanner = "";
  if (stop && run.stampResult) {
    if (run.stampResult.tier) {
      const headline =
        run.stampResult.type === "unlocked"
          ? t("stampUnlocked")
          : run.stampResult.type === "upgraded"
            ? t("stampUpgraded")
            : t("tier" + capitalize(run.stampResult.tier));
      stampBanner = `
        <div class="result-stamp-box tier-${run.stampResult.tier}">
          <div class="eki-stamp tier-${run.stampResult.tier}">
            <div class="eki-stamp-kanji">${stop.kanjiMark}</div>
            <div class="eki-stamp-label">${stop.stampText}</div>
          </div>
          <div>
            <div class="result-stamp-title">${headline}</div>
            <div class="result-stamp-sub">${t("tier" + capitalize(run.stampResult.tier))}</div>
          </div>
        </div>
      `;
    } else {
      stampBanner = `<div class="result-stamp-hint">${t("stampNeedMore")}</div>`;
    }
  }

  const rank = getRankInfo(save.xp);

  return `
    <main class="container results-view">
      <section class="results-card">
        <div class="results-lantern">${run.outOfHearts ? "🍙💤" : accuracy >= 80 ? "🏮✨" : accuracy >= 60 ? "🏮" : "🌙"}</div>
        <h2>${run.outOfHearts ? t("outOfHeartsTitle") : t("resultsTitle")}</h2>
        <p class="results-sub">${run.outOfHearts ? t("outOfHeartsSub") : run.title}</p>

        ${
          run.leveledUp
            ? `<div class="levelup-banner">🎉 ${t("levelUpBanner")} Lv.${rank.current.level} ${rank.current.icon} ${rank.current.jp} (${localized(rank.current)})</div>`
            : ""
        }

        <div class="results-stats four-col">
          <div class="res-stat">
            <div class="res-val">${accuracy}%</div>
            <div class="res-lbl">${t("accuracy")} (${run.correctCount}/${run.questions.length})</div>
          </div>
          <div class="res-stat">
            <div class="res-val">${run.bestCombo}🔥</div>
            <div class="res-lbl">${t("bestCombo")}</div>
          </div>
          <div class="res-stat">
            <div class="res-val">+¥${run.earnedYen}</div>
            <div class="res-lbl">${t("earnedYen")}</div>
          </div>
          <div class="res-stat">
            <div class="res-val">+${run.earnedXp}</div>
            <div class="res-lbl">${t("xpEarned")}</div>
          </div>
        </div>

        ${stampBanner}

        <div class="results-actions">
          <button class="btn-ghost" data-action="go-map">${t("backToMap")}</button>
          <button class="btn-primary" data-action="replay-run">${t("playAgain")}</button>
        </div>
      </section>
    </main>
  `;
}

function renderNotebookView() {
  const f = appState.notebookFilter;
  const filtered = ITEMS.filter((item) => {
    const st = save.itemStats[item.id];
    if (f === "weak") return isItemWeak(st);
    if (f === "mastered") return isItemMastered(st);
    if (f === "vocab") return item.type === "vocab";
    if (f === "grammar") return item.type === "grammar";
    if (f === "builder") return item.type === "builder";
    return true;
  });

  const filters = [
    ["all", t("filterAll")],
    ["weak", t("filterWeak")],
    ["mastered", t("filterMastered")],
    ["vocab", t("filterVocab")],
    ["grammar", t("filterGrammar")],
    ["builder", t("filterBuilder")]
  ];

  const listHtml = filtered.length
    ? filtered
        .map((item) => {
          const st = save.itemStats[item.id];
          const jpText = item.type === "vocab" ? item.jp : item.fullJp;
          const statusClass = isItemMastered(st) ? "mastered" : isItemWeak(st) ? "weak" : "unseen";
          return `
            <article class="notebook-item status-${statusClass}">
              <div class="nb-head">
                <div class="nb-badges">
                  <span class="jlpt-tag level-${item.level.toLowerCase()}">${item.level}</span>
                  <span class="nb-type">${item.type === "vocab" ? t("filterVocab") : item.type === "grammar" ? t("filterGrammar") : t("filterBuilder")}</span>
                </div>
                <button class="icon-speak-btn" data-action="speak" data-text="${escapeHtml(jpText)}" title="${t("listen")}">🔊</button>
              </div>
              <div class="nb-jp">${renderJp(jpText)}</div>
              ${save.settings.romaji ? `<div class="nb-romaji">${escapeHtml(item.romaji)}</div>` : ""}
              <div class="nb-meaning">${escapeHtml(localized(item.meaning))}</div>
              <div class="nb-note">${escapeHtml(localized(item.note))}</div>
            </article>
          `;
        })
        .join("")
    : `<div class="empty-state">${t("emptyNotebook")}</div>`;

  return `
    <main class="container notebook-view">
      <div class="section-header">
        <h2>${t("notebookTitle")}</h2>
        <p>${t("notebookSubtitle")}</p>
      </div>

      <div class="level-filter-bar wrap">
        ${filters
          .map(
            ([key, label]) =>
              `<button class="filter-pill ${f === key ? "active" : ""}" data-action="notebook-filter" data-filter="${key}">${label}</button>`
          )
          .join("")}
      </div>

      <section class="notebook-list">
        ${listHtml}
      </section>
    </main>
  `;
}

function renderStampsView() {
  const cards = STOPS.map((stop) => {
    const st = save.stamps[stop.id];
    const tier = st?.tier || null;
    const tierText = tier ? t("tier" + capitalize(tier)) : t("tierNone");
    return `
      <article class="stamp-page-card ${tier ? `tier-${tier}` : "tier-none"}" data-action="start-stop" data-stop="${stop.id}" role="button" tabindex="0">
        <div class="eki-stamp ${tier ? `tier-${tier}` : "tier-none"}">
          <div class="eki-stamp-kanji">${stop.kanjiMark}</div>
          <div class="eki-stamp-label">${stop.stampText}</div>
        </div>
        <div class="stamp-page-name">${localized(stop.name)}</div>
        <div class="stamp-page-meta">${stop.level} · ${tierText}</div>
        ${st?.bestScore ? `<div class="stamp-page-score">${t("accuracy")}: ${st.bestScore}%</div>` : ""}
      </article>
    `;
  }).join("");

  return `
    <main class="container stamps-view">
      <div class="section-header">
        <h2>${t("stampsTitle")}</h2>
        <p>${t("stampsSubtitle")}</p>
      </div>

      <section class="stamps-grid">
        ${cards}
      </section>

      <div class="danger-zone">
        <button class="btn-ghost danger" data-action="reset-progress">${t("resetProgress")}</button>
      </div>
    </main>
  `;
}

function capitalize(str = "") {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function renderSyncModal() {
  if (!appState.syncModalOpen) return "";
  const cfg = getSyncConfig();
  const isConnected = Boolean(cfg.token);
  const lastTime = cfg.lastSyncedAt ? new Date(cfg.lastSyncedAt).toLocaleString() : "";

  return `
    <div class="modal-backdrop" data-action="close-sync-backdrop">
      <section class="sync-modal" role="dialog" aria-modal="true" aria-label="${t("syncTitle")}">
        <div class="sync-modal-head">
          <div>
            <h3>☁️ ${t("syncTitle")}</h3>
            <span class="sync-status-pill ${isConnected ? "connected" : ""}">
              ${isConnected ? `● ${t("syncConnected")}` : `○ ${t("syncNotConnected")}`}
            </span>
          </div>
          <button class="btn-ghost small" data-action="close-sync">✕</button>
        </div>

        <p class="sync-subtitle">${t("syncSubtitle")}</p>

        ${
          !isConnected
            ? `
          <label class="sync-label" for="gh-token-input">${t("syncTokenLabel")}</label>
          <input
            id="gh-token-input"
            class="sync-input"
            type="password"
            autocomplete="off"
            placeholder="${t("syncTokenPlaceholder")}"
          />
          <a class="sync-help-link" href="https://github.com/settings/tokens/new?scopes=gist&description=Yokocho+Sync" target="_blank" rel="noopener noreferrer">
            ${t("syncCreateToken")}
          </a>
        `
            : `
          <div class="sync-connected-box">
            <div><strong>Gist:</strong> <code>yokocho-progress.json</code></div>
            ${lastTime ? `<div class="sync-last-at">${t("syncLastAt")} ${escapeHtml(lastTime)}</div>` : ""}
          </div>
        `
        }

        ${appState.syncMessage ? `<div class="sync-feedback ok">${escapeHtml(appState.syncMessage)}</div>` : ""}
        ${appState.syncError ? `<div class="sync-feedback err">${escapeHtml(appState.syncError)}</div>` : ""}

        <div class="sync-actions">
          ${
            isConnected
              ? `
            <button class="btn-ghost danger" data-action="disconnect-sync" ${appState.syncBusy ? "disabled" : ""}>
              ${t("syncDisconnect")}
            </button>
            <button class="btn-primary" data-action="run-sync" ${appState.syncBusy ? "disabled" : ""}>
              ${appState.syncBusy ? t("syncSyncing") : t("syncNow")}
            </button>
          `
              : `
            <button class="btn-ghost" data-action="close-sync">${t("syncClose")}</button>
            <button class="btn-primary" data-action="connect-sync" ${appState.syncBusy ? "disabled" : ""}>
              ${appState.syncBusy ? t("syncSyncing") : t("syncConnect")}
            </button>
          `
          }
        </div>
      </section>
    </div>
  `;
}

function renderShopView() {
  const owned = new Set(save.ownedSouvenirs || []);

  const powerupsHtml = POWERUPS.map((p) => {
    const count = save.bag?.[p.id] || 0;
    const canAfford = save.yen >= p.price;
    return `
      <article class="shop-card">
        <div class="shop-emoji">${p.emoji}</div>
        <div class="shop-info">
          <div class="shop-jp">${p.jp}</div>
          <h3 class="shop-name">${localized(p.name)}</h3>
          <p class="shop-desc">${localized(p.desc)}</p>
          <div class="shop-bag-count">${t("inBag")} <strong>${count}</strong></div>
        </div>
        <button class="btn-primary shop-buy-btn" data-action="buy-powerup" data-id="${p.id}" ${canAfford ? "" : "disabled"}>
          ¥${p.price}
        </button>
      </article>
    `;
  }).join("");

  const souvenirsHtml = SOUVENIRS.map((s) => {
    const isOwned = owned.has(s.id);
    const canAfford = save.yen >= s.price;
    return `
      <article class="shop-card ${isOwned ? "is-owned" : ""}">
        <div class="shop-emoji">${s.emoji}</div>
        <div class="shop-info">
          <div class="shop-jp">${s.jp}</div>
          <h3 class="shop-name">${localized(s.name)}</h3>
          <p class="shop-perk">✨ ${localized(s.perk)}</p>
        </div>
        ${
          isOwned
            ? `<span class="owned-pill">${t("ownedBadge")}</span>`
            : `<button class="btn-primary shop-buy-btn" data-action="buy-souvenir" data-id="${s.id}" ${canAfford ? "" : "disabled"}>¥${s.price}</button>`
        }
      </article>
    `;
  }).join("");

  return `
    <main class="container shop-view">
      <div class="section-header">
        <h2>🛍️ ${t("shopTitle")}</h2>
        <p>${t("shopSubtitle")}</p>
      </div>

      <h3 class="shop-group-title">${t("shopPowerups")}</h3>
      <section class="shop-grid">
        ${powerupsHtml}
      </section>

      <h3 class="shop-group-title">${t("shopSouvenirs")}</h3>
      <section class="shop-grid">
        ${souvenirsHtml}
      </section>
    </main>
  `;
}

function render() {
  let content = "";
  if (appState.view === "map") content = renderMapView();
  else if (appState.view === "play") content = renderPlayView();
  else if (appState.view === "results") content = renderResultsView();
  else if (appState.view === "notebook") content = renderNotebookView();
  else if (appState.view === "shop") content = renderShopView();
  else if (appState.view === "stamps") content = renderStampsView();

  rootEl.innerHTML = `
    ${renderSakuraLayer()}
    ${renderTopBar()}
    ${content}
    ${renderBottomNav()}
    ${renderSyncModal()}
  `;
}

// ==========================================
// EVENT DELEGATION
// ==========================================
rootEl.addEventListener("click", (e) => {
  const target = e.target.closest("[data-action]");
  if (!target) return;

  const action = target.dataset.action;

  switch (action) {
    case "go-map":
      playTap(save.settings.sound);
      appState.view = "map";
      render();
      break;

    case "nav":
      playTap(save.settings.sound);
      appState.view = target.dataset.view;
      render();
      break;

    case "toggle-lang":
      playTap(save.settings.sound);
      save.settings.lang = save.settings.lang === "en" ? "th" : "en";
      persistSave(save);
      render();
      break;

    case "toggle-furigana":
      playTap(save.settings.sound);
      save.settings.furigana = !save.settings.furigana;
      persistSave(save);
      render();
      break;

    case "toggle-romaji":
      playTap(save.settings.sound);
      save.settings.romaji = !save.settings.romaji;
      persistSave(save);
      render();
      break;

    case "toggle-sound":
      save.settings.sound = !save.settings.sound;
      if (save.settings.sound) playTap(true);
      persistSave(save);
      render();
      break;

    case "map-filter":
      playTap(save.settings.sound);
      appState.mapFilter = target.dataset.filter;
      render();
      break;

    case "map-display":
      playTap(save.settings.sound);
      appState.mapDisplay = target.dataset.mode;
      render();
      break;

    case "select-stop": {
      const stopId = target.dataset.stop;
      if (appState.selectedStopId === stopId) {
        startStopRun(stopId);
      } else {
        playTap(save.settings.sound);
        appState.selectedStopId = stopId;
        render();
      }
      break;
    }

    case "notebook-filter":
      playTap(save.settings.sound);
      appState.notebookFilter = target.dataset.filter;
      render();
      break;

    case "start-stop":
      startStopRun(target.dataset.stop);
      break;

    case "start-rush":
      startRushRun();
      break;

    case "start-review":
      startWeakReviewRun();
      break;

    case "quit-run":
      playTap(save.settings.sound);
      stopSpeedTimer();
      appState.run = null;
      appState.view = "map";
      render();
      break;

    case "use-hint":
      useHintPowerup();
      break;

    case "use-heal":
      useOnigiriHeal();
      break;

    case "buy-powerup": {
      const p = POWERUPS.find((x) => x.id === target.dataset.id);
      if (!p || save.yen < p.price) return;
      save.yen -= p.price;
      save.bag[p.id] = (save.bag[p.id] || 0) + 1;
      playStamp(save.settings.sound);
      persistSave(save);
      render();
      autoSyncIfConnected();
      break;
    }

    case "buy-souvenir": {
      const s = SOUVENIRS.find((x) => x.id === target.dataset.id);
      if (!s || save.yen < s.price || save.ownedSouvenirs.includes(s.id)) return;
      save.yen -= s.price;
      save.ownedSouvenirs.push(s.id);
      playStamp(save.settings.sound);
      persistSave(save);
      render();
      autoSyncIfConnected();
      break;
    }

    case "speak":
      speakJapanese(target.dataset.text);
      break;

    case "answer-vocab":
    case "answer-grammar":
      submitChoiceAnswer(target.dataset.value, target.dataset.correct === "1");
      break;

    case "tap-tile":
      handleBuilderTileTap(target.dataset.id);
      break;

    case "clear-builder":
      clearBuilderTiles();
      break;

    case "check-builder":
      checkBuilderAnswer();
      break;

    case "next-question":
      nextQuestion();
      break;

    case "replay-run":
      if (appState.run?.mode === "stop" && appState.run.stopId) {
        startStopRun(appState.run.stopId);
      } else if (appState.run?.mode === "review") {
        startWeakReviewRun();
      } else {
        startRushRun();
      }
      break;

    case "reset-progress":
      if (window.confirm(t("resetConfirm"))) {
        save = resetSave();
        appState.view = "map";
        render();
      }
      break;

    case "open-sync":
      playTap(save.settings.sound);
      appState.syncModalOpen = true;
      appState.syncError = "";
      appState.syncMessage = "";
      render();
      break;

    case "close-sync":
      playTap(save.settings.sound);
      appState.syncModalOpen = false;
      render();
      break;

    case "close-sync-backdrop":
      if (e.target === target) {
        appState.syncModalOpen = false;
        render();
      }
      break;

    case "connect-sync": {
      const input = document.getElementById("gh-token-input");
      const tokenVal = input ? input.value.trim() : "";
      if (!tokenVal) {
        appState.syncError = "Please paste a GitHub token with the gist scope.";
        render();
        return;
      }
      handleManualSync(tokenVal);
      break;
    }

    case "run-sync":
      handleManualSync();
      break;

    case "disconnect-sync":
      playTap(save.settings.sound);
      clearSyncConfig();
      appState.syncMessage = "";
      appState.syncError = "";
      render();
      break;
  }
});

// Keyboard shortcuts during gameplay (1-4 for choices, Enter for next)
window.addEventListener("keydown", (e) => {
  if (appState.view !== "play" || !appState.run) return;
  const run = appState.run;
  if (e.key === "Enter" && run.answered) {
    e.preventDefault();
    nextQuestion();
  } else if (!run.answered && ["1", "2", "3", "4"].includes(e.key)) {
    const idx = Number(e.key) - 1;
    const btns = rootEl.querySelectorAll(".choice-btn:not(:disabled)");
    if (btns[idx]) btns[idx].click();
  }
});

// Warm up voices list for SpeechSynthesis (Chrome loads Google 日本語 asynchronously)
if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

render();
autoSyncIfConnected();
