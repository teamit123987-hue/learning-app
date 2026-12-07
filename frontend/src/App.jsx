import React, { useState, useEffect } from 'react';
import {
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
  BookOpen,
  Headphones,
  Mic,
  Pencil,
  GraduationCap,
  Star,
  Languages
} from 'lucide-react';
import { api, coerceGrade, FALLBACK_GRADES_OVERVIEW } from './lib/api';
import { I18nProvider, useI18n } from './lib/i18n';
import { speakText, playChime, attachAudioUnlockListeners } from './lib/speech';
import {
  SpringButton,
  SpringTabPanel,
  SpringNumber
} from './components/SpringPrimitives';
import { SelectClassModal } from './components/SelectClassModal';
import { LandingHome } from './components/LandingHome';
import { VideoCoursesTab } from './components/VideoCoursesTab';
import { PracticeTab } from './components/PracticeTab';
import { GamesTab } from './components/GamesTab';
import { QuizzesTab } from './components/QuizzesTab';
import { EnglishStudioTab } from './components/EnglishStudioTab';
import { AnalyticsTab } from './components/AnalyticsTab';
import { AdminPanelTab } from './components/AdminPanelTab';

const TOP_TABS = [
  { id: 'videos', groupKey: 'grpLearning', labelKey: 'tabVideos', guideKey: 'guideVideos', icon: Film },
  { id: 'practice', groupKey: 'grpLearning', labelKey: 'tabPractice', guideKey: 'guidePractice', icon: Target },
  { id: 'games', groupKey: 'grpLearning', labelKey: 'tabGames', guideKey: 'guideGames', icon: Gamepad2 },
  { id: 'quizzes', groupKey: 'grpLearning', labelKey: 'tabQuizzes', guideKey: 'guideQuizzes', icon: Sparkles },
  { id: 'analytics', groupKey: 'grpLearning', labelKey: 'tabAnalytics', guideKey: 'guideAnalytics', icon: BarChart3 }
];

const BOTTOM_CORE_TABS = [
  { id: 'reading', groupKey: 'grpCore', labelKey: 'tabReading', guideKey: 'guideReading', icon: BookOpen },
  { id: 'writing', groupKey: 'grpCore', labelKey: 'tabWriting', guideKey: 'guideWriting', icon: Pencil },
  { id: 'listening', groupKey: 'grpCore', labelKey: 'tabListening', guideKey: 'guideListening', icon: Headphones },
  { id: 'speaking', groupKey: 'grpCore', labelKey: 'tabSpeaking', guideKey: 'guideSpeaking', icon: Mic }
];

const TABS = [...TOP_TABS, ...BOTTOM_CORE_TABS];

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
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });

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
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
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
                  {t('schoolName')} • Admin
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
      {/* Ultra-Clean Responsive Top Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-2.5 sm:px-6 sm:py-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {inWorkspace && (
              <SpringButton
                onClick={() => setInWorkspace(false)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2 text-xs font-extrabold hover:border-[#0d7377]"
              >
                <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                <span>{t('homeBtn')}</span>
              </SpringButton>
            )}

            <button
              type="button"
              onClick={() => setInWorkspace(false)}
              className={`flex items-center gap-2 min-w-0 ${isAr ? 'text-right' : 'text-left'}`}
            >
              <img
                src="/images/ips-logo.png"
                alt="International Pioneers School"
                className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full bg-white p-0.5 object-contain shadow-xs border border-amber-400/50"
              />
              <p className={`font-serif-display text-sm sm:text-base font-extrabold truncate ${inWorkspace ? 'hidden sm:block' : ''}`}>
                {inWorkspace ? tGrade(activeGrade) : t('schoolName')}
              </p>
            </button>
          </div>

          {/* Simple Essential Controls Only */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <SpringButton
              onClick={() => setSelectClassOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#8f1d21] px-3 sm:px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#731518]"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>{tShortGrade(activeGrade)}</span>
            </SpringButton>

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

            <SpringButton
              onClick={() => handleSelectTab('analytics')}
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-900/40 px-2.5 py-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-200"
            >
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <SpringNumber value={profile.total_stars || 0} />
            </SpringButton>

            <SpringButton
              onClick={() => {
                const nextAudio = !audioEnabled;
                togglePref('audio_enabled', nextAudio);
                if (nextAudio) playChime('step', true);
              }}
              aria-label="Toggle voice audio"
              className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                audioEnabled
                  ? 'border-teal-300 bg-teal-50 dark:bg-teal-900/40 text-[#0d7377] dark:text-teal-200'
                  : 'border-[var(--border)] text-[var(--muted)]'
              }`}
            >
              {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </SpringButton>

            <SpringButton
              onClick={() => togglePref('theme_mode', darkTheme ? 'light' : 'dark')}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#132645] text-white"
            >
              {darkTheme ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4" />}
            </SpringButton>
          </div>
        </div>
      </header>

      {/* Main Content: Landing Home OR Simple Single-Focus Grade Workspace */}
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
        <main className="mx-auto w-full max-w-6xl flex-1 px-3.5 py-4 pb-24 sm:px-6 sm:py-5 sm:pb-28 space-y-5">
          {/* Top Learning Module Tabs */}
          <nav
            aria-label="English Activities"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center rounded-2xl card-elevated p-2.5"
          >
            {TOP_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-extrabold transition ${
                    active
                      ? 'bg-[#132645] text-white shadow-sm'
                      : 'text-[var(--ink)] hover:bg-[var(--surface-soft)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{t(tab.labelKey)}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Activity View */}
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
      )}

      {/* Fixed Bottom Navigation Dock for Core Skills (Reading, Writing, Listening, Speaking) */}
      {!isAdminRoute && inWorkspace && (
        <nav
          aria-label="Core English Skills"
          className="fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(15,23,42,0.08)]"
        >
          <div className="mx-auto grid max-w-2xl grid-cols-4 gap-1.5 px-2.5 py-2 sm:py-2.5">
            {BOTTOM_CORE_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-2xl py-2 px-1.5 text-[11px] sm:text-sm font-extrabold transition ${
                    active
                      ? 'bg-[#0d7377] text-white shadow-sm'
                      : 'text-[var(--ink)] hover:bg-[var(--surface-soft)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{t(tab.labelKey)}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Select Class Modal */}
      <SelectClassModal
        isOpen={selectClassOpen}
        onClose={() => setSelectClassOpen(false)}
        gradesOverview={gradesOverview}
        currentGrade={activeGrade}
        onSelectGrade={(g) => switchGrade(g, inWorkspace ? activeTab : 'videos')}
      />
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
