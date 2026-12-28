// Web Audio synthesized Japanese-inspired SFX + Japanese Speech Synthesis (ja-JP)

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

// Japanese Hirajoshi-ish pentatonic notes for pleasant plucks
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

export function speakJapanese(rawText) {
  if (!("speechSynthesis" in window)) return false;
  const text = stripFurigana(rawText).trim();
  if (!text) return false;

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    utter.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const jpVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ja"));
    if (jpVoice) utter.voice = jpVoice;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}
