// Shared Web Audio & Speech Synthesis engine designed for desktop & mobile browsers.
// Reuses a single AudioContext (avoiding Chromium's 6-context cap) and safely sequences
// speechSynthesis calls so cancel() never swallows new utterances.

let sharedAudioCtx = null;
let audioUnlockAttached = false;
let activeUtterance = null;
let pendingSpeakTimer = null;
let chromeResumeTimer = null;
let cachedVoices = [];

function loadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try {
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length > 0) cachedVoices = list;
    return cachedVoices;
  } catch {
    return [];
  }
}

function getSharedAudioCtx() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
    sharedAudioCtx = new AudioCtx();
  }
  return sharedAudioCtx;
}

export function unlockAudio() {
  try {
    const ctx = getSharedAudioCtx();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }
  } catch {
    // Ignore unsupported environments
  }
}

export function attachAudioUnlockListeners() {
  if (audioUnlockAttached || typeof window === 'undefined') return;
  audioUnlockAttached = true;

  const handleFirstGesture = () => {
    unlockAudio();
  };

  window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
  window.addEventListener('touchstart', handleFirstGesture, { passive: true });
  window.addEventListener('keydown', handleFirstGesture, { passive: true });

  if ('speechSynthesis' in window) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    }
  }
}

function pickBestVoice(targetLang) {
  const voices = loadVoices();
  if (!voices.length) return null;
  const shortLang = targetLang.split('-')[0].toLowerCase();
  const exact = voices.find((v) => v.lang?.toLowerCase() === targetLang.toLowerCase());
  if (exact) return exact;
  const localMatch = voices.find(
    (v) => v.lang?.toLowerCase().startsWith(shortLang) && v.localService
  );
  if (localMatch) return localMatch;
  return voices.find((v) => v.lang?.toLowerCase().startsWith(shortLang)) || voices[0];
}

function clearTimers() {
  if (pendingSpeakTimer) {
    clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }
  if (chromeResumeTimer) {
    clearInterval(chromeResumeTimer);
    chromeResumeTimer = null;
  }
}

export function speakText(text, { rate = 1.0, enabled = true, lang, onEnd } = {}) {
  unlockAudio();

  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  const cleanText = String(text || '')
    .replace(/[•→✓✕🔊🐢⚡★⭐🎬📊💡🎮💻🎨🧪📐🎧📖🎤✏️🌴⛵🏰]/g, ' ')
    .replace(/−/g, ' minus ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleanText) {
    if (onEnd) onEnd();
    return;
  }

  try {
    clearTimers();
    const synth = window.speechSynthesis;
    const hasArabic = /[\u0600-\u06FF]/.test(cleanText);
    const resolvedLang = lang || (hasArabic ? 'ar-SA' : 'en-GB');

    const startSpeech = () => {
      try {
        synth.resume();
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = resolvedLang;
        utter.rate = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
        utter.pitch = 1.04;
        utter.volume = 1.0;

        const chosenVoice = pickBestVoice(resolvedLang);
        if (chosenVoice) utter.voice = chosenVoice;

        activeUtterance = utter;

        const finish = () => {
          if (chromeResumeTimer) {
            clearInterval(chromeResumeTimer);
            chromeResumeTimer = null;
          }
          if (activeUtterance === utter) activeUtterance = null;
          if (onEnd) onEnd();
        };

        utter.onend = finish;
        utter.onerror = finish;

        // Workaround for Chromium pausing utterances after ~14 seconds
        chromeResumeTimer = setInterval(() => {
          if (!synth.speaking) {
            clearInterval(chromeResumeTimer);
            chromeResumeTimer = null;
            return;
          }
          if (synth.paused) synth.resume();
        }, 3500);

        synth.speak(utter);
      } catch {
        if (onEnd) onEnd();
      }
    };

    // Only cancel when speech is actually queued/active; delay 55ms so Chromium doesn't drop next utterance
    if (synth.speaking || synth.pending) {
      synth.cancel();
      pendingSpeakTimer = setTimeout(startSpeech, 55);
    } else {
      startSpeech();
    }
  } catch {
    if (onEnd) onEnd();
  }
}

export function stopSpeaking() {
  clearTimers();
  activeUtterance = null;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cleanup errors
    }
  }
}

export function playChime(type = 'success', enabled = true) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const ctx = getSharedAudioCtx();
    if (!ctx) return;

    const triggerNotes = () => {
      const now = ctx.currentTime;
      const presets = {
        tap: { freqs: [660], dur: 0.08, step: 0, wave: 'sine', vol: 0.14 },
        step: { freqs: [523.25, 783.99], dur: 0.16, step: 0.07, wave: 'sine', vol: 0.18 },
        success: { freqs: [523.25, 659.25, 783.99], dur: 0.24, step: 0.08, wave: 'triangle', vol: 0.2 },
        star: { freqs: [587.33, 739.99, 880, 1174.66], dur: 0.26, step: 0.07, wave: 'triangle', vol: 0.22 },
        error: { freqs: [300, 230], dur: 0.22, step: 0.1, wave: 'sawtooth', vol: 0.14 }
      };
      const cfg = presets[type] || presets.success;

      cfg.freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startAt = now + i * cfg.step;
        osc.type = cfg.wave;
        osc.frequency.setValueAtTime(freq, startAt);

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(cfg.vol, startAt + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + cfg.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + cfg.dur + 0.02);
      });
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(triggerNotes).catch(() => {});
    } else {
      triggerNotes();
    }
  } catch {
    // AudioContext blocked until gesture or unsupported
  }
}
