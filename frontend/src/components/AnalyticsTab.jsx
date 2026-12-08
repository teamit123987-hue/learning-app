import React, { useState } from 'react';
import { Award, Star, Flame, RotateCcw, Lock, CheckCircle2, ArrowRight, Compass } from 'lucide-react';
import {
  SpringCard,
  SpringButton,
  SpringMasteryRing,
  SpringProgressBar,
  SpringNumber
} from './SpringPrimitives';
import { api, gradeLabel } from '../lib/api';

export function AnalyticsTab({
  curriculum,
  studentState,
  activeGrade,
  onPracticeSkill,
  onStateUpdated
}) {
  const profile = studentState?.profile || {};
  const skillProgress = studentState?.skillProgress || {};
  const earnedAwards = studentState?.earnedAwards || [];
  const totalStars = profile.total_stars || 0;

  const topics = curriculum?.topics || [];
  const allSkills = topics.flatMap((t) => t.skills);
  const avgSmartScore = allSkills.length
    ? Math.round(
      allSkills.reduce((sum, s) => sum + (skillProgress[s.id]?.smart_score || 0), 0) /
      allSkills.length
    )
    : 0;
  const totalQuestions = Object.values(skillProgress).reduce(
    (sum, p) => sum + (p.questions_answered || 0),
    0
  );

  const atlasStops = curriculum?.atlasStops || [];
  const outfits = curriculum?.outfits || [];
  const [selectedStopId, setSelectedStopId] = useState(atlasStops[0]?.id);
  const activeStop = atlasStops.find((s) => s.id === selectedStopId) || atlasStops[0];

  const handleEquipOutfit = async (outfitId) => {
    const res = await api.updatePreferences({ active_outfit: outfitId });
    onStateUpdated({ ...studentState, profile: res.profile });
  };

  const handleReset = async () => {
    const res = await api.resetProgress();
    onStateUpdated(res.state);
  };

  return (
    <div className="space-y-6">
      {/* Top Progress & SmartScore Report Card */}
      <SpringCard hoverLift={false} className="overflow-hidden rounded-3xl card-elevated">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#132645] px-6 py-4 text-white">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              {curriculum?.stage}
            </p>
            <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
              {gradeLabel(activeGrade)} — Analytics & Mastery Report
            </h2>
          </div>
          <SpringButton
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold hover:bg-white/25"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Progress
          </SpringButton>
        </div>

        <div className="p-6 grid gap-6 md:grid-cols-12 items-center">
          <div className="md:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-5">
            <SpringMasteryRing value={avgSmartScore} size={136} stroke={12} color="#b8862b" label="Avg SmartScore" />
            <span className="mt-3 rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-extrabold text-amber-800 dark:text-amber-200">
              {avgSmartScore >= 80 ? '🏆 English Star Proficient' : '🌱 Growing Strong'}
            </span>
          </div>

          <div className="md:col-span-8 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 p-3.5">
                <p className="text-[11px] font-bold text-[#0d7377] dark:text-teal-300">Avg Mastery</p>
                <SpringNumber value={avgSmartScore} suffix="%" className="text-2xl font-black" />
              </div>
              <div className="rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 p-3.5">
                <p className="text-[11px] font-bold text-sky-700 dark:text-sky-300">Questions</p>
                <SpringNumber value={totalQuestions} className="text-2xl font-black" />
              </div>
              <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 p-3.5">
                <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1">
                  <Star className="h-3 w-3 fill-amber-500" /> Stars
                </p>
                <SpringNumber value={totalStars} className="text-2xl font-black" />
              </div>
              <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 p-3.5">
                <p className="text-[11px] font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1">
                  <Flame className="h-3 w-3" /> Streak
                </p>
                <p className="text-2xl font-black">{profile.streak_days || 5}d</p>
              </div>
            </div>

            {/* Skill Breakdown Rows */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)]">
                <span>SmartScore by English Skill</span>
                <span>Tap any row to practice</span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {allSkills.map((skill) => {
                  const score = skillProgress[skill.id]?.smart_score || 0;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => onPracticeSkill(skill.id)}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3 text-left transition hover:border-[#0d7377]"
                    >
                      <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                        <span className="truncate pr-2">{skill.code} • {skill.title}</span>
                        <span className="text-[#0d7377] dark:text-teal-300 shrink-0">{score}/100</span>
                      </div>
                      <SpringProgressBar
                        percent={score}
                        barClass={score >= 80 ? 'bg-emerald-600' : 'bg-amber-500'}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </SpringCard>

      {/* English Journey Atlas & Rewards */}
      <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d7377] flex items-center gap-1.5">
              <Compass className="h-4 w-4" /> English Journey Atlas & Rewards
            </p>
            <h3 className="font-serif-display text-2xl font-bold">
              {totalStars} Golden Stars Collected
            </h3>
          </div>
          <div className="w-48">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span>Journey Map</span>
              <span>{Math.min(100, Math.round((totalStars / 24) * 100))}%</span>
            </div>
            <SpringProgressBar percent={(totalStars / 24) * 100} barClass="bg-[#0d7377]" />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-12 items-center">
          <div className="md:col-span-7 grid grid-cols-2 gap-3 rounded-3xl bg-gradient-to-br from-sky-100 to-amber-100/80 dark:from-slate-800 dark:to-slate-900 p-5 border border-[var(--border)]">
            {atlasStops.map((stop) => {
              const unlocked = totalStars >= stop.starsNeeded;
              const isSelected = activeStop?.id === stop.id;
              return (
                <SpringButton
                  key={stop.id}
                  onClick={() => unlocked && setSelectedStopId(stop.id)}
                  className={`rounded-2xl border-2 p-3.5 text-left transition ${!unlocked
                    ? 'border-dashed border-slate-300 opacity-60 cursor-not-allowed bg-white/40 dark:bg-slate-800/40'
                    : isSelected
                      ? 'border-[#0d7377] bg-white dark:bg-slate-800 shadow-lg'
                      : 'border-white bg-white/85 dark:bg-slate-800/85'
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{unlocked ? stop.badge : '🔒'}</span>
                    <span className="text-[10px] font-extrabold text-[var(--muted)]">
                      {unlocked ? 'Unlocked' : `${stop.starsNeeded} ⭐`}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-extrabold">{stop.name}</p>
                  <p className="text-[11px] text-[var(--muted)]">{stop.subtitle}</p>
                </SpringButton>
              );
            })}
          </div>

          {activeStop && (
            <div className="md:col-span-5 rounded-3xl border border-[var(--border)] bg-[var(--surface-soft)] p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{activeStop.badge}</span>
                <div>
                  <h4 className="font-serif-display text-xl font-bold">{activeStop.name}</h4>
                  <p className="text-xs font-bold text-[#0d7377]">{activeStop.subtitle}</p>
                </div>
              </div>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{activeStop.fact}</p>
              <button
                type="button"
                onClick={() => onPracticeSkill(allSkills[0]?.id)}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0d7377] hover:underline"
              >
                Earn more stars in Practice <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </SpringCard>

      {/* Mascot Outfits + Earned Awards */}
      <div className="grid gap-5 md:grid-cols-2">
        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 space-y-3">
          <h3 className="font-serif-display text-xl font-bold">✨ Scholar Outfits</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {outfits.map((o) => {
              const unlocked = totalStars >= o.starsNeeded;
              const wearing = profile.active_outfit === o.id;
              return (
                <SpringButton
                  key={o.id}
                  disabled={!unlocked}
                  onClick={() => handleEquipOutfit(o.id)}
                  className={`rounded-2xl border-2 p-3 text-center transition ${wearing
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/30'
                    : unlocked
                      ? 'border-[var(--border)] bg-[var(--surface-soft)]'
                      : 'border-dashed border-slate-300 opacity-60'
                    }`}
                >
                  <div className="text-2xl">{unlocked ? o.icon : <Lock className="mx-auto h-5 w-5" />}</div>
                  <p className="mt-1.5 text-xs font-extrabold">{o.name}</p>
                  <p className="text-[10px] font-bold text-[#0d7377] dark:text-teal-300">
                    {wearing ? '✓ Wearing' : unlocked ? 'Tap to Wear' : `${o.starsNeeded} ⭐ Needed`}
                  </p>
                </SpringButton>
              );
            })}
          </div>
        </SpringCard>

        <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-5 space-y-3">
          <h3 className="font-serif-display text-xl font-bold flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-500" /> English Trophy Badges
          </h3>
          {earnedAwards.length === 0 ? (
            <p className="text-sm text-[var(--muted)]">Complete videos, skills, or quizzes to earn trophy badges!</p>
          ) : (
            <div className="space-y-2">
              {earnedAwards.map((aw) => (
                <div
                  key={aw.award_code}
                  className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50/70 dark:bg-amber-950/30 px-4 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-xs font-extrabold">
                      {aw.award_code === 'first_steps'
                        ? 'IPS Explorer'
                        : String(aw.title || '').replace(/\bcambridge\b/gi, 'IPS')}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300">Earned</span>
                </div>
              ))}
            </div>
          )}
        </SpringCard>
      </div>
    </div>
  );
}
