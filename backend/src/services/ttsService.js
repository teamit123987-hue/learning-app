// Unified Studio Neural Text-to-Speech service:
// 1) Warm In-Memory LRU + Persistent Supabase Storage MP3 Cache (`learning-assets/tts-cache/`)
// 2) Single Consistent Human Studio Voice across ALL English & Arabic (`msedge-tts`:
//    English `en-GB-SoniaNeural` & Arabic `ar-SA-ZariyahNeural` @ 24kHz 96kbps MP3)
// 3) Clean Human Neural Cloud Fallbacks (`GEMINI_API_KEY` / `ELEVENLABS_API_KEY` / `OPENAI_API_KEY`)
// NOTE: Auto-fallback to robotic eSpeak-NG ("horror voice") is intentionally disabled so students
//       always hear one smooth, consistent human teacher voice across the entire app.

import crypto from 'node:crypto';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const TTS_BUCKET = 'learning-assets';
const VOICE_VERSION = 'v4-natural-sonia';
const audioCache = new Map();
const pendingSynthMap = new Map();
const MAX_CACHE_ENTRIES = 500;

export function normalizeSpeechForTts(raw) {
  let s = String(raw || '')
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D•✓✕]/gu, ' ')
    .replace(/→/g, ' becomes ')
    .replace(/−/g, ' minus ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/(\d+)\s*°\s*C\b/gi, '$1 degrees Celsius')
    .replace(/(\d+)\s*°\s*F\b/gi, '$1 degrees Fahrenheit');

  s = s
    .replace(/\bKG[\s\-_]*([12])\b/gi, 'K G $1')
    .replace(/\bKG\b/gi, 'K G')
    .replace(/\bIPS\b/g, 'I P S')
    .replace(/\bCEFR\b/g, 'C E F R')
    .replace(/\bG([1-9])\b/g, 'Grade $1');

  s = s
    .replace(/\b(K\s*G\s*[12]|Grades?\s*\d+|\d+)\s*[–—-]\s*(Grades?\s*\d+|\d+)\b/gi, '$1 to $2')
    .replace(/(روضة\s*[\u0660-\u0669\d]+|الصفوف?\s*[\u0660-\u0669\d]+)\s*[–—-]\s*(الصفوف?\s*[\u0660-\u0669\d]+|[\u0660-\u0669\d]+)/g, '$1 إلى $2');

  s = s
    .replace(/_{2,}/g, ' blank ')
    .replace(/\(\?\)/g, ' question mark ')
    .replace(/\(!\)/g, ' exclamation mark ')
    .replace(/\(\.\)/g, ' full stop ')
    .replace(/\(:\)/g, ' colon ')
    .replace(/\(;\)/g, ' semicolon ')
    .replace(/\(—\)/g, ' dash ')
    .replace(/\("\.{2,}"\)/g, ' speech marks ');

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

  return s.slice(0, 600);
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

async function readSupabaseAudioCache(storagePath) {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase.storage.from(TTS_BUCKET).download(storagePath);
    if (error || !data) return null;
    const buf = Buffer.from(await data.arrayBuffer());
    if (buf.length < 256) return null;
    return { buffer: buf, contentType: 'audio/mpeg', engine: 'supabase-cache' };
  } catch {
    return null;
  }
}

function saveSupabaseAudioCacheAsync(storagePath, buffer, contentType = 'audio/mpeg') {
  if (!isSupabaseConfigured || !supabase || !buffer || buffer.length < 256) return;
  supabase.storage
    .from(TTS_BUCKET)
    .upload(storagePath, buffer, { contentType, cacheControl: '31536000', upsert: true })
    .catch(() => {});
}

async function synthesizeEdgeOnce({ cleanText, voiceName, baseRate = 0.94 }) {
  const tts = new MsEdgeTTS({ connectionTimeoutMs: 7000, synthesisTimeoutMs: 12000 });
  try {
    await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(cleanText, { rate: baseRate });
    const chunks = [];
    await new Promise((resolve, reject) => {
      audioStream.on('data', (chunk) => chunks.push(chunk));
      audioStream.on('end', resolve);
      audioStream.on('close', resolve);
      audioStream.on('error', reject);
    });
    const mp3Buf = Buffer.concat(chunks);
    if (mp3Buf.length < 256) {
      throw new Error('Edge TTS returned empty MP3 stream');
    }
    return mp3Buf;
  } finally {
    try {
      tts.close();
    } catch {
      // Ignore WebSocket cleanup error
    }
  }
}

export async function synthesizeEdgeNeuralMp3(text, { lang = 'en-GB' } = {}) {
  const cleanText = normalizeSpeechForTts(text);
  if (!cleanText) throw new Error('Text is empty');

  const hasArabic = /[\u0600-\u06FF]/.test(cleanText) || String(lang).toLowerCase().startsWith('ar');
  const voiceName = hasArabic ? 'ar-SA-ZariyahNeural' : 'en-GB-SoniaNeural';
  const langKey = hasArabic ? 'ar' : 'en';
  const hash = crypto.createHash('sha1').update(`${VOICE_VERSION}|${langKey}|${cleanText}`).digest('hex');
  const memKey = `edge|${langKey}|${hash}`;
  if (audioCache.has(memKey)) return audioCache.get(memKey);

  // Deduplicate simultaneous identical phrase synthesis on same server instance
  if (pendingSynthMap.has(memKey)) {
    return pendingSynthMap.get(memKey);
  }

  const job = (async () => {
    const storagePath = `tts-cache/${VOICE_VERSION}/${langKey}/${hash}.mp3`;
    const cachedCloud = await readSupabaseAudioCache(storagePath);
    if (cachedCloud) {
      setCache(memKey, cachedCloud);
      return cachedCloud;
    }

    let mp3Buf = null;
    let lastErr = null;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        mp3Buf = await synthesizeEdgeOnce({ cleanText, voiceName, baseRate: 0.94 });
        break;
      } catch (err) {
        lastErr = err;
      }
    }

    if (!mp3Buf) {
      throw lastErr || new Error('Edge Neural synthesis failed');
    }

    const entry = { buffer: mp3Buf, contentType: 'audio/mpeg', engine: 'edge-neural' };
    setCache(memKey, entry);
    saveSupabaseAudioCacheAsync(storagePath, mp3Buf, 'audio/mpeg');
    return entry;
  })();

  pendingSynthMap.set(memKey, job);
  try {
    return await job;
  } finally {
    pendingSynthMap.delete(memKey);
  }
}

export async function synthesizeGeminiFreeTtsWav(text, { apiKey, lang = 'en-GB' } = {}) {
  const cleanText = normalizeSpeechForTts(text);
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

  const entry = { buffer: wavBuf, contentType: 'audio/wav', engine: 'gemini' };
  setCache(cacheKey, entry);
  return entry;
}

export async function synthesizeElevenLabsMp3(text, { apiKey } = {}) {
  const cleanText = normalizeSpeechForTts(text);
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
  const entry = { buffer: mp3Buf, contentType: 'audio/mpeg', engine: 'elevenlabs' };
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
