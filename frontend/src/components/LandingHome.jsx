import React from 'react';
import {
  Play,
  Volume2,
  ArrowRight,
  Film,
  Target,
  Headphones,
  BookOpen,
  Mic,
  Pencil,
  Cpu,
  UploadCloud,
  GraduationCap,
  Award
} from 'lucide-react';
import { SpringCard, SpringTiltCard, SpringButton, SpringTrailList } from './SpringPrimitives';
import { StageSceneBanner } from './SceneArtwork';
import { gradeLabel, gradeShort } from '../lib/api';

const STAGE_BANDS = [
  {
    id: 'lower',
    title: 'Little Explorers',
    range: 'KG 1 – Grade 2 • Early Years & Primary',
    subtitle: 'Phonics, Numbers 1–100, Shapes & Understanding the World',
    accent: '#b8862b',
    scene: 'oasis',
    grades: [-1, 0, 1, 2],
    ctaLabel: 'Open KG 1 – Grade 2',
    icon: '🌴'
  },
  {
    id: 'middle',
    title: 'Junior Adventurers',
    range: 'Grades 3 – 6 • Cambridge Primary',
    subtitle: '0096 Maths, 0097 Science, 0058 English, 0059 Computing & 0067 Art',
    accent: '#1a5e56',
    scene: 'harbour',
    grades: [3, 4, 5, 6],
    ctaLabel: 'Open Grades 3 – 6',
    icon: '⛵'
  },
  {
    id: 'upper',
    title: 'Young Scholars',
    range: 'Grades 7 – 9 • Lower Secondary',
    subtitle: '0862 Maths, 0893 Science, 0861 English & 0860 Python/Logic',
    accent: '#132645',
    scene: 'fort',
    grades: [7, 8, 9],
    ctaLabel: 'Open Grades 7 – 9',
    icon: '🏰'
  }
];

export function LandingHome({
  gradesOverview,
  activeGrade,
  onEnterGrade,
  onOpenSelectClass,
  onQuickJumpTab,
  onOpenAdmin,
  onSpeak
}) {
  const gradeMap = Object.fromEntries((gradesOverview || []).map((g) => [g.grade, g]));

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-5 sm:px-6 sm:py-6 space-y-7 sm:space-y-8">
      {/* Hero Academy Card with Real IPS School Campus Photo on Right Half */}
      <SpringCard hoverLift={false} className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[#132645] text-white shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 w-full">
          <div className="min-w-0 flex flex-col justify-between p-5 sm:p-8 lg:p-9 md:col-span-6">
            <div>
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <img
                  src="/images/ips-logo.png"
                  alt="International Pioneers School Official Crest"
                  className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-2xl bg-white/95 p-1 object-contain shadow-md border border-amber-400/60"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
                    IPS CAMBRIDGE ACADEMY
                  </p>
                  <p className="text-xs text-slate-300 font-medium leading-snug">
                    KG 1 to Grade 9 Portal • Leading Through Knowledge
                  </p>
                </div>
              </div>

              <h1 className="font-serif-display text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight break-words">
                Learn Smart &amp; Master Every Skill
              </h1>
              <p className="mt-3 text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed">
                Reading • Writing • Speaking • Listening • Video Courses • SmartScore Maths • Computing &amp; Art
              </p>
            </div>

            <div className="mt-6 sm:mt-7 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                <SpringButton
                  onClick={() => onEnterGrade(activeGrade, 'videos')}
                  className="w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#b8862b] px-5 py-3 text-sm font-extrabold text-white shadow-lg hover:bg-amber-600"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>Continue {gradeLabel(activeGrade)}</span>
                  <ArrowRight className="h-4 w-4" />
                </SpringButton>

                <SpringButton
                  onClick={() =>
                    onSpeak(
                      `Welcome to International Pioneers School! Choose any class from KG 1 to Grade 9 for Reading, Writing, Speaking, Listening, Maths, Science, Computing and Art.`
                    )
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Listen</span>
                </SpringButton>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <SpringButton
                  onClick={onOpenSelectClass}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0d7377] px-4 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-[#0b6165]"
                >
                  <GraduationCap className="h-4 w-4" />
                  <span>Select Class (KG 1 – G9)</span>
                </SpringButton>
                <SpringButton
                  onClick={onOpenAdmin}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-300/40 bg-amber-400/15 px-4 py-2.5 text-xs font-extrabold text-amber-200 hover:bg-amber-400/25"
                >
                  <UploadCloud className="h-4 w-4" />
                  <span>Admin Upload Panel</span>
                </SpringButton>
              </div>
            </div>
          </div>

          {/* Right Half: Uploaded Real IPS School Building Photo (matching reference hero) */}
          <div className="min-w-0 w-full relative md:col-span-6 h-56 sm:h-72 md:h-auto md:min-h-[340px] overflow-hidden bg-slate-900">
            <img
              src="/images/school-campus.jpg"
              alt="Rowad Al-Ilm Al-Dowaliyah International Pioneers School Campus"
              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132645]/90 via-[#132645]/20 to-transparent" />
            <div className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#132645]/80 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-extrabold text-amber-200 backdrop-blur-sm border border-white/15">
              Cambridge International Pathway
            </div>
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2">
              <div className="max-w-full rounded-2xl bg-[#132645]/85 px-3 sm:px-3.5 py-2 backdrop-blur-md border border-white/15">
                <p className="text-xs font-extrabold text-white">Rowad Al-Ilm Al-Dowaliyah • IPS</p>
                <p className="text-[10.5px] sm:text-[11px] text-amber-300 font-semibold leading-snug">
                  Early Years (KG 1–2) • Primary (1–6) • Lower Secondary (7–9)
                </p>
              </div>
            </div>
          </div>
        </div>
      </SpringCard>

      {/* 4 CORE SKILLS QUICK LAUNCH BAR (Reading, Writing, Speaking, Listening) */}
      <SpringCard hoverLift={false} className="rounded-3xl card-elevated p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#0d7377] dark:text-teal-300">
              4 CORE SKILLS (L·R·S·W) • {gradeLabel(activeGrade)}
            </p>
            <h2 className="font-serif-display text-lg sm:text-xl font-bold">
              Jump Straight Into Core Language &amp; Studio Skills
            </h2>
          </div>
          <span className="text-xs font-bold text-[var(--muted)]">
            Cambridge 0058 / 0861 &amp; Early Years
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {[
            { tab: 'reading', icon: BookOpen, label: 'Reading', sub: 'Stories & Vocab', cls: 'bg-[#132645] text-white' },
            { tab: 'writing', icon: Pencil, label: 'Writing', sub: 'Tiles & Sentences', cls: 'bg-[#8f1d21] text-white' },
            { tab: 'speaking', icon: Mic, label: 'Speaking', sub: 'Voice Mic Coach', cls: 'bg-[#0d7377] text-white' },
            { tab: 'listening', icon: Headphones, label: 'Listening', sub: 'Audio & Check', cls: 'bg-[#b8862b] text-white' },
            { tab: 'computing', icon: Cpu, label: 'Computing & Art', sub: '0059/0860 & 0067', cls: 'bg-indigo-700 text-white' },
            { tab: 'admin', icon: UploadCloud, label: 'Admin Upload', sub: 'Live Supabase DB', cls: 'bg-emerald-700 text-white' }
          ].map((btn) => {
            const Icon = btn.icon;
            return (
              <SpringButton
                key={btn.tab}
                onClick={() => onQuickJumpTab(btn.tab)}
                className="flex flex-col items-start gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3 text-left hover:border-[#0d7377] transition"
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-xs ${btn.cls}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 w-full">
                  <p className="text-xs sm:text-sm font-extrabold truncate">{btn.label}</p>
                  <p className="text-[10.5px] text-[var(--muted)] truncate">{btn.sub}</p>
                </div>
              </SpringButton>
            );
          })}
        </div>
      </SpringCard>

      {/* Choose Your Class (3 Stage Cards matching learning-app-tau-seven with KG1-G9) */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="font-serif-display text-xl sm:text-2xl font-bold">Choose Your Class</h2>
            <p className="text-xs sm:text-sm text-[var(--muted)]">
              Tap your exact class (KG 1 – Grade 9) aligned with Cambridge Curriculum PDFs
            </p>
          </div>
          <SpringButton
            onClick={onOpenSelectClass}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold hover:border-[#0d7377]"
          >
            Select Class Modal ▾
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
                  <span className="rounded-full bg-black/50 px-3 py-1 text-[10.5px] font-bold text-white backdrop-blur-xs truncate">
                    {band.range}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSpeak(`${band.title}. ${band.range}. ${band.subtitle}`)}
                    aria-label={`Listen to ${band.title}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs hover:bg-black/70"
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
                    <p className="text-[11px] text-white/95 truncate drop-shadow">{band.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* 2x2 Grid of Class Pills + Full-width CTA */}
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
                        <span className="text-xs font-extrabold">{g?.label || gradeLabel(gNum)}</span>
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
                    {band.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </SpringButton>
              </div>
            </SpringTiltCard>
          )}
        />
      </div>

      {/* Bottom 4 Feature Quick-Jump Cards */}
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { tab: 'videos', icon: Film, title: 'Video Courses', desc: 'Clips & pause quizzes', color: 'bg-[#132645]' },
          { tab: 'reading', icon: BookOpen, title: 'Reading & Listening', desc: 'Cambridge stories & audio', color: 'bg-[#1a5e56]' },
          { tab: 'speaking', icon: Mic, title: 'Speaking & Writing', desc: 'Mic coach & word tiles', color: 'bg-[#8f1d21]' },
          { tab: 'analytics', icon: Award, title: 'Quizzes & Map', desc: `${gradeShort(activeGrade)} Stars & Atlas`, color: 'bg-[#b8862b]' }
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
