import React, { useState, useEffect } from 'react';
import { Volume2, FlaskConical, CheckCircle2, FileText, ExternalLink } from 'lucide-react';
import { SpringCard, SpringButton, SpringCelebrationBurst } from './SpringPrimitives';
import { api } from '../lib/api';
import { speakText, playChime } from '../lib/speech';

export function ScienceStudioTab({ curriculum, activeGrade, arabicHints, audioEnabled, onAwardSaved }) {
  const science = curriculum?.science;
  const strands = science?.strands || [];
  const [selectedStrandId, setSelectedStrandId] = useState(strands[0]?.id);
  const active = strands.find((s) => s.id === selectedStrandId) || strands[0];

  const [experimentIdx, setExperimentIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [solved, setSolved] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    setSelectedStrandId(strands[0]?.id);
    setExperimentIdx(0);
    setSelectedChoice(null);
    setSolved(false);
  }, [activeGrade]);

  if (!active) return null;

  const handleSelectStrand = (id) => {
    setSelectedStrandId(id);
    setExperimentIdx(0);
    setSelectedChoice(null);
    setSolved(false);
  };

  const handleAnswerCheck = async (choice) => {
    setSelectedChoice(choice);
    if (choice === active.check.answer) {
      playChime('star', audioEnabled);
      setSolved(true);
      setBurstKey((k) => k + 1);
      const res = await api.awardStar({
        stars: 2,
        activityKey: `sci-g${activeGrade}-${active.id}`
      });
      onAwardSaved(res.state);
    } else {
      playChime('error', audioEnabled);
    }
  };

  return (
    <div className="space-y-5">
      <SpringCelebrationBurst triggerKey={burstKey} />

      <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377] flex items-center gap-1.5">
              <FlaskConical className="h-4 w-4" /> {science.stage}
            </p>
            <h2 className="font-serif-display text-2xl font-bold mt-0.5">
              Cambridge Science Explorer
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {strands.map((st) => (
              <SpringButton
                key={st.id}
                onClick={() => handleSelectStrand(st.id)}
                className={`rounded-2xl border px-4 py-2 text-xs font-extrabold transition ${
                  active.id === st.id
                    ? 'border-[#0d7377] bg-[#0d7377] text-white shadow'
                    : 'border-[var(--border)] bg-[var(--surface-soft)]'
                }`}
              >
                {st.icon} {st.strand}
              </SpringButton>
            ))}
          </div>
        </div>
      </SpringCard>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Interactive Virtual Science Lab */}
        <SpringCard hoverLift={false} className="lg:col-span-7 rounded-3xl card-elevated p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="rounded-full bg-teal-50 dark:bg-teal-900/40 px-3 py-1 text-xs font-extrabold text-[#0d7377] dark:text-teal-200">
                {active.icon} {active.strand}
              </span>
              <h3 className="mt-2 font-serif-display text-2xl font-bold">{active.title}</h3>
            </div>
            <SpringButton
              onClick={() => speakText(`${active.title}. ${active.summary}`, { enabled: audioEnabled })}
              className="rounded-xl bg-[#0d7377] p-2.5 text-white"
            >
              <Volume2 className="h-4 w-4" />
            </SpringButton>
          </div>

          <p className="text-sm leading-relaxed text-[var(--ink)] font-medium">{active.summary}</p>
          {arabicHints && active.factHint && (
            <p className="rounded-xl bg-teal-50/70 dark:bg-teal-950/40 px-3.5 py-2 text-xs font-bold text-[#0d7377] dark:text-teal-300">
              {active.factHint}
            </p>
          )}

          {/* Interactive Lab Control Switcher */}
          <div className="rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[#132645] to-[#0d7377] p-5 text-white space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                🔬 Interactive Lab: {active.experimentTitle}
              </span>
              <span className="text-xs font-bold bg-white/15 px-2.5 py-1 rounded-full">
                Stage {experimentIdx + 1}/{active.experimentControls.length}
              </span>
            </div>

            <div className="rounded-xl bg-white/10 p-5 text-center backdrop-blur-xs">
              <p className="text-2xl font-extrabold text-amber-200">
                {active.experimentControls[experimentIdx]}
              </p>
              <p className="mt-1 text-xs text-slate-200">
                Tap each condition below to observe how the system responds!
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {active.experimentControls.map((ctrl, i) => (
                <button
                  key={ctrl}
                  type="button"
                  onClick={() => {
                    setExperimentIdx(i);
                    speakText(ctrl, { enabled: audioEnabled });
                  }}
                  className={`rounded-xl px-2.5 py-2 text-xs font-bold transition ${
                    experimentIdx === i
                      ? 'bg-amber-500 text-white shadow'
                      : 'bg-white/15 text-white/90 hover:bg-white/25'
                  }`}
                >
                  {ctrl}
                </button>
              ))}
            </div>
          </div>
        </SpringCard>

        {/* Right: Quick Science Knowledge Check */}
        <SpringCard hoverLift={false} className="lg:col-span-5 rounded-3xl card-elevated p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
              ⚡ Science Quick Check (+2 ⭐)
            </span>
            <button
              type="button"
              onClick={() => speakText(active.check.question, { enabled: audioEnabled })}
              className="rounded-lg bg-slate-100 dark:bg-slate-800 p-1.5"
            >
              <Volume2 className="h-4 w-4 text-[#0d7377]" />
            </button>
          </div>

          <h4 className="text-base font-extrabold leading-snug">{active.check.question}</h4>

          <div className="space-y-2.5">
            {active.check.choices.map((c) => {
              const isPicked = selectedChoice === c;
              const isRight = c === active.check.answer;
              return (
                <SpringButton
                  key={c}
                  disabled={solved}
                  onClick={() => handleAnswerCheck(c)}
                  className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition ${
                    solved && isRight
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : isPicked && !isRight
                      ? 'border-rose-400 bg-rose-50 text-rose-700'
                      : 'border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]'
                  }`}
                >
                  {c}
                </SpringButton>
              );
            })}
          </div>

          {solved && (
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 p-4 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{active.check.explanation}</span>
            </div>
          )}

          {(curriculum?.uploadedResources || []).filter((r) => r.target_tab === 'science').length > 0 && (
            <div className="pt-2 border-t border-[var(--border)] space-y-2">
              <p className="text-xs font-extrabold uppercase text-[#0d7377]">Uploaded Science Labs</p>
              {(curriculum?.uploadedResources || [])
                .filter((r) => r.target_tab === 'science')
                .map((r) => (
                  <a
                    key={r.id}
                    href={r.file_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2 text-xs font-bold hover:border-[#0d7377]"
                  >
                    <span className="truncate flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-[#0d7377]" /> {r.title}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ))}
            </div>
          )}
        </SpringCard>
      </div>
    </div>
  );
}
