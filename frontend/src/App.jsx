import React, { useState, useEffect, useRef, useCallback } from 'react';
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
  SpringNumber,
  SpringBottomDock,
  SpringModuleTabs,
  SpringStarPop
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
  const [backExitToast, setBackExitToast] = useState(false);

  const profile = studentState?.profile || DEFAULT_STUDENT_STATE.profile;
  const activeGrade = coerceGrade(profile.active_grade, 4);
  const darkTheme = profile.theme_mode === 'dark';
  const arabicHints = isAr || profile.arabic_hints !== false;
  const audioEnabled = profile.audio_enabled !== false;

  const exitArmedRef = useRef(false);
  const exitTimerRef = useRef(null);
  const videoBackCloserRef = useRef(null);
  const uiClosingRef = useRef(false);
  const navSnapshotRef = useRef({});
  navSnapshotRef.current = {
    isAdminRoute,
    inWorkspace,
    activeTab,
    activeGrade,
    selectClassOpen,
    searchOpen,
    notesOpen,
    notifOpen
  };

  const pushHistoryState = useCallback((next, { replace = false } = {}) => {
    if (typeof window === 'undefined' || !window.history) return;
    const stateObj = {
      ipsManaged: true,
      ipsBase: Boolean(next.ipsBase),
      ipsGuard: Boolean(next.ipsGuard),
      isAdmin: Boolean(next.isAdminRoute),
      inWorkspace: Boolean(next.inWorkspace),
      activeTab: next.activeTab || 'videos',
      grade: next.grade ?? activeGrade,
      ipsModal: next.ipsModal || null
    };
    const curr = window.history.state;
    const targetUrl = stateObj.isAdmin ? '/admin' : '/';
    if (
      !replace &&
      curr?.ipsManaged &&
      Boolean(curr.isAdmin) === stateObj.isAdmin &&
      Boolean(curr.inWorkspace) === stateObj.inWorkspace &&
      (curr.activeTab || 'videos') === stateObj.activeTab &&
      curr.grade === stateObj.grade &&
      (curr.ipsModal || null) === stateObj.ipsModal
    ) {
      return;
    }
    try {
      if (replace) {
        window.history.replaceState(stateObj, '', targetUrl);
      } else {
        if (curr?.ipsBase && !stateObj.ipsBase && !stateObj.ipsGuard) {
          window.history.pushState(
            {
              ipsManaged: true,
              ipsBase: false,
              ipsGuard: true,
              isAdmin: Boolean(curr.isAdmin),
              inWorkspace: false,
              activeTab: 'videos',
              grade: stateObj.grade,
              ipsModal: null
            },
            '',
            '/'
          );
        }
        window.history.pushState(stateObj, '', targetUrl);
      }
    } catch {
      // Ignore restricted WebView history state exceptions
    }
  }, [activeGrade]);

  const loadGradeSilently = useCallback(async (gradeVal) => {
    const cleanGrade = coerceGrade(gradeVal, 4);
    setStudentState((prev) => ({
      ...(prev || DEFAULT_STUDENT_STATE),
      profile: { ...(prev?.profile || DEFAULT_STUDENT_STATE.profile), active_grade: cleanGrade }
    }));
    try {
      const cur = await api.getGradeCurriculum(cleanGrade);
      if (cur) {
        setCurriculum(cur);
        const firstSkill = cur?.topics?.[0]?.skills?.[0]?.id;
        if (firstSkill) setSelectedSkillId(firstSkill);
      }
    } catch {
      // Keep fallback cleanly
    }
  }, []);

  // Arm SPA / Median.co Android Hardware Back stack so pressing Back navigates inside the app instead of exiting
  useEffect(() => {
    if (typeof window === 'undefined' || !window.history) return;
    const initialAdmin = isAdminPath();
    if (!window.history.state?.ipsManaged) {
      pushHistoryState(
        { ipsBase: true, isAdminRoute: initialAdmin, inWorkspace: false, activeTab: 'videos', grade: 4 },
        { replace: true }
      );
    }

    const armGuardOnFirstTouch = () => {
      if (window.history.state?.ipsBase) {
        const snap = navSnapshotRef.current;
        pushHistoryState({
          ipsGuard: true,
          isAdminRoute: snap.isAdminRoute,
          inWorkspace: snap.inWorkspace,
          activeTab: snap.activeTab,
          grade: snap.activeGrade
        });
      }
    };
    window.addEventListener('pointerdown', armGuardOnFirstTouch, { passive: true });
    window.addEventListener('keydown', armGuardOnFirstTouch, { passive: true });

    const onPop = (event) => {
      if (uiClosingRef.current) {
        uiClosingRef.current = false;
        return;
      }

      const snap = navSnapshotRef.current;

      // 1) If any overlay modal is open, close it cleanly first and stay on screen
      if (videoBackCloserRef.current) {
        const closeVideo = videoBackCloserRef.current;
        videoBackCloserRef.current = null;
        closeVideo();
        return;
      }
      if (snap.selectClassOpen) {
        setSelectClassOpen(false);
        return;
      }
      if (snap.searchOpen) {
        setSearchOpen(false);
        return;
      }
      if (snap.notesOpen) {
        setNotesOpen(false);
        return;
      }
      if (snap.notifOpen) {
        setNotifOpen(false);
        return;
      }

      const st = event.state;

      // 2) If we reached the bottom root entry, protect against accidental app exit on Median.co / Android
      if (!st || st.ipsBase) {
        if (snap.isAdminRoute || snap.inWorkspace) {
          setIsAdminRoute(false);
          setInWorkspace(false);
          pushHistoryState({
            ipsGuard: true,
            isAdminRoute: false,
            inWorkspace: false,
            activeTab: 'videos',
            grade: snap.activeGrade
          });
          return;
        }
        if (!exitArmedRef.current) {
          exitArmedRef.current = true;
          setBackExitToast(true);
          pushHistoryState({
            ipsGuard: true,
            isAdminRoute: false,
            inWorkspace: false,
            activeTab: 'videos',
            grade: snap.activeGrade
          });
          if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
          exitTimerRef.current = setTimeout(() => {
            exitArmedRef.current = false;
            setBackExitToast(false);
          }, 2200);
        }
        return;
      }

      // 3) Step cleanly back to previous in-app state (Tab -> Workspace -> Home / Admin)
      if (st.ipsManaged) {
        setIsAdminRoute(Boolean(st.isAdmin));
        setInWorkspace(Boolean(st.inWorkspace));
        if (st.activeTab) setActiveTab(st.activeTab);
        if (st.grade !== undefined && coerceGrade(st.grade, snap.activeGrade) !== snap.activeGrade) {
          loadGradeSilently(st.grade);
        }
        if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      setIsAdminRoute(isAdminPath());
    };

    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('pointerdown', armGuardOnFirstTouch);
      window.removeEventListener('keydown', armGuardOnFirstTouch);
      window.removeEventListener('popstate', onPop);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, [pushHistoryState, loadGradeSilently]);

  const registerVideoBackCloser = useCallback((fn) => {
    const hadPrev = Boolean(videoBackCloserRef.current);
    if (fn) {
      videoBackCloserRef.current = fn;
      const snap = navSnapshotRef.current;
      pushHistoryState({
        isAdminRoute: snap.isAdminRoute,
        inWorkspace: snap.inWorkspace,
        activeTab: snap.activeTab,
        grade: snap.activeGrade,
        ipsModal: 'video'
      });
    } else {
      videoBackCloserRef.current = null;
      if (hadPrev && typeof window !== 'undefined' && window.history.state?.ipsModal === 'video') {
        uiClosingRef.current = true;
        window.history.back();
      }
    }
  }, [pushHistoryState]);

  const openSelectClass = () => {
    setSelectClassOpen(true);
    pushHistoryState({
      isAdminRoute,
      inWorkspace,
      activeTab,
      grade: activeGrade,
      ipsModal: 'selectClass'
    });
  };

  const closeSelectClass = () => {
    setSelectClassOpen(false);
    if (typeof window !== 'undefined' && window.history.state?.ipsModal === 'selectClass') {
      uiClosingRef.current = true;
      window.history.back();
    }
  };

  const goHome = () => {
    if (videoBackCloserRef.current) {
      const fn = videoBackCloserRef.current;
      videoBackCloserRef.current = null;
      fn();
    }
    setIsAdminRoute(false);
    setInWorkspace(false);
    setMobileMenuOpen(false);
    pushHistoryState({
      ipsGuard: true,
      isAdminRoute: false,
      inWorkspace: false,
      activeTab: 'videos',
      grade: activeGrade
    });
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exitAdminRoute = () => {
    goHome();
  };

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
    const resolvedTab = targetTab || activeTab || 'videos';
    const wasModalOpen = selectClassOpen || (typeof window !== 'undefined' && window.history.state?.ipsModal === 'selectClass');
    setStudentState((prev) => ({
      ...(prev || DEFAULT_STUDENT_STATE),
      profile: { ...(prev?.profile || DEFAULT_STUDENT_STATE.profile), active_grade: cleanGrade }
    }));
    setNoteDraft(studentState?.studyNotes?.[cleanGrade] || '');
    setSelectClassOpen(false);
    setInWorkspace(true);
    setMobileMenuOpen(false);
    if (targetTab) setActiveTab(targetTab);
    pushHistoryState(
      {
        isAdminRoute: false,
        inWorkspace: true,
        activeTab: resolvedTab,
        grade: cleanGrade,
        ipsModal: null
      },
      { replace: Boolean(wasModalOpen) }
    );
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
    const wasVideoModal = typeof window !== 'undefined' && window.history.state?.ipsModal === 'video';
    videoBackCloserRef.current = null;
    setSelectedSkillId(skillId);
    setInWorkspace(true);
    setActiveTab('practice');
    pushHistoryState(
      { isAdminRoute: false, inWorkspace: true, activeTab: 'practice', grade: activeGrade, ipsModal: null },
      { replace: wasVideoModal }
    );
  };

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setInWorkspace(true);
    setMobileMenuOpen(false);
    pushHistoryState({ isAdminRoute: false, inWorkspace: true, activeTab: tabId, grade: activeGrade });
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
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 sm:gap-2 px-2.5 py-2 sm:px-6 sm:py-3">
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1">
            {inWorkspace && (
              <SpringButton
                onClick={goHome}
                className="inline-flex shrink-0 items-center gap-1 sm:gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-2 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-extrabold hover:border-[#0d7377]"
              >
                <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                <span>{t('homeBtn')}</span>
              </SpringButton>
            )}

            <button
              type="button"
              onClick={goHome}
              className={`flex items-center gap-1.5 sm:gap-2 min-w-0 ${isAr ? 'text-right' : 'text-left'}`}
            >
              <img
                src="/images/ips-logo.png"
                alt="International Pioneers School"
                className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-full bg-white p-0.5 object-contain shadow-xs border border-amber-400/50"
              />
              <p className={`font-serif-display text-sm sm:text-base font-extrabold truncate ${inWorkspace ? 'hidden sm:block' : ''}`}>
                {inWorkspace ? tGrade(activeGrade) : t('schoolName')}
              </p>
            </button>
          </div>

          {/* Simple Essential Controls Only */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <SpringButton
              onClick={openSelectClass}
              className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#8f1d21] px-2 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-extrabold text-white shadow-xs hover:bg-[#731518]"
            >
              <GraduationCap className="h-3.5 w-3.5 shrink-0" />
              <span>{tShortGrade(activeGrade)}</span>
            </SpringButton>

            <SpringButton
              onClick={toggleLanguage}
              title="Switch English / Arabic UI"
              aria-label="Switch Language"
              className={`inline-flex items-center gap-1 rounded-full border px-2 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-extrabold ${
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
              <SpringStarPop value={profile.total_stars || 0} className="gap-1">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                <SpringNumber value={profile.total_stars || 0} />
              </SpringStarPop>
            </SpringButton>

            <SpringButton
              onClick={() => {
                const nextAudio = !audioEnabled;
                togglePref('audio_enabled', nextAudio);
                if (nextAudio) playChime('step', true);
              }}
              aria-label="Toggle voice audio"
              className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border ${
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
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#132645] text-white"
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
            onOpenSelectClass={openSelectClass}
            onQuickJumpTab={(tab) => switchGrade(activeGrade, tab)}
            onSpeak={(txt) => speakText(txt, { enabled: audioEnabled })}
          />
        </main>
      ) : (
        <main className="mx-auto w-full max-w-6xl flex-1 px-3.5 py-4 pb-24 sm:px-6 sm:py-5 sm:pb-28 space-y-5">
          {/* Top Learning Module Tabs with React-Spring Bounce */}
          <SpringModuleTabs
            tabs={TOP_TABS}
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            getLabel={(tab) => t(tab.labelKey)}
          />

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
                  onJumpTab={(tb) => handleSelectTab(tb)}
                  onPracticeSkill={handlePracticeSkill}
                  onVideoComplete={handleVideoComplete}
                  onRegisterVideoBackCloser={registerVideoBackCloser}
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
                  onOpenVideosTab={() => handleSelectTab('videos')}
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
                  onSubTabChange={(m) => handleSelectTab(m)}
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

      {/* Fixed Bottom Navigation Dock for Core Skills (Reading, Writing, Listening, Speaking) with Sliding Spring Pill */}
      {!isAdminRoute && inWorkspace && (
        <SpringBottomDock
          tabs={BOTTOM_CORE_TABS}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          getLabel={(tab) => t(tab.labelKey)}
          dirKey={isAr ? 'rtl' : 'ltr'}
        />
      )}

      {/* Select Class Modal */}
      <SelectClassModal
        isOpen={selectClassOpen}
        onClose={closeSelectClass}
        gradesOverview={gradesOverview}
        currentGrade={activeGrade}
        onSelectGrade={(g) => switchGrade(g, inWorkspace ? activeTab : 'videos')}
      />

      {backExitToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#132645] text-white px-4 py-2 text-xs font-extrabold shadow-xl border border-white/15"
        >
          {isAr ? 'اضغط رجوع مرة أخرى للخروج من التطبيق' : 'Press Back again to exit app'}
        </div>
      )}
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
