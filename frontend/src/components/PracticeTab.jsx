import React, { useState, useEffect, useRef } from 'react';
import {
  Lightbulb,
  Film,
  Volume2,
  Pencil,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  HelpCircle,
  ChevronUp
} from 'lucide-react';
import {
  SpringCard,
  SpringButton,
  SpringMasteryRing,
  SpringNumber,
  SpringCelebrationBurst,
  SpringSlideQuestion,
  SpringChoiceButton
} from './SpringPrimitives';
import { MathVisuals } from './MathVisuals';
import { api } from '../lib/api';
import { useI18n } from '../lib/i18n';
import { speakText, playChime } from '../lib/speech';

export function PracticeTab({
  curriculum,
  selectedSkillId,
  skillProgress,
  audioEnabled,
  onSelectSkill,
  onPracticeSaved,
  onOpenVideosTab
}) {
  const { isAr, t, tGrade } = useI18n();
  const topics = curriculum?.topics || [];
  const allSkills = topics.flatMap((t) => t.skills);
  const activeSkill = allSkills.find((s) => s.id === selectedSkillId) || allSkills[0];

  const [bundle, setBundle] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState('');
  const [typedInput, setTypedInput] = useState('');
  const [showExample, setShowExample] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [feedback, setFeedback] = useState(null); // { isCorrect, explanation, userAnswer, expectedAnswer, delta }
  const [elapsedSec, setElapsedSec] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [showSmartScoreHelp, setShowSmartScoreHelp] = useState(false);

  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef(null);
  const pointerUsedRef = useRef(false);

  useEffect(() => {
    if (!activeSkill?.id) return;
    let cancelled = false;
    setFeedback(null);
    setSelectedChoice('');
    setTypedInput('');
    setQuestionIndex(0);
    setShowExample(false);

    api.getSkillQuestions(activeSkill.id, 14).then((data) => {
      if (!cancelled) setBundle(data);
    });
    return () => {
      cancelled = true;
    };
  }, [activeSkill?.id]);

  // Live practice timer (pauses when "Learn with an example" is open, matching IXL!)
  useEffect(() => {
    if (showExample || feedback) return;
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [showExample, feedback]);

  const currentQuestion = bundle?.questions?.[questionIndex];
  const progress = skillProgress?.[activeSkill?.id] || { smart_score: 0, questions_answered: 0 };

  const formatTimer = (sec) => {
    const hrs = String(Math.floor(sec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const secs = String(sec % 60).padStart(2, '0');
    return { hrs, mins, secs };
  };

  const timeParts = formatTimer(elapsedSec);

  const handleSubmitAnswer = async (e) => {
    if (e) e.preventDefault();
    if (!currentQuestion || feedback) return;

    const userAnswer = currentQuestion.type === 'input' ? typedInput.trim() : selectedChoice;
    if (!userAnswer) return;

    try {
      const res = await api.submitPractice({
        skillId: activeSkill.id,
        userAnswer,
        expectedAnswer: currentQuestion.answer,
        timeDeltaSec: 12
      });

      if (res.isCorrect) {
        playChime('success', audioEnabled);
        setBurstKey((k) => k + 1);
      } else {
        playChime('error', audioEnabled);
      }

      if (res.state) onPracticeSaved(res.state);
      setFeedback({
        isCorrect: res.isCorrect,
        explanation: currentQuestion.explanation,
        userAnswer,
        expectedAnswer: currentQuestion.answer,
        delta: res.delta,
        starsEarned: res.starsEarned
      });
    } catch {
      const isCorrect = String(userAnswer).trim().toLowerCase() === String(currentQuestion.answer).trim().toLowerCase();
      playChime(isCorrect ? 'success' : 'error', audioEnabled);
      setFeedback({
        isCorrect,
        explanation: currentQuestion.explanation,
        userAnswer,
        expectedAnswer: currentQuestion.answer,
        delta: isCorrect ? 10 : 0,
        starsEarned: isCorrect ? 1 : 0
      });
    }
  };

  const handleNextQuestion = async () => {
    setFeedback(null);
    setSelectedChoice('');
    setTypedInput('');
    const nextIdx = questionIndex + 1;
    if (bundle && nextIdx >= bundle.questions.length) {
      try {
        const more = await api.getNextQuestion(activeSkill.id, nextIdx);
        if (more?.question) {
          setBundle((prev) => ({ ...prev, questions: [...prev.questions, more.question] }));
        }
      } catch {
        // Loop cleanly over loaded questions if offline
        setQuestionIndex(0);
        return;
      }
    }
    setQuestionIndex(nextIdx);
  };

  // Prevent mobile page scrolling while tracing inside Word Pad
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!showScratchpad || !canvas) return;
    const blockScroll = (ev) => {
      if (ev.cancelable) ev.preventDefault();
    };
    canvas.addEventListener('touchstart', blockScroll, { passive: false });
    canvas.addEventListener('touchmove', blockScroll, { passive: false });
    return () => {
      canvas.removeEventListener('touchstart', blockScroll);
      canvas.removeEventListener('touchmove', blockScroll);
    };
  }, [showScratchpad, questionIndex, activeSkill?.id]);

  // Scratchpad drawing handlers (supports mobile touch, pointer, stylus, and mouse with accurate scaling)
  const getCanvasPoint = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const touch = e.touches?.[0] || e.changedTouches?.[0];
    const clientX = touch ? touch.clientX : e.clientX;
    const clientY = touch ? touch.clientY : e.clientY;
    if (typeof clientX !== 'number' || typeof clientY !== 'number') return null;
    return {
      x: ((clientX - rect.left) * canvas.width) / rect.width,
      y: ((clientY - rect.top) * canvas.height) / rect.height
    };
  };

  const getInkColor = () =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? '#2dd4bf'
      : '#0d7377';

  const startDraw = (e) => {
    if (e.pointerType === 'mouse' && e.button !== undefined && e.button !== 0) return;
    if (e.type.startsWith('pointer')) {
      pointerUsedRef.current = true;
    } else if (e.type.startsWith('touch') && pointerUsedRef.current) {
      return;
    }
    const canvas = canvasRef.current;
    const pt = getCanvasPoint(e);
    if (!canvas || !pt) return;
    if (e.pointerId != null && canvas.setPointerCapture) {
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore unsupported pointer capture
      }
    }
    const ctx = canvas.getContext('2d');
    const ink = getInkColor();
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 1.75, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    lastPtRef.current = pt;
    isDrawingRef.current = true;
  };

  const moveDraw = (e) => {
    if (e.type.startsWith('touch') && pointerUsedRef.current) return;
    if (!isDrawingRef.current || !canvasRef.current) return;
    const pt = getCanvasPoint(e);
    if (!pt) return;
    const ctx = canvasRef.current.getContext('2d');
    ctx.strokeStyle = getInkColor();
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (lastPtRef.current) {
      ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
    } else {
      ctx.moveTo(pt.x, pt.y);
    }
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPtRef.current = pt;
  };

  const endDraw = (e) => {
    const canvas = canvasRef.current;
    if (e?.pointerId != null && canvas?.hasPointerCapture?.(e.pointerId)) {
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
    isDrawingRef.current = false;
    lastPtRef.current = null;
  };

  const clearScratchpad = () => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    lastPtRef.current = null;
    isDrawingRef.current = false;
  };

  return (
    <div className="space-y-5">
      <SpringCelebrationBurst triggerKey={burstKey} />

      {/* Skill Quick Switcher Ribbon */}
      <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">
              {tGrade(curriculum?.grade)} • {t('tabPractice')}
            </p>
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--ink)]">
              {activeSkill?.code}: {activeSkill?.title}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {allSkills.map((sk) => {
              const active = sk.id === activeSkill?.id;
              const sc = skillProgress?.[sk.id]?.smart_score || 0;
              return (
                <button
                  key={sk.id}
                  type="button"
                  onClick={() => onSelectSkill(sk.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'border-[#0d7377] bg-[#0d7377] text-white shadow-sm'
                      : 'border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]'
                  }`}
                >
                  {sk.code} ({sc})
                </button>
              );
            })}
          </div>
        </div>
      </SpringCard>

      {/* Main IXL-style 2-Column Workspace: Question Area + Live SmartScore Panel */}
      <div className="grid gap-5 lg:grid-cols-12 items-start">
        <div className="lg:col-span-9 space-y-4">
          <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-7">
            {/* Top Helper Bar: Learn with an example OR Watch a video */}
            <div className="flex flex-wrap items-center justify-center gap-3 border-b border-[var(--border)] pb-4 mb-6">
              <SpringButton
                onClick={() => setShowExample((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-sky-50 dark:bg-sky-900/30 px-4 py-2 text-xs font-extrabold text-sky-700 dark:text-sky-200"
              >
                {showExample ? <ChevronUp className="h-4 w-4" /> : <Lightbulb className="h-4 w-4" />}
                <span>{showExample ? (isAr ? 'العودة للتدريب' : 'Back to practice') : t('learnWithExample')}</span>
              </SpringButton>
              <span className="text-xs font-bold text-[var(--muted)]">{isAr ? 'أو' : 'or'}</span>
              <SpringButton
                onClick={onOpenVideosTab}
                className="inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-50 dark:bg-teal-900/30 px-4 py-2 text-xs font-extrabold text-[#0d7377] dark:text-teal-200"
              >
                <Film className="h-4 w-4" />
                <span>{t('watchVideo')}</span>
              </SpringButton>
            </div>

            {/* LEARN WITH AN EXAMPLE VIEW (Exact IXL ribbon cards!) */}
            {showExample && activeSkill?.example ? (
              <div className="space-y-5">
                <h3 className="text-2xl font-extrabold text-lime-700 dark:text-lime-400">
                  {t('learnWithExample')}
                </h3>

                {/* Question Card with green vertical left ribbon */}
                <div className="flex overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)]">
                  <div className="flex w-9 shrink-0 items-center justify-center bg-lime-600 text-white">
                    <span className="-rotate-90 text-[11px] font-extrabold uppercase tracking-widest">
                      question
                    </span>
                  </div>
                  <div className="flex-1 p-5">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => speakText(activeSkill.example.prompt, { enabled: audioEnabled })}
                        className="rounded-lg bg-sky-500 p-1.5 text-white hover:bg-sky-600"
                        aria-label="Play example audio"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <p className="text-base font-extrabold" dir="ltr">{activeSkill.example.prompt}</p>
                    </div>
                    <div dir="ltr">
                      <MathVisuals visual={activeSkill.example.visual} />
                    </div>
                  </div>
                </div>

                {/* Solution Card with orange vertical left ribbon */}
                <div className="flex overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)]">
                  <div className="flex w-9 shrink-0 items-center justify-center bg-amber-500 text-white">
                    <span className="-rotate-90 text-[11px] font-extrabold uppercase tracking-widest">
                      solution
                    </span>
                  </div>
                  <div className="flex-1 p-5 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          speakText(activeSkill.example.solutionSteps.join('. '), { enabled: audioEnabled })
                        }
                        className="rounded-lg bg-sky-500 p-1.5 text-white hover:bg-sky-600"
                        aria-label="Play solution audio"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <span className="text-sm font-extrabold text-[var(--muted)]">Step-by-step Solution</span>
                    </div>
                    <ul className="space-y-1.5 pl-2">
                      {activeSkill.example.solutionSteps.map((step, i) => (
                        <li key={i} className="text-sm font-semibold">
                          <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[11px] font-bold text-white">
                            {i + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 inline-block rounded-xl bg-emerald-100 dark:bg-emerald-900/40 px-4 py-2 text-sm font-extrabold text-emerald-800 dark:text-emerald-200">
                      Final Answer: {activeSkill.example.answer}
                    </div>
                  </div>
                </div>
              </div>
            ) : currentQuestion ? (
              /* ACTIVE PRACTICE QUESTION VIEW */
              <SpringSlideQuestion itemKey={`${activeSkill?.id}-${questionIndex}`}>
              <form onSubmit={handleSubmitAnswer} className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => speakText(currentQuestion.prompt, { enabled: audioEnabled })}
                      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white shadow hover:bg-sky-600"
                      aria-label="Play question audio"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                        {isAr ? `السؤال ${questionIndex + 1}` : `Question ${questionIndex + 1}`}
                      </p>
                      <h3 className="mt-0.5 text-lg sm:text-xl font-extrabold leading-snug" dir="ltr">
                        {currentQuestion.prompt}
                      </h3>
                    </div>
                  </div>

                  <SpringButton
                    onClick={() => setShowScratchpad((s) => !s)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                      showScratchpad
                        ? 'border-sky-500 bg-sky-500 text-white'
                        : 'border-[var(--border)] text-sky-600 dark:text-sky-300'
                    }`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>{isAr ? 'لوح الكلمات' : 'Word Pad'}</span>
                  </SpringButton>
                </div>

                {/* Visual Diagram */}
                <div dir="ltr">
                  <MathVisuals visual={currentQuestion.visual} />
                </div>

                {/* Interactive Letter & Word Pad */}
                {showScratchpad && (
                  <div className="rounded-2xl border-2 border-dashed border-sky-400 bg-sky-50/50 dark:bg-slate-900/60 p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-sky-700 dark:text-sky-300">
                        ✏️ Letter &amp; Word Pad (Trace with mouse or finger)
                      </span>
                      <button
                        type="button"
                        onClick={clearScratchpad}
                        className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-800 px-2.5 py-1 text-xs font-bold border border-[var(--border)]"
                      >
                        <RotateCcw className="h-3 w-3" /> Clear
                      </button>
                    </div>
                    <canvas
                      ref={canvasRef}
                      role="img"
                      aria-label="Letter and word tracing pad"
                      width={580}
                      height={150}
                      onPointerDown={startDraw}
                      onPointerMove={moveDraw}
                      onPointerUp={endDraw}
                      onPointerCancel={endDraw}
                      onTouchStart={startDraw}
                      onTouchMove={moveDraw}
                      onTouchEnd={endDraw}
                      onTouchCancel={endDraw}
                      style={{ touchAction: 'none' }}
                      className="w-full h-36 touch-none select-none rounded-xl bg-white dark:bg-slate-800 border border-[var(--border)] cursor-crosshair"
                    />
                  </div>
                )}

                {/* Answer Input Area */}
                {currentQuestion.type === 'input' ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      id="practice-answer-input"
                      name="practiceAnswer"
                      type="text"
                      value={typedInput}
                      disabled={Boolean(feedback)}
                      onChange={(e) => setTypedInput(e.target.value)}
                      placeholder="Type your answer..."
                      className="w-56 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-base font-extrabold outline-none focus:border-[#0d7377]"
                    />
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2" dir="ltr">
                    {(currentQuestion.choices || []).map((choice, idx) => {
                      const picked = selectedChoice === choice;
                      const letter = String.fromCharCode(65 + idx);
                      const status =
                        feedback && picked
                          ? feedback.isCorrect
                            ? 'correct'
                            : 'wrong'
                          : 'idle';
                      return (
                        <SpringChoiceButton
                          key={choice}
                          disabled={Boolean(feedback)}
                          status={status}
                          onClick={() => setSelectedChoice(choice)}
                          className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition ${
                            picked
                              ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/40 shadow-md'
                              : 'border-[var(--border)] bg-[var(--surface-soft)] hover:border-sky-300'
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                              picked ? 'bg-sky-500 text-white' : 'bg-slate-200 dark:bg-slate-700'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm sm:text-base font-bold">{choice}</span>
                        </SpringChoiceButton>
                      );
                    })}
                  </div>
                )}

                {/* Submit OR Feedback Explanation (IXL review + solve cards) */}
                {!feedback ? (
                  <div>
                    <SpringButton
                      type="submit"
                      disabled={currentQuestion.type === 'input' ? !typedInput.trim() : !selectedChoice}
                      className="rounded-2xl bg-lime-600 px-8 py-3 text-sm font-extrabold text-white shadow-md hover:bg-lime-700 disabled:opacity-45"
                    >
                      {t('submitAnswer')}
                    </SpringButton>
                  </div>
                ) : feedback.isCorrect ? (
                  <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-6 w-6" />
                        <span className="text-lg font-extrabold">{isAr ? 'أحسنت! إجابة ممتازة!' : 'Brilliant! Spot on!'}</span>
                      </div>
                      <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                        +{feedback.delta} {t('smartScore')} • +{feedback.starsEarned} ⭐
                      </span>
                    </div>
                    <p className="text-sm font-semibold">{feedback.explanation}</p>
                    <SpringButton
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#132645] px-6 py-2.5 text-sm font-extrabold text-white"
                    >
                      <span>{t('nextQuestion')}</span>
                      <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                    </SpringButton>
                  </div>
                ) : (
                  <div className="space-y-4 rounded-2xl border-2 border-rose-300 bg-rose-50/70 dark:bg-rose-950/30 p-5">
                    <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300">
                      <XCircle className="h-6 w-6" />
                      <h4 className="text-lg font-extrabold">Sorry, not quite...</h4>
                    </div>

                    <div className="flex overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      <div className="flex w-8 shrink-0 items-center justify-center bg-lime-600 text-white">
                        <span className="-rotate-90 text-[10px] font-extrabold uppercase">review</span>
                      </div>
                      <div className="p-3.5 text-sm space-y-1">
                        <p className="text-xs font-bold text-[var(--muted)]">You answered:</p>
                        <p className="font-extrabold text-rose-600">{feedback.userAnswer}</p>
                        <p className="text-xs font-bold text-[var(--muted)] pt-1">The correct answer is:</p>
                        <p className="font-extrabold text-emerald-700 dark:text-emerald-300">
                          {feedback.expectedAnswer}
                        </p>
                      </div>
                    </div>

                    <div className="flex overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      <div className="flex w-8 shrink-0 items-center justify-center bg-amber-500 text-white">
                        <span className="-rotate-90 text-[10px] font-extrabold uppercase">solve</span>
                      </div>
                      <div className="p-3.5 text-sm font-semibold">{feedback.explanation}</div>
                    </div>

                    <SpringButton
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-2 rounded-xl bg-lime-600 px-6 py-2.5 text-sm font-extrabold text-white"
                    >
                      <span>Got it</span>
                      <ArrowRight className="h-4 w-4" />
                    </SpringButton>
                  </div>
                )}
              </form>
              </SpringSlideQuestion>
            ) : (
              <p className="py-12 text-center text-sm font-bold text-[var(--muted)]">
                Loading English practice questions...
              </p>
            )}
          </SpringCard>
        </div>

        {/* Right-Hand IXL Statistics Rail */}
        <div className="lg:col-span-3 space-y-3">
          <SpringCard hoverLift={false} className="overflow-hidden rounded-2xl card-elevated text-center">
            <div className="bg-[#7bb43d] px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-white">
              {t('questionsAnswered')}
            </div>
            <div className="py-4">
              <SpringNumber value={progress.questions_answered || 0} className="text-3xl font-black" />
            </div>
          </SpringCard>

          <SpringCard hoverLift={false} className="overflow-hidden rounded-2xl card-elevated text-center">
            <div className="bg-[#1fa2d6] px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-white">
              {t('timeElapsed')}
            </div>
            <div className="py-3.5">
              {showExample ? (
                <span className="rounded-lg bg-slate-200 dark:bg-slate-700 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                  PAUSED
                </span>
              ) : (
                <div className="flex items-center justify-center gap-2 font-mono">
                  <div className="rounded-lg border border-[var(--border)] px-2 py-1">
                    <p className="text-sm font-extrabold">{timeParts.hrs}</p>
                    <p className="text-[9px] text-[var(--muted)]">HR</p>
                  </div>
                  <div className="rounded-lg border border-[var(--border)] px-2 py-1">
                    <p className="text-sm font-extrabold">{timeParts.mins}</p>
                    <p className="text-[9px] text-[var(--muted)]">MIN</p>
                  </div>
                  <div className="rounded-lg border border-[var(--border)] px-2 py-1">
                    <p className="text-sm font-extrabold">{timeParts.secs}</p>
                    <p className="text-[9px] text-[var(--muted)]">SEC</p>
                  </div>
                </div>
              )}
            </div>
          </SpringCard>

          <SpringCard hoverLift={false} className="overflow-hidden rounded-2xl card-elevated text-center">
            <div className="flex items-center justify-center gap-1.5 bg-[#e66c37] px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-white">
              <span>{t('smartScore')} ({t('outOf100')})</span>
              <button
                type="button"
                onClick={() => setShowSmartScoreHelp((s) => !s)}
                aria-label="Learn about SmartScore"
              >
                <HelpCircle className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="p-4 flex flex-col items-center">
              <SpringMasteryRing
                value={progress.smart_score || 0}
                size={112}
                stroke={10}
                color={
                  (progress.smart_score || 0) >= 90
                    ? '#d97706'
                    : (progress.smart_score || 0) >= 80
                    ? '#059669'
                    : '#e66c37'
                }
                label={
                  (progress.smart_score || 0) >= 100
                    ? 'Mastered!'
                    : (progress.smart_score || 0) >= 90
                    ? 'Challenge!'
                    : (progress.smart_score || 0) >= 80
                    ? 'Proficient'
                    : 'SmartScore'
                }
              />
              {showSmartScoreHelp && (
                <p className="mt-2 rounded-xl bg-[var(--surface-soft)] p-2.5 text-[11px] font-medium text-[var(--muted)] text-left">
                  SmartScore measures true mastery! Reach <strong>80</strong> for Proficiency and <strong>90–100</strong> for the Challenge Zone.
                </p>
              )}
            </div>
          </SpringCard>
        </div>
      </div>
    </div>
  );
}
