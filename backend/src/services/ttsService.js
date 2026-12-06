// Free, zero-API-key English & Arabic Text-to-Speech synthesizer powered by
// @echogarden/espeak-ng-emscripten (WebAssembly eSpeak-NG) producing standard
// 16-bit PCM WAV buffers compatible with HTML5 <audio> across Android/iOS WebViews.

let workerPromise = null;
const wavCache = new Map();
const MAX_CACHE_ENTRIES = 60;

async function getEspeakWorker() {
  if (!workerPromise) {
    workerPromise = (async () => {
      const mod = await import('@echogarden/espeak-ng-emscripten');
      const factory = mod.default || mod;
      const instance = await factory();
      return new instance.eSpeakNGWorker();
    })().catch((err) => {
      workerPromise = null;
      throw err;
    });
  }
  return workerPromise;
}

function encodePcmInt16ToWav(chunks, sampleRate = 22050) {
  let totalSamples = 0;
  for (const ch of chunks) totalSamples += ch.length;

  const dataByteLen = totalSamples * 2;
  const buf = Buffer.allocUnsafe(44 + dataByteLen);

  buf.write('RIFF', 0, 4, 'ascii');
  buf.writeUInt32LE(36 + dataByteLen, 4);
  buf.write('WAVE', 8, 4, 'ascii');
  buf.write('fmt ', 12, 4, 'ascii');
  buf.writeUInt32LE(16, 16); // PCM header size
  buf.writeUInt16LE(1, 20);  // Audio format 1 = PCM
  buf.writeUInt16LE(1, 22);  // Mono channel
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28); // Byte rate
  buf.writeUInt16LE(2, 32);  // Block align
  buf.writeUInt16LE(16, 34); // Bits per sample
  buf.write('data', 36, 4, 'ascii');
  buf.writeUInt32LE(dataByteLen, 40);

  let offset = 44;
  for (const ch of chunks) {
    for (let i = 0; i < ch.length; i++) {
      buf.writeInt16LE(ch[i], offset);
      offset += 2;
    }
  }
  return buf;
}

export async function synthesizeFreeSpeechWav(text, { lang = 'en-GB', rate = 1.0 } = {}) {
  const cleanText = String(text || '').trim().slice(0, 600);
  if (!cleanText) {
    throw new Error('Text is empty');
  }

  const hasArabic = /[\u0600-\u06FF]/.test(cleanText) || String(lang).toLowerCase().startsWith('ar');
  const voiceCode = hasArabic ? 'ar' : 'en';
  const clampedRate = Math.max(0.65, Math.min(1.5, Number(rate) || 1.0));
  const wpm = Math.round(160 * clampedRate);

  const cacheKey = `${voiceCode}|${wpm}|${cleanText}`;
  if (wavCache.has(cacheKey)) {
    return wavCache.get(cacheKey);
  }

  const worker = await getEspeakWorker();
  worker.set_voice('', voiceCode);
  if (typeof worker.set_rate === 'function') {
    worker.set_rate(wpm);
  }
  if (typeof worker.set_volume === 'function') {
    worker.set_volume(100);
  }

  const chunks = [];
  worker.synthesize(cleanText, (samples) => {
    if (samples && samples.length > 0) {
      chunks.push(new Int16Array(samples));
    }
  });

  const sampleRate = typeof worker.get_samplerate === 'function' ? worker.get_samplerate() : 22050;
  const wavBuffer = encodePcmInt16ToWav(chunks, sampleRate || 22050);

  if (wavCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = wavCache.keys().next().value;
    wavCache.delete(firstKey);
  }
  wavCache.set(cacheKey, wavBuffer);

  return wavBuffer;
}
