import React from 'react';
import {
  Play,
  Volume2,
  ArrowRight,
  Film,
  FlaskConical,
  Headphones,
  BookOpen,
  Mic,
  Pencil,
  Cpu,
  GraduationCap,
  Award
} from 'lucide-react';
import { SpringCard, SpringTiltCard, SpringButton, SpringTrailList } from './SpringPrimitives';
import { StageSceneBanner } from './SceneArtwork';
import { useI18n } from '../lib/i18n';

const STAGE_BANDS = [
  {
    id: 'lower',
    titleKey: 'bandLowerTitle',
    rangeKey: 'bandLowerRange',
    subKey: 'bandLowerSub',
    accent: '#b8862b',
    scene: 'oasis',
    grades: [-1, 0, 1, 2],
    ctaKey: 'bandLowerCta',
    icon: '🌴'
  },
  {
    id: 'middle',
    titleKey: 'bandMiddleTitle',
    rangeKey: 'bandMiddleRange',
    subKey: 'bandMiddleSub',
    accent: '#1a5e56',
    scene: 'harbour',
    grades: [3, 4, 5, 6],
    ctaKey: 'bandMiddleCta',
    icon: '⛵'
  },
  {
    id: 'upper',
    titleKey: 'bandUpperTitle',
    rangeKey: 'bandUpperRange',
    subKey: 'bandUpperSub',
    accent: '#132645',
    scene: 'fort',
    grades: [7, 8, 9],
    ctaKey: 'bandUpperCta',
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
  const { isAr, t, tGrade, tShortGrade } = useI18n();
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
                    {t('heroEyebrow')}
                  </p>
                  <p className="text-xs text-slate-300 font-medium leading-snug">
                    {t('heroTagline')}
                  </p>
                </div>
              </div>

              <h1 className="font-serif-display text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight break-words">
                {t('heroTitle')}
              </h1>
              <p className="mt-3 text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed">
                {t('heroSub')}
              </p>
            </div>

            <div className="mt-6 sm:mt-7 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                <SpringButton
                  onClick={() => onEnterGrade(activeGrade, 'videos')}
                  className="w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#b8862b] px-5 py-3 text-sm font-extrabold text-white shadow-lg hover:bg-amber-600"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>{t('heroContinuePrefix')} {tGrade(activeGrade)}</span>
                  <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                </SpringButton>

                <SpringButton
                  onClick={() =>
                    onSpeak(
                      isAr
                        ? 'مرحباً بكم في مدرسة رواد العلم الدولية! اختر صفك من روضة ١ إلى الصف التاسع للقراءة والكتابة والتحدث والاستماع والرياضيات والعلوم والحوسبة والفنون.'
                        : 'Welcome to International Pioneers School! Choose any class from KG 1 to Grade 9 for Reading, Writing, Speaking, Listening, Maths, Science, Computing and Art.'
                    )
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>{t('heroListen')}</span>
                </SpringButton>
              </div>

              <SpringButton
                onClick={onOpenSelectClass}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0d7377] px-4 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-[#0b6165]"
              >
                <GraduationCap className="h-4 w-4" />
                <span>{t('heroSelectClass')}</span>
              </SpringButton>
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
              {t('campusBadgeTop')}
            </div>
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2">
              <div className="max-w-full rounded-2xl bg-[#132645]/85 px-3 sm:px-3.5 py-2 backdrop-blur-md border border-white/15">
                <p className="text-xs font-extrabold text-white">{t('campusName')}</p>
                <p className="text-[10.5px] sm:text-[11px] text-amber-300 font-semibold leading-snug">
                  {t('campusPath')}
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
              {t('coreStripEyebrow')} • {tGrade(activeGrade)}
            </p>
            <h2 className="font-serif-display text-lg sm:text-xl font-bold">
              {t('coreStripTitle')}
            </h2>
          </div>
          <span className="text-xs font-bold text-[var(--muted)]">
            {t('coreStripSub')}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {[
            { tab: 'reading', icon: BookOpen, label: t('readingLabel'), sub: t('readingSub'), cls: 'bg-[#132645] text-white' },
            { tab: 'writing', icon: Pencil, label: t('writingLabel'), sub: t('writingSub'), cls: 'bg-[#8f1d21] text-white' },
            { tab: 'speaking', icon: Mic, label: t('speakingLabel'), sub: t('speakingSub'), cls: 'bg-[#0d7377] text-white' },
            { tab: 'listening', icon: Headphones, label: t('listeningLabel'), sub: t('listeningSub'), cls: 'bg-[#b8862b] text-white' },
            { tab: 'computing', icon: Cpu, label: t('computingArtLabel'), sub: t('computingArtSub'), cls: 'bg-indigo-700 text-white' },
            { tab: 'science', icon: FlaskConical, label: t('scienceLabLabel'), sub: t('scienceLabSub'), cls: 'bg-emerald-700 text-white' }
          ].map((btn) => {
            const Icon = btn.icon;
            return (
              <SpringButton
                key={btn.tab}
                onClick={() => onQuickJumpTab(btn.tab)}
                className={`flex flex-col items-start gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3 hover:border-[#0d7377] transition ${isAr ? 'text-right' : 'text-left'}`}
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
            <h2 className="font-serif-display text-xl sm:text-2xl font-bold">{t('chooseClassTitle')}</h2>
            <p className="text-xs sm:text-sm text-[var(--muted)]">
              {t('chooseClassSub')}
            </p>
          </div>
          <SpringButton
            onClick={onOpenSelectClass}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold hover:border-[#0d7377]"
          >
            {t('selectClassModalBtn')}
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
                    {t(band.rangeKey)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSpeak(`${t(band.titleKey)}. ${t(band.rangeKey)}. ${t(band.subKey)}`)}
                    aria-label={`Listen to ${t(band.titleKey)}`}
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
                      {t(band.titleKey)}
                    </h3>
                    <p className="text-[11px] text-white/95 truncate drop-shadow">{t(band.subKey)}</p>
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
                        className={`flex items-center justify-between rounded-2xl border px-3 py-2.5 transition ${
                          isSelected
                            ? 'border-[#1a5e56] bg-[#1a5e56] text-white shadow-sm'
                            : 'border-[var(--border)] bg-[var(--surface-soft)] text-[var(--ink)] hover:border-[#0d7377]'
                        } ${isAr ? 'text-right' : 'text-left'}`}
                      >
                        <span className="text-xs font-extrabold">{tGrade(gNum)}</span>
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
                    {t(band.ctaKey)} <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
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
          { tab: 'videos', icon: Film, title: t('bottomVideos'), desc: t('bottomVideosSub'), color: 'bg-[#132645]' },
          { tab: 'reading', icon: BookOpen, title: t('bottomReadListen'), desc: t('bottomReadListenSub'), color: 'bg-[#1a5e56]' },
          { tab: 'speaking', icon: Mic, title: t('bottomSpeakWrite'), desc: t('bottomSpeakWriteSub'), color: 'bg-[#8f1d21]' },
          { tab: 'analytics', icon: Award, title: t('bottomReport'), desc: `${tShortGrade(activeGrade)} • ${t('bottomReportSub')}`, color: 'bg-[#b8862b]' }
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
              <ArrowRight className={`h-4 w-4 text-[var(--muted)] ${isAr ? 'rotate-180' : ''}`} />
            </SpringCard>
          );
        })}
      </div>
    </div>
  );
}
