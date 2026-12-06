import React, { useState, useEffect } from 'react';
import {
  Search,
  NotebookPen,
  Bell,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  ArrowLeft,
  Film,
  Target,
  Gamepad2,
  Sparkles,
  BarChart3,
  Sliders,
  FlaskConical,
  BookOpen,
  Headphones,
  Mic,
  Pencil,
  Cpu,
  Palette,
  GraduationCap,
  X,
  Star,
  Languages,
  Menu
} from 'lucide-react';
import { api, coerceGrade, FALLBACK_GRADES_OVERVIEW } from './lib/api';
import { I18nProvider, useI18n } from './lib/i18n';
import { speakText, playChime, attachAudioUnlockListeners } from './lib/speech';
import {
  SpringButton,
  SpringModal,
  SpringTabPanel,
  SpringNumber,
  SpringProgressBar
} from './components/SpringPrimitives';
import { SelectClassModal } from './components/SelectClassModal';
import { SalemMascot } from './components/SceneArtwork';
import { LandingHome } from './components/LandingHome';
import { VideoCoursesTab } from './components/VideoCoursesTab';
import { PracticeTab } from './components/PracticeTab';
import { GamesTab } from './components/GamesTab';
import { QuizzesTab } from './components/QuizzesTab';
import { VisualLabTab } from './components/VisualLabTab';
import { ScienceStudioTab } from './components/ScienceStudioTab';
import { EnglishStudioTab } from './components/EnglishStudioTab';
import { ComputingArtTab } from './components/ComputingArtTab';
import { AnalyticsTab } from './components/AnalyticsTab';
import { AdminPanelTab } from './components/AdminPanelTab';

const TABS = [
  { id: 'videos', groupKey: 'grpLearning', labelKey: 'tabVideos', guideKey: 'guideVideos', icon: Film },
  { id: 'practice', groupKey: 'grpLearning', labelKey: 'tabPractice', guideKey: 'guidePractice', icon: Target },
  { id: 'games', groupKey: 'grpLearning', labelKey: 'tabGames', guideKey: 'guideGames', icon: Gamepad2 },
  { id: 'quizzes', groupKey: 'grpLearning', labelKey: 'tabQuizzes', guideKey: 'guideQuizzes', icon: Sparkles },
  { id: 'analytics', groupKey: 'grpLearning', labelKey: 'tabAnalytics', guideKey: 'guideAnalytics', icon: BarChart3 },

  { id: 'listening', groupKey: 'grpCore', labelKey: 'tabListening', guideKey: 'guideListening', icon: Headphones },
  { id: 'reading', groupKey: 'grpCore', labelKey: 'tabReading', guideKey: 'guideReading', icon: BookOpen },
  { id: 'speaking', groupKey: 'grpCore', labelKey: 'tabSpeaking', guideKey: 'guideSpeaking', icon: Mic },
  { id: 'writing', groupKey: 'grpCore', labelKey: 'tabWriting', guideKey: 'guideWriting', icon: Pencil },

  { id: 'computing', groupKey: 'grpStudios', labelKey: 'tabComputing', guideKey: 'guideComputing', icon: Cpu },
  { id: 'art', groupKey: 'grpStudios', labelKey: 'tabArt', guideKey: 'guideArt', icon: Palette },
  { id: 'science', groupKey: 'grpStudios', labelKey: 'tabScience', guideKey: 'guideScience', icon: FlaskConical },
  { id: 'lab', groupKey: 'grpStudios', labelKey: 'tabLab', guideKey: 'guideLab', icon: Sliders }
];

const TAB_GROUP_KEYS = ['grpLearning', 'grpCore', 'grpStudios'];

const isAdminPath = () =>
  typeof window !== 'undefined' && window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/admin';

const OUTFIT_EMOJI = {
  classic_kuma: '🧢',
  desert_explorer: '🥽',
  science_lab: '🥼',
  golden_cape: '🦸',
  scholar_specs: '👓'
};

const DEFAULT_STUDENT_STATE = {
  profile: {
    active_grade: 4,
    total_stars: 8,
    streak_days: 5,
    active_outfit: 'classic_kuma',
    theme_mode: 'light',
    arabic_hints: true,
    audio_enabled: true
  },
  skillProgress: {},
  badges: ['first_star'],
  studyNotes: {}
};

function buildFallbackCurriculum(grade, gradesList = FALLBACK_GRADES_OVERVIEW) {
  const clean = coerceGrade(grade, 4);
  const meta = gradesList.find((g) => coerceGrade(g.grade, 4) === clean) || FALLBACK_GRADES_OVERVIEW[6];
  return {
    ...meta,
    grade: clean,
    topics: [],
    resources: [],
    customEnglish: [],
    customStudio: []
  };
}

function AppShell({ uiLang, setUiLang }) {
  const { isAr, t, tGrade, tShortGrade } = useI18n();

  const [gradesOverview, setGradesOverview] = useState(FALLBACK_GRADES_OVERVIEW);
  const [curriculum, setCurriculum] = useState(() => buildFallbackCurriculum(4));
  const [studentState, setStudentState] = useState(DEFAULT_STUDENT_STATE);
  const [loading, setLoading] = useState(true);

  const [isAdminRoute, setIsAdminRoute] = useState(isAdminPath);
  const [inWorkspace, setInWorkspace] = useState(false);
  const [activeTab, setActiveTab] = useState('videos');
  const [selectedSkillId, setSelectedSkillId] = useState(null);

  // Modals & Mobile Drawer
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectClassOpen, setSelectClassOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifUnread, setNotifUnread] = useState(true);

  useEffect(() => {
    const onPop = () => setIsAdminRoute(isAdminPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const exitAdminRoute = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
  };

  const profile = studentState?.profile || DEFAULT_STUDENT_STATE.profile;
  const activeGrade = coerceGrade(profile.active_grade, 4);
  const darkTheme = profile.theme_mode === 'dark';
  const arabicHints = isAr || profile.arabic_hints !== false;
  const audioEnabled = profile.audio_enabled !== false;

  useEffect(() => {
    attachAudioUnlockListeners();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkTheme);
  }, [darkTheme]);

  // Initial load: grades overview + student profile from Live Backend with resilient fallback
  useEffect(() => {
    let cancelled = false;
    async function boot() {
      try {
        const [ovRes, stRes] = await Promise.allSettled([api.getOverview(), api.getStudent()]);
        if (cancelled) return;

        const nextGrades =
          ovRes.status === 'fulfilled' && Array.isArray(ovRes.value?.grades) && ovRes.value.grades.length > 0
            ? ovRes.value.grades
            : FALLBACK_GRADES_OVERVIEW;
        setGradesOverview(nextGrades);

        const nextStudent =
          stRes.status === 'fulfilled' && stRes.value?.profile ? stRes.value : DEFAULT_STUDENT_STATE;
        setStudentState(nextStudent);

        const g = coerceGrade(nextStudent?.profile?.active_grade, 4);
        setNoteDraft(nextStudent?.studyNotes?.[g] || '');

        try {
          const cur = await api.getGradeCurriculum(g);
          if (!cancelled && cur) {
            setCurriculum(cur);
            const firstSkill = cur?.topics?.[0]?.skills?.[0]?.id;
            if (firstSkill) setSelectedSkillId(firstSkill);
          }
        } catch {
          if (!cancelled) {
            setCurriculum(buildFallbackCurriculum(g, nextGrades));
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    boot();
    return () => {
      cancelled = true;
    };
  }, []);

  const refreshCurrentGradeCurriculum = async (targetGrade = activeGrade) => {
    const clean = coerceGrade(targetGrade, activeGrade);
    try {
      const cur = await api.getGradeCurriculum(clean);
      if (clean === activeGrade && cur) {
        setCurriculum(cur);
      }
    } catch {
      // Preserve current view cleanly if offline
    }
  };

  // Switch grade across KG 1 (-1), KG 2 (0), Grade 1..9 cleanly & optimistically
  const switchGrade = async (gradeVal, targetTab = null) => {
    const cleanGrade = coerceGrade(gradeVal, 4);
    setStudentState((prev) => ({
      ...(prev || DEFAULT_STUDENT_STATE),
      profile: { ...(prev?.profile || DEFAULT_STUDENT_STATE.profile), active_grade: cleanGrade }
    }));
    setNoteDraft(studentState?.studyNotes?.[cleanGrade] || '');
    setInWorkspace(true);
    setMobileMenuOpen(false);
    if (targetTab) setActiveTab(targetTab);

    const [curRes, prefRes] = await Promise.allSettled([
      api.getGradeCurriculum(cleanGrade),
      api.updatePreferences({ active_grade: cleanGrade })
    ]);

    if (curRes.status === 'fulfilled' && curRes.value) {
      setCurriculum(curRes.value);
      const firstSkill = curRes.value?.topics?.[0]?.skills?.[0]?.id;
      if (firstSkill) setSelectedSkillId(firstSkill);
    } else {
      setCurriculum((prev) =>
        prev && coerceGrade(prev.grade, 4) === cleanGrade ? prev : buildFallbackCurriculum(cleanGrade, gradesOverview)
      );
    }

    if (prefRes.status === 'fulfilled' && prefRes.value?.profile) {
      setStudentState((prev) => ({ ...(prev || DEFAULT_STUDENT_STATE), profile: prefRes.value.profile }));
    }
  };

  // Search debounce with safe fallback
  useEffect(() => {
    if (!searchOpen) return undefined;
    const timer = setTimeout(async () => {
      try {
        const res = await api.search(searchQuery);
        setSearchResults(res.results || []);
      } catch {
        const q = searchQuery.trim().toLowerCase();
        const localGrades = gradesOverview
          .filter((g) => !q || g.label.toLowerCase().includes(q) || g.band.toLowerCase().includes(q))
          .slice(0, 6)
          .map((g) => ({
            kind: 'grade',
            grade: g.grade,
            badge: g.emoji,
            title: `${tGrade(g.grade)} • ${g.band}`,
            subtitle: g.cefr
          }));
        setSearchResults(localGrades);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [searchQuery, searchOpen, gradesOverview, tGrade]);

  const togglePref = async (key, value) => {
    setStudentState((prev) => ({
      ...(prev || DEFAULT_STUDENT_STATE),
      profile: { ...(prev?.profile || DEFAULT_STUDENT_STATE.profile), [key]: value }
    }));
    try {
      const res = await api.updatePreferences({ [key]: value });
      if (res?.profile) {
        setStudentState((prev) => ({ ...(prev || DEFAULT_STUDENT_STATE), profile: res.profile }));
      }
    } catch {
      // Optimistic preference remains active even if backend sync fails
    }
  };

  const toggleLanguage = () => {
    const nextLang = uiLang === 'ar' ? 'en' : 'ar';
    setUiLang(nextLang);
    if (nextLang === 'ar' && profile.arabic_hints === false) {
      togglePref('arabic_hints', true);
    }
  };

  const handleSaveNote = async (text) => {
    setNoteDraft(text);
    setStudentState((prev) => ({
      ...(prev || DEFAULT_STUDENT_STATE),
      studyNotes: { ...(prev?.studyNotes || {}), [activeGrade]: text }
    }));
    try {
      await api.saveNote(activeGrade, text);
    } catch {
      // Keep local draft active
    }
  };

  const handleVideoComplete = async (skillId, stars) => {
    try {
      const res = await api.completeVideo(skillId, stars);
      if (res?.state) setStudentState(res.state);
      return res;
    } catch {
      return { ok: true };
    }
  };

  const handlePracticeSkill = (skillId) => {
    setSelectedSkillId(skillId);
    setInWorkspace(true);
    setActiveTab('practice');
  };

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setInWorkspace(true);
    setMobileMenuOpen(false);
  };

  const allGradeSkills = (curriculum?.topics || []).flatMap((tp) => tp.skills || []);
  const overallProgress = allGradeSkills.length
    ? Math.round(
        allGradeSkills.reduce(
          (acc, s) => acc + (studentState?.skillProgress?.[s.id]?.smart_score || 0),
          0
        ) / allGradeSkills.length
      )
    : 0;

  const activeTabMeta = TABS.find((tb) => tb.id === activeTab) || TABS[0];
  const isLanguageCoreTab = ['listening', 'reading', 'speaking', 'writing'].includes(activeTab);
  const isComputingArtTab = ['computing', 'art'].includes(activeTab);

  if (loading && !isAdminRoute) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--canvas)]">
        <div className="text-center space-y-3">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#0d7377] border-t-transparent" />
          <p className="font-serif-display text-lg font-bold">{t('loadingPortal')}</p>
        </div>
      </div>
    );
  }

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] flex flex-col">
        <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/images/ips-logo.png"
                alt="International Pioneers School"
                className="h-10 w-10 shrink-0 rounded-full bg-white p-0.5 object-contain border border-amber-400/50"
              />
              <div className="min-w-0">
                <p className="font-serif-display text-sm sm:text-base font-extrabold truncate">
                  {t('schoolName')} • Admin Portal
                </p>
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#0d7377] dark:text-teal-300">
                  Curriculum &amp; Resource Manager (/admin)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <SpringButton
                onClick={exitAdminRoute}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2 text-xs font-extrabold hover:border-[#0d7377]"
              >
                <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                <span>Student App</span>
              </SpringButton>
              <SpringButton
                onClick={() => togglePref('theme_mode', darkTheme ? 'light' : 'dark')}
                aria-label="Toggle dark mode"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#132645] text-white"
              >
                {darkTheme ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4" />}
              </SpringButton>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          <AdminPanelTab
            gradesOverview={gradesOverview}
            activeGrade={activeGrade}
            curriculum={curriculum}
            onContentChanged={refreshCurrentGradeCurriculum}
          />
        </main>
      </div>
    );
  }

  const activeGuideText = t(activeTabMeta.guideKey);

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] flex flex-col">
      {/* Clean Responsive School Portal Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {inWorkspace ? (
              <>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open mobile navigation"
                  className="inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-soft)]"
                >
                  <Menu className="h-4 w-4" />
                </button>
                <SpringButton
                  onClick={() => setInWorkspace(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-2.5 sm:px-3 py-2 text-xs font-bold hover:border-[#0d7377]"
                >
                  <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                  <span className="hidden sm:inline">{t('homeBtn')}</span>
                </SpringButton>
              </>
            ) : null}

            <button
              type="button"
              onClick={() => setInWorkspace(false)}
              className={`flex items-center gap-2 sm:gap-2.5 min-w-0 ${isAr ? 'text-right' : 'text-left'}`}
            >
              <img
                src="/images/ips-logo.png"
                alt="International Pioneers School Crest"
                className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 rounded-full bg-white p-0.5 object-contain shadow-sm border border-amber-400/50"
              />
              <div className="min-w-0">
                <p className="font-serif-display text-xs sm:text-base font-extrabold truncate">
                  {inWorkspace ? `${tGrade(activeGrade)} • ${curriculum?.band || 'IPS Cambridge'}` : t('schoolName')}
                </p>
                <p className="text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-wider text-[#8f1d21] dark:text-amber-300 truncate">
                  {t('portalSub')}
                </p>
              </div>
            </button>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Search Pill */}
            <SpringButton
              onClick={() => {
                setSearchQuery('');
                setSearchOpen(true);
              }}
              aria-label="Search lessons, grades, or skills"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-2 sm:px-3.5 py-2 text-xs font-semibold text-[var(--muted)] hover:border-[#0d7377]"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{t('searchPlaceholder')}</span>
            </SpringButton>

            {/* Select Class Pill */}
            <SpringButton
              onClick={() => setSelectClassOpen(true)}
              className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#8f1d21] px-2.5 sm:px-3.5 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-[#731518]"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t('classWord')}</span>
              <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">{tShortGrade(activeGrade)}</span>
            </SpringButton>

            {/* Bilingual UI Language Toggle (Always Visible on Mobile & Desktop) */}
            <SpringButton
              onClick={toggleLanguage}
              title="Switch English / Arabic UI"
              aria-label="Switch Language"
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 sm:px-3 py-2 text-xs font-extrabold ${
                isAr
                  ? 'border-[#0d7377] bg-[#0d7377] text-white'
                  : 'border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]'
              }`}
            >
              <Languages className="h-3.5 w-3.5 shrink-0" />
              <span>{t('arabicToggleBtn')}</span>
            </SpringButton>

            {/* Quick Notes */}
            <SpringButton
              onClick={() => setNotesOpen(true)}
              aria-label="Quick Study Notes"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]"
            >
              <NotebookPen className="h-4 w-4" />
            </SpringButton>

            {/* Notifications */}
            <div className="relative hidden sm:block">
              <SpringButton
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setNotifUnread(false);
                }}
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] hover:border-[#0d7377]"
              >
                <Bell className="h-4 w-4" />
                {notifUnread && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-amber-500" />
                )}
              </SpringButton>

              {notifOpen && (
                <div className={`absolute ${isAr ? 'left-0' : 'right-0'} mt-2 w-72 rounded-2xl card-elevated p-4 z-50 space-y-2.5`}>
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                    <span className="text-xs font-extrabold">{t('notifications')}</span>
                    <button type="button" onClick={() => setNotifOpen(false)} className="text-xs font-bold text-[#0d7377]">
                      {t('close')}
                    </button>
                  </div>
                  <div className="rounded-xl bg-[var(--surface-soft)] p-2.5 text-xs">
                    <p className="font-extrabold">📊 {tGrade(activeGrade)}: {overallProgress}% {t('classMastery')}</p>
                    <p className="text-[var(--muted)]">{profile.total_stars} {t('starsWord')} • {profile.streak_days} {t('streakWord')}</p>
                  </div>
                  <div className="rounded-xl bg-[var(--surface-soft)] p-2.5 text-xs">
                    <p className="font-extrabold">🎬 {t('tabVideos')}</p>
                    <p className="text-[var(--muted)]">{t('guideVideos')}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Stars Pill */}
            <SpringButton
              onClick={() => handleSelectTab('analytics')}
              className="hidden sm:inline-flex items-center gap-1 rounded-xl bg-amber-100 dark:bg-amber-900/40 px-2.5 py-2 text-xs font-extrabold text-amber-800 dark:text-amber-200"
            >
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <SpringNumber value={profile.total_stars || 0} />
            </SpringButton>

            {/* Theme Mode */}
            <SpringButton
              onClick={() => togglePref('theme_mode', darkTheme ? 'light' : 'dark')}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#132645] text-white"
            >
              {darkTheme ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4" />}
            </SpringButton>

            {/* Voice Audio (Always visible on Mobile & Desktop) */}
            <SpringButton
              onClick={() => {
                const nextAudio = !audioEnabled;
                togglePref('audio_enabled', nextAudio);
                if (nextAudio) playChime('step', true);
              }}
              aria-label="Toggle voice audio"
              className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                audioEnabled
                  ? 'border-teal-300 bg-teal-50 dark:bg-teal-900/40 text-[#0d7377] dark:text-teal-200'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </SpringButton>
          </div>
        </div>
      </header>

      {/* Main Content: Landing Home OR Grade Workspace */}
      {!inWorkspace ? (
        <main className="flex-1">
          <LandingHome
            gradesOverview={gradesOverview}
            activeGrade={activeGrade}
            onEnterGrade={(g, tab) => switchGrade(g, tab)}
            onOpenSelectClass={() => setSelectClassOpen(true)}
            onQuickJumpTab={(tab) => switchGrade(activeGrade, tab)}
            onSpeak={(txt) => speakText(txt, { enabled: audioEnabled })}
          />
        </main>
      ) : (
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-5 px-3.5 py-4 sm:px-6 sm:py-5">
          {/* Left Navigation Sidebar (Desktop) */}
          <aside className="hidden lg:flex w-64 shrink-0 flex-col gap-3.5 rounded-3xl card-elevated p-4 self-start sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="flex items-center gap-3 pb-2 border-b border-[var(--border)]">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-0.5 border border-[var(--border)]">
                <img src="/images/ips-logo.png" alt="IPS Crest" className="h-full w-full object-contain" />
                <span className="absolute -bottom-1 -right-1 text-xs" title="Equipped Outfit">
                  {OUTFIT_EMOJI[profile.active_outfit] || '🧢'}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-serif-display text-sm font-bold leading-tight truncate">{t('schoolShort')}</p>
                <p className="text-[11px] font-bold text-[#8f1d21] dark:text-amber-300 truncate">
                  {tGrade(activeGrade)} • {curriculum?.cefr}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3 space-y-2">
              <div className="flex justify-between text-xs font-extrabold">
                <span>{t('classMastery')}</span>
                <span className="text-[#0d7377] dark:text-teal-300">{overallProgress}%</span>
              </div>
              <SpringProgressBar percent={overallProgress} barClass="bg-[#0d7377]" />
              <div className="flex justify-between text-[11px] font-bold text-[var(--muted)]">
                <span>⭐ {profile.total_stars} {t('starsWord')}</span>
                <span>🔥 {profile.streak_days} {t('streakWord')}</span>
              </div>
            </div>

            {TAB_GROUP_KEYS.map((groupKey) => (
              <div key={groupKey} className="space-y-1">
                <p className="px-2 text-[10px] font-extrabold uppercase tracking-widest text-[#8f1d21] dark:text-amber-300">
                  {t(groupKey)}
                </p>
                {TABS.filter((tb) => tb.groupKey === groupKey).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-xs font-bold transition ${
                        active
                          ? 'bg-[#132645] text-white shadow-sm'
                          : 'text-[var(--ink)] hover:bg-[var(--surface-soft)]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{t(tab.labelKey)}</span>
                    </button>
                  );
                })}
              </div>
            ))}

            <SpringButton
              onClick={() => setSelectClassOpen(true)}
              className="mt-1 w-full rounded-2xl border border-[#0d7377] bg-teal-50/70 dark:bg-teal-950/40 py-2.5 text-xs font-extrabold text-[#0d7377] dark:text-teal-200"
            >
              {t('switchClassBtn')}
            </SpringButton>

            {/* Study Helpers section */}
            <div className="border-t border-[var(--border)] pt-3 space-y-1.5">
              <p className="px-2 text-[10px] font-extrabold uppercase tracking-widest text-[var(--muted)]">
                {t('grpHelpers')}
              </p>
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-bold hover:bg-[var(--surface-soft)]"
              >
                <span>{t('arabicUiHelper')}</span>
                <span className={isAr ? 'text-[#0d7377] dark:text-teal-300' : 'text-[var(--muted)]'}>
                  {isAr ? t('on') : t('off')}
                </span>
              </button>
              <button
                type="button"
                onClick={() => togglePref('audio_enabled', !audioEnabled)}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-bold hover:bg-[var(--surface-soft)]"
              >
                <span>{t('voiceAudio')}</span>
                <span className={audioEnabled ? 'text-[#0d7377] dark:text-teal-300' : 'text-[var(--muted)]'}>
                  {audioEnabled ? t('on') : t('off')}
                </span>
              </button>
              <button
                type="button"
                onClick={() => togglePref('theme_mode', darkTheme ? 'light' : 'dark')}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-bold hover:bg-[var(--surface-soft)]"
              >
                <span>{t('themeMode')}</span>
                <span className="text-[#132645] dark:text-amber-300">{darkTheme ? t('dark') : t('light')}</span>
              </button>
            </div>
          </aside>

          {/* Main Workspace Area */}
          <main className="flex-1 min-w-0 space-y-4 sm:space-y-5">
            {/* Mobile / Tablet Horizontal Scrollable All-Tab Pill Rail */}
            <div className="flex lg:hidden gap-2 overflow-x-auto no-scrollbar pb-1">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold ${
                      active
                        ? 'border-[#132645] bg-[#132645] text-white shadow-sm'
                        : 'border-[var(--border)] bg-[var(--surface)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t(tab.labelKey)}</span>
                  </button>
                );
              })}
            </div>

            {/* Mascot Guide Banner */}
            <div className={`flex items-center justify-between gap-3 rounded-2xl card-elevated px-4 py-3 ${isAr ? 'border-r-4 border-r-[#132645]' : 'border-l-4 border-l-[#132645]'}`}>
              <div className="flex items-center gap-3 min-w-0">
                <SalemMascot outfit={profile.active_outfit} size={42} />
                <p className="text-xs sm:text-sm font-bold leading-snug line-clamp-2">{activeGuideText}</p>
              </div>
              <SpringButton
                onClick={() => speakText(activeGuideText, { enabled: audioEnabled })}
                aria-label="Listen to guide"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0d7377] text-white"
              >
                <Volume2 className="h-4 w-4" />
              </SpringButton>
            </div>

            {/* Distinct Tab Panels with React Spring Transitions */}
            <div className="relative">
              <SpringTabPanel viewKey={`${activeGrade}-${activeTab}`}>
                {activeTab === 'videos' && (
                  <VideoCoursesTab
                    curriculum={curriculum}
                    gradesOverview={gradesOverview}
                    activeGrade={activeGrade}
                    skillProgress={studentState?.skillProgress}
                    arabicHints={arabicHints}
                    audioEnabled={audioEnabled}
                    onSelectGrade={(g) => switchGrade(g, 'videos')}
                    onJumpTab={(tb) => setActiveTab(tb)}
                    onPracticeSkill={handlePracticeSkill}
                    onVideoComplete={handleVideoComplete}
                  />
                )}
                {activeTab === 'practice' && (
                  <PracticeTab
                    curriculum={curriculum}
                    selectedSkillId={selectedSkillId}
                    skillProgress={studentState?.skillProgress}
                    audioEnabled={audioEnabled}
                    onSelectSkill={(id) => setSelectedSkillId(id)}
                    onPracticeSaved={(nextState) => setStudentState(nextState)}
                    onOpenVideosTab={() => setActiveTab('videos')}
                  />
                )}
                {activeTab === 'games' && (
                  <GamesTab
                    curriculum={curriculum}
                    activeGrade={activeGrade}
                    audioEnabled={audioEnabled}
                    onGameSaved={(nextState) => setStudentState(nextState)}
                  />
                )}
                {activeTab === 'quizzes' && (
                  <QuizzesTab
                    curriculum={curriculum}
                    activeGrade={activeGrade}
                    audioEnabled={audioEnabled}
                    onQuizSaved={(nextState) => setStudentState(nextState)}
                  />
                )}
                {activeTab === 'lab' && (
                  <VisualLabTab activeGrade={activeGrade} audioEnabled={audioEnabled} />
                )}
                {activeTab === 'science' && (
                  <ScienceStudioTab
                    curriculum={curriculum}
                    activeGrade={activeGrade}
                    arabicHints={arabicHints}
                    audioEnabled={audioEnabled}
                    onAwardSaved={(nextState) => setStudentState(nextState)}
                  />
                )}
                {isLanguageCoreTab && (
                  <EnglishStudioTab
                    curriculum={curriculum}
                    activeGrade={activeGrade}
                    initialSubTab={activeTab}
                    arabicHints={arabicHints}
                    audioEnabled={audioEnabled}
                    onSubTabChange={(m) => setActiveTab(m)}
                    onAwardSaved={(nextState) => setStudentState(nextState)}
                  />
                )}
                {isComputingArtTab && (
                  <ComputingArtTab
                    curriculum={curriculum}
                    activeGrade={activeGrade}
                    initialMode={activeTab}
                    arabicHints={arabicHints}
                    audioEnabled={audioEnabled}
                    onAwardSaved={(nextState) => setStudentState(nextState)}
                  />
                )}
                {activeTab === 'analytics' && (
                  <AnalyticsTab
                    curriculum={curriculum}
                    studentState={studentState}
                    activeGrade={activeGrade}
                    onPracticeSkill={handlePracticeSkill}
                    onStateUpdated={(nextState) => setStudentState(nextState)}
                  />
                )}
              </SpringTabPanel>
            </div>
          </main>
        </div>
      )}

      {/* Responsive Mobile Navigation Drawer */}
      <SpringModal isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} maxWidth="max-w-sm">
        <div className="bg-[var(--surface)] p-5 space-y-4 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <div className="flex items-center gap-2.5">
              <img src="/images/ips-logo.png" alt="IPS" className="h-9 w-9 rounded-full bg-white p-0.5" />
              <div>
                <p className="font-serif-display text-sm font-bold">{t('ipsNavigation')}</p>
                <p className="text-[11px] font-bold text-[#0d7377]">{tGrade(activeGrade)} • ⭐ {profile.total_stars}</p>
              </div>
            </div>
            <button type="button" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-1.5 bg-[var(--surface-soft)]">
              <X className="h-4 w-4" />
            </button>
          </div>

          {TAB_GROUP_KEYS.map((groupKey) => (
            <div key={groupKey} className="space-y-1">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#8f1d21] dark:text-amber-300">
                {t(groupKey)}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {TABS.filter((tb) => tb.groupKey === groupKey).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectTab(tab.id)}
                      className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-bold ${
                        active ? 'border-[#132645] bg-[#132645] text-white' : 'border-[var(--border)] bg-[var(--surface-soft)]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{t(tab.labelKey)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border)]">
            <SpringButton
              onClick={() => {
                setMobileMenuOpen(false);
                setSelectClassOpen(true);
              }}
              className="rounded-xl bg-[#0d7377] py-2.5 text-xs font-extrabold text-white"
            >
              {t('switchClassBtn')}
            </SpringButton>
            <SpringButton
              onClick={() => {
                setMobileMenuOpen(false);
                setNotesOpen(true);
              }}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] py-2.5 text-xs font-bold"
            >
              📝 {t('studyNotes')}
            </SpringButton>
          </div>
        </div>
      </SpringModal>

      {/* Select Class Modal */}
      <SelectClassModal
        isOpen={selectClassOpen}
        onClose={() => setSelectClassOpen(false)}
        gradesOverview={gradesOverview}
        currentGrade={activeGrade}
        onSelectGrade={(g) => switchGrade(g, inWorkspace ? activeTab : 'videos')}
      />

      {/* Global Search Modal */}
      <SpringModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} maxWidth="max-w-xl">
        <div className="bg-[var(--surface)] p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-3">
            <Search className="h-4 w-4 text-[var(--muted)]" />
            <input
              id="global-search-input"
              name="globalSearch"
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchModalPlaceholder')}
              className="flex-1 bg-transparent text-sm font-semibold outline-none"
            />
            <button type="button" onClick={() => setSearchOpen(false)} className="rounded-lg p-1 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto space-y-2">
            {searchResults.map((r, i) => (
              <button
                key={i}
                type="button"
                onClick={async () => {
                  setSearchOpen(false);
                  await switchGrade(r.grade, r.kind === 'skill' ? 'practice' : 'videos');
                  if (r.skillId) setSelectedSkillId(r.skillId);
                }}
                className={`flex w-full items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3 hover:border-[#0d7377] ${isAr ? 'text-right' : 'text-left'}`}
              >
                <span className="text-xl">{r.badge}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold truncate">{r.title}</p>
                  <p className="text-xs text-[var(--muted)] truncate">{r.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </SpringModal>

      {/* Quick Study Notes Modal */}
      <SpringModal isOpen={notesOpen} onClose={() => setNotesOpen(false)} maxWidth="max-w-md">
        <div className="bg-[var(--surface)] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-display text-lg font-bold">📝 {tGrade(activeGrade)} • {t('studyNotes')}</h3>
            <button type="button" onClick={() => setNotesOpen(false)} className="rounded-lg p-1">
              <X className="h-4 w-4" />
            </button>
          </div>
          <textarea
            id="study-notes-textarea"
            name="studyNotes"
            rows={6}
            value={noteDraft}
            onChange={(e) => handleSaveNote(e.target.value)}
            placeholder={t('notesPlaceholder')}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-3.5 text-sm outline-none focus:border-[#0d7377]"
          />
          <p className="text-[11px] font-bold text-[#0d7377]">{t('autoSaved')}</p>
        </div>
      </SpringModal>
    </div>
  );
}

export default function App() {
  const [uiLang, setUiLang] = useState('en');

  useEffect(() => {
    document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = uiLang;
  }, [uiLang]);

  return (
    <I18nProvider lang={uiLang}>
      <AppShell uiLang={uiLang} setUiLang={setUiLang} />
    </I18nProvider>
  );
}
