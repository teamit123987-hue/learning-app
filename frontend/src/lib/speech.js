// Cross-platform Audio & Voice engine compatible with Desktop Browsers,
// Mobile Browsers, and Median.co (GoNative) Android WebView / iOS WKWebView wrappers.

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

let sharedAudioCtx = null;
let sharedChimeAudioEl = null;
let sharedVoiceAudioEl = null;
let audioUnlockAttached = false;
let activeUtterance = null;
let pendingSpeakTimer = null;
let chromeResumeTimer = null;
let cachedVoices = [];
let cloudTtsAvailable = true;
let cloudTtsProvider = 'free-local-tts';
let cloudTtsChecked = false;
const cachedWavUrls = {};

// 1-sample silent WAV used to unlock Android WebView / iOS WKWebView HTML5 <audio> on first tap
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function buildWavBlobUrl(freqs, dur = 0.16, step = 0.07, wave = 'sine', vol = 0.25) {
  if (typeof window === 'undefined' || typeof Blob === 'undefined') return null;
  const sampleRate = 22050;
  const leadPad = Math.floor(sampleRate * 0.045);
  const totalSec = Math.max(0.18, 0.05 + (freqs.length - 1) * step + dur + 0.06);
  const numSamples = Math.floor(sampleRate * totalSec);
  const samples = new Float32Array(numSamples);

  freqs.forEach((freq, idx) => {
    const startSec = idx * step;
    const i0 = leadPad + Math.floor(startSec * sampleRate);
    const i1 = Math.min(numSamples, leadPad + Math.floor((startSec + dur) * sampleRate));
    const fadeInSamples = Math.max(1, Math.floor(0.01 * sampleRate));
    const fadeOutSamples = Math.max(1, Math.floor(0.045 * sampleRate));

    for (let i = i0; i < i1; i++) {
      const localIdx = i - i0;
      const t = localIdx / sampleRate;
      const raw =
        wave === 'triangle'
          ? 2 * Math.abs(2 * (t * freq - Math.floor(t * freq + 0.5))) - 1
          : wave === 'sawtooth'
          ? 2 * (t * freq - Math.floor(t * freq + 0.5))
          : Math.sin(2 * Math.PI * freq * t);

      let env = 1;
      if (localIdx < fadeInSamples) {
        env = localIdx / fadeInSamples;
      } else if (i1 - i < fadeOutSamples) {
        env = Math.max(0, (i1 - i) / fadeOutSamples);
      }
      samples[i] = Math.max(-0.95, Math.min(0.95, samples[i] + raw * vol * env));
    }
  });

  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  for (let i = 0; i < numSamples; i++) {
    view.setInt16(44 + i * 2, Math.round(samples[i] * 32767), true);
  }

  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

function getWavPresetUrl(type) {
  if (cachedWavUrls[type]) return cachedWavUrls[type];
  const presets = {
    tap: { freqs: [660], dur: 0.08, step: 0, wave: 'sine', vol: 0.25 },
    step: { freqs: [523.25, 783.99], dur: 0.16, step: 0.07, wave: 'sine', vol: 0.28 },
    success: { freqs: [523.25, 659.25, 783.99], dur: 0.22, step: 0.08, wave: 'triangle', vol: 0.3 },
    star: { freqs: [587.33, 739.99, 880, 1174.66], dur: 0.24, step: 0.07, wave: 'triangle', vol: 0.32 },
    error: { freqs: [300, 230], dur: 0.2, step: 0.1, wave: 'sawtooth', vol: 0.22 }
  };
  const cfg = presets[type] || presets.success;
  const url = buildWavBlobUrl(cfg.freqs, cfg.dur, cfg.step, cfg.wave, cfg.vol);
  if (url) cachedWavUrls[type] = url;
  return url;
}

function getSharedChimeAudio() {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedChimeAudioEl) {
    sharedChimeAudioEl = new Audio();
    sharedChimeAudioEl.preload = 'auto';
  }
  return sharedChimeAudioEl;
}

function getSharedVoiceAudio() {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedVoiceAudioEl) {
    sharedVoiceAudioEl = new Audio();
    sharedVoiceAudioEl.preload = 'auto';
  }
  return sharedVoiceAudioEl;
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

async function checkCloudTtsStatus() {
  if (cloudTtsChecked) return Boolean(cloudTtsAvailable);
  cloudTtsChecked = true;
  try {
    const res = await fetch(`${API_BASE}/tts/status`);
    if (res.ok) {
      const data = await res.json();
      cloudTtsAvailable = data?.available !== false;
      cloudTtsProvider = data?.provider || 'free-local-tts';
    }
  } catch {
    cloudTtsAvailable = true;
  }
  return cloudTtsAvailable;
}

export function isMedianWebView() {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return Boolean(
    window.median ||
      window.gonative ||
      /; wv\b/i.test(ua) ||
      /gonative|median/i.test(ua)
  );
}

export function hasSpokenVoiceSupport() {
  if (cloudTtsAvailable) return true;
  if (typeof window === 'undefined') return false;
  if (window.median?.tts?.speak || window.gonative?.tts?.speak) return true;
  if (!('speechSynthesis' in window)) return false;
  if (isMedianWebView() && loadVoices().length === 0) return false;
  return true;
}

export function unlockAudio() {
  try {
    const ctx = getSharedAudioCtx();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const el = getSharedChimeAudio();
    if (el && !el.dataset?.unlocked) {
      el.src = SILENT_WAV_DATA_URI;
      el.volume = 0.01;
      el.play()
        .then(() => {
          el.dataset.unlocked = '1';
          el.volume = 1.0;
        })
        .catch(() => {});
    }
    loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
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

  checkCloudTtsStatus();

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

  const scoreVoice = (v) => {
    const vLang = (v.lang || '').toLowerCase();
    const vName = (v.name || '').toLowerCase();
    if (!vLang.startsWith(shortLang)) return -100;

    let score = 0;
    if (vLang === targetLang.toLowerCase()) score += 30;
    else if (vLang.startsWith(shortLang)) score += 15;

    // Prefer studio / online neural voices over older local metallic engines
    if (/natural|neural|online/i.test(vName)) score += 120;
    else if (/google/i.test(vName)) score += 80;
    else if (/samantha|karen|serena|daniel|moira|aria|ava|sonia|siri|enhanced|premium/i.test(vName)) score += 50;

    // Penalize legacy flat desktop voices when better ones exist
    if (/espeak|david|mark|zira|hazel|george|susan/i.test(vName) && !/online|natural/i.test(vName)) {
      score -= 20;
    }
    return score;
  };

  const ranked = [...voices]
    .filter((v) => (v.lang || '').toLowerCase().startsWith(shortLang))
    .sort((a, b) => scoreVoice(b) - scoreVoice(a));

  return ranked[0] || voices[0];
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

function playChimeViaWebAudio(type) {
  try {
    const ctx = getSharedAudioCtx();
    if (!ctx) return;

    const triggerNotes = () => {
      const now = ctx.currentTime;
      const presets = {
        tap: { freqs: [660], dur: 0.08, step: 0, wave: 'sine', vol: 0.16 },
        step: { freqs: [523.25, 783.99], dur: 0.16, step: 0.07, wave: 'sine', vol: 0.2 },
        success: { freqs: [523.25, 659.25, 783.99], dur: 0.24, step: 0.08, wave: 'triangle', vol: 0.22 },
        star: { freqs: [587.33, 739.99, 880, 1174.66], dur: 0.26, step: 0.07, wave: 'triangle', vol: 0.24 },
        error: { freqs: [300, 230], dur: 0.22, step: 0.1, wave: 'sawtooth', vol: 0.16 }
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
    // Ignore
  }
}

export function playChime(type = 'success', enabled = true) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    // Primary for Android WebView / Median.co STREAM_MUSIC: play crisp cached WAV through HTML5 Audio
    const wavUrl = getWavPresetUrl(type);
    const el = getSharedChimeAudio();
    if (wavUrl && el) {
      el.pause();
      el.src = wavUrl;
      el.currentTime = 0;
      el.volume = 1.0;
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => playChimeViaWebAudio(type));
      }
      return;
    }
  } catch {
    // Fallback to Web Audio API below
  }
  playChimeViaWebAudio(type);
}

function playViaServerTts(cleanText, resolvedLang, rate, onEnd) {
  try {
    const vAudio = getSharedVoiceAudio();
    if (!vAudio) {
      playChime('step', true);
      if (onEnd) onEnd();
      return false;
    }
    vAudio.pause();
    const safeRate = Math.max(0.65, Math.min(1.5, Number(rate) || 1.0));
    vAudio.src = `${API_BASE}/tts?text=${encodeURIComponent(cleanText)}&lang=${encodeURIComponent(
      resolvedLang
    )}&rate=${encodeURIComponent(safeRate)}`;
    vAudio.volume = 1.0;
    vAudio.onended = () => {
      if (onEnd) onEnd();
    };
    vAudio.onerror = () => {
      playChime('step', true);
      if (onEnd) onEnd();
    };
    const p = vAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        playChime('step', true);
        if (onEnd) onEnd();
      });
    }
    return true;
  } catch {
    playChime('step', true);
    if (onEnd) onEnd();
    return false;
  }
}

export function speakText(text, { rate = 1.0, enabled = true, lang, onEnd } = {}) {
  unlockAudio();

  if (!enabled || typeof window === 'undefined') {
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

  const hasArabic = /[\u0600-\u06FF]/.test(cleanText);
  const resolvedLang = lang || (hasArabic ? 'ar-SA' : 'en-GB');

  // 1. Median.co / GoNative native TTS bridge if explicitly enabled
  try {
    const medianTts = window.median?.tts || window.gonative?.tts;
    if (medianTts && typeof medianTts.speak === 'function') {
      medianTts.speak({ text: cleanText, language: resolvedLang, rate });
      if (onEnd) onEnd();
      return;
    }
  } catch {
    // Continue to next engine
  }

  // 2. If a true studio neural cloud provider (Gemini/ElevenLabs/OpenAI/Google Cloud) is configured on the server,
  // stream human audio directly via /api/tts. Otherwise prefer Google/Natural OS speechSynthesis first
  // (with automatic 650ms watchdog failover to /api/tts if an Android WebView produces silence!).
  const voices = loadVoices();
  const hasHumanNeuralOnServer =
    cloudTtsProvider === 'gemini' ||
    cloudTtsProvider === 'elevenlabs' ||
    cloudTtsProvider === 'openai' ||
    cloudTtsProvider === 'google';
  const useServerDirectly =
    hasHumanNeuralOnServer ||
    !('speechSynthesis' in window) ||
    voices.length === 0;

  if (useServerDirectly) {
    if (sharedVoiceAudioEl) {
      try {
        sharedVoiceAudioEl.pause();
      } catch {}
    }
    playViaServerTts(cleanText, resolvedLang, rate, onEnd);
    return;
  }

  // 3. Browser Web Speech API (Desktop / Mobile Safari & Chrome) with automatic /api/tts failover
  try {
    clearTimers();
    const synth = window.speechSynthesis;

    const startSpeech = () => {
      try {
        synth.resume();
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = resolvedLang;
        utter.rate = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
        utter.pitch = 1.0;
        utter.volume = 1.0;

        const chosenVoice = pickBestVoice(resolvedLang);
        if (chosenVoice) utter.voice = chosenVoice;

        activeUtterance = utter;
        let didStart = false;
        let settled = false;

        const watchdog = setTimeout(() => {
          if (!didStart && !settled && activeUtterance === utter) {
            settled = true;
            try {
              synth.cancel();
            } catch {}
            playViaServerTts(cleanText, resolvedLang, rate, onEnd);
          }
        }, isMedianWebView() ? 450 : 650);

        const finish = () => {
          clearTimeout(watchdog);
          if (chromeResumeTimer) {
            clearInterval(chromeResumeTimer);
            chromeResumeTimer = null;
          }
          if (activeUtterance === utter) activeUtterance = null;
          if (!settled) {
            settled = true;
            if (onEnd) onEnd();
          }
        };

        utter.onstart = () => {
          didStart = true;
          clearTimeout(watchdog);
        };
        utter.onend = finish;
        utter.onerror = () => {
          clearTimeout(watchdog);
          if (chromeResumeTimer) {
            clearInterval(chromeResumeTimer);
            chromeResumeTimer = null;
          }
          if (!didStart && !settled) {
            settled = true;
            playViaServerTts(cleanText, resolvedLang, rate, onEnd);
          } else {
            finish();
          }
        };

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
        playViaServerTts(cleanText, resolvedLang, rate, onEnd);
      }
    };

    if (synth.speaking || synth.pending) {
      synth.cancel();
      pendingSpeakTimer = setTimeout(startSpeech, 55);
    } else {
      startSpeech();
    }
    return;
  } catch {
    playViaServerTts(cleanText, resolvedLang, rate, onEnd);
  }
}

export function stopSpeaking() {
  clearTimers();
  activeUtterance = null;
  if (sharedVoiceAudioEl) {
    try {
      sharedVoiceAudioEl.pause();
      sharedVoiceAudioEl.currentTime = 0;
    } catch {
      // Ignore
    }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}
