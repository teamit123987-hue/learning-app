export function speakText(text, { rate = 1.0, enabled = true, lang, onEnd } = {}) {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const cleanText = String(text || '')
      .replace(/[•→✓✕]/g, ' ')
      .replace(/−/g, ' minus ')
      .replace(/×/g, ' times ')
      .replace(/÷/g, ' divided by ');
    const hasArabic = /[\u0600-\u06FF]/.test(cleanText);
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = lang || (hasArabic ? 'ar-SA' : 'en-GB');
    utter.rate = rate;
    utter.pitch = 1.05;
    if (onEnd) utter.onend = onEnd;
    window.speechSynthesis.speak(utter);
  } catch {
    if (onEnd) onEnd();
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function playChime(type = 'success', enabled = true) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = type === 'success' ? [523.25, 659.25, 783.99] : type === 'star' ? [587.33, 783.99, 1046.5] : [310, 260];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === 'error' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.08, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.24);
    });
  } catch {
    // AudioContext blocked until gesture or unsupported
  }
}
