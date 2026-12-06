import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  Headphones,
  BookOpen,
  Mic,
  MicOff,
  Pencil,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  FileText,
  ExternalLink
} from 'lucide-react';
import { SpringCard, SpringButton, SpringProgressBar, SpringCelebrationBurst } from './SpringPrimitives';
import { api, gradeLabel } from '../lib/api';
import { speakText, stopSpeaking, playChime } from '../lib/speech';

export function EnglishStudioTab({
  curriculum,
  activeGrade,
  initialSubTab = 'listening',
  arabicHints,
  audioEnabled,
  onSubTabChange,
  onAwardSaved
}) {
  const eng = curriculum?.english;
  const uploadedResources = curriculum?.uploadedResources || [];
  const uploadedEnglishItems = curriculum?.uploadedEnglishItems || [];

  const [subTab, setSubTab] = useState(initialSubTab);
  const [burstKey, setBurstKey] = useState(0);

  // Listening state
  const [showScript, setShowScript] = useState(false);
  const [listenPicked, setListenPicked] = useState('');

  // Reading state
  const [readPicked, setReadPicked] = useState('');

  // Speaking Microphone state
  const [isRecording, setIsRecording] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [speechError, setSpeechError] = useState('');
  const [speakingCompleted, setSpeakingCompleted] = useState(false);
  const recognitionRef = useRef(null);

  // Writing / Spelling state
  const targetWord = eng?.spellingWord?.word || 'FORT';
  const [placedLetters, setPlacedLetters] = useState([]);
  const [spellingSolved, setSpellingSolved] = useState(false);
  const [essay, setEssay] = useState('');
  const [writingSaved, setWritingSaved] = useState(false);

  // Custom teacher L-R-S-W checks
  const [customAnswers, setCustomAnswers] = useState({});

  const scrambled = [...targetWord].reverse();

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    setListenPicked('');
    setReadPicked('');
    setShowScript(false);
    setSpokenTranscript('');
    setSpeechError('');
    setSpeakingCompleted(false);
    setPlacedLetters([]);
    setSpellingSolved(false);
    setEssay('');
    setWritingSaved(false);
    setCustomAnswers({});
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore cleanup stop errors
      }
      setIsRecording(false);
    }
  }, [activeGrade]);

  if (!eng) return null;

  const handleSelectMode = (mode) => {
    setSubTab(mode);
    if (onSubTabChange) onSubTabChange(mode);
  };

  const handleListeningAnswer = async (choice) => {
    setListenPicked(choice);
    if (choice === eng.listeningAnswer) {
      playChime('star', audioEnabled);
      setBurstKey((k) => k + 1);
      const res = await api.awardStar({ stars: 2, activityKey: `eng-listen-g${activeGrade}` });
      onAwardSaved(res.state);
    } else {
      playChime('error', audioEnabled);
    }
  };

  const handleReadingAnswer = async (choice) => {
    setReadPicked(choice);
    if (choice === eng.readingAnswer) {
      playChime('star', audioEnabled);
      setBurstKey((k) => k + 1);
      const res = await api.awardStar({ stars: 2, activityKey: `eng-read-g${activeGrade}` });
      onAwardSaved(res.state);
    } else {
      playChime('error', audioEnabled);
    }
  };

  const computeMatchPercent = (target, spoken) => {
    const clean = (s) =>
      String(s || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(Boolean);
    const targetWords = clean(target);
    const spokenSet = new Set(clean(spoken));
    if (!targetWords.length || !spokenSet.size) return 0;
    const hits = targetWords.filter((w) => spokenSet.has(w)).length;
    return Math.min(100, Math.round((hits / targetWords.length) * 100));
  };

  const speakTargetPhrase = eng.speakingTarget || eng.sentences?.[0] || 'I enjoy learning with Cambridge.';
  const speechScore = computeMatchPercent(speakTargetPhrase, spokenTranscript);

  const handleStartSpeechMic = () => {
    stopSpeaking();
    setSpeechError('');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeechError('Voice recognition is unavailable in this browser. Practice aloud and tap Confirm Below!');
      return;
    }

    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      recognitionRef.current = rec;

      rec.onstart = () => setIsRecording(true);
      rec.onresult = async (event) => {
        const transcript = Array.from(event.results)
          .map((r) => r[0].transcript)
          .join(' ');
        setSpokenTranscript(transcript);
        if (event.results[0]?.isFinal && computeMatchPercent(speakTargetPhrase, transcript) >= 50) {
          await handleCompleteSpeaking();
        }
      };
      rec.onerror = (ev) => {
        setIsRecording(false);
        setSpeechError(
          ev.error === 'not-allowed'
            ? 'Microphone permission declined. Allow mic access or practice aloud & click Complete!'
            : 'Speak clearly near the mic or tap Complete Speaking Check below.'
        );
      };
      rec.onend = () => setIsRecording(false);
      rec.start();
    } catch {
      setIsRecording(false);
      setSpeechError('Microphone initialization error. Use the Complete Speaking Check button below!');
    }
  };

  const handleCompleteSpeaking = async () => {
    playChime('star', audioEnabled);
    setSpeakingCompleted(true);
    setBurstKey((k) => k + 1);
    const res = await api.awardStar({ stars: 2, activityKey: `eng-speak-g${activeGrade}` });
    onAwardSaved(res.state);
  };

  const handlePickTile = async (letter, idx) => {
    if (spellingSolved || placedLetters.some((x) => x.idx === idx)) return;
    const next = [...placedLetters, { letter, idx }];
    setPlacedLetters(next);
    if (next.length === targetWord.length) {
      const built = next.map((x) => x.letter).join('');
      if (built === targetWord) {
        playChime('star', audioEnabled);
        setSpellingSolved(true);
        setBurstKey((k) => k + 1);
        const res = await api.awardStar({ stars: 2, activityKey: `eng-spell-g${activeGrade}` });
        onAwardSaved(res.state);
      } else {
        playChime('error', audioEnabled);
      }
    }
  };

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;

  const handleCheckWriting = async () => {
    if (wordCount < 4) return;
    playChime('star', audioEnabled);
    setWritingSaved(true);
    setBurstKey((k) => k + 1);
    const res = await api.awardStar({ stars: 2, activityKey: `eng-write-g${activeGrade}` });
    onAwardSaved(res.state);
  };

  const modeResources = uploadedResources.filter(
    (r) => r.target_tab === subTab || r.target_tab === 'english' || r.target_tab === 'worksheets'
  );
  const modeCustomItems = uploadedEnglishItems.filter((item) => item.mode === subTab);

  return (
    <div className="space-y-5">
      <SpringCelebrationBurst triggerKey={burstKey} />

      {/* Explicit 4 Core Skills L·R·S·W Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { id: 'listening', icon: Headphones, title: 'Listening', desc: 'Hear & answer audio', bg: 'bg-[#0d7377]' },
          { id: 'reading', icon: BookOpen, title: 'Reading', desc: 'Stories & comprehension', bg: 'bg-[#132645]' },
          { id: 'speaking', icon: Mic, title: 'Speaking', desc: 'Live microphone coach', bg: 'bg-[#b8862b]' },
          { id: 'writing', icon: Pencil, title: 'Writing', desc: 'Word tiles & sentences', bg: 'bg-[#8f1d21]' }
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <SpringCard
              key={t.id}
              onClick={() => handleSelectMode(t.id)}
              className={`cursor-pointer rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 transition ${
                active ? `${t.bg} text-white shadow-lg` : 'card-elevated hover:border-[#0d7377]'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-extrabold truncate">{t.title}</p>
                <p className={`text-[11px] truncate ${active ? 'text-white/85' : 'text-[var(--muted)]'}`}>{t.desc}</p>
              </div>
            </SpringCard>
          );
        })}
      </div>

      {/* Sub-Tab 1: Listening */}
      {subTab === 'listening' && (
        <div className="grid gap-5 md:grid-cols-2">
          <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 text-center space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <span className="rounded-full bg-teal-50 dark:bg-teal-900/40 px-3 py-1 text-xs font-extrabold text-[#0d7377] dark:text-teal-200">
                🎧 {eng.stage}
              </span>
              <button
                type="button"
                onClick={() => setShowScript((s) => !s)}
                className="rounded-lg border border-[var(--border)] px-3 py-1 text-xs font-bold"
              >
                {showScript ? 'Hide Script' : 'Show Script'}
              </button>
            </div>
            <div className="text-5xl py-1">🎧</div>
            <h3 className="font-serif-display text-xl font-bold">Listen &amp; Understand</h3>
            <div className="flex flex-wrap justify-center gap-2.5">
              <SpringButton
                onClick={() => speakText(eng.listeningPrompt, { rate: 1.0, enabled: audioEnabled })}
                className="rounded-xl bg-[#0d7377] px-5 py-2.5 text-sm font-extrabold text-white flex items-center gap-2"
              >
                <Volume2 className="h-4 w-4" /> Play Audio
              </SpringButton>
              <SpringButton
                onClick={() => speakText(eng.listeningPrompt, { rate: 0.72, enabled: audioEnabled })}
                className="rounded-xl bg-amber-100 dark:bg-amber-900/40 px-4 py-2.5 text-sm font-extrabold text-amber-800 dark:text-amber-200"
              >
                🐢 0.75× Slow
              </SpringButton>
            </div>
            {showScript && (
              <p className="rounded-2xl bg-[var(--surface-soft)] border border-[var(--border)] p-3.5 text-xs font-semibold italic">
                “{eng.listeningPrompt}”
              </p>
            )}
          </SpringCard>

          <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377]">Listening Check</p>
            <h4 className="font-serif-display text-lg sm:text-xl font-bold">{eng.listeningQuestion}</h4>
            <div className="space-y-2.5">
              {eng.listeningChoices.map((c, idx) => {
                const picked = listenPicked === c;
                const right = c === eng.listeningAnswer;
                return (
                  <SpringButton
                    key={c}
                    onClick={() => handleListeningAnswer(c)}
                    className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold flex items-center gap-3 ${
                      picked && right
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : picked && !right
                        ? 'border-rose-400 bg-rose-50 text-rose-700'
                        : 'border-[var(--border)] bg-[var(--surface-soft)]'
                    }`}
                  >
                    <span className="rounded bg-black/10 px-2 py-0.5 text-xs font-extrabold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{c}</span>
                  </SpringButton>
                );
              })}
            </div>
          </SpringCard>
        </div>
      )}

      {/* Sub-Tab 2: Reading */}
      {subTab === 'reading' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <SpringCard hoverLift={false} className="lg:col-span-7 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0d7377]">{eng.stage}</p>
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold">{eng.passageTitle}</h3>
              </div>
              <div className="flex gap-2">
                <SpringButton
                  onClick={() => speakText(eng.sentences.join(' '), { rate: 1.0, enabled: audioEnabled })}
                  className="rounded-xl bg-[#132645] px-4 py-2 text-xs font-bold text-white flex items-center gap-1.5"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Read Aloud
                </SpringButton>
                <SpringButton
                  onClick={() => speakText(eng.sentences.join(' '), { rate: 0.72, enabled: audioEnabled })}
                  className="rounded-xl bg-amber-100 dark:bg-amber-900/40 px-3 py-2 text-xs font-bold text-amber-800 dark:text-amber-200"
                >
                  🐢 Slow
                </SpringButton>
              </div>
            </div>

            <div className="space-y-3">
              {eng.sentences.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 sm:p-4"
                >
                  <p className="text-sm font-medium leading-relaxed">{s}</p>
                  <button
                    type="button"
                    onClick={() => speakText(s, { enabled: audioEnabled })}
                    className="shrink-0 rounded-xl bg-teal-100 dark:bg-teal-900/50 p-2 text-[#0d7377] dark:text-teal-300"
                    aria-label={`Read sentence ${i + 1}`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Reading Comprehension Check */}
            {eng.readingQuestion && (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#132645] dark:text-amber-300">
                  📖 Reading Check
                </p>
                <p className="text-sm font-bold">{eng.readingQuestion}</p>
                <div className="grid gap-2">
                  {(eng.readingChoices || []).map((c) => {
                    const picked = readPicked === c;
                    const right = c === eng.readingAnswer;
                    return (
                      <SpringButton
                        key={c}
                        onClick={() => handleReadingAnswer(c)}
                        className={`w-full rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-bold ${
                          picked && right
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : picked && !right
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : 'border-[var(--border)] bg-[var(--surface)]'
                        }`}
                      >
                        {c}
                      </SpringButton>
                    );
                  })}
                </div>
              </div>
            )}
          </SpringCard>

          <SpringCard hoverLift={false} className="lg:col-span-5 rounded-3xl card-elevated p-5 sm:p-6 space-y-3">
            <h4 className="font-serif-display text-lg font-bold">Key Cambridge Vocabulary</h4>
            <div className="space-y-2.5">
              {eng.vocab.map((v) => (
                <div
                  key={v.word}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#132645] dark:text-amber-300">{v.word}</span>
                    {arabicHints && (
                      <span dir="rtl" className="text-xs font-bold text-[#0d7377] dark:text-teal-300">
                        {v.arabic}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--muted)]">{v.def}</p>
                  <button
                    type="button"
                    onClick={() => speakText(`${v.word}. ${v.def}`, { enabled: audioEnabled })}
                    className="text-[11px] font-bold text-[#0d7377] hover:underline"
                  >
                    🔊 Pronounce
                  </button>
                </div>
              ))}
            </div>
          </SpringCard>
        </div>
      )}

      {/* Sub-Tab 3: Speaking (Live Microphone Coach!) */}
      {subTab === 'speaking' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <SpringCard hoverLift={false} className="lg:col-span-7 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-amber-50 dark:bg-amber-900/40 px-3 py-1 text-xs font-extrabold text-[#b8862b] dark:text-amber-300">
                🎤 Speaking &amp; Oracy Coach • {gradeLabel(activeGrade)}
              </span>
              <SpringButton
                onClick={() => speakText(speakTargetPhrase, { rate: 0.9, enabled: audioEnabled })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#132645] px-3.5 py-2 text-xs font-bold text-white"
              >
                <Volume2 className="h-3.5 w-3.5" /> Hear Model Voice
              </SpringButton>
            </div>

            <div className="rounded-2xl border-2 border-[#b8862b]/40 bg-amber-50/50 dark:bg-amber-950/20 p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Read Aloud Sentence:</p>
              <p className="font-serif-display text-lg sm:text-xl font-bold leading-relaxed">“{speakTargetPhrase}”</p>
              <p className="text-xs text-[var(--muted)]">{eng.speakingPrompt}</p>
              {arabicHints && eng.speakingArabic && (
                <p dir="rtl" className="text-xs font-bold text-[#0d7377] dark:text-teal-300">
                  {eng.speakingArabic}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <SpringButton
                onClick={handleStartSpeechMic}
                className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold text-white shadow-md ${
                  isRecording ? 'bg-rose-600 animate-pulse' : 'bg-[#0d7377] hover:bg-[#0b5c60]'
                }`}
              >
                {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                <span>{isRecording ? 'Listening Now... Tap to Stop' : 'Start Microphone Coach'}</span>
              </SpringButton>

              <SpringButton
                onClick={handleCompleteSpeaking}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#b8862b] bg-amber-50 dark:bg-amber-900/30 px-4 py-3 text-xs font-extrabold text-[#b8862b] dark:text-amber-200"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>I Read Aloud with Confidence! (+2 ⭐)</span>
              </SpringButton>
            </div>

            {speechError && (
              <p className="rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-300 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200">
                {speechError}
              </p>
            )}
          </SpringCard>

          <SpringCard hoverLift={false} className="lg:col-span-5 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <h4 className="font-serif-display text-lg font-bold">Live Pronunciation Feedback</h4>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 min-h-[110px]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-1">
                What the Microphone Heard:
              </p>
              <p className="text-sm font-semibold">
                {spokenTranscript ? `“${spokenTranscript}”` : 'Tap Start Microphone Coach and speak naturally...'}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-extrabold">
                <span>Word Match Score</span>
                <span className="text-[#0d7377] dark:text-teal-300">{speechScore}%</span>
              </div>
              <SpringProgressBar percent={speechScore} barClass="bg-[#0d7377]" />
            </div>

            {speakingCompleted && (
              <p className="rounded-xl bg-emerald-100 dark:bg-emerald-900/40 px-4 py-2.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-200">
                🌟 Great fluency &amp; pronunciation! +2 Golden Stars saved to Live Supabase DB!
              </p>
            )}
          </SpringCard>
        </div>
      )}

      {/* Sub-Tab 4: Word Tiles & Writing */}
      {subTab === 'writing' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <SpringCard hoverLift={false} className="lg:col-span-6 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{eng.spellingWord.emoji}</span>
                <div>
                  <p className="text-xs font-extrabold uppercase text-[#b8862b]">Word Builder Tiles</p>
                  <p className="text-sm font-bold">{eng.spellingWord.clue}</p>
                  {arabicHints && (
                    <p dir="rtl" className="text-xs font-bold text-[#0d7377]">{eng.spellingWord.arabic}</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPlacedLetters([]);
                  setSpellingSolved(false);
                }}
                className="rounded-xl border border-[var(--border)] p-2 hover:bg-[var(--surface-soft)]"
                aria-label="Reset tiles"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 min-h-[54px] rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--surface-soft)] p-3 items-center justify-center">
              {placedLetters.length === 0 ? (
                <span className="text-xs font-semibold text-[var(--muted)]">Tap letters below to spell the word</span>
              ) : (
                placedLetters.map((item, idx) => (
                  <span key={idx} className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#132645] text-base font-extrabold text-white">
                    {item.letter}
                  </span>
                ))
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {scrambled.map((ch, idx) => {
                const used = placedLetters.some((x) => x.idx === idx);
                return (
                  <SpringButton
                    key={`${ch}-${idx}`}
                    disabled={used}
                    onClick={() => handlePickTile(ch, idx)}
                    className={`h-11 w-11 rounded-xl border-2 text-base font-extrabold ${
                      used
                        ? 'opacity-30 border-slate-200'
                        : 'border-[#b8862b] bg-amber-50 dark:bg-amber-900/30 text-[#132645] dark:text-amber-200 shadow-sm'
                    }`}
                  >
                    {ch}
                  </SpringButton>
                );
              })}
            </div>

            {spellingSolved && (
              <p className="rounded-xl bg-emerald-100 dark:bg-emerald-900/40 px-4 py-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-200 text-center">
                ✓ Well spelled! {targetWord} (+2 ⭐ earned!)
              </p>
            )}
          </SpringCard>

          <SpringCard hoverLift={false} className="lg:col-span-6 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <h3 className="font-serif-display text-lg sm:text-xl font-bold">Guided Writing Studio</h3>
            <p className="text-xs font-semibold text-[var(--muted)]">{eng.writingPrompt}</p>
            <div className="flex flex-wrap gap-1.5">
              {eng.writingKeywords.map((kw) => {
                const used = essay.toLowerCase().includes(kw.toLowerCase());
                return (
                  <span
                    key={kw}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      used
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[var(--surface-soft)] border border-[var(--border)] text-[var(--muted)]'
                    }`}
                  >
                    {used ? '✓ ' : ''}
                    {kw}
                  </span>
                );
              })}
            </div>

            <textarea
              id="english-writing-box"
              name="englishWriting"
              rows={4}
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder="Write your clear Cambridge sentence or paragraph here..."
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 text-sm outline-none focus:border-[#0d7377]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--muted)]">{wordCount} words written</span>
              <SpringButton
                disabled={wordCount < 4}
                onClick={handleCheckWriting}
                className="rounded-xl bg-[#8f1d21] px-5 py-2.5 text-xs font-extrabold text-white disabled:opacity-40 flex items-center gap-1.5"
              >
                <CheckCircle2 className="h-4 w-4" /> Submit Writing (+2 ⭐)
              </SpringButton>
            </div>
            {writingSaved && (
              <p className="text-xs font-extrabold text-emerald-600">✓ Writing submitted to live Supabase DB! Great job!</p>
            )}
          </SpringCard>
        </div>
      )}

      {/* Teacher Uploaded Custom L-R-S-W Activities & Live Storage Media for this Sub-Tab */}
      {(modeCustomItems.length > 0 || modeResources.length > 0) && (
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 space-y-4 border-l-4 border-l-[#0d7377]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif-display text-lg font-bold flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#b8862b]" /> Teacher Uploaded {subTab.toUpperCase()} Lessons (Live Supabase)
            </h3>
            <span className="rounded-full bg-teal-50 dark:bg-teal-900/40 px-3 py-1 text-[11px] font-bold text-[#0d7377]">
              {gradeLabel(activeGrade)}
            </span>
          </div>

          {modeCustomItems.map((item) => (
            <div key={item.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-extrabold text-[#0d7377] uppercase">{item.cambridge_code || 'IPS Upload'}</span>
                  <h4 className="font-bold text-base">{item.title}</h4>
                </div>
                <SpringButton
                  onClick={() => speakText(item.content_text, { enabled: audioEnabled })}
                  className="rounded-xl bg-[#132645] px-3 py-1.5 text-xs font-bold text-white flex items-center gap-1.5"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Listen
                </SpringButton>
              </div>
              <p className="text-sm leading-relaxed">{item.content_text}</p>
              {arabicHints && item.arabic_hint && (
                <p dir="rtl" className="text-xs font-bold text-[#0d7377]">{item.arabic_hint}</p>
              )}
              {item.question && Array.isArray(item.choices_json) && item.choices_json.length > 0 && (
                <div className="pt-2 space-y-2">
                  <p className="text-xs font-extrabold">{item.question}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.choices_json.map((ch) => {
                      const picked = customAnswers[item.id] === ch;
                      const right = ch === item.answer;
                      return (
                        <button
                          key={ch}
                          type="button"
                          onClick={async () => {
                            setCustomAnswers((p) => ({ ...p, [item.id]: ch }));
                            if (right) {
                              playChime('star', audioEnabled);
                              setBurstKey((k) => k + 1);
                              const res = await api.awardStar({ stars: 2, activityKey: `cust-eng-${item.id}` });
                              onAwardSaved(res.state);
                            } else {
                              playChime('error', audioEnabled);
                            }
                          }}
                          className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                            picked && right
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : picked && !right
                              ? 'border-rose-400 bg-rose-50 text-rose-700'
                              : 'border-[var(--border)] bg-[var(--surface)]'
                          }`}
                        >
                          {ch}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}

          {modeResources.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {modeResources.map((res) => (
                <div key={res.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold uppercase text-[#0d7377]">{res.resource_type}</p>
                      <p className="text-sm font-bold truncate">{res.title}</p>
                    </div>
                    <a
                      href={res.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded-lg bg-[#132645] px-2.5 py-1.5 text-[11px] font-bold text-white inline-flex items-center gap-1"
                    >
                      <FileText className="h-3 w-3" /> Open <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  {res.resource_type === 'audio' && <audio controls src={res.file_url} className="w-full h-9" />}
                  {res.resource_type === 'image' && (
                    <img src={res.file_url} alt={res.title} className="w-full max-h-40 object-cover rounded-xl" />
                  )}
                  {res.description && <p className="text-xs text-[var(--muted)]">{res.description}</p>}
                </div>
              ))}
            </div>
          )}
        </SpringCard>
      )}
    </div>
  );
}
