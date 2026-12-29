// Web Audio synthesized Japanese-inspired SFX + high-accuracy Japanese Speech Synthesis (ja-JP)

let audioCtx = null;

function getCtx() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.16, type = "triangle", gainPeak = 0.14, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// Japanese pentatonic notes for pleasant plucks
const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

export function playTap(enabled = true) {
  if (!enabled) return;
  playTone(440, 0.055, "sine", 0.07, 0);
}

export function playCorrect(combo = 1, enabled = true) {
  if (!enabled) return;
  const idx = Math.min(combo - 1, SCALE.length - 2);
  const root = SCALE[idx];
  const fifth = SCALE[Math.min(idx + 1, SCALE.length - 1)];
  playTone(root, 0.18, "triangle", 0.14, 0);
  playTone(fifth, 0.24, "sine", 0.12, 0.07);
}

export function playWrong(enabled = true) {
  if (!enabled) return;
  playTone(220, 0.16, "sawtooth", 0.07, 0);
  playTone(185, 0.22, "triangle", 0.08, 0.09);
}

export function playStamp(enabled = true) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => {
    playTone(n, 0.28, "triangle", 0.13, i * 0.085);
  });
}

export function stripFurigana(str = "") {
  return str.replace(/\[[^\]]+\]/g, "");
}

/**
 * Prepares Japanese text for TTS by disambiguating kanji/kana readings that
 * browser speech engines frequently mispronounce (e.g. 明日 -> あした,
 * 七時 -> しちじ, 行った -> いった, ふくろはいりますか -> 袋は要りますか).
 */
export function prepareTtsText(rawText = "") {
  let text = stripFurigana(rawText).trim();
  if (!text) return "";

  const replacements = [
    // Ambiguous pure-kana phrases that TTS mis-segments
    [/ふくろはいりますか/g, "袋は、要りますか"],
    [/おちゃを/g, "お茶を"],
    [/おべんとう/g, "お弁当"],
    [/おすしが/g, "お寿司が"],
    [/おつり/g, "お釣り"],
    [/ぎょうざ/g, "餃子"],
    [/いっしょに/g, "一緒に"],
    [/つめたい/g, "冷たい"],
    [/きのう/g, "昨日"],
    // Multi-reading kanji that TTS often reads with the wrong reading
    [/明日/g, "あした"],
    [/今朝/g, "けさ"],
    [/七時/g, "しちじ"],
    [/何時/g, "なんじ"],
    [/何分/g, "なんぷん"],
    [/日本(?!語)/g, "にほん"],
    [/行って/g, "いって"],
    [/行った/g, "いった"],
    [/行きます/g, "いきます"],
    [/行く/g, "いく"],
    [/入って/g, "はいって"],
    [/入った/g, "はいった"],
    [/333メートル/g, "さんびゃくさんじゅうさんメートル"]
  ];

  for (const [pattern, replacement] of replacements) {
    text = text.replace(pattern, replacement);
  }
  return text;
}

const NOVELTY_VOICES = /(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)/i;

function pickBestJapaneseVoice() {
  const voices = window.speechSynthesis.getVoices() || [];
  const jaVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("ja"));
  if (!jaVoices.length) return null;

  // Prefer natural neural/native Japanese voices over macOS novelty voices
  const preferredPatterns = [
    /google\s*日本語/i,
    /kyoko.*(premium|enhanced)/i,
    /o-ren.*(premium|enhanced)/i,
    /hattori.*(premium|enhanced)/i,
    /^kyoko/i,
    /^o-ren/i,
    /^hattori/i,
    /nanami|keita|haruka|ayumi|sayaka|ichiro/i
  ];

  for (const pat of preferredPatterns) {
    const match = jaVoices.find((v) => pat.test(v.name));
    if (match) return match;
  }

  // Fallback to any non-novelty ja-JP voice
  const cleanVoice = jaVoices.find((v) => !NOVELTY_VOICES.test(v.name));
  return cleanVoice || jaVoices[0];
}

export function speakJapanese(rawText) {
  if (!("speechSynthesis" in window)) return false;
  const text = prepareTtsText(rawText);
  if (!text) return false;

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    utter.rate = 0.9;
    utter.pitch = 1.0;

    const jpVoice = pickBestJapaneseVoice();
    if (jpVoice) utter.voice = jpVoice;

    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}
