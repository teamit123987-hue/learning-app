import React from 'react';
import { Play, Volume2, ArrowRight, Film, Target, Gamepad2, Award, GraduationCap } from 'lucide-react';
import { SpringCard, SpringTiltCard, SpringButton, SpringTrailList } from './SpringPrimitives';
import { CampusHeroScene, StageSceneBanner } from './SceneArtwork';

const STAGE_BANDS = [
  {
    id: 'lower',
    title: 'Little Explorers',
    range: 'Grades 1 – 3 • Cambridge Primary',
    subtitle: 'Counting, Number Bonds, Shapes & Early Science',
    accent: '#b8862b',
    scene: 'oasis',
    grades: [1, 2, 3],
    icon: '🌴'
  },
  {
    id: 'middle',
    title: 'Junior Adventurers',
    range: 'Grades 4 – 6 • Primary Checkpoint',
    subtitle: 'Fractions, Ratios, Graphs & Checkpoint Skills',
    accent: '#1a5e56',
    scene: 'harbour',
    grades: [4, 5, 6],
    icon: '⛵'
  },
  {
    id: 'upper',
    title: 'Young Scholars',
    range: 'Grades 7 – 9 • Lower Secondary',
    subtitle: 'Algebra, Linear Functions, Geometry & Exam Prep',
    accent: '#132645',
    scene: 'fort',
    grades: [7, 8, 9],
    icon: '🏰'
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
      {/* Hero Academy Card matching learning-app-tau-seven.vercel.app */}
      <SpringCard hoverLift={false} className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[#132645] text-white shadow-xl">
        <div className="grid md:grid-cols-12">
          <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-6">
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <img
                  src="/images/ips-logo.png"
                  alt="International Pioneers School Official Crest"
                  className="h-14 w-14 rounded-2xl bg-white/95 p-1 object-contain shadow-md border border-amber-400/50"
                />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                    IPS CAMBRIDGE ACADEMY
                  </p>
                  <p className="text-xs text-slate-300 font-medium">
                    Grade 1 to Grade 9 Portal • Leading Through Knowledge
                  </p>
                </div>
              </div>

              <h1 className="font-serif-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Learn Smart &amp; Master Every Skill
              </h1>
              <p className="mt-3 text-sm text-slate-200 max-w-lg leading-relaxed">
                Video Tutorials • Skill Practice • Math &amp; Word Games • Visual Lab • Science &amp; English
              </p>
            </div>

            <div className="mt-7 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <SpringButton
                  onClick={() => onEnterGrade(activeGrade, 'videos')}
                  className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#b8862b] px-6 py-3 text-sm font-extrabold text-white shadow-lg hover:bg-amber-600"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>Continue Grade {activeGrade}</span>
                  <ArrowRight className="h-4 w-4" />
                </SpringButton>

                <SpringButton
                  onClick={() =>
                    onSpeak(
                      `Welcome to International Pioneers School! Choose any class from Grade 1 to Grade 9 to watch Cambridge video lessons and earn SmartScore stars.`
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Listen</span>
                </SpringButton>
              </div>

              <SpringButton
                onClick={onOpenSelectClass}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0d7377] px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-[#0b6165]"
              >
                <GraduationCap className="h-4 w-4" />
                <span>Select Class (Grades 1–9)</span>
              </SpringButton>
            </div>
          </div>

          <div className="md:col-span-6">
            <CampusHeroScene />
          </div>
        </div>
      </SpringCard>

      {/* Choose Your Class (Scenic Stage Cards + 2x2 Grade Pills matching learning-app-tau-seven) */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="font-serif-display text-2xl font-bold">Choose Your Class</h2>
            <p className="text-sm text-[var(--muted)]">
              Tap your exact grade (Grade 1 – Grade 9) to begin
            </p>
          </div>
          <SpringButton
            onClick={onOpenSelectClass}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold hover:border-[#0d7377]"
          >
            Quick Class Modal ▾
          </SpringButton>
        </div>

        <SpringTrailList
          items={STAGE_BANDS}
          className="grid gap-5 md:grid-cols-3"
          renderItem={(band, bIdx) => (
            <SpringTiltCard delay={bIdx * 70} className="flex h-full flex-col overflow-hidden rounded-3xl card-elevated">
              {/* Scenic Banner Header */}
              <div className="relative h-36 overflow-hidden">
                <StageSceneBanner variant={band.scene} />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-black/45 px-3 py-1 text-[10.5px] font-bold text-white backdrop-blur-xs whitespace-nowrap">
                    {band.range}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSpeak(`${band.title}. ${band.range}. ${band.subtitle}`)}
                    aria-label={`Listen to ${band.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs hover:bg-black/65"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2.5 text-white">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/95 text-lg shadow">
                    {band.icon}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif-display text-lg font-bold leading-tight drop-shadow">
                      {band.title}
                    </h3>
                    <p className="text-[11px] text-white/90 truncate drop-shadow">{band.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* 2x2 Grid of Grade Pills + Full-width CTA */}
              <div className="flex flex-1 flex-col justify-between p-4 gap-3.5">
                <div className="grid grid-cols-2 gap-2.5">
                  {band.grades.map((gNum) => {
                    const g = gradeMap[gNum];
                    const isSelected = activeGrade === gNum;
                    return (
                      <SpringButton
                        key={gNum}
                        onClick={() => onEnterGrade(gNum, 'videos')}
                        className={`flex items-center justify-between rounded-2xl border px-3 py-2.5 text-left transition ${
                          isSelected
                            ? 'border-[#1a5e56] bg-[#1a5e56] text-white shadow-sm'
                            : 'border-[var(--border)] bg-[var(--surface-soft)] text-[var(--ink)] hover:border-[#0d7377]'
                        }`}
                      >
                        <span className="text-xs font-extrabold">Grade {gNum}</span>
                        <span className="text-base">{g?.emoji || '📘'}</span>
                      </SpringButton>
                    );
                  })}
                </div>

                <SpringButton
                  onClick={() => onEnterGrade(band.grades[0], 'videos')}
                  className="w-full rounded-2xl text-xs font-extrabold text-white shadow-sm overflow-hidden"
                >
                  <span
                    className="flex w-full items-center justify-center gap-2 rounded-2xl py-2.5"
                    style={{ backgroundColor: band.accent }}
                  >
                    Open Grades {band.grades[0]} – {band.grades[band.grades.length - 1]} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </SpringButton>
              </div>
            </SpringTiltCard>
          )}
        />
      </div>

      {/* Bottom 4 Feature Quick-Jump Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { tab: 'videos', icon: Film, title: 'Video Courses', desc: 'Clips & pause quizzes', color: 'bg-[#132645]' },
          { tab: 'practice', icon: Target, title: 'Skill Practice', desc: 'SmartScore 0–100', color: 'bg-[#1a5e56]' },
          { tab: 'games', icon: Gamepad2, title: 'Play Games', desc: 'Bubbles, Dhow & Sprint', color: 'bg-[#8f1d21]' },
          { tab: 'analytics', icon: Award, title: 'Quizzes & Map', desc: 'Stars & Atlas Report', color: 'bg-[#b8862b]' }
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
