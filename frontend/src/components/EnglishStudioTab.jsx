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
import {
  SpringCard,
  SpringButton,
  SpringProgressBar,
  SpringCelebrationBurst,
  SpringSlideQuestion,
  SpringChoiceButton,
  SpringRecordingPulse
} from './SpringPrimitives';
import { api } from '../lib/api';
import { useI18n } from '../lib/i18n';
import { speakText, stopSpeaking, playChime, prefetchSpeech } from '../lib/speech';
import { resolveResourceMediaType, getYouTubeEmbedUrl } from '../lib/mediaUtils';

export function EnglishStudioTab({
  curriculum,
  activeGrade,
  initialSubTab = 'listening',
  arabicHints,
  audioEnabled,
  onSubTabChange,
  onAwardSaved
}) {
  const { isAr, t, tGrade } = useI18n();
  const eng = curriculum?.english;
  const uploadedResources = curriculum?.uploadedResources || [];
  const uploadedEnglishItems = curriculum?.uploadedEnglishItems || [];

  const [subTab, setSubTab] = useState(initialSubTab);
  const [lessonIdx, setLessonIdx] = useState(0);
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

  // Build 10-lesson lists cleanly per sub-tab
  const listeningList = eng?.listeningItems?.length
    ? eng.listeningItems
    : [{ title: 'Lesson 1', prompt: eng?.listeningPrompt, q: eng?.listeningQuestion, choices: eng?.listeningChoices || [], answer: eng?.listeningAnswer }];
  const readingList = eng?.readingItems?.length
    ? eng.readingItems
    : [{ title: eng?.passageTitle, sentences: eng?.sentences || [], q: eng?.readingQuestion, choices: eng?.readingChoices || [], answer: eng?.readingAnswer, vocab: eng?.vocab || [] }];
  const speakingList = eng?.speakingItems?.length
    ? eng.speakingItems
    : [{ target: eng?.speakingTarget, prompt: eng?.speakingPrompt, arabic: eng?.speakingArabic }];
  const writingList = eng?.writingItems?.length
    ? eng.writingItems
    : [{ ...(eng?.spellingWord || { word: 'CAT', clue: 'Cute pet', arabic: 'قطة', emoji: '🐱' }), writingPrompt: eng?.writingPrompt, writingKeywords: eng?.writingKeywords || [] }];

  const activeListen = listeningList[lessonIdx % listeningList.length] || listeningList[0];
  const activeRead = readingList[lessonIdx % readingList.length] || readingList[0];
  const activeSpeak = speakingList[lessonIdx % speakingList.length] || speakingList[0];
  const activeWrite = writingList[lessonIdx % writingList.length] || writingList[0];
  const activeCount =
    subTab === 'listening'
      ? listeningList.length
      : subTab === 'reading'
      ? readingList.length
      : subTab === 'speaking'
      ? speakingList.length
      : writingList.length;

  // Writing / Spelling state
  const targetWord = activeWrite?.word || 'CAT';
  const [placedLetters, setPlacedLetters] = useState([]);
  const [spellingSolved, setSpellingSolved] = useState(false);
  const [essay, setEssay] = useState('');
  const [writingSaved, setWritingSaved] = useState(false);

  // Custom teacher L-R-S-W checks
  const [customAnswers, setCustomAnswers] = useState({});

  const scrambled = [...targetWord].reverse();

  useEffect(() => {
    setSubTab(initialSubTab);
    setLessonIdx(0);
  }, [initialSubTab]);

  useEffect(() => {
    setLessonIdx(0);
    setCustomAnswers({});
  }, [activeGrade]);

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
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore cleanup stop errors
      }
      setIsRecording(false);
    }
  }, [activeGrade, lessonIdx, subTab]);

  useEffect(() => {
    if (!audioEnabled || !eng) return;
    const warmList =
      subTab === 'listening'
        ? [activeListen?.prompt]
        : subTab === 'reading'
        ? [(activeRead?.sentences || []).join(' '), ...(activeRead?.sentences || []).slice(0, 2)]
        : subTab === 'speaking'
        ? [activeSpeak?.target]
        : [];
    prefetchSpeech(warmList.filter(Boolean), 'en-GB');
  }, [audioEnabled, eng, subTab, activeListen, activeRead, activeSpeak]);

  if (!eng) return null;

  const handleListeningAnswer = async (choice) => {
    setListenPicked(choice);
    if (choice === activeListen.answer) {
      playChime('star', audioEnabled);
      setBurstKey((k) => k + 1);
      try {
        const res = await api.awardStar({ stars: 2, activityKey: `eng-listen-g${activeGrade}-${lessonIdx}` });
        if (res?.state) onAwardSaved(res.state);
      } catch {
        // Offline safe
      }
    } else {
      playChime('error', audioEnabled);
    }
  };

  const handleReadingAnswer = async (choice) => {
    setReadPicked(choice);
    if (choice === activeRead.answer) {
      playChime('star', audioEnabled);
      setBurstKey((k) => k + 1);
      try {
        const res = await api.awardStar({ stars: 2, activityKey: `eng-read-g${activeGrade}-${lessonIdx}` });
        if (res?.state) onAwardSaved(res.state);
      } catch {
        // Offline safe
      }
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

  const speakTargetPhrase = activeSpeak?.target || 'Hello red sun.';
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
        const minPassScore = activeGrade <= 0 ? 25 : 50;
        if (event.results[0]?.isFinal && computeMatchPercent(speakTargetPhrase, transcript) >= minPassScore) {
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
    try {
      const res = await api.awardStar({ stars: 2, activityKey: `eng-speak-g${activeGrade}` });
      if (res?.state) onAwardSaved(res.state);
    } catch {
      // Offline safe
    }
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
        try {
          const res = await api.awardStar({ stars: 2, activityKey: `eng-spell-g${activeGrade}` });
          if (res?.state) onAwardSaved(res.state);
        } catch {
          // Offline safe
        }
      } else {
        playChime('error', audioEnabled);
      }
    }
  };

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;

  const handleCheckWriting = async () => {
    if (wordCount < (activeGrade <= 0 ? 1 : 4)) return;
    playChime('star', audioEnabled);
    setWritingSaved(true);
    setBurstKey((k) => k + 1);
    try {
      const res = await api.awardStar({ stars: 2, activityKey: `eng-write-g${activeGrade}-${lessonIdx}` });
      if (res?.state) onAwardSaved(res.state);
    } catch {
      // Offline safe
    }
  };

  const modeResources = uploadedResources.filter(
    (r) => r.target_tab === subTab || r.target_tab === 'english' || r.target_tab === 'worksheets'
  );
  const modeCustomItems = uploadedEnglishItems.filter((item) => item.mode === subTab);

  return (
    <div className="space-y-5">
      <SpringCelebrationBurst triggerKey={burstKey} />

      {/* Clean Lesson Number Bar (1..10) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl card-elevated px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377]">
            {isAr ? `الدرس ${lessonIdx + 1} من ${activeCount}` : `Lesson ${lessonIdx + 1} of ${activeCount}`}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {Array.from({ length: activeCount }, (_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setLessonIdx(idx)}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold transition ${
                lessonIdx === idx
                  ? 'bg-[#132645] text-white shadow-sm'
                  : 'border border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-Tab 1: Listening */}
      {subTab === 'listening' && (
        <SpringSlideQuestion itemKey={`listen-${activeGrade}-${lessonIdx}`}>
        <div className="grid gap-5 md:grid-cols-2">
          <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 text-center space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <span className="rounded-full bg-teal-50 dark:bg-teal-900/40 px-3 py-1 text-xs font-extrabold text-[#0d7377] dark:text-teal-200">
                🎧 {activeListen.title || eng.stage}
              </span>
              <button
                type="button"
                onClick={() => setShowScript((s) => !s)}
                className="rounded-lg border border-[var(--border)] px-3 py-1 text-xs font-bold"
              >
                {showScript ? t('hideScript') : t('showScript')}
              </button>
            </div>
            <div className="text-5xl py-1">🎧</div>
            <h3 className="font-serif-display text-xl font-bold">{t('listenUnderstand')}</h3>
            <div className="flex flex-wrap justify-center gap-2.5">
              <SpringButton
                onClick={() => speakText(activeListen.prompt, { rate: activeGrade <= 0 ? 0.85 : 1.0, enabled: audioEnabled })}
                className="rounded-xl bg-[#0d7377] px-5 py-2.5 text-sm font-extrabold text-white flex items-center gap-2"
              >
                <Volume2 className="h-4 w-4" /> {t('playAudio')}
              </SpringButton>
              <SpringButton
                onClick={() => speakText(activeListen.prompt, { rate: 0.72, enabled: audioEnabled })}
                className="rounded-xl bg-amber-100 dark:bg-amber-900/40 px-4 py-2.5 text-sm font-extrabold text-amber-800 dark:text-amber-200"
              >
                🐢 {t('slowAudio')}
              </SpringButton>
            </div>
            {showScript && (
              <p dir="ltr" className="rounded-2xl bg-[var(--surface-soft)] border border-[var(--border)] p-3.5 text-xs font-semibold italic">
                “{activeListen.prompt}”
              </p>
            )}
          </SpringCard>

          <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377]">{t('listeningCheck')}</p>
            <h4 dir="ltr" className="font-serif-display text-lg sm:text-xl font-bold text-left">{activeListen.q}</h4>
            <div className="space-y-2.5" dir="ltr">
              {(activeListen.choices || []).map((c, idx) => {
                const picked = listenPicked === c;
                const right = c === activeListen.answer;
                return (
                  <SpringChoiceButton
                    key={c}
                    onClick={() => handleListeningAnswer(c)}
                    status={picked ? (right ? 'correct' : 'wrong') : 'idle'}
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
                  </SpringChoiceButton>
                );
              })}
            </div>
            {lessonIdx + 1 < listeningList.length && (
              <SpringButton
                onClick={() => setLessonIdx((i) => i + 1)}
                className="rounded-xl bg-[#132645] px-4 py-2 text-xs font-extrabold text-white"
              >
                {isAr ? 'الدرس التالي ←' : 'Next Lesson →'}
              </SpringButton>
            )}
          </SpringCard>
        </div>
        </SpringSlideQuestion>
      )}

      {/* Sub-Tab 2: Reading */}
      {subTab === 'reading' && (
        <SpringSlideQuestion itemKey={`read-${activeGrade}-${lessonIdx}`}>
        <div className="grid gap-5 lg:grid-cols-12">
          <SpringCard hoverLift={false} className="lg:col-span-7 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0d7377]">{tGrade(activeGrade)}</p>
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold">{activeRead.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <SpringButton
                  onClick={() => speakText((activeRead.sentences || []).join(' '), { rate: activeGrade <= 0 ? 0.85 : 1.0, enabled: audioEnabled })}
                  className="rounded-xl bg-[#132645] px-4 py-2 text-xs font-bold text-white flex items-center gap-1.5"
                >
                  <Volume2 className="h-3.5 w-3.5" /> {t('readAloud')}
                </SpringButton>
                <SpringButton
                  onClick={() => speakText((activeRead.sentences || []).join(' '), { rate: 0.72, enabled: audioEnabled })}
                  className="rounded-xl bg-amber-100 dark:bg-amber-900/40 px-3 py-2 text-xs font-bold text-amber-800 dark:text-amber-200"
                >
                  🐢 {t('slowAudio')}
                </SpringButton>
              </div>
            </div>

            <div className="space-y-3" dir="ltr">
              {(activeRead.sentences || []).map((s, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 sm:p-4"
                >
                  <p className="text-sm font-medium leading-relaxed text-left">{s}</p>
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
            {activeRead.q && (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#132645] dark:text-amber-300">
                  📖 {t('readingCheck')}
                </p>
                <p dir="ltr" className="text-sm font-bold text-left">{activeRead.q}</p>
                <div className="grid gap-2" dir="ltr">
                  {(activeRead.choices || []).map((c) => {
                    const picked = readPicked === c;
                    const right = c === activeRead.answer;
                    return (
                      <SpringChoiceButton
                        key={c}
                        onClick={() => handleReadingAnswer(c)}
                        status={picked ? (right ? 'correct' : 'wrong') : 'idle'}
                        className={`w-full rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-bold ${
                          picked && right
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : picked && !right
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : 'border-[var(--border)] bg-[var(--surface)]'
                        }`}
                      >
                        {c}
                      </SpringChoiceButton>
                    );
                  })}
                </div>
              </div>
            )}
          </SpringCard>

          <SpringCard hoverLift={false} className="lg:col-span-5 rounded-3xl card-elevated p-5 sm:p-6 space-y-3">
            <h4 className="font-serif-display text-lg font-bold">{t('keyVocab')}</h4>
            <div className="space-y-2.5">
              {(activeRead.vocab || []).map((v) => (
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
                    {t('pronounce')}
                  </button>
                </div>
              ))}
            </div>
            {lessonIdx + 1 < readingList.length && (
              <SpringButton
                onClick={() => setLessonIdx((i) => i + 1)}
                className="w-full rounded-xl bg-[#132645] px-4 py-2.5 text-xs font-extrabold text-white"
              >
                {isAr ? 'القصة التالية ←' : 'Next Story →'}
              </SpringButton>
            )}
          </SpringCard>
        </div>
        </SpringSlideQuestion>
      )}

      {/* Sub-Tab 3: Speaking (Live Microphone Coach!) */}
      {subTab === 'speaking' && (
        <SpringSlideQuestion itemKey={`speak-${activeGrade}-${lessonIdx}`}>
        <div className="grid gap-5 lg:grid-cols-12">
          <SpringCard hoverLift={false} className="lg:col-span-7 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-amber-50 dark:bg-amber-900/40 px-3 py-1 text-xs font-extrabold text-[#b8862b] dark:text-amber-300">
                🎤 {t('tabSpeaking')} • {lessonIdx + 1}/{speakingList.length}
              </span>
              <SpringButton
                onClick={() => speakText(speakTargetPhrase, { rate: activeGrade <= 0 ? 0.8 : 0.9, enabled: audioEnabled })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#132645] px-3.5 py-2 text-xs font-bold text-white"
              >
                <Volume2 className="h-3.5 w-3.5" /> {t('hearModelVoice')}
              </SpringButton>
            </div>

            <div className="rounded-2xl border-2 border-[#b8862b]/40 bg-amber-50/50 dark:bg-amber-950/20 p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">{t('readAloud')}:</p>
              <p dir="ltr" className="font-serif-display text-lg sm:text-xl font-bold leading-relaxed text-left">“{speakTargetPhrase}”</p>
              <p dir="ltr" className="text-xs text-[var(--muted)] text-left">{activeSpeak.prompt}</p>
              {arabicHints && activeSpeak.arabic && (
                <p dir="rtl" className="text-xs font-bold text-[#0d7377] dark:text-teal-300">
                  {activeSpeak.arabic}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <SpringRecordingPulse active={isRecording}>
                <SpringButton
                  onClick={handleStartSpeechMic}
                  className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold text-white shadow-md ${
                    isRecording ? 'bg-rose-600' : 'bg-[#0d7377] hover:bg-[#0b5c60]'
                  }`}
                >
                  {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  <span>{isRecording ? t('stopMicCoach') : t('startMicCoach')}</span>
                </SpringButton>
              </SpringRecordingPulse>

              <SpringButton
                onClick={handleCompleteSpeaking}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#b8862b] bg-amber-50 dark:bg-amber-900/30 px-4 py-3 text-xs font-extrabold text-[#b8862b] dark:text-amber-200"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{t('confirmSpeakBtn')}</span>
              </SpringButton>
            </div>

            {speechError && (
              <p className="rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-300 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200">
                {speechError}
              </p>
            )}
          </SpringCard>

          <SpringCard hoverLift={false} className="lg:col-span-5 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <h4 className="font-serif-display text-lg font-bold">{t('livePronFeedback')}</h4>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 min-h-[110px]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-1">
                {isAr ? 'ما سمعه الميكروفون:' : 'What the Microphone Heard:'}
              </p>
              <p className="text-sm font-semibold">
                {spokenTranscript ? `“${spokenTranscript}”` : (isAr ? 'اضغط على تشغيل مدرب الميكروفون وتحدث بوضوح...' : 'Tap Start Microphone Coach and speak naturally...')}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-extrabold">
                <span>{t('wordMatchScore')}</span>
                <span className="text-[#0d7377] dark:text-teal-300">{speechScore}%</span>
              </div>
              <SpringProgressBar percent={speechScore} barClass="bg-[#0d7377]" />
            </div>

            {speakingCompleted && (
              <p className="rounded-xl bg-emerald-100 dark:bg-emerald-900/40 px-4 py-2.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-200">
                🌟 Great fluency &amp; pronunciation! +2 Golden Stars earned!
              </p>
            )}
          </SpringCard>
        </div>
        </SpringSlideQuestion>
      )}

      {/* Sub-Tab 4: Word Tiles & Writing */}
      {subTab === 'writing' && (
        <SpringSlideQuestion itemKey={`write-${activeGrade}-${lessonIdx}`}>
        <div className="grid gap-5 lg:grid-cols-12">
          <SpringCard hoverLift={false} className="lg:col-span-6 rounded-3xl card-elevated p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{activeWrite.emoji || '🐱'}</span>
                <div>
                  <p className="text-xs font-extrabold uppercase text-[#b8862b]">{t('wordBuilderTiles')}</p>
                  <p className="text-sm font-bold">{activeWrite.clue}</p>
                  {arabicHints && activeWrite.arabic && (
                    <p dir="rtl" className="text-xs font-bold text-[#0d7377]">{activeWrite.arabic}</p>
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
            <h3 className="font-serif-display text-lg sm:text-xl font-bold">{t('guidedWritingStudio')}</h3>
            <p className="text-xs font-semibold text-[var(--muted)]">{activeWrite.writingPrompt}</p>
            <div className="flex flex-wrap gap-2">
              {(activeWrite.writingKeywords || []).map((kw) => {
                const used = essay.toLowerCase().includes(kw.toLowerCase());
                return (
                  <button
                    type="button"
                    key={kw}
                    onClick={() => {
                      speakText(kw, { rate: 0.85, enabled: audioEnabled });
                      setEssay((prev) => (prev.trim() ? `${prev.trim()} ${kw}` : kw));
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
                      used
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-[var(--surface-soft)] border border-[var(--border)] text-[var(--ink)] hover:border-[#0d7377]'
                    }`}
                  >
                    {used ? '✓ ' : '+ '}
                    {kw}
                  </button>
                );
              })}
            </div>

            <textarea
              id="english-writing-box"
              name="englishWriting"
              rows={activeGrade <= 0 ? 3 : 4}
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder={
                activeGrade <= 0
                  ? 'Tap any word button above (like cat or sun) or type 1 short word...'
                  : 'Write your clear English sentence or paragraph here...'
              }
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 text-sm outline-none focus:border-[#0d7377]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--muted)]">
                {wordCount} {t('wordsWritten')}
                {activeGrade <= 0 ? ' (1+ word for KG 1!)' : ''}
              </span>
              <SpringButton
                disabled={wordCount < (activeGrade <= 0 ? 1 : 4)}
                onClick={handleCheckWriting}
                className="rounded-xl bg-[#8f1d21] px-5 py-2.5 text-xs font-extrabold text-white disabled:opacity-40 flex items-center gap-1.5"
              >
                <CheckCircle2 className="h-4 w-4" /> {t('submitWriting')}
              </SpringButton>
            </div>
            {writingSaved && (
              <p className="text-xs font-extrabold text-emerald-600">✓ Writing submitted! Great job!</p>
            )}
          </SpringCard>
        </div>
        </SpringSlideQuestion>
      )}

      {/* Teacher Uploaded Custom L-R-S-W Activities & Live Storage Media for this Sub-Tab */}
      {(modeCustomItems.length > 0 || modeResources.length > 0) && (
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6 space-y-4 border-l-4 border-l-[#0d7377]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif-display text-lg font-bold flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#b8862b]" /> Extra {subTab.toUpperCase()} Lessons
            </h3>
            <span className="rounded-full bg-teal-50 dark:bg-teal-900/40 px-3 py-1 text-[11px] font-bold text-[#0d7377]">
              {tGrade(activeGrade)}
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
              {modeResources.map((res) => {
                const mediaKind = resolveResourceMediaType(res);
                const ytEmbed = mediaKind === 'youtube' ? getYouTubeEmbedUrl(res.file_url) : null;
                return (
                  <div key={res.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold uppercase text-[#0d7377]">
                          {mediaKind === 'youtube' ? 'video' : mediaKind}
                        </p>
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
                    {mediaKind === 'video' && (
                      <video controls playsInline preload="metadata" src={res.file_url} className="w-full aspect-video rounded-xl bg-black shadow-sm" />
                    )}
                    {mediaKind === 'youtube' && ytEmbed && (
                      <iframe
                        src={ytEmbed}
                        title={res.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full aspect-video rounded-xl bg-black shadow-sm border-0"
                      />
                    )}
                    {mediaKind === 'audio' && <audio controls preload="metadata" src={res.file_url} className="w-full h-9" />}
                    {mediaKind === 'image' && (
                      <img src={res.file_url} alt={res.title} className="w-full max-h-40 object-cover rounded-xl" />
                    )}
                    {res.description && <p className="text-xs text-[var(--muted)]">{res.description}</p>}
                  </div>
                );
              })}
            </div>
          )}
        </SpringCard>
      )}
    </div>
  );
}
