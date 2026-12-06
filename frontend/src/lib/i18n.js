import React, { createContext, useContext } from 'react';
import { coerceGrade, gradeLabel, gradeShort } from './api';

export const TRANSLATIONS = {
  en: {
    schoolName: 'International Pioneers School',
    schoolShort: 'International Pioneers',
    portalSub: 'IPS CAMBRIDGE • KG 1 – GRADE 9',
    loadingPortal: 'Loading IPS Cambridge Portal...',
    searchPlaceholder: 'Search KG1–G9...',
    searchModalPlaceholder: 'Search KG1, KG2, Grades 1–9, skills, tutorials...',
    classWord: 'Class',
    arabicToggleBtn: 'عربي',
    homeBtn: 'Home',
    notifications: 'Notifications',
    close: 'Close',
    cancel: 'Cancel',
    continueBtn: 'Continue',
    autoSaved: '✓ Auto-saved',
    studyNotes: 'Study Notes',
    notesPlaceholder: 'Write formulas, reminders, or new English/Science/Computing words here...',

    // Landing Hero
    heroEyebrow: 'IPS CAMBRIDGE ACADEMY',
    heroTagline: 'KG 1 to Grade 9 Portal • Leading Through Knowledge',
    heroTitle: 'Learn Smart & Master Every Skill',
    heroSub: 'Reading • Writing • Speaking • Listening • Video Courses • SmartScore Maths • Computing & Art',
    heroContinuePrefix: 'Continue',
    heroListen: 'Listen',
    heroSelectClass: 'Select Class (KG 1 – Grade 9)',
    campusBadgeTop: 'Cambridge International Pathway',
    campusName: 'Rowad Al-Ilm Al-Dowaliyah • IPS',
    campusPath: 'Early Years (KG 1–2) • Primary (1–6) • Lower Secondary (7–9)',

    // Core Skills Strip
    coreStripEyebrow: '4 CORE SKILLS (L·R·S·W)',
    coreStripTitle: 'Jump Straight Into Core Language & Studio Skills',
    coreStripSub: 'Cambridge 0058 / 0861 & Early Years',
    readingLabel: 'Reading',
    readingSub: 'Stories & Vocab',
    writingLabel: 'Writing',
    writingSub: 'Tiles & Sentences',
    speakingLabel: 'Speaking',
    speakingSub: 'Voice Mic Coach',
    listeningLabel: 'Listening',
    listeningSub: 'Audio & Check',
    computingArtLabel: 'Computing & Art',
    computingArtSub: '0059/0860 & 0067',
    scienceLabLabel: 'Science Lab',
    scienceLabSub: '0097 / 0893 Labs',

    // Stage Bands & Modal
    chooseClassTitle: 'Choose Your Class',
    chooseClassSub: 'Tap your exact class (KG 1 – Grade 9) aligned with Cambridge Curriculum PDFs',
    selectClassModalTitle: 'Select Class',
    selectClassModalBtn: 'Select Class Modal ▾',
    classDropdownLabel: 'Class (Cambridge KG 1 – Grade 9)',
    tapClassBadge: 'Or tap a class badge:',
    bandLowerTitle: 'Little Explorers',
    bandLowerRange: 'KG 1 – Grade 2 • Early Years & Primary',
    bandLowerSub: 'Phonics, Numbers 1–100, Shapes & Understanding the World',
    bandLowerCta: 'Open KG 1 – Grade 2',
    bandMiddleTitle: 'Junior Adventurers',
    bandMiddleRange: 'Grades 3 – 6 • Cambridge Primary',
    bandMiddleSub: '0096 Maths, 0097 Science, 0058 English, 0059 Computing & 0067 Art',
    bandMiddleCta: 'Open Grades 3 – 6',
    bandUpperTitle: 'Young Scholars',
    bandUpperRange: 'Grades 7 – 9 • Lower Secondary',
    bandUpperSub: '0862 Maths, 0893 Science, 0861 English & 0860 Python/Logic',
    bandUpperCta: 'Open Grades 7 – 9',

    // Bottom Tiles
    bottomVideos: 'Video Courses',
    bottomVideosSub: 'Clips & pause quizzes',
    bottomReadListen: 'Reading & Listening',
    bottomReadListenSub: 'Cambridge stories & audio',
    bottomSpeakWrite: 'Speaking & Writing',
    bottomSpeakWriteSub: 'Mic coach & word tiles',
    bottomReport: 'Quizzes & Map',
    bottomReportSub: 'Stars & Atlas',

    // Sidebar Groups & Tabs
    grpLearning: 'LEARNING MODULES',
    grpCore: '4 CORE SKILLS (L·R·S·W)',
    grpStudios: 'CAMBRIDGE STUDIOS',
    grpHelpers: 'STUDY HELPERS',
    tabVideos: 'Video Courses',
    tabPractice: 'Skill Practice',
    tabGames: 'Play Games',
    tabQuizzes: 'Quick Quizzes',
    tabAnalytics: 'Report & Map',
    tabListening: 'Listening',
    tabReading: 'Reading',
    tabSpeaking: 'Speaking',
    tabWriting: 'Writing',
    tabComputing: 'Computing (0059/0860)',
    tabArt: 'Art & Design (0067)',
    tabScience: 'Science Lab (0097/0893)',
    tabLab: 'Visual Math Lab',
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

    // Tab Guides
    guideVideos: 'Watch bite-sized Cambridge video lessons with interactive pause quizzes!',
    guidePractice: 'Build your SmartScore to 80 (Proficiency) or 100 (Mastery)!',
    guideGames: 'Play Bubbles, Order Builder, or Fluency Sprint to win Golden Stars!',
    guideQuizzes: 'Quick Cambridge Checkpoint questions with gentle hints & live teacher additions!',
    guideAnalytics: 'Check your SmartScore breakdown, Journey Atlas, and Scholar Outfits!',
    guideListening: 'Listen to Cambridge English audio prompts at normal or 0.75× slow speed!',
    guideReading: 'Explore stories, tap sentences for read-aloud, and master Arabic vocabulary!',
    guideSpeaking: 'Practice reading aloud with the Live Microphone Coach & pronunciation scoring!',
    guideWriting: 'Spell key words with Word Tiles and craft guided Cambridge sentences!',
    guideComputing: 'Explore Binary, Secret Ciphers, Logic Gates & Algorithms (0059 & 0860)!',
    guideArt: 'Blend primary paints, create symmetry mosaics & reflect artistically (0067)!',
    guideScience: 'Run Cambridge Biology, Chemistry, Physics, and Earth experiments!',
    guideLab: 'Touch, slide, and explore Ten-Frames, Fractions, Angles, and Linear Graphs!',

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
    portalSub: 'كامبريدج • روضة ١ – الصف ٩',
    loadingPortal: 'جاري تحميل بوابة رواد العلم الدولية...',
    searchPlaceholder: 'ابحث في الصفوف والمهارات...',
    searchModalPlaceholder: 'ابحث عن روضة ١، روضة ٢، الصفوف ١–٩، أو المهارات...',
    classWord: 'الصف',
    arabicToggleBtn: 'English',
    homeBtn: 'الرئيسية',
    notifications: 'الإشعارات',
    close: 'إغلاق',
    cancel: 'إلغاء',
    continueBtn: 'متابعة',
    autoSaved: '✓ تم الحفظ تلقائياً',
    studyNotes: 'مفكرة الدراسة',
    notesPlaceholder: 'اكتب القوانين أو التذكيرات أو الكلمات الجديدة هنا...',

    // Landing Hero
    heroEyebrow: 'أكاديمية رواد العلم الدولية • كامبريدج',
    heroTagline: 'من روضة ١ إلى الصف ٩ • القيادة بالمعرفة',
    heroTitle: 'تعلّم بذكاء وأتقِن كل مهارة',
    heroSub: 'القراءة • الكتابة • التحدث • الاستماع • دروس الفيديو • رياضيات SmartScore • الحوسبة والفنون',
    heroContinuePrefix: 'متابعة',
    heroListen: 'استمع',
    heroSelectClass: 'اختر الصف (روضة ١ – الصف ٩)',
    campusBadgeTop: 'مسار كامبريدج الدولي',
    campusName: 'رواد العلم الدولية • IPS',
    campusPath: 'الطفولة المبكرة (روضة ١–٢) • الابتدائي (١–٦) • الإعدادي (٧–٩)',

    // Core Skills Strip
    coreStripEyebrow: 'المهارات الأربع الأساسية',
    coreStripTitle: 'انتقل مباشرة إلى مهارات اللغة والاستوديوهات',
    coreStripSub: 'منهج كامبريدج 0058 / 0861 والطفولة المبكرة',
    readingLabel: 'القراءة',
    readingSub: 'القصص والمفردات',
    writingLabel: 'الكتابة',
    writingSub: 'تركيب الكلمات والجمل',
    speakingLabel: 'التحدث',
    speakingSub: 'مدرب النطق الصوتي',
    listeningLabel: 'الاستماع',
    listeningSub: 'الاستماع والفهم',
    computingArtLabel: 'الحوسبة والفنون',
    computingArtSub: 'برمجة 0059/0860 وفنون 0067',
    scienceLabLabel: 'مختبر العلوم',
    scienceLabSub: 'تجارب 0097 / 0893',

    // Stage Bands & Modal
    chooseClassTitle: 'اختر صفك الدراسي',
    chooseClassSub: 'اضغط على صفك (روضة ١ – الصف ٩) وفق منهج كامبريدج المعتمد',
    selectClassModalTitle: 'اختر الصف الدراسي',
    selectClassModalBtn: 'نافذة اختيار الصف ▾',
    classDropdownLabel: 'الصف (كامبريدج روضة ١ – الصف ٩)',
    tapClassBadge: 'أو اضغط على شارة الصف:',
    bandLowerTitle: 'المستكشفون الصغار',
    bandLowerRange: 'روضة ١ – الصف ٢ • الطفولة المبكرة والابتدائي',
    bandLowerSub: 'الصوتيات، الأعداد حتى ١٠٠، الأشكال واستكشاف العالم',
    bandLowerCta: 'فتح روضة ١ – الصف ٢',
    bandMiddleTitle: 'المغامرون الناشئون',
    bandMiddleRange: 'الصفوف ٣ – ٦ • المرحلة الابتدائية كامبريدج',
    bandMiddleSub: 'رياضيات 0096، علوم 0097، إنجليزي 0058، حوسبة 0059 وفنون 0067',
    bandMiddleCta: 'فتح الصفوف ٣ – ٦',
    bandUpperTitle: 'الباحثون الشباب',
    bandUpperRange: 'الصفوف ٧ – ٩ • المرحلة الإعدادية كامبريدج',
    bandUpperSub: 'رياضيات 0862، علوم 0893، إنجليزي 0861 وبرمجة 0860',
    bandUpperCta: 'فتح الصفوف ٧ – ٩',

    // Bottom Tiles
    bottomVideos: 'دروس الفيديو',
    bottomVideosSub: 'مقاطع تفاعلية واختبارات قصيرة',
    bottomReadListen: 'القراءة والاستماع',
    bottomReadListenSub: 'قصص وصوتيات كامبريدج',
    bottomSpeakWrite: 'التحدث والكتابة',
    bottomSpeakWriteSub: 'الميكروفون وتركيب الحروف',
    bottomReport: 'الاختبارات والخريطة',
    bottomReportSub: 'النجوم وتقرير الإنجاز',

    // Sidebar Groups & Tabs
    grpLearning: 'وحدات التعلّم',
    grpCore: 'المهارات الأربع الأساسية',
    grpStudios: 'استوديوهات كامبريدج',
    grpHelpers: 'أدوات المساعدة',
    tabVideos: 'دروس الفيديو',
    tabPractice: 'تدريب المهارات',
    tabGames: 'الألعاب التعليمية',
    tabQuizzes: 'اختبارات سريعة',
    tabAnalytics: 'التقارير والخريطة',
    tabListening: 'الاستماع',
    tabReading: 'القراءة',
    tabSpeaking: 'التحدث',
    tabWriting: 'الكتابة',
    tabComputing: 'الحوسبة (0059/0860)',
    tabArt: 'الفنون والتصميم (0067)',
    tabScience: 'مختبر العلوم (0097/0893)',
    tabLab: 'مختبر الرياضيات',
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
    guideVideos: 'شاهد دروس فيديو قصيرة مع أسئلة تفاعلية أثناء المشاهدة!',
    guidePractice: 'تدرّب للوصول إلى ٨٠ نقطة إتقان أو ١٠٠ نقطة تميز!',
    guideGames: 'العب وتعلّم بالفقاعات وترتيب القيم وسباق السرعة لربح النجوم!',
    guideQuizzes: '٥ أسئلة سريعة وفق معايير كامبريدج مع تلميحات مساعدة!',
    guideAnalytics: 'تابع نسبة إتقانك وخريطة الإنجاز وأزياء التميز!',
    guideListening: 'استمع إلى المقاطع الصوتية بالسرعة العادية أو البطيئة وأجب عن الأسئلة!',
    guideReading: 'اقرأ القصص مع النطق الصوتي للجمل وتعرّف على معاني المفردات!',
    guideSpeaking: 'تدرّب على التحدث بصوت واضح عبر الميكروفون التفاعلي!',
    guideWriting: 'كوّن الكلمات بالبطاقات واكتب جملاً إنجليزية صحيحة!',
    guideComputing: 'استكشف النظام الثنائي والشفرات والبوابات المنطقية والخوارزميات!',
    guideArt: 'امزج الألوان الأساسية وصمم أنماطاً متناظرة وفق منهج الفنون 0067!',
    guideScience: 'جرّب مختبرات الأحياء والكيمياء والفيزياء والأرض والفضاء!',
    guideLab: 'حرّك الأشكال والكسور والزوايا والرسوم البيانية الخطية بيديك!',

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
