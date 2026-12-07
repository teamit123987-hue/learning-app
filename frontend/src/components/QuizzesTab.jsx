import React, { useState, useEffect } from 'react';
import { Volume2, Lightbulb, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { SpringCard, SpringButton, SpringCelebrationBurst, SpringSlideQuestion, SpringChoiceButton } from './SpringPrimitives';
import { MathVisuals } from './MathVisuals';
import { api, gradeLabel } from '../lib/api';
import { speakText, playChime } from '../lib/speech';

export function QuizzesTab({ curriculum, activeGrade, audioEnabled, onQuizSaved }) {
  const questions = curriculum?.checkpointQuiz || [];
  const [idx, setIdx] = useState(0);
  const [dimmed, setDimmed] = useState([]);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [firstTryScore, setFirstTryScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    resetQuiz();
  }, [activeGrade]);

  const resetQuiz = () => {
    setIdx(0);
    setDimmed([]);
    setSolvedCurrent(false);
    setShowHint(false);
    setFirstTryScore(0);
    setFinished(false);
  };

  const q = questions[idx];

  const handleChoose = (choice) => {
    if (!q || solvedCurrent || dimmed.includes(choice)) return;

    if (choice === q.answer) {
      playChime('success', audioEnabled);
      setBurstKey((k) => k + 1);
      setSolvedCurrent(true);
      if (dimmed.length === 0) {
        setFirstTryScore((s) => s + 1);
      }
    } else {
      playChime('error', audioEnabled);
      setDimmed((prev) => [...prev, choice]);
    }
  };

  const handleNext = async () => {
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setDimmed([]);
      setSolvedCurrent(false);
      setShowHint(false);
    } else {
      setFinished(true);
      const res = await api.submitQuiz({
        grade: activeGrade,
        subject: 'english',
        score: firstTryScore,
        totalQuestions: questions.length
      });
      onQuizSaved(res.state);
    }
  };

  if (finished) {
    return (
      <SpringCard hoverLift={false} className="mx-auto max-w-xl rounded-3xl card-elevated p-8 text-center space-y-5">
        <SpringCelebrationBurst triggerKey={burstKey} />
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
          <Award className="h-9 w-9" />
        </div>
        <h2 className="font-serif-display text-2xl font-bold">
          IPS {gradeLabel(activeGrade)} Checkpoint Complete!
        </h2>
        <p className="text-base font-bold text-[#0d7377] dark:text-teal-300">
          First-Try Accuracy: {firstTryScore} / {questions.length} (+{Math.max(1, firstTryScore)} ⭐ Earned!)
        </p>
        <SpringButton
          onClick={resetQuiz}
          className="inline-flex items-center gap-2 rounded-full bg-[#132645] px-6 py-3 text-sm font-extrabold text-white"
        >
          <RotateCcw className="h-4 w-4" /> Retake Checkpoint Quiz
        </SpringButton>
      </SpringCard>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <SpringCelebrationBurst triggerKey={burstKey} />

      {/* Progress Strip matching Quick Quizzes screenshot */}
      <SpringCard hoverLift={false} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl card-elevated px-5 py-3.5">
        <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3.5 py-1 text-xs font-extrabold">
          Question {idx + 1} of {questions.length}
        </span>
        <div className="flex items-center gap-1.5">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`h-2.5 rounded-full transition-all ${
                i === idx
                  ? 'w-8 bg-[#132645] dark:bg-teal-400'
                  : i < idx
                  ? 'w-3 bg-emerald-500'
                  : 'w-3 bg-slate-200 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>
      </SpringCard>

      {q && (
        <SpringSlideQuestion itemKey={`${activeGrade}-q-${idx}`}>
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-6 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="rounded-full bg-teal-50 dark:bg-teal-900/40 px-3 py-1 text-[11px] font-extrabold text-[#0d7377] dark:text-teal-200">
                {q.strand}
              </span>
              <h3 className="mt-2 font-serif-display text-xl sm:text-2xl font-bold leading-snug">
                {q.prompt}
              </h3>
            </div>
            <SpringButton
              onClick={() => speakText(q.prompt, { enabled: audioEnabled })}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0d7377] text-white"
              aria-label="Read question aloud"
            >
              <Volume2 className="h-4 w-4" />
            </SpringButton>
          </div>

          <MathVisuals visual={q.visual} />

          <div className="space-y-2.5">
            {q.choices.map((c, i) => {
              const isDimmed = dimmed.includes(c);
              const isSuccess = solvedCurrent && c === q.answer;
              const letter = String.fromCharCode(65 + i);

              return (
                <div
                  key={c}
                  className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2 transition ${
                    isSuccess
                      ? 'border-emerald-600 bg-[#0d7377] text-white shadow-md'
                      : isDimmed
                      ? 'border-slate-200 opacity-40'
                      : 'border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]'
                  }`}
                >
                  <SpringChoiceButton
                    disabled={solvedCurrent || isDimmed}
                    status={isSuccess ? 'correct' : isDimmed ? 'wrong' : 'idle'}
                    onClick={() => handleChoose(c)}
                    className="flex flex-1 items-center gap-3 py-1 px-1 text-left"
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                        isSuccess ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base font-bold">{c}</span>
                  </SpringChoiceButton>
                  <button
                    type="button"
                    onClick={() => speakText(c, { enabled: audioEnabled })}
                    className={`rounded-lg p-1.5 ${isSuccess ? 'text-white/90 hover:bg-white/15' : 'text-[#0d7377] hover:bg-teal-50'}`}
                    aria-label={`Hear option ${c}`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Gentle Hint Reveal */}
          {!solvedCurrent && (
            <div>
              <SpringButton
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-900/30 px-4 py-2 text-xs font-extrabold text-amber-800 dark:text-amber-200"
              >
                <Lightbulb className="h-4 w-4" />
                <span>{showHint ? 'Hide Gentle Hint' : 'Show Gentle Hint'}</span>
              </SpringButton>
              {showHint && (
                <div className="mt-3 rounded-2xl border border-amber-300 bg-amber-50/70 dark:bg-amber-950/40 p-4 text-xs font-semibold text-amber-950 dark:text-amber-100">
                  <p className="font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-1">
                    IPS Gentle Hint
                  </p>
                  {q.hint}
                </div>
              )}
            </div>
          )}

          {solvedCurrent && (
            <div className="rounded-2xl border border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-4 space-y-3">
              <p className="text-sm font-extrabold text-emerald-800 dark:text-emerald-200">
                ✨ Well done! {q.explanation}
              </p>
              <SpringButton
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-[#132645] px-6 py-2.5 text-sm font-extrabold text-white"
              >
                <span>{idx + 1 < questions.length ? 'Next Question' : 'Finish Quiz'}</span>
                <ArrowRight className="h-4 w-4" />
              </SpringButton>
            </div>
          )}
        </SpringCard>
        </SpringSlideQuestion>
      )}
    </div>
  );
}
