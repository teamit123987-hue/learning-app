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
let activeSpeechEpoch = 0;
let activeFetchController = null;
const cachedWavUrls = {};
const voiceBlobUrlCache = new Map();
const inFlightVoiceRequests = new Map();
const MAX_VOICE_BLOB_CACHE = 160;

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
  try {
    await fetch(`${API_BASE}/tts/status`);
  } catch {
    // Non-fatal; /api/tts fallback handles availability per request
  }
  return true;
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
  return typeof window !== 'undefined';
}

export function unlockAudio() {
  try {
    const ctx = getSharedAudioCtx();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const unlockEl = (el) => {
      if (!el || el.dataset?.unlocked === '1') return;
      if (el.src && !el.paused && !el.ended) return;
      el.src = SILENT_WAV_DATA_URI;
      el.volume = 0.01;
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          el.dataset.unlocked = '1';
          el.volume = 1.0;
        }).catch(() => {});
      }
    };
    unlockEl(getSharedChimeAudio());
    unlockEl(getSharedVoiceAudio());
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
    // Prefer Web Audio API first so UI chimes never hijack Android HTML5 <audio> MediaPlayer focus from voice
    const ctx = getSharedAudioCtx();
    if (ctx) {
      playChimeViaWebAudio(type);
      return;
    }
  } catch {
    // Fallback to HTML5 Audio below
  }
  try {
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
    }
  } catch {
    playChimeViaWebAudio(type);
  }
}

function storeVoiceBlobUrl(cacheKey, blob) {
  if (voiceBlobUrlCache.has(cacheKey)) {
    return voiceBlobUrlCache.get(cacheKey);
  }
  if (voiceBlobUrlCache.size >= MAX_VOICE_BLOB_CACHE) {
    const oldestKey = voiceBlobUrlCache.keys().next().value;
    const oldestUrl = voiceBlobUrlCache.get(oldestKey);
    voiceBlobUrlCache.delete(oldestKey);
    if (oldestUrl && sharedVoiceAudioEl?.src !== oldestUrl) {
      try {
        URL.revokeObjectURL(oldestUrl);
      } catch {
        // Ignore cleanup
      }
    }
  }
  const objectUrl = URL.createObjectURL(blob);
  voiceBlobUrlCache.set(cacheKey, objectUrl);
  return objectUrl;
}

async function fetchVoiceBlobUrl(cleanText, resolvedLang, signal) {
  const shortLang = resolvedLang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  const cacheKey = `${shortLang}|${cleanText}`;
  if (voiceBlobUrlCache.has(cacheKey)) {
    return voiceBlobUrlCache.get(cacheKey);
  }
  if (inFlightVoiceRequests.has(cacheKey)) {
    return inFlightVoiceRequests.get(cacheKey);
  }

  const reqPromise = (async () => {
    const url = `${API_BASE}/tts?text=${encodeURIComponent(cleanText)}&lang=${encodeURIComponent(resolvedLang)}`;
    const res = await fetch(url, signal ? { signal } : undefined);
    if (!res.ok) {
      throw new Error(`TTS HTTP ${res.status}`);
    }
    const engine = (res.headers.get('X-TTS-Engine') || '').toLowerCase();
    if (engine.includes('espeak')) {
      throw new Error('Rejected legacy robotic TTS engine');
    }
    const blob = await res.blob();
    if (!blob || blob.size < 256) {
      throw new Error('TTS returned empty audio blob');
    }
    return storeVoiceBlobUrl(cacheKey, blob);
  })();

  inFlightVoiceRequests.set(cacheKey, reqPromise);
  try {
    return await reqPromise;
  } finally {
    inFlightVoiceRequests.delete(cacheKey);
  }
}

function sanitizeSpeechText(raw) {
  let s = String(raw || '')
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D•✓✕]/gu, ' ')
    .replace(/→/g, ' becomes ')
    .replace(/−/g, ' minus ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/(\d+)\s*°\s*C\b/gi, '$1 degrees Celsius')
    .replace(/(\d+)\s*°\s*F\b/gi, '$1 degrees Fahrenheit');

  // Spell school/grade abbreviations clearly so TTS never says "kilogram 1" or "ips"
  s = s
    .replace(/\bKG[\s\-_]*([12])\b/gi, 'K G $1')
    .replace(/\bKG\b/gi, 'K G')
    .replace(/\bIPS\b/g, 'I P S')
    .replace(/\bCEFR\b/g, 'C E F R')
    .replace(/\bG([1-9])\b/g, 'Grade $1');

  // Speak numeric/grade en-dash ranges smoothly in English and Arabic
  s = s
    .replace(/\b(K\s*G\s*[12]|Grades?\s*\d+|\d+)\s*[–—-]\s*(Grades?\s*\d+|\d+)\b/gi, '$1 to $2')
    .replace(/(روضة\s*[\u0660-\u0669\d]+|الصفوف?\s*[\u0660-\u0669\d]+)\s*[–—-]\s*(الصفوف?\s*[\u0660-\u0669\d]+|[\u0660-\u0669\d]+)/g, '$1 إلى $2');

  // Fill-in-the-blank underscores & punctuation names taught in grammar
  s = s
    .replace(/_{2,}/g, ' blank ')
    .replace(/\(\?\)/g, ' question mark ')
    .replace(/\(!\)/g, ' exclamation mark ')
    .replace(/\(\.\)/g, ' full stop ')
    .replace(/\(:\)/g, ' colon ')
    .replace(/\(;\)/g, ' semicolon ')
    .replace(/\(—\)/g, ' dash ')
    .replace(/\("\.{2,}"\)/g, ' speech marks ');

  // Pronounce phoneme slashes like /s/, /sh/, /ee/ cleanly instead of saying "slash"
  s = s
    .replace(/\b(short|long)\s+\/([a-zA-Z]{1,3})\//gi, (_, kind, ph) => {
      const p = ph.toLowerCase();
      const spoken = p === 'ee' ? 'E' : p === 'oa' ? 'O' : ph.toUpperCase();
      return `${kind} ${spoken}`;
    })
    .replace(/\/([a-zA-Z]{1,3})\//g, (_, ph) => {
      const p = ph.toLowerCase();
      if (p === 'ee') return 'long E';
      if (p === 'oa') return 'long O';
      if (p.length > 1) return p.toUpperCase().split('').join(' ');
      return `letter ${ph.toUpperCase()}`;
    });

  // Blend letters ("S + U + N", "H - A - T") and normalize phonics/suffixes
  s = s
    .replace(/\b([A-Za-z])\s*[+-]\s*([A-Za-z])\s*[+-]\s*([A-Za-z])\b/g, '$1, $2, $3')
    .replace(/\b([A-Z])\s*\+\s*([A-Z])\b/g, '$1 and $2')
    .replace(/\b([A-Za-z])\s+says\s+([a-z])\2{1,}\s+for\b/gi, '$1 is for')
    .replace(/\b([A-Za-z])\s+says\s+(kuh|duh|buh|puh|fuh|muh|tuh|huh)\s+for\b/gi, '$1 is for')
    .replace(/(^|[\s(])-(ies|es|ed|ly|ful|less|at|an|ar)\b/gi, (_, sp, suf) => `${sp}${suf.toUpperCase().split('').join(' ')}`)
    .replace(/(^|[\s(])-s\b/gi, '$1letter S')
    .replace(/\(([A-Z])\)\s*$/g, ', letter $1')
    .replace(/&/g, ' and ')
    .replace(/\s+/g, ' ')
    .trim();

  return s;
}

export function prefetchSpeech(texts = [], lang) {
  if (typeof window === 'undefined' || !Array.isArray(texts)) return;
  const list = texts
    .map(sanitizeSpeechText)
    .filter(Boolean)
    .slice(0, 8);
  list.forEach((cleanText, idx) => {
    const hasArabic = /[\u0600-\u06FF]/.test(cleanText);
    const resolvedLang = lang || (hasArabic ? 'ar-SA' : 'en-GB');
    setTimeout(() => {
      fetchVoiceBlobUrl(cleanText, resolvedLang).catch(() => {});
    }, idx * 140);
  });
}

function speakViaOsFallback(cleanText, resolvedLang, rate, onEnd) {
  try {
    const medianTts = window.median?.tts || window.gonative?.tts;
    if (medianTts && typeof medianTts.speak === 'function') {
      medianTts.speak({ text: cleanText, language: resolvedLang, rate });
      if (onEnd) onEnd();
      return;
    }
  } catch {
    // Continue to Web Speech API
  }

  if (!('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  try {
    clearTimers();
    const synth = window.speechSynthesis;
    const startSpeech = () => {
      try {
        synth.resume();
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = resolvedLang;
        utter.rate = Math.max(0.55, Math.min(1.8, Number(rate) || 1.0));
        utter.pitch = 1.0;
        utter.volume = 1.0;

        const chosenVoice = pickBestVoice(resolvedLang);
        if (chosenVoice) utter.voice = chosenVoice;

        activeUtterance = utter;
        let settled = false;

        const finish = () => {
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

        utter.onend = finish;
        utter.onerror = finish;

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

    if (synth.speaking || synth.pending) {
      synth.cancel();
      pendingSpeakTimer = setTimeout(startSpeech, 45);
    } else {
      startSpeech();
    }
  } catch {
    if (onEnd) onEnd();
  }
}

export function speakText(text, { rate = 1.0, enabled = true, lang, onEnd } = {}) {
  unlockAudio();

  if (!enabled || typeof window === 'undefined') {
    if (onEnd) onEnd();
    return;
  }

  const cleanText = sanitizeSpeechText(text);
  if (!cleanText) {
    if (onEnd) onEnd();
    return;
  }

  const hasArabic = /[\u0600-\u06FF]/.test(cleanText);
  const resolvedLang = lang || (hasArabic ? 'ar-SA' : 'en-GB');
  const safeRate = Math.max(0.65, Math.min(1.5, Number(rate) || 1.0));

  stopSpeaking();
  const epoch = ++activeSpeechEpoch;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  activeFetchController = controller;

  const playBlobUrl = (blobUrl) => {
    if (epoch !== activeSpeechEpoch) return;
    const vAudio = getSharedVoiceAudio();
    if (!vAudio) {
      speakViaOsFallback(cleanText, resolvedLang, safeRate, onEnd);
      return;
    }
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      if (onEnd) onEnd();
    };
    vAudio.onended = done;
    vAudio.onerror = () => {
      if (settled || epoch !== activeSpeechEpoch) return;
      settled = true;
      speakViaOsFallback(cleanText, resolvedLang, safeRate, onEnd);
    };
    vAudio.src = blobUrl;
    vAudio.currentTime = 0;
    vAudio.volume = 1.0;
    try {
      vAudio.playbackRate = safeRate;
    } catch {
      // Some WebViews set playbackRate after loadedmetadata
    }
    vAudio.onloadedmetadata = () => {
      try {
        vAudio.playbackRate = safeRate;
      } catch {
        // Ignore
      }
    };
    const p = vAudio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        vAudio.dataset.unlocked = '1';
      }).catch(() => {
        if (settled || epoch !== activeSpeechEpoch) return;
        settled = true;
        speakViaOsFallback(cleanText, resolvedLang, safeRate, onEnd);
      });
    }
  };

  fetchVoiceBlobUrl(cleanText, resolvedLang, controller?.signal)
    .then((blobUrl) => {
      if (activeFetchController === controller) activeFetchController = null;
      playBlobUrl(blobUrl);
    })
    .catch((err) => {
      if (activeFetchController === controller) activeFetchController = null;
      if (err?.name === 'AbortError' || epoch !== activeSpeechEpoch) return;
      speakViaOsFallback(cleanText, resolvedLang, safeRate, onEnd);
    });
}

export function stopSpeaking() {
  activeSpeechEpoch += 1;
  clearTimers();
  if (activeFetchController) {
    try {
      activeFetchController.abort();
    } catch {
      // Ignore
    }
    activeFetchController = null;
  }
  activeUtterance = null;
  if (sharedVoiceAudioEl) {
    try {
      const isUnlockingSilent = sharedVoiceAudioEl.src === SILENT_WAV_DATA_URI;
      if (!isUnlockingSilent) {
        sharedVoiceAudioEl.onended = null;
        sharedVoiceAudioEl.onerror = null;
        sharedVoiceAudioEl.pause();
        sharedVoiceAudioEl.currentTime = 0;
      }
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
