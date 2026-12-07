import React, { createContext, useContext } from 'react';
import { coerceGrade, gradeLabel, gradeShort } from './api';

export const TRANSLATIONS = {
  en: {
    schoolName: 'International Pioneers School',
    schoolShort: 'International Pioneers',
    portalSub: 'IPS ENGLISH LEARNING • KG1 – GRADE 9',
    loadingPortal: 'Loading IPS English Learning Portal...',
    searchPlaceholder: 'Search KG1–G9...',
    searchModalPlaceholder: 'Search KG1, KG2, Grades 1–9, phonics, grammar...',
    classWord: 'Class',
    arabicToggleBtn: 'عربي',
    homeBtn: 'Home',
    notifications: 'Notifications',
    close: 'Close',
    cancel: 'Cancel',
    continueBtn: 'Continue',
    autoSaved: '✓ Auto-saved',
    studyNotes: 'Study Notes',
    notesPlaceholder: 'Write new English words, spelling notes, or sentence ideas here...',

    // Landing Hero (Matches Uploaded Picture 2)
    heroEyebrow: 'IPS ENGLISH LEARNING',
    heroTagline: 'KG1 to Grade 9 Portal',
    heroTitle: 'Learn English Easily',
    heroSub: 'Video Courses • Listening • Reading • Speaking • Writing',
    heroContinuePrefix: 'Continue',
    heroListen: 'Listen',
    heroSelectClass: 'Select Class (KG 1 – Grade 9)',
    campusSchoolLabel: 'International Pioneers School',
    campusCefrPill: 'CEFR Pre-A1 – B1',

    // Stage Bands & Modal (Matches Uploaded Picture 3)
    chooseClassTitle: 'Choose Your Class',
    chooseClassSub: 'Tap your exact class (KG 1 – Grade 9) for Cambridge English Learning',
    selectClassModalTitle: 'Select Class',
    selectClassModalBtn: 'Select Class Modal ▾',
    classDropdownLabel: 'Class (Cambridge English KG 1 – Grade 9)',
    tapClassBadge: 'Or tap a class badge:',
    bandLowerTitle: 'Little Explorers',
    bandLowerRange: 'KG1 – Grade 2 • Pre-A1',
    bandLowerSub: 'Phonics, Sounds & First Words',
    bandLowerCta: 'Open KG1 – Grade 2',
    bandMiddleTitle: 'Junior Adventurers',
    bandMiddleRange: 'Grades 3 – 6 • A1 – A2',
    bandMiddleSub: 'Stories, Grammar & Speaking',
    bandMiddleCta: 'Open Grades 3 – 6',
    bandUpperTitle: 'Young Scholars',
    bandUpperRange: 'Grades 7 – 9 • A2+ – B1',
    bandUpperSub: 'Reading, Essays & Exam Prep',
    bandUpperCta: 'Open Grades 7 – 9',

    // Bottom Tiles (Strictly English Learning)
    bottomVideos: 'Video Courses',
    bottomVideosSub: 'Clips & pause checks',
    bottomReadListen: 'Reading & Listening',
    bottomReadListenSub: 'English stories & audio',
    bottomSpeakWrite: 'Speaking & Writing',
    bottomSpeakWriteSub: 'Mic coach & word tiles',
    bottomReport: 'Quizzes & Map',
    bottomReportSub: 'Stars & Atlas',

    // Sidebar Groups & Tabs
    grpLearning: 'LEARNING MODULES',
    grpCore: '4 CORE SKILLS (L·R·S·W)',
    grpHelpers: 'STUDY HELPERS',
    tabVideos: 'Video Courses',
    tabPractice: 'Skill Practice',
    tabGames: 'Play Games',
    tabQuizzes: 'Quick Quizzes',
    tabAnalytics: 'Report & Map',
    tabListening: 'Listening',
    listeningSub: 'Audio & Check',
    tabReading: 'Reading',
    readingSub: 'Stories & Vocab',
    tabSpeaking: 'Speaking',
    speakingSub: 'Voice Mic Coach',
    tabWriting: 'Writing',
    writingSub: 'Tiles & Words',
    switchClassBtn: 'Switch Class (KG1–G9)',
    classMastery: 'Class Mastery',
    starsWord: 'Stars',
    streakWord: 'Streak',
    arabicUiHelper: 'عربي Arabic UI',
    voiceAudio: 'Voice Audio',
    themeMode: 'Theme Mode',
    on: 'ON',
    off: 'OFF',
    dark: 'DARK',
    light: 'LIGHT',
    ipsNavigation: 'IPS Navigation',

    // Tab Guides (Strictly English Learning)
    guideVideos: 'Watch fun English video lessons with interactive pause checks!',
    guidePractice: 'Practice phonics, vocabulary, and English grammar to reach SmartScore 100!',
    guideGames: 'Play English Word Bubbles, Sentence Dhow Builder, or Word Sprint for Golden Stars!',
    guideQuizzes: 'Quick English Checkpoint questions with gentle hints!',
    guideAnalytics: 'Check your English SmartScore progress, Story Atlas, and Outfits!',
    guideListening: 'Listen to clear English voice prompts at normal or 0.75× slow speed!',
    guideReading: 'Explore stories, tap sentences for read-aloud, and learn Arabic meanings!',
    guideSpeaking: 'Practice saying English phrases aloud with the Live Microphone Coach!',
    guideWriting: 'Spell key English words with Word Tiles and build guided sentences!',

    // Inner Studio & Module Headings
    watchVideo: 'Watch Video',
    practiceArrow: 'Practice →',
    playAudio: 'Play Audio',
    slowAudio: '0.75× Slow',
    showScript: 'Show Script',
    hideScript: 'Hide Script',
    listenUnderstand: 'Listen & Understand',
    listeningCheck: 'Listening Check',
    readAloud: 'Read Aloud',
    readingCheck: 'Reading Check',
    keyVocab: 'Key Cambridge Vocabulary',
    pronounce: '🔊 Pronounce',
    hearModelVoice: 'Hear Model Voice',
    startMicCoach: 'Start Microphone Coach',
    stopMicCoach: 'Listening Now... Tap to Stop',
    confirmSpeakBtn: 'I Read Aloud with Confidence! (+2 ⭐)',
    livePronFeedback: 'Live Pronunciation Feedback',
    wordMatchScore: 'Word Match Score',
    wordBuilderTiles: 'Word Builder Tiles',
    guidedWritingStudio: 'Guided Writing Studio',
    submitWriting: 'Submit Writing (+2 ⭐)',
    wordsWritten: 'words written',
    submitAnswer: 'Submit',
    nextQuestion: 'Next Question',
    questionsAnswered: 'Questions answered',
    timeElapsed: 'Time elapsed',
    smartScore: 'SmartScore',
    outOf100: 'out of 100',
    learnWithExample: 'Learn with an example'
  },
  ar: {
    schoolName: 'مدرسة رواد العلم الدولية',
    schoolShort: 'رواد العلم الدولية',
    portalSub: 'رواد العلم لتعليم الإنجليزية • روضة ١ – الصف ٩',
    loadingPortal: 'جاري تحميل بوابة تعليم الإنجليزية...',
    searchPlaceholder: 'ابحث في الصفوف والمهارات...',
    searchModalPlaceholder: 'ابحث عن روضة ١، روضة ٢، الصفوف ١–٩، أو دروس الإنجليزية...',
    classWord: 'الصف',
    arabicToggleBtn: 'English',
    homeBtn: 'الرئيسية',
    notifications: 'الإشعارات',
    close: 'إغلاق',
    cancel: 'إلغاء',
    continueBtn: 'متابعة',
    autoSaved: '✓ تم الحفظ تلقائياً',
    studyNotes: 'مفكرة الإنجليزية',
    notesPlaceholder: 'اكتب الكلمات الإنجليزية الجديدة أو ملاحظاتك هنا...',

    // Landing Hero (Matches Picture 2)
    heroEyebrow: 'رواد العلم لتعليم الإنجليزية',
    heroTagline: 'بوابة الصفوف من روضة ١ إلى الصف ٩',
    heroTitle: 'تعلّم الإنجليزية بسهولة',
    heroSub: 'دروس الفيديو • الاستماع • القراءة • التحدث • الكتابة',
    heroContinuePrefix: 'متابعة',
    heroListen: 'استمع',
    heroSelectClass: 'اختر الصف (روضة ١ – الصف ٩)',
    campusSchoolLabel: 'مدرسة رواد العلم الدولية',
    campusCefrPill: 'مستويات CEFR Pre-A1 – B1',

    // Stage Bands & Modal (Matches Picture 3)
    chooseClassTitle: 'اختر صفك الدراسي',
    chooseClassSub: 'اضغط على صفك (روضة ١ – الصف ٩) لتعلّم اللغة الإنجليزية',
    selectClassModalTitle: 'اختر الصف الدراسي',
    selectClassModalBtn: 'نافذة اختيار الصف ▾',
    classDropdownLabel: 'الصف (روضة ١ – الصف ٩)',
    tapClassBadge: 'أو اضغط على شارة الصف:',
    bandLowerTitle: 'المستكشفون الصغار',
    bandLowerRange: 'روضة ١ – الصف ٢ • Pre-A1',
    bandLowerSub: 'الصوتيات، الأصوات والكلمات الأولى',
    bandLowerCta: 'فتح روضة ١ – الصف ٢',
    bandMiddleTitle: 'المغامرون الناشئون',
    bandMiddleRange: 'الصفوف ٣ – ٦ • A1 – A2',
    bandMiddleSub: 'القصص، القواعد والتحدث',
    bandMiddleCta: 'فتح الصفوف ٣ – ٦',
    bandUpperTitle: 'الباحثون الشباب',
    bandUpperRange: 'الصفوف ٧ – ٩ • A2+ – B1',
    bandUpperSub: 'القراءة، المقالات والإعداد للاختبارات',
    bandUpperCta: 'فتح الصفوف ٧ – ٩',

    // Bottom Tiles
    bottomVideos: 'دروس الفيديو',
    bottomVideosSub: 'مقاطع تفاعلية واختبارات قصيرة',
    bottomReadListen: 'القراءة والاستماع',
    bottomReadListenSub: 'قصص وصوتيات إنجليزية',
    bottomSpeakWrite: 'التحدث والكتابة',
    bottomSpeakWriteSub: 'الميكروفون وتركيب الحروف',
    bottomReport: 'الاختبارات والخريطة',
    bottomReportSub: 'النجوم وتقرير الإنجاز',

    // Sidebar Groups & Tabs
    grpLearning: 'وحدات التعلّم',
    grpCore: 'المهارات الأربع الأساسية',
    grpHelpers: 'أدوات المساعدة',
    tabVideos: 'دروس الفيديو',
    tabPractice: 'تدريب المهارات',
    tabGames: 'الألعاب التعليمية',
    tabQuizzes: 'اختبارات سريعة',
    tabAnalytics: 'التقارير والخريطة',
    tabListening: 'الاستماع',
    listeningSub: 'صوت وتدريب',
    tabReading: 'القراءة',
    readingSub: 'قصص ومفردات',
    tabSpeaking: 'التحدث',
    speakingSub: 'مدرب النطق الصوتي',
    tabWriting: 'الكتابة',
    writingSub: 'بطاقات وكلمات',
    switchClassBtn: 'تغيير الصف (روضة ١–٩)',
    classMastery: 'إتقان الصف',
    starsWord: 'نجمة',
    streakWord: 'أيام',
    arabicUiHelper: 'اللغة العربية',
    voiceAudio: 'الصوت التفاعلي',
    themeMode: 'المظهر',
    on: 'مفعّل',
    off: 'متوقف',
    dark: 'داكن',
    light: 'فاتح',
    ipsNavigation: 'القائمة التعليمية',

    // Tab Guides
    guideVideos: 'شاهد دروس فيديو إنجليزية قصيرة مع أسئلة تفاعلية ممتعة!',
    guidePractice: 'تدرّب على الصوتيات والمفردات والقواعد للوصول إلى ١٠٠ نقطة!',
    guideGames: 'العب فقاعات الكلمات وبناء الجمل وسباق المفردات لربح النجوم!',
    guideQuizzes: '٥ أسئلة إنجليزية سريعة مع تلميحات مساعدة!',
    guideAnalytics: 'تابع نسبة إتقانك للإنجليزية وخريطة الإنجاز والأزياء!',
    guideListening: 'استمع إلى الجمل الإنجليزية بالسرعة العادية أو البطيئة وأجب!',
    guideReading: 'اقرأ القصص مع النطق الصوتي للجمل وتعرّف على المعاني بالعربية!',
    guideSpeaking: 'تدرّب على نطق الكلمات الإنجليزية بصوت واضح عبر الميكروفون!',
    guideWriting: 'كوّن الكلمات بالبطاقات واكتب جملاً إنجليزية بسيطة!',

    // Inner Studio & Module Headings
    watchVideo: 'شاهد الدرس',
    practiceArrow: 'تدرّب ←',
    playAudio: 'تشغيل الصوت',
    slowAudio: 'بطيء 0.75×',
    showScript: 'عرض النص',
    hideScript: 'إخفاء النص',
    listenUnderstand: 'استمع وافهم',
    listeningCheck: 'اختبار الاستماع',
    readAloud: 'اقرأ بصوت عالٍ',
    readingCheck: 'اختبار الفهم القرائي',
    keyVocab: 'مفردات كامبريدج الأساسية',
    pronounce: '🔊 استمع للنطق',
    hearModelVoice: 'استمع للنطق النموذجي',
    startMicCoach: 'تشغيل مدرب الميكروفون',
    stopMicCoach: 'جاري الاستماع... اضغط للإيقاف',
    confirmSpeakBtn: 'قرأت بصوت واضح وممتاز! (+2 ⭐)',
    livePronFeedback: 'تقييم النطق الفوري',
    wordMatchScore: 'نسبة تطابق الكلمات',
    wordBuilderTiles: 'بطاقات تركيب الكلمة',
    guidedWritingStudio: 'استوديو الكتابة الموجّهة',
    submitWriting: 'إرسال الكتابة (+2 ⭐)',
    wordsWritten: 'كلمة مكتوبة',
    submitAnswer: 'تحقق من الإجابة',
    nextQuestion: 'السؤال التالي',
    questionsAnswered: 'الأسئلة المجابة',
    timeElapsed: 'الوقت المستغرق',
    smartScore: 'مؤشر الإتقان',
    outOf100: 'من ١٠٠',
    learnWithExample: 'تعلّم عبر مثال'
  }
};

const I18nContext = createContext({
  lang: 'en',
  isAr: false,
  t: (k) => k,
  tGrade: (g) => gradeLabel(g),
  tShortGrade: (g) => gradeShort(g)
});

export function I18nProvider({ lang = 'en', children }) {
  const isAr = lang === 'ar';
  const dict = TRANSLATIONS[isAr ? 'ar' : 'en'] || TRANSLATIONS.en;

  const t = (key, fallback) => dict[key] ?? TRANSLATIONS.en[key] ?? fallback ?? key;

  const tGrade = (grade) => {
    const g = coerceGrade(grade, 4);
    if (!isAr) return gradeLabel(g);
    if (g === -1) return 'روضة ١';
    if (g === 0) return 'روضة ٢';
    return `الصف ${g}`;
  };

  const tShortGrade = (grade) => {
    const g = coerceGrade(grade, 4);
    if (!isAr) return gradeShort(g);
    if (g === -1) return 'روضة١';
    if (g === 0) return 'روضة٢';
    return `ص${g}`;
  };

  return React.createElement(
    I18nContext.Provider,
    { value: { lang: isAr ? 'ar' : 'en', isAr, t, tGrade, tShortGrade } },
    children
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
