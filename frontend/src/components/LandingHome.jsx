import React from 'react';
import { Play, Volume2, ArrowRight, Film, Target, Gamepad2, Award, GraduationCap } from 'lucide-react';
import { SpringCard, SpringButton, SpringTrailList } from './SpringPrimitives';

const STAGE_BANDS = [
  {
    id: 'lower',
    title: 'Little Explorers',
    range: 'Grades 1 – 3 • Cambridge Primary Lower',
    subtitle: 'Counting, Number Bonds, Shapes & Early Science',
    accent: '#b8862b',
    badgeBg: 'from-amber-600/90 to-yellow-700/90',
    grades: [1, 2, 3],
    icon: '🌱'
  },
  {
    id: 'middle',
    title: 'Junior Adventurers',
    range: 'Grades 4 – 6 • Primary Checkpoint',
    subtitle: 'Fractions, Percentages, Ratios & Primary Checkpoint',
    accent: '#1a5e56',
    badgeBg: 'from-teal-700/90 to-emerald-800/90',
    grades: [4, 5, 6],
    icon: '⛵'
  },
  {
    id: 'upper',
    title: 'Young Scholars',
    range: 'Grades 7 – 9 • Cambridge Lower Secondary',
    subtitle: 'Algebra, Linear Graphs, Pythagoras & Checkpoint',
    accent: '#132645',
    badgeBg: 'from-slate-800/95 to-indigo-950/95',
    grades: [7, 8, 9],
    icon: '🎓'
  }
];

export function LandingHome({
  gradesOverview,
  activeGrade,
  onEnterGrade,
  onOpenSelectClass,
  onQuickJumpTab,
  onSpeak
}) {
  const gradeMap = Object.fromEntries((gradesOverview || []).map((g) => [g.grade, g]));

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-8">
      {/* Hero Academy Card inspired by reference app */}
      <SpringCard hoverLift={false} className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[#132645] text-white shadow-xl">
        <div className="grid md:grid-cols-12">
          <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-7">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 border border-amber-400/40 text-2xl">
                  🏫
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
                    Cambridge Pioneers Academy
                  </p>
                  <p className="text-xs text-slate-300 font-medium">
                    Cambridge Primary & Lower Secondary • Grades 1–9
                  </p>
                </div>
              </div>

              <h1 className="font-serif-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Learn Smart, Play & Master Every Skill
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                Kid-friendly Video Tutorials, IXL-style SmartScore Practice, Hands-On Manipulatives, Cambridge Science & English Studios, and Star Awards.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <SpringButton
                onClick={() => onEnterGrade(activeGrade, 'videos')}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#b8862b] px-6 py-3 text-sm font-extrabold text-white shadow-lg hover:bg-amber-600"
              >
                <Play className="h-4 w-4 fill-white" />
                <span>Continue Grade {activeGrade}</span>
                <ArrowRight className="h-4 w-4" />
              </SpringButton>

              <SpringButton
                onClick={onOpenSelectClass}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0d7377] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-[#0b6165]"
              >
                <GraduationCap className="h-4 w-4" />
                <span>Select Class</span>
              </SpringButton>

              <SpringButton
                onClick={() =>
                  onSpeak(
                    `Welcome to Cambridge Pioneers Academy! Choose any class from Grade 1 to Grade 9 to watch interactive videos and earn SmartScore stars.`
                  )
                }
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/20"
              >
                <Volume2 className="h-4 w-4" />
                <span>Listen</span>
              </SpringButton>
            </div>
          </div>

          {/* Illustrated Academy Showcase Panel */}
          <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#0d7377] via-[#132645] to-[#1e3a68] p-7 md:col-span-5">
            <div className="flex justify-between items-start">
              <span className="rounded-full bg-black/30 px-3 py-1 text-xs font-bold text-amber-200 backdrop-blur-xs">
                Cambridge Primary & Lower Secondary
              </span>
              <span className="rounded-full bg-emerald-500/25 border border-emerald-300/30 px-3 py-1 text-xs font-bold text-emerald-100">
                Grades 1–9
              </span>
            </div>

            <div className="my-6 flex items-center justify-center">
              <svg viewBox="0 0 260 150" className="w-full max-w-[260px] drop-shadow-xl">
                <rect x="20" y="50" width="220" height="82" rx="14" fill="#f8f5ee" />
                <rect x="14" y="42" width="232" height="14" rx="7" fill="#b8862b" />
                <polygon points="130,10 190,42 70,42" fill="#0d7377" />
                <circle cx="130" cy="29" r="7" fill="#fef3c7" />
                {[42, 78, 162, 198].map((x) => (
                  <rect key={x} x={x} y="66" width="20" height="26" rx="4" fill="#1e3a68" />
                ))}
                <rect x="114" y="72" width="32" height="60" rx="6" fill="#8f1d21" />
                <circle cx="130" cy="100" r="3" fill="#fbbf24" />
                <rect x="20" y="130" width="220" height="8" rx="4" fill="#1a5e56" />
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/10 p-2.5 backdrop-blur-xs">
                <p className="text-lg font-extrabold text-amber-300">9</p>
                <p className="text-[11px] text-slate-200">Grades</p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5 backdrop-blur-xs">
                <p className="text-lg font-extrabold text-emerald-300">8</p>
                <p className="text-[11px] text-slate-200">Distinct Tabs</p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5 backdrop-blur-xs">
                <p className="text-lg font-extrabold text-sky-300">100</p>
                <p className="text-[11px] text-slate-200">SmartScore</p>
              </div>
            </div>
          </div>
        </div>
      </SpringCard>

      {/* Choose Your Class (3 Stage Cards with Grade 1-9 Buttons) */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="font-serif-display text-2xl font-bold">Choose Your Class</h2>
            <p className="text-sm text-[var(--muted)]">
              Tap any Cambridge grade (Grade 1 – Grade 9) to jump right in
            </p>
          </div>
          <SpringButton
            onClick={onOpenSelectClass}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold hover:border-[#0d7377]"
          >
            Quick Class Dropdown ▾
          </SpringButton>
        </div>

        <SpringTrailList
          items={STAGE_BANDS}
          className="grid gap-5 md:grid-cols-3"
          renderItem={(band) => (
            <SpringCard className="flex h-full flex-col overflow-hidden rounded-3xl card-elevated">
              <div className={`bg-gradient-to-r ${band.badgeBg} p-5 text-white`}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-black/25 px-3 py-1 text-[11px] font-bold">
                    {band.range}
                  </span>
                  <span className="text-2xl">{band.icon}</span>
                </div>
                <h3 className="mt-3 font-serif-display text-xl font-bold">{band.title}</h3>
                <p className="mt-0.5 text-xs text-white/85">{band.subtitle}</p>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 gap-3">
                <div className="grid grid-cols-1 gap-2">
                  {band.grades.map((gNum) => {
                    const g = gradeMap[gNum];
                    const isSelected = activeGrade === gNum;
                    return (
                      <SpringButton
                        key={gNum}
                        onClick={() => onEnterGrade(gNum, 'videos')}
                        className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition ${
                          isSelected
                            ? 'border-[#0d7377] bg-[#0d7377] text-white shadow-sm'
                            : 'border-[var(--border)] bg-[var(--surface-soft)] text-[var(--ink)] hover:border-[#0d7377]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg">{g?.emoji || '📘'}</span>
                          <div>
                            <p className="text-sm font-bold leading-tight">Grade {gNum}</p>
                            <p className={`text-[11px] ${isSelected ? 'text-white/80' : 'text-[var(--muted)]'}`}>
                              {g?.videoCount || 4} Videos • {g?.skillCount || 4} Skills
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 opacity-75" />
                      </SpringButton>
                    );
                  })}
                </div>

                <SpringButton
                  onClick={() => onEnterGrade(band.grades[0], 'videos')}
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-extrabold text-white shadow-sm"
                >
                  <span
                    className="flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-extrabold text-white"
                    style={{ backgroundColor: band.accent }}
                  >
                    Open Grades {band.grades[0]}–{band.grades[band.grades.length - 1]} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </SpringButton>
              </div>
            </SpringCard>
          )}
        />
      </div>

      {/* Quick Feature Strip matching bottom cards in reference UI */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { tab: 'videos', icon: Film, title: 'Video Tutorials', desc: 'Clips & pause quizzes', color: 'bg-[#132645]' },
          { tab: 'practice', icon: Target, title: 'Skill Practice', desc: 'SmartScore 0–100', color: 'bg-[#0d7377]' },
          { tab: 'games', icon: Gamepad2, title: 'Play Games', desc: 'Bubbles, Dhow & Sprint', color: 'bg-[#8f1d21]' },
          { tab: 'analytics', icon: Award, title: 'Analytics & Awards', desc: 'Atlas & scholar outfits', color: 'bg-[#b8862b]' }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <SpringCard
              key={item.tab}
              onClick={() => onQuickJumpTab(item.tab)}
              className="cursor-pointer rounded-2xl card-elevated p-4 flex items-center gap-3.5"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${item.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold truncate">{item.title}</p>
                <p className="text-xs text-[var(--muted)] truncate">{item.desc}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--muted)]" />
            </SpringCard>
          );
        })}
      </div>
    </div>
  );
}
