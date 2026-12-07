// Text-to-Speech synthesis service:
// 1) Optional FREE Gemini AI Studio TTS (`GEMINI_API_KEY` - no credit card required) -> crystal-clear human WAV
// 2) Optional FREE ElevenLabs TTS (`ELEVENLABS_API_KEY`) / OpenAI / Google Cloud -> MP3
// 3) Zero-key built-in WebAssembly eSpeak-NG (`@echogarden/espeak-ng-emscripten`) with warm DSP filter,
//    slower pedagogical pacing, speaker-wake silence padding, and 206 byte-range WAV streaming.

let workerPromise = null;
const audioCache = new Map();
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

/**
 * Applies gentle warm speech DSP to raw eSpeak-NG PCM:
 * - Pads 220ms silence at start (so Android WebView MediaPlayer DAC wake-up never clips first syllable)
 * - Removes DC offset & smooths harsh high-frequency formant buzz (~4.2 kHz 1-pole low-pass)
 * - Normalizes safely to 75% peak to avoid mobile speaker clipping
 */
function smoothAndPadSpeechPcm(chunks, sampleRate = 22050) {
  let rawLen = 0;
  for (const ch of chunks) rawLen += ch.length;

  const leadPad = Math.floor(sampleRate * 0.22);
  const tailPad = Math.floor(sampleRate * 0.16);
  const floatSamples = new Float32Array(rawLen);

  let idx = 0;
  let mean = 0;
  for (const ch of chunks) {
    for (let i = 0; i < ch.length; i++) {
      const v = ch[i] / 32768;
      floatSamples[idx++] = v;
      mean += v;
    }
  }
  if (rawLen > 0) mean /= rawLen;

  // 1-pole low-pass at ~5800 Hz softens shrill metallic artifacts while keeping /s/ and /t/ crisp
  const rc = 1 / (2 * Math.PI * 5800);
  const dt = 1 / sampleRate;
  const alpha = dt / (rc + dt);

  let prev = 0;
  let peak = 0.001;
  for (let i = 0; i < rawLen; i++) {
    const centered = floatSamples[i] - mean;
    prev = prev + alpha * (centered - prev);
    floatSamples[i] = prev;
    const abs = Math.abs(prev);
    if (abs > peak) peak = abs;
  }

  const gain = Math.min(2.2, 0.75 / peak);
  const totalSamples = leadPad + rawLen + tailPad;
  const out = new Int16Array(totalSamples);

  const fadeSamples = Math.min(Math.floor(sampleRate * 0.015), Math.floor(rawLen / 4));
  for (let i = 0; i < rawLen; i++) {
    let env = 1;
    if (fadeSamples > 0) {
      if (i < fadeSamples) env = i / fadeSamples;
      else if (rawLen - 1 - i < fadeSamples) env = (rawLen - 1 - i) / fadeSamples;
    }
    const val = Math.max(-0.96, Math.min(0.96, floatSamples[i] * gain * env));
    out[leadPad + i] = Math.round(val * 32767);
  }

  return out;
}

export function encodePcmBufferToWav(pcmBytes, sampleRate = 24000, channels = 1, bitsPerSample = 16) {
  const header = Buffer.allocUnsafe(44);
  const byteRate = sampleRate * channels * (bitsPerSample / 8);
  const blockAlign = channels * (bitsPerSample / 8);

  header.write('RIFF', 0, 4, 'ascii');
  header.writeUInt32LE(36 + pcmBytes.length, 4);
  header.write('WAVE', 8, 4, 'ascii');
  header.write('fmt ', 12, 4, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36, 4, 'ascii');
  header.writeUInt32LE(pcmBytes.length, 40);

  return Buffer.concat([header, pcmBytes]);
}

function encodeInt16ToWav(int16Arr, sampleRate = 22050) {
  const pcmBuf = Buffer.allocUnsafe(int16Arr.length * 2);
  for (let i = 0; i < int16Arr.length; i++) {
    pcmBuf.writeInt16LE(int16Arr[i], i * 2);
  }
  return encodePcmBufferToWav(pcmBuf, sampleRate, 1, 16);
}

export async function synthesizeGeminiFreeTtsWav(text, { apiKey, lang = 'en-GB' } = {}) {
  const cleanText = String(text || '').trim().slice(0, 600);
  const hasArabic = /[\u0600-\u06FF]/.test(cleanText) || String(lang).toLowerCase().startsWith('ar');
  const cacheKey = `gemini|${hasArabic ? 'ar' : 'en'}|${cleanText}`;
  if (audioCache.has(cacheKey)) return audioCache.get(cacheKey);

  const prompt = hasArabic
    ? `Read the following Arabic sentence clearly and warmly for a school student: ${cleanText}`
    : `Read clearly, warmly, and gently for a school student: ${cleanText}`;

  const apiRes = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(
      apiKey
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: hasArabic ? 'Aoede' : 'Kore'
              }
            }
          }
        }
      })
    }
  );

  if (!apiRes.ok) {
    throw new Error(`Gemini TTS failed with ${apiRes.status}`);
  }

  const data = await apiRes.json();
  const inlineData = data?.candidates?.[0]?.content?.parts?.find((p) => p?.inlineData?.data)?.inlineData;
  if (!inlineData?.data) {
    throw new Error('Gemini TTS returned no audio payload');
  }

  const rawBuf = Buffer.from(inlineData.data, 'base64');
  const mime = String(inlineData.mimeType || '').toLowerCase();

  let wavBuf;
  if (mime.includes('wav')) {
    wavBuf = rawBuf;
  } else {
    const rateMatch = mime.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
    // Pad 120ms quiet lead-in so mobile speakers never clip opening syllable
    const leadZeros = Buffer.alloc(Math.floor(sampleRate * 0.12) * 2);
    wavBuf = encodePcmBufferToWav(Buffer.concat([leadZeros, rawBuf]), sampleRate, 1, 16);
  }

  const entry = { buffer: wavBuf, contentType: 'audio/wav' };
  setCache(cacheKey, entry);
  return entry;
}

export async function synthesizeElevenLabsMp3(text, { apiKey } = {}) {
  const cleanText = String(text || '').trim().slice(0, 600);
  const cacheKey = `eleven|${cleanText}`;
  if (audioCache.has(cacheKey)) return audioCache.get(cacheKey);

  // Rachel voice (multilingual_v2 supports clear English & Arabic)
  const voiceId = '21m00Tcm4TlvDq8ikWAM';
  const apiRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg'
    },
    body: JSON.stringify({
      text: cleanText,
      model_id: 'eleven_multilingual_v2',
      voice_settings: { stability: 0.55, similarity_boost: 0.75 }
    })
  });

  if (!apiRes.ok) {
    throw new Error(`ElevenLabs TTS failed with ${apiRes.status}`);
  }

  const mp3Buf = Buffer.from(await apiRes.arrayBuffer());
  const entry = { buffer: mp3Buf, contentType: 'audio/mpeg' };
  setCache(cacheKey, entry);
  return entry;
}

function setCache(key, value) {
  if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = audioCache.keys().next().value;
    audioCache.delete(firstKey);
  }
  audioCache.set(key, value);
}

export async function synthesizeFreeSpeechWav(text, { lang = 'en-GB', rate = 1.0 } = {}) {
  const cleanText = String(text || '').trim().slice(0, 600);
  if (!cleanText) {
    throw new Error('Text is empty');
  }

  const hasArabic = /[\u0600-\u06FF]/.test(cleanText) || String(lang).toLowerCase().startsWith('ar');
  const voiceCode = hasArabic ? 'ar' : 'en';
  const clampedRate = Math.max(0.65, Math.min(1.5, Number(rate) || 1.0));
  const wpm = Math.round(130 * clampedRate);

  const cacheKey = `espeak|${voiceCode}|${wpm}|${cleanText}`;
  if (audioCache.has(cacheKey)) {
    return audioCache.get(cacheKey).buffer;
  }

  const worker = await getEspeakWorker();
  // gender=2 (softer teacher voice), variant=2 (smoother formant profile)
  const vRes = worker.set_voice('', voiceCode, 2, 0, 2);
  if (vRes !== 0) {
    worker.set_voice('', voiceCode);
  }
  if (typeof worker.set_rate === 'function') worker.set_rate(wpm);
  if (typeof worker.set_pitch === 'function') worker.set_pitch(54);
  if (typeof worker.set_range === 'function') worker.set_range(62);
  if (typeof worker.set_volume === 'function') worker.set_volume(100);

  const chunks = [];
  worker.synthesize(cleanText, (samples) => {
    if (samples && samples.length > 0) {
      chunks.push(new Int16Array(samples));
    }
  });

  const sampleRate = typeof worker.get_samplerate === 'function' ? worker.get_samplerate() : 22050;
  const cleanPcm = smoothAndPadSpeechPcm(chunks, sampleRate || 22050);
  const wavBuffer = encodeInt16ToWav(cleanPcm, sampleRate || 22050);

  setCache(cacheKey, { buffer: wavBuffer, contentType: 'audio/wav' });
  return wavBuffer;
}
