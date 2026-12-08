import { supabase, isSupabaseConfigured } from '../config/supabase.js';
import { calculateNextSmartScore } from './smartScoreEngine.js';
import { coerceGrade, findSkillById, formatGradeLabel } from '../data/cambridgeCurriculum.js';

const DEFAULT_STUDENT_ID = 'demo-scholar';
const STORAGE_BUCKET = 'learning-assets';

function hasLiveSupabase() {
  return Boolean(isSupabaseConfigured && supabase);
}

function sanitizeAwardTitle(award) {
  if (!award) return award;
  const cleanTitle =
    award.award_code === 'first_steps'
      ? 'IPS Explorer'
      : String(award.title || '').replace(/\bcambridge\b/gi, 'IPS');
  return { ...award, title: cleanTitle };
}

function normalizeAwardsList(list) {
  return (list || []).map(sanitizeAwardTitle);
}

function normalizeProfile(profile) {
  if (!profile) return profile;
  const school = String(profile.school_name || '');
  const cleanSchool = /cambridge/i.test(school) ? 'International Pioneers School' : school || 'International Pioneers School';
  return { ...profile, school_name: cleanSchool };
}

function getMemStore() {
  if (!globalThis.__IPS_MEM_STORE__) {
    globalThis.__IPS_MEM_STORE__ = {
      profiles: {
        [DEFAULT_STUDENT_ID]: createDefaultProfile(DEFAULT_STUDENT_ID)
      },
      skillProgress: {},
      quizAttempts: [],
      gameScores: [],
      studyNotes: {
        4: 'IPS English Grade 4 Notes:\n• Use connectives like although, because, and however to join ideas smoothly!'
      },
      earnedAwards: [
        { award_code: 'first_steps', title: 'IPS Explorer', unlocked_at: new Date().toISOString() },
        { award_code: 'streak_5', title: '5-Day Study Streak', unlocked_at: new Date().toISOString() }
      ],
      activityChecks: {},
      resources: [],
      questions: [],
      studioItems: [],
      englishItems: [],
      customSkills: []
    };
  }
  return globalThis.__IPS_MEM_STORE__;
}

function createDefaultProfile(studentId = DEFAULT_STUDENT_ID) {
  return {
    id: studentId,
    display_name: 'Young Scholar',
    school_name: 'International Pioneers School',
    active_grade: 4,
    total_stars: 8,
    streak_days: 5,
    active_outfit: 'classic_kuma',
    theme_mode: 'light',
    arabic_hints: true,
    audio_enabled: true
  };
}

function computeUnlockedAwards(profile, skillProgressMap, quizAttempts) {
  const newAwards = [];
  const totalStars = profile.total_stars || 0;
  const scores = Object.values(skillProgressMap || {});

  if (totalStars > 0 || scores.length > 0 || (quizAttempts || []).length > 0) {
    newAwards.push({ award_code: 'first_steps', title: 'IPS Explorer' });
  }
  if (totalStars >= 10) newAwards.push({ award_code: 'stars_10', title: '10 Golden Stars Club' });
  if (totalStars >= 20) newAwards.push({ award_code: 'stars_20', title: '20 Golden Stars Champion' });
  if (scores.some((s) => s.smart_score >= 80)) {
    newAwards.push({ award_code: 'smartscore_80', title: 'IXL-Style Proficiency (80+)' });
  }
  if (scores.some((s) => s.smart_score >= 100)) {
    newAwards.push({ award_code: 'smartscore_100', title: 'SmartScore 100 Master' });
  }
  if (scores.some((s) => s.video_completed)) {
    newAwards.push({ award_code: 'first_video', title: 'Video Scholar' });
  }
  if ((quizAttempts || []).length >= 1) {
    newAwards.push({ award_code: 'checkpoint_challenger', title: 'English Checkpoint Challenger' });
  }
  return newAwards;
}

export async function ensureStorageBucket() {
  if (!hasLiveSupabase()) return;
  const { data: buckets, error: listErr } = await supabase.storage.listBuckets();
  if (listErr) throw listErr;
  const exists = (buckets || []).some((b) => b.name === STORAGE_BUCKET);
  if (!exists) {
    const { error } = await supabase.storage.createBucket(STORAGE_BUCKET, {
      public: true,
      fileSizeLimit: 52428800
    });
    if (error && !String(error.message).toLowerCase().includes('already exists')) {
      throw error;
    }
  }
}

async function ensureSupabaseCurriculumSkill(skillId) {
  if (!hasLiveSupabase()) return;
  const found = findSkillById(skillId);
  if (!found) return;
  const { skill, topic, gradeData } = found;

  await supabase.from('cambridge_topics').upsert(
    {
      id: topic.id,
      grade: gradeData.grade,
      stage_label: gradeData.stage,
      subject: topic.subject || 'english',
      letter_code: topic.letter,
      title: topic.title,
      cambridge_strand: topic.cambridgeStrand
    },
    { onConflict: 'id' }
  );

  await supabase.from('learning_skills').upsert(
    {
      id: skill.id,
      topic_id: topic.id,
      grade: skill.grade,
      subject: skill.subject || 'english',
      skill_code: skill.code,
      title: skill.title,
      video_title: skill.videoTitle,
      video_duration_sec: skill.videoDurationSec,
      checkpoint_sec: skill.checkpointSec,
      keywords_json: skill.keywords,
      example_json: skill.example
    },
    { onConflict: 'id' }
  );
}

export async function getStudentState(studentId = DEFAULT_STUDENT_ID) {
  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    const profile = mem.profiles[studentId] || createDefaultProfile(studentId);
    return {
      storageMode: 'memory-preview',
      profile: normalizeProfile(profile),
      skillProgress: mem.skillProgress,
      quizAttempts: mem.quizAttempts,
      gameScores: mem.gameScores,
      studyNotes: mem.studyNotes,
      earnedAwards: normalizeAwardsList(mem.earnedAwards),
      activityChecks: mem.activityChecks
    };
  }

  let { data: profile, error: profErr } = await supabase
    .from('student_profiles')
    .select('*')
    .eq('id', studentId)
    .maybeSingle();

  if (profErr) throw profErr;

  if (!profile) {
    const defaultProfile = createDefaultProfile(studentId);
    const { data: inserted, error: insErr } = await supabase
      .from('student_profiles')
      .upsert(defaultProfile, { onConflict: 'id' })
      .select()
      .single();
    if (insErr) throw insErr;
    profile = inserted;
  }

  const [progressRes, quizzesRes, gamesRes, notesRes, awardsRes, actRes] = await Promise.all([
    supabase.from('skill_progress').select('*').eq('student_id', studentId),
    supabase.from('quiz_attempts').select('*').eq('student_id', studentId).order('created_at', { ascending: false }).limit(20),
    supabase.from('game_scores').select('*').eq('student_id', studentId).order('created_at', { ascending: false }).limit(20),
    supabase.from('study_notes').select('*').eq('student_id', studentId),
    supabase.from('earned_awards').select('*').eq('student_id', studentId),
    supabase.from('activity_completions').select('*').eq('student_id', studentId)
  ]);

  const skillProgress = {};
  for (const row of progressRes.data || []) {
    skillProgress[row.skill_id] = row;
  }

  const studyNotes = {};
  for (const row of notesRes.data || []) {
    studyNotes[row.grade] = String(row.content || '').replace(/\bcambridge\b/gi, 'IPS');
  }

  const activityChecks = {};
  for (const row of actRes.data || []) {
    activityChecks[row.activity_key] = true;
  }

  const rawAwards = [...(awardsRes.data || [])];
  const existingFirstSteps = rawAwards.find((aw) => aw.award_code === 'first_steps');
  if (!existingFirstSteps || existingFirstSteps.title !== 'IPS Explorer') {
    try {
      await supabase
        .from('earned_awards')
        .upsert(
          { student_id: studentId, award_code: 'first_steps', title: 'IPS Explorer' },
          { onConflict: 'student_id,award_code' }
        );
    } catch {
      // Ignore transient award migration errors
    }
    if (!existingFirstSteps) {
      rawAwards.unshift({
        award_code: 'first_steps',
        title: 'IPS Explorer',
        unlocked_at: new Date().toISOString()
      });
    }
  }

  return {
    storageMode: 'supabase',
    profile: normalizeProfile(profile),
    skillProgress,
    quizAttempts: quizzesRes.data || [],
    gameScores: gamesRes.data || [],
    studyNotes,
    earnedAwards: normalizeAwardsList(rawAwards),
    activityChecks
  };
}

export async function updateStudentPreferences(updates = {}, studentId = DEFAULT_STUDENT_ID) {
  const allowed = ['active_grade', 'theme_mode', 'arabic_hints', 'audio_enabled', 'active_outfit', 'display_name'];
  const clean = {};
  for (const key of allowed) {
    if (updates[key] !== undefined) clean[key] = updates[key];
  }

  if (clean.active_grade !== undefined) {
    clean.active_grade = coerceGrade(clean.active_grade, 4);
  }

  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    mem.profiles[studentId] = {
      ...(mem.profiles[studentId] || createDefaultProfile(studentId)),
      ...clean,
      updated_at: new Date().toISOString()
    };
    return mem.profiles[studentId];
  }

  const { data, error } = await supabase
    .from('student_profiles')
    .update({ ...clean, updated_at: new Date().toISOString() })
    .eq('id', studentId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function recordPracticeSubmission({
  skillId,
  isCorrect,
  timeDeltaSec = 8,
  studentId = DEFAULT_STUDENT_ID
}) {
  const state = await getStudentState(studentId);
  const existing = state.skillProgress[skillId] || {
    skill_id: skillId,
    smart_score: 0,
    best_smart_score: 0,
    questions_answered: 0,
    correct_answers: 0,
    time_elapsed_sec: 0,
    video_completed: false,
    streak: 0
  };

  const nextStreak = isCorrect ? (existing.streak || 0) + 1 : 0;
  const calc = calculateNextSmartScore(existing.smart_score, isCorrect, nextStreak);

  let starsEarned = 0;
  if (isCorrect) starsEarned += 1;
  if (calc.reachedProficiency) starsEarned += 3;
  if (calc.reachedMastery) starsEarned += 5;

  const updatedProgress = {
    ...existing,
    skill_id: skillId,
    smart_score: calc.nextScore,
    best_smart_score: Math.max(existing.best_smart_score || 0, calc.nextScore),
    questions_answered: (existing.questions_answered || 0) + 1,
    correct_answers: (existing.correct_answers || 0) + (isCorrect ? 1 : 0),
    time_elapsed_sec: (existing.time_elapsed_sec || 0) + Math.max(1, Number(timeDeltaSec) || 5),
    streak: nextStreak,
    last_practiced_at: new Date().toISOString()
  };

  const nextStars = (state.profile.total_stars || 0) + starsEarned;
  const nextProgressMap = { ...state.skillProgress, [skillId]: updatedProgress };
  const candidateAwards = computeUnlockedAwards(
    { ...state.profile, total_stars: nextStars },
    nextProgressMap,
    state.quizAttempts
  );

  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    mem.skillProgress[skillId] = updatedProgress;
    mem.profiles[studentId].total_stars = nextStars;
    for (const aw of candidateAwards) {
      if (!mem.earnedAwards.some((e) => e.award_code === aw.award_code)) {
        mem.earnedAwards.push({ ...aw, unlocked_at: new Date().toISOString() });
      }
    }
    const fresh = await getStudentState(studentId);
    return { ...calc, starsEarned, progress: updatedProgress, state: fresh };
  }

  await ensureSupabaseCurriculumSkill(skillId);
  const { error: upErr } = await supabase.from('skill_progress').upsert(
    {
      student_id: studentId,
      skill_id: skillId,
      smart_score: updatedProgress.smart_score,
      best_smart_score: updatedProgress.best_smart_score,
      questions_answered: updatedProgress.questions_answered,
      correct_answers: updatedProgress.correct_answers,
      time_elapsed_sec: updatedProgress.time_elapsed_sec,
      video_completed: updatedProgress.video_completed,
      streak: updatedProgress.streak,
      last_practiced_at: updatedProgress.last_practiced_at
    },
    { onConflict: 'student_id,skill_id' }
  );
  if (upErr) throw upErr;

  if (starsEarned > 0) {
    await supabase
      .from('student_profiles')
      .update({ total_stars: nextStars, updated_at: new Date().toISOString() })
      .eq('id', studentId);
  }
  for (const aw of candidateAwards) {
    await supabase
      .from('earned_awards')
      .upsert({ student_id: studentId, ...aw }, { onConflict: 'student_id,award_code' });
  }
  const fresh = await getStudentState(studentId);
  return { ...calc, starsEarned, progress: updatedProgress, state: fresh };
}

export async function markVideoCompleted({ skillId, bonusStars = 2, studentId = DEFAULT_STUDENT_ID }) {
  const state = await getStudentState(studentId);
  const existing = state.skillProgress[skillId] || {
    skill_id: skillId,
    smart_score: 0,
    best_smart_score: 0,
    questions_answered: 0,
    correct_answers: 0,
    time_elapsed_sec: 0,
    video_completed: false,
    streak: 0
  };

  const alreadyWatched = Boolean(existing.video_completed);
  const starsEarned = alreadyWatched ? 0 : bonusStars;
  const updated = {
    ...existing,
    video_completed: true,
    last_practiced_at: new Date().toISOString()
  };

  const nextStars = (state.profile.total_stars || 0) + starsEarned;
  const candidateAwards = computeUnlockedAwards(
    { ...state.profile, total_stars: nextStars },
    { ...state.skillProgress, [skillId]: updated },
    state.quizAttempts
  );

  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    mem.skillProgress[skillId] = updated;
    mem.profiles[studentId].total_stars = nextStars;
    for (const aw of candidateAwards) {
      if (!mem.earnedAwards.some((e) => e.award_code === aw.award_code)) {
        mem.earnedAwards.push({ ...aw, unlocked_at: new Date().toISOString() });
      }
    }
    return { starsEarned, state: await getStudentState(studentId) };
  }

  await ensureSupabaseCurriculumSkill(skillId);
  await supabase.from('skill_progress').upsert(
    {
      student_id: studentId,
      skill_id: skillId,
      smart_score: updated.smart_score,
      best_smart_score: updated.best_smart_score,
      questions_answered: updated.questions_answered,
      correct_answers: updated.correct_answers,
      time_elapsed_sec: updated.time_elapsed_sec,
      video_completed: true,
      streak: updated.streak || 0,
      last_practiced_at: updated.last_practiced_at
    },
    { onConflict: 'student_id,skill_id' }
  );
  if (starsEarned > 0) {
    await supabase
      .from('student_profiles')
      .update({ total_stars: nextStars, updated_at: new Date().toISOString() })
      .eq('id', studentId);
  }
  for (const aw of candidateAwards) {
    await supabase
      .from('earned_awards')
      .upsert({ student_id: studentId, ...aw }, { onConflict: 'student_id,award_code' });
  }
  return { starsEarned, state: await getStudentState(studentId) };
}

export async function recordQuizAttempt({
  grade,
  subject = 'english',
  score,
  totalQuestions,
  details = [],
  studentId = DEFAULT_STUDENT_ID
}) {
  const cleanGrade = coerceGrade(grade, 4);
  const starsEarned = Math.max(1, Number(score) || 0);
  const state = await getStudentState(studentId);
  const nextStars = (state.profile.total_stars || 0) + starsEarned;

  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    mem.quizAttempts.unshift({
      id: `quiz-${Date.now()}`,
      grade: cleanGrade,
      subject,
      score,
      total_questions: totalQuestions,
      stars_earned: starsEarned,
      details_json: details,
      created_at: new Date().toISOString()
    });
    mem.profiles[studentId].total_stars = nextStars;
    return { starsEarned, state: await getStudentState(studentId) };
  }

  await supabase.from('quiz_attempts').insert({
    student_id: studentId,
    grade: cleanGrade,
    subject,
    score,
    total_questions: totalQuestions,
    stars_earned: starsEarned,
    details_json: details
  });
  await supabase
    .from('student_profiles')
    .update({ total_stars: nextStars, updated_at: new Date().toISOString() })
    .eq('id', studentId);

  const candidateAwards = computeUnlockedAwards(
    { ...state.profile, total_stars: nextStars },
    state.skillProgress,
    [...(state.quizAttempts || []), { score }]
  );
  for (const aw of candidateAwards) {
    await supabase
      .from('earned_awards')
      .upsert({ student_id: studentId, ...aw }, { onConflict: 'student_id,award_code' });
  }
  return { starsEarned, state: await getStudentState(studentId) };
}

export async function recordGameResult({ gameId, grade, score, starsEarned = 2, studentId = DEFAULT_STUDENT_ID }) {
  const cleanGrade = coerceGrade(grade, 4);
  const state = await getStudentState(studentId);
  const nextStars = (state.profile.total_stars || 0) + starsEarned;

  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    mem.gameScores.unshift({
      id: `game-${Date.now()}`,
      game_id: gameId,
      grade: cleanGrade,
      score,
      stars_earned: starsEarned,
      created_at: new Date().toISOString()
    });
    mem.profiles[studentId].total_stars = nextStars;
    return { starsEarned, state: await getStudentState(studentId) };
  }

  await supabase.from('game_scores').insert({
    student_id: studentId,
    game_id: gameId,
    grade: cleanGrade,
    score,
    stars_earned: starsEarned
  });
  await supabase
    .from('student_profiles')
    .update({ total_stars: nextStars, updated_at: new Date().toISOString() })
    .eq('id', studentId);

  return { starsEarned, state: await getStudentState(studentId) };
}

export async function saveStudyNote({ grade, content, studentId = DEFAULT_STUDENT_ID }) {
  const cleanGrade = coerceGrade(grade, 4);
  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    mem.studyNotes[cleanGrade] = String(content || '');
    return { ok: true, grade: cleanGrade, content };
  }

  const { error } = await supabase.from('study_notes').upsert(
    {
      student_id: studentId,
      grade: cleanGrade,
      content: String(content || ''),
      updated_at: new Date().toISOString()
    },
    { onConflict: 'student_id,grade' }
  );
  if (error) throw error;
  return { ok: true, grade: cleanGrade, content };
}

export async function awardBonusStars({ stars = 2, activityKey = null, studentId = DEFAULT_STUDENT_ID }) {
  const state = await getStudentState(studentId);
  if (activityKey && state.activityChecks?.[activityKey]) {
    return { starsEarned: 0, state };
  }

  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    if (activityKey) mem.activityChecks[activityKey] = true;
    mem.profiles[studentId].total_stars = (state.profile.total_stars || 0) + stars;
    return { starsEarned: stars, state: await getStudentState(studentId) };
  }

  if (activityKey) {
    await supabase.from('activity_completions').upsert(
      {
        student_id: studentId,
        activity_key: String(activityKey),
        stars_earned: stars
      },
      { onConflict: 'student_id,activity_key' }
    );
  }

  const nextStars = (state.profile.total_stars || 0) + stars;
  await supabase
    .from('student_profiles')
    .update({ total_stars: nextStars, updated_at: new Date().toISOString() })
    .eq('id', studentId);

  return { starsEarned: stars, state: await getStudentState(studentId) };
}

export async function resetStudentProgress(studentId = DEFAULT_STUDENT_ID) {
  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    mem.skillProgress = {};
    mem.quizAttempts = [];
    mem.gameScores = [];
    mem.earnedAwards = [];
    mem.activityChecks = {};
    mem.profiles[studentId].total_stars = 0;
    mem.profiles[studentId].active_outfit = 'classic_kuma';
    return await getStudentState(studentId);
  }

  await Promise.all([
    supabase.from('skill_progress').delete().eq('student_id', studentId),
    supabase.from('quiz_attempts').delete().eq('student_id', studentId),
    supabase.from('game_scores').delete().eq('student_id', studentId),
    supabase.from('earned_awards').delete().eq('student_id', studentId),
    supabase.from('activity_completions').delete().eq('student_id', studentId),
    supabase.from('student_profiles').update({ total_stars: 0, active_outfit: 'classic_kuma' }).eq('id', studentId)
  ]);
  return await getStudentState(studentId);
}

// =========================================================================
// ADMIN UPLOADS & CURRICULUM MANAGEMENT (LIVE SUPABASE + SAFE PREVIEW FALLBACK)
// =========================================================================

export async function createSignedUploadUrl({ fileName, folder = 'uploads' }) {
  if (!hasLiveSupabase()) {
    throw new Error('File storage upload requires SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY in environment.');
  }
  await ensureStorageBucket();
  const safeName = String(fileName || 'file').replace(/[^a-zA-Z0-9._-]/g, '_');
  const objectPath = `${folder}/${Date.now()}-${safeName}`;
  const { data, error } = await supabase.storage.from(STORAGE_BUCKET).createSignedUploadUrl(objectPath);
  if (error) throw error;
  const { data: pub } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(objectPath);
  return {
    signedUrl: data.signedUrl,
    token: data.token,
    path: objectPath,
    publicUrl: pub.publicUrl
  };
}

export async function uploadBase64Asset({ fileName, mimeType, base64Data, folder = 'uploads' }) {
  if (!hasLiveSupabase()) {
    const dataUrl = String(base64Data || '').startsWith('data:')
      ? String(base64Data)
      : `data:${mimeType || 'application/octet-stream'};base64,${base64Data}`;
    return {
      publicUrl: dataUrl,
      storagePath: null,
      fileSizeBytes: String(base64Data || '').length
    };
  }
  await ensureStorageBucket();
  const cleanB64 = String(base64Data || '').replace(/^data:[^;]+;base64,/, '');
  const buffer = Buffer.from(cleanB64, 'base64');
  const safeName = String(fileName || 'upload.bin').replace(/[^a-zA-Z0-9._-]/g, '_');
  const objectPath = `${folder}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage.from(STORAGE_BUCKET).upload(objectPath, buffer, {
    contentType: mimeType || 'application/octet-stream',
    upsert: true
  });
  if (error) throw error;

  const { data: pub } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(objectPath);
  return {
    publicUrl: pub.publicUrl,
    storagePath: objectPath,
    fileSizeBytes: buffer.length
  };
}

function inferResourceType(resourceType, fileUrl, mimeType) {
  const mime = String(mimeType || '').toLowerCase();
  const pathPart = String(fileUrl || '').split(/[?#]/)[0].toLowerCase();
  if (mime.startsWith('video/') || /\.(mp4|webm|mov|m4v|ogv|3gp)$/.test(pathPart)) return 'video';
  if (mime.startsWith('audio/') || /\.(mp3|wav|m4a|aac|oga|ogg)$/.test(pathPart)) return 'audio';
  if (mime.startsWith('image/') || /\.(png|jpe?g|webp|gif|svg|avif)$/.test(pathPart)) return 'image';
  if (mime === 'application/pdf' || /\.pdf$/.test(pathPart)) return 'pdf';
  return String(resourceType || 'pdf');
}

function normalizeResourceRow(row) {
  if (!row) return row;
  const inferred = inferResourceType(row.resource_type, row.file_url, row.mime_type);
  return inferred !== row.resource_type ? { ...row, resource_type: inferred } : row;
}

export async function listLiveUploads({ grade = null } = {}) {
  const hasGrade = grade !== null && grade !== undefined && grade !== '' && String(grade) !== 'all';
  const cleanGrade = hasGrade ? coerceGrade(grade, 4) : null;

  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    const filt = (arr) => (cleanGrade !== null ? arr.filter((x) => x.grade === cleanGrade) : arr);
    return {
      resources: filt(mem.resources).map(normalizeResourceRow),
      questions: filt(mem.questions),
      studioItems: filt(mem.studioItems),
      englishItems: filt(mem.englishItems),
      customSkills: filt(mem.customSkills)
    };
  }

  const applyFilter = (q) => (cleanGrade !== null ? q.eq('grade', cleanGrade) : q);

  const [resRes, qRes, sciRes, engRes, customSkillRes] = await Promise.all([
    applyFilter(supabase.from('learning_resources').select('*').order('created_at', { ascending: false })),
    applyFilter(supabase.from('custom_questions').select('*').order('created_at', { ascending: false })),
    applyFilter(supabase.from('custom_science_items').select('*').order('created_at', { ascending: false })),
    applyFilter(supabase.from('custom_english_items').select('*').order('created_at', { ascending: false })),
    applyFilter(supabase.from('learning_skills').select('*').like('id', 'custom-%').order('created_at', { ascending: false }))
  ]);

  return {
    resources: (resRes.data || []).map(normalizeResourceRow),
    questions: qRes.data || [],
    studioItems: sciRes.data || [],
    englishItems: engRes.data || [],
    customSkills: customSkillRes.data || []
  };
}

export async function getCustomQuestionsForSkill(skillId) {
  if (!hasLiveSupabase()) {
    return getMemStore().questions.filter((q) => q.skill_id === skillId);
  }
  const { data } = await supabase
    .from('custom_questions')
    .select('*')
    .eq('skill_id', skillId)
    .order('created_at', { ascending: false });
  return data || [];
}

export async function getCustomSkillById(skillId) {
  if (!hasLiveSupabase()) {
    return getMemStore().customSkills.find((s) => s.id === skillId) || null;
  }
  const { data } = await supabase.from('learning_skills').select('*').eq('id', skillId).maybeSingle();
  return data || null;
}

export async function createLearningResource(payload) {
  const grade = coerceGrade(payload.grade, 4);
  const targetTab = String(payload.targetTab || payload.target_tab || 'videos');
  const fileUrl = String(payload.fileUrl || payload.file_url || '');
  const mimeType = payload.mimeType || payload.mime_type || null;
  const resourceType = inferResourceType(
    payload.resourceType || payload.resource_type || 'pdf',
    fileUrl,
    mimeType
  );
  const title = String(payload.title || '').trim();
  if (!title) throw new Error('Title is required');

  const row = {
    grade,
    target_tab: targetTab,
    resource_type: resourceType,
    title,
    cambridge_code: String(payload.cambridgeCode || payload.cambridge_code || ''),
    description: String(payload.description || ''),
    arabic_hint: String(payload.arabicHint || payload.arabic_hint || ''),
    file_url: fileUrl,
    storage_path: payload.storagePath || payload.storage_path || null,
    mime_type: mimeType,
    file_size_bytes: Number(payload.fileSizeBytes || payload.file_size_bytes || 0),
    skill_id: payload.skillId || payload.skill_id || null,
    uploaded_by: String(payload.uploadedBy || 'IPS Admin')
  };

  if (!row.file_url) throw new Error('File upload or Media URL is required');

  if (!hasLiveSupabase()) {
    const item = { id: `res-${Date.now()}`, ...row, created_at: new Date().toISOString() };
    getMemStore().resources.unshift(item);
    return item;
  }

  const { data, error } = await supabase.from('learning_resources').insert(row).select().single();
  if (error) throw error;
  return data;
}

export async function createCustomQuestion(payload) {
  const grade = coerceGrade(payload.grade, 4);
  const skillId = String(payload.skillId || payload.skill_id || `custom-g${grade}`);
  const prompt = String(payload.prompt || '').trim();
  const answer = String(payload.answer || '').trim();
  if (!prompt || !answer) throw new Error('Question prompt and answer are required');

  const choices = Array.isArray(payload.choices)
    ? payload.choices.map((c) => String(c).trim()).filter(Boolean)
    : String(payload.choicesText || '')
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

  if (payload.questionType !== 'input' && choices.length > 0 && !choices.includes(answer)) {
    choices.unshift(answer);
  }

  const row = {
    grade,
    skill_id: skillId,
    subject: String(payload.subject || 'math'),
    question_type: payload.questionType === 'input' ? 'input' : 'choice',
    prompt,
    choices_json: choices,
    answer,
    explanation: String(payload.explanation || ''),
    hint: String(payload.hint || ''),
    include_in_quiz: payload.includeInQuiz !== false
  };

  if (!hasLiveSupabase()) {
    const item = { id: `cq-${Date.now()}`, ...row, created_at: new Date().toISOString() };
    getMemStore().questions.unshift(item);
    return item;
  }

  const { data, error } = await supabase.from('custom_questions').insert(row).select().single();
  if (error) throw error;
  return data;
}

export async function createCustomEnglishItem(payload) {
  const grade = coerceGrade(payload.grade, 4);
  const mode = ['listening', 'reading', 'speaking', 'writing'].includes(payload.mode) ? payload.mode : 'reading';
  const title = String(payload.title || '').trim();
  const contentText = String(payload.contentText || payload.content_text || '').trim();
  if (!title || !contentText) throw new Error('Title and content text are required');

  const choices = Array.isArray(payload.choices)
    ? payload.choices
    : String(payload.choicesText || '')
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

  const row = {
    grade,
    mode,
    cambridge_code: String(payload.cambridgeCode || ''),
    title,
    content_text: contentText,
    question: String(payload.question || ''),
    choices_json: choices,
    answer: String(payload.answer || ''),
    arabic_hint: String(payload.arabicHint || ''),
    media_url: payload.mediaUrl || null
  };

  if (!hasLiveSupabase()) {
    const item = { id: `ce-${Date.now()}`, ...row, created_at: new Date().toISOString() };
    getMemStore().englishItems.unshift(item);
    return item;
  }

  const { data, error } = await supabase.from('custom_english_items').insert(row).select().single();
  if (error) throw error;
  return data;
}

export async function createCustomStudioItem(payload) {
  const grade = coerceGrade(payload.grade, 4);
  const subject = ['science', 'computing', 'art'].includes(payload.subject) ? payload.subject : 'science';
  const title = String(payload.title || '').trim();
  const summary = String(payload.summary || '').trim();
  if (!title || !summary) throw new Error('Title and summary are required');

  const controls = Array.isArray(payload.controls)
    ? payload.controls
    : String(payload.controlsText || '')
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

  const choices = Array.isArray(payload.checkChoices)
    ? payload.checkChoices
    : String(payload.checkChoicesText || '')
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

  const row = {
    grade,
    subject,
    strand: String(payload.strand || (subject === 'computing' ? 'Computational Thinking' : subject === 'art' ? 'Making' : 'Biology')),
    cambridge_code: String(payload.cambridgeCode || ''),
    icon: String(payload.icon || (subject === 'computing' ? '💻' : subject === 'art' ? '🎨' : '🔬')),
    title,
    summary,
    experiment_title: String(payload.experimentTitle || 'Interactive Activity'),
    controls_json: controls,
    fact_hint: String(payload.factHint || payload.arabicHint || ''),
    check_question: String(payload.checkQuestion || `Quick check on ${title}`),
    check_choices_json: choices.length ? choices : ['Option A', 'Option B'],
    check_answer: String(payload.checkAnswer || (choices[0] || 'Option A')),
    check_explanation: String(payload.checkExplanation || 'Verified by IPS English Studio.'),
    media_url: payload.mediaUrl || null
  };

  if (!hasLiveSupabase()) {
    const item = { id: `cs-${Date.now()}`, ...row, created_at: new Date().toISOString() };
    getMemStore().studioItems.unshift(item);
    return item;
  }

  const { data, error } = await supabase.from('custom_science_items').insert(row).select().single();
  if (error) throw error;
  return data;
}

export async function createCustomSkill(payload) {
  const grade = coerceGrade(payload.grade, 4);
  const subject = ['english', 'early_years'].includes(payload.subject)
    ? payload.subject
    : 'english';
  const title = String(payload.title || '').trim();
  const videoTitle = String(payload.videoTitle || title).trim();
  if (!title) throw new Error('Skill title is required');

  const topicId = `custom-topic-${grade}-${subject}`;
  const stamp = Date.now().toString().slice(-6);
  const id = `custom-${grade}-${stamp}`;
  const skillCode = `IPS-${grade < 0 ? 'KG1' : grade === 0 ? 'KG2' : `G${grade}`}.${stamp}`;

  const row = {
    id,
    topic_id: topicId,
    grade,
    subject,
    skill_code: skillCode,
    title,
    video_title: videoTitle,
    video_url: payload.videoUrl || null,
    video_duration_sec: 30,
    checkpoint_sec: 15,
    keywords_json: payload.keywords || [],
    example_json: {
      question: payload.exampleQuestion || title,
      solutionSteps: payload.exampleSteps || [payload.description || 'Review step by step carefully.']
    }
  };

  if (!hasLiveSupabase()) {
    const item = { ...row, created_at: new Date().toISOString() };
    getMemStore().customSkills.unshift(item);
    return item;
  }

  const { error: topicErr } = await supabase.from('cambridge_topics').upsert(
    {
      id: topicId,
      grade,
      stage_label: formatGradeLabel(grade),
      subject,
      letter_code: '★',
      title: `Teacher Uploaded • ${formatGradeLabel(grade)}`,
      cambridge_strand: `Teacher Resources (${subject.toUpperCase()})`,
      sort_order: 99
    },
    { onConflict: 'id' }
  );
  if (topicErr) throw topicErr;

  const { data, error } = await supabase.from('learning_skills').insert(row).select().single();
  if (error) throw error;
  return data;
}

export async function deleteAdminItem({ kind, id }) {
  if (!id) throw new Error('id is required');

  if (!hasLiveSupabase()) {
    const mem = getMemStore();
    if (kind === 'resource') mem.resources = mem.resources.filter((x) => x.id !== id);
    if (kind === 'question') mem.questions = mem.questions.filter((x) => x.id !== id);
    if (kind === 'english') mem.englishItems = mem.englishItems.filter((x) => x.id !== id);
    if (kind === 'studio') mem.studioItems = mem.studioItems.filter((x) => x.id !== id);
    if (kind === 'skill') mem.customSkills = mem.customSkills.filter((x) => x.id !== id);
    return { ok: true };
  }

  if (kind === 'resource') {
    const { data: existing } = await supabase.from('learning_resources').select('storage_path').eq('id', id).maybeSingle();
    if (existing?.storage_path) {
      await supabase.storage.from(STORAGE_BUCKET).remove([existing.storage_path]).catch(() => { });
    }
    const { error } = await supabase.from('learning_resources').delete().eq('id', id);
    if (error) throw error;
    return { ok: true };
  }

  const tableMap = {
    question: 'custom_questions',
    english: 'custom_english_items',
    studio: 'custom_science_items',
    skill: 'learning_skills'
  };
  const table = tableMap[kind];
  if (!table) throw new Error('Invalid upload kind');
  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) throw error;
  return { ok: true };
}
