import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';
import { calculateNextSmartScore } from './smartScoreEngine.js';
import { findSkillById } from '../data/cambridgeCurriculum.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_STORE_PATH = process.env.VERCEL
  ? '/tmp/cambridge-local-store.json'
  : path.resolve(__dirname, '../../data/local-store.json');

const DEFAULT_STUDENT_ID = 'demo-scholar';

function createDefaultStore() {
  return {
    profiles: {
      [DEFAULT_STUDENT_ID]: {
        id: DEFAULT_STUDENT_ID,
        display_name: 'Young Scholar',
        school_name: 'International Pioneers School',
        active_grade: 4,
        total_stars: 8,
        streak_days: 5,
        active_outfit: 'classic_kuma',
        theme_mode: 'light',
        arabic_hints: true,
        audio_enabled: true
      }
    },
    skillProgress: {
      'cm4-c1': {
        skill_id: 'cm4-c1',
        smart_score: 36,
        best_smart_score: 36,
        questions_answered: 3,
        correct_answers: 3,
        time_elapsed_sec: 42,
        video_completed: false,
        streak: 3,
        last_practiced_at: new Date().toISOString()
      }
    },
    quizAttempts: [],
    gameScores: [],
    studyNotes: {
      4: 'Cambridge Grade 4 Notes:\n• Equivalent fractions: multiply numerator & denominator by the same number.\n• Area = Length × Width; Perimeter = distance around all sides.'
    },
    earnedAwards: [
      { award_code: 'first_steps', title: 'Cambridge Explorer', unlocked_at: new Date().toISOString() },
      { award_code: 'streak_5', title: '5-Day Study Streak', unlocked_at: new Date().toISOString() }
    ],
    scienceChecks: {},
    englishChecks: {}
  };
}

function readLocalStore() {
  try {
    const dir = path.dirname(LOCAL_STORE_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    if (!fs.existsSync(LOCAL_STORE_PATH)) {
      const fresh = createDefaultStore();
      fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(fresh, null, 2), 'utf8');
      return fresh;
    }
    return JSON.parse(fs.readFileSync(LOCAL_STORE_PATH, 'utf8'));
  } catch {
    return createDefaultStore();
  }
}

function writeLocalStore(data) {
  try {
    const dir = path.dirname(LOCAL_STORE_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // Non-fatal in read-only environments
  }
}

function computeUnlockedAwards(profile, skillProgressMap, quizAttempts) {
  const newAwards = [];
  const totalStars = profile.total_stars || 0;
  const scores = Object.values(skillProgressMap);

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
    newAwards.push({ award_code: 'checkpoint_challenger', title: 'Cambridge Checkpoint Challenger' });
  }
  return newAwards;
}

async function ensureSupabaseCurriculumSkill(skillId) {
  const found = findSkillById(skillId);
  if (!found || !supabase) return;
  const { skill, topic, gradeData } = found;

  await supabase.from('cambridge_topics').upsert(
    {
      id: topic.id,
      grade: gradeData.grade,
      stage_label: gradeData.stage,
      subject: 'math',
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
      subject: skill.subject,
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
  if (isSupabaseConfigured && supabase) {
    try {
      let { data: profile } = await supabase
        .from('student_profiles')
        .select('*')
        .eq('id', studentId)
        .maybeSingle();

      if (!profile) {
        const defaultProfile = createDefaultStore().profiles[DEFAULT_STUDENT_ID];
        const { data: inserted } = await supabase
          .from('student_profiles')
          .upsert(defaultProfile, { onConflict: 'id' })
          .select()
          .single();
        profile = inserted || defaultProfile;
      }

      const [progressRes, quizzesRes, gamesRes, notesRes, awardsRes] = await Promise.all([
        supabase.from('skill_progress').select('*').eq('student_id', studentId),
        supabase.from('quiz_attempts').select('*').eq('student_id', studentId).order('created_at', { ascending: false }).limit(20),
        supabase.from('game_scores').select('*').eq('student_id', studentId).order('created_at', { ascending: false }).limit(20),
        supabase.from('study_notes').select('*').eq('student_id', studentId),
        supabase.from('earned_awards').select('*').eq('student_id', studentId)
      ]);

      const skillProgress = {};
      for (const row of progressRes.data || []) {
        skillProgress[row.skill_id] = row;
      }
      const studyNotes = {};
      for (const row of notesRes.data || []) {
        studyNotes[row.grade] = row.content;
      }

      return {
        storageMode: 'supabase',
        profile,
        skillProgress,
        quizAttempts: quizzesRes.data || [],
        gameScores: gamesRes.data || [],
        studyNotes,
        earnedAwards: awardsRes.data || [],
        scienceChecks: {},
        englishChecks: {}
      };
    } catch (err) {
      console.warn('Supabase fallback to local preview due to error:', err.message);
    }
  }

  const store = readLocalStore();
  return {
    storageMode: 'local-preview',
    profile: store.profiles[studentId] || store.profiles[DEFAULT_STUDENT_ID],
    skillProgress: store.skillProgress || {},
    quizAttempts: store.quizAttempts || [],
    gameScores: store.gameScores || [],
    studyNotes: store.studyNotes || {},
    earnedAwards: store.earnedAwards || [],
    scienceChecks: store.scienceChecks || {},
    englishChecks: store.englishChecks || {}
  };
}

export async function updateStudentPreferences(updates = {}, studentId = DEFAULT_STUDENT_ID) {
  const allowed = ['active_grade', 'theme_mode', 'arabic_hints', 'audio_enabled', 'active_outfit', 'display_name'];
  const clean = {};
  for (const key of allowed) {
    if (updates[key] !== undefined) clean[key] = updates[key];
  }

  if (clean.active_grade !== undefined) {
    clean.active_grade = Math.max(1, Math.min(9, Number(clean.active_grade) || 4));
  }

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('student_profiles')
        .update({ ...clean, updated_at: new Date().toISOString() })
        .eq('id', studentId)
        .select()
        .single();
      if (!error && data) return data;
    } catch (err) {
      console.warn('Supabase preference update fallback:', err.message);
    }
  }

  const store = readLocalStore();
  store.profiles[studentId] = {
    ...(store.profiles[studentId] || createDefaultStore().profiles[DEFAULT_STUDENT_ID]),
    ...clean
  };
  writeLocalStore(store);
  return store.profiles[studentId];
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

  if (isSupabaseConfigured && supabase) {
    try {
      await ensureSupabaseCurriculumSkill(skillId);
      await supabase.from('skill_progress').upsert(
        {
          student_id: studentId,
          skill_id: skillId,
          smart_score: updatedProgress.smart_score,
          best_smart_score: updatedProgress.best_smart_score,
          questions_answered: updatedProgress.questions_answered,
          correct_answers: updatedProgress.correct_answers,
          time_elapsed_sec: updatedProgress.time_elapsed_sec,
          video_completed: updatedProgress.video_completed,
          last_practiced_at: updatedProgress.last_practiced_at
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
      const fresh = await getStudentState(studentId);
      return { ...calc, starsEarned, progress: updatedProgress, state: fresh };
    } catch (err) {
      console.warn('Supabase practice submit fallback:', err.message);
    }
  }

  const store = readLocalStore();
  store.skillProgress[skillId] = updatedProgress;
  store.profiles[studentId].total_stars = nextStars;
  for (const aw of candidateAwards) {
    if (!store.earnedAwards.some((e) => e.award_code === aw.award_code)) {
      store.earnedAwards.push({ ...aw, unlocked_at: new Date().toISOString() });
    }
  }
  writeLocalStore(store);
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

  if (isSupabaseConfigured && supabase) {
    try {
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
    } catch (err) {
      console.warn('Supabase video complete fallback:', err.message);
    }
  }

  const store = readLocalStore();
  store.skillProgress[skillId] = updated;
  store.profiles[studentId].total_stars = nextStars;
  for (const aw of candidateAwards) {
    if (!store.earnedAwards.some((e) => e.award_code === aw.award_code)) {
      store.earnedAwards.push({ ...aw, unlocked_at: new Date().toISOString() });
    }
  }
  writeLocalStore(store);
  return { starsEarned, state: await getStudentState(studentId) };
}

export async function recordQuizAttempt({
  grade,
  subject = 'math',
  score,
  totalQuestions,
  details = [],
  studentId = DEFAULT_STUDENT_ID
}) {
  const starsEarned = Math.max(1, score);
  const state = await getStudentState(studentId);
  const nextStars = (state.profile.total_stars || 0) + starsEarned;

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('quiz_attempts').insert({
        student_id: studentId,
        grade,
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
      return { starsEarned, state: await getStudentState(studentId) };
    } catch (err) {
      console.warn('Supabase quiz submit fallback:', err.message);
    }
  }

  const store = readLocalStore();
  store.quizAttempts.unshift({
    id: `quiz-${Date.now()}`,
    grade,
    subject,
    score,
    total_questions: totalQuestions,
    stars_earned: starsEarned,
    details_json: details,
    created_at: new Date().toISOString()
  });
  store.profiles[studentId].total_stars = nextStars;
  const candidateAwards = computeUnlockedAwards(store.profiles[studentId], store.skillProgress, store.quizAttempts);
  for (const aw of candidateAwards) {
    if (!store.earnedAwards.some((e) => e.award_code === aw.award_code)) {
      store.earnedAwards.push({ ...aw, unlocked_at: new Date().toISOString() });
    }
  }
  writeLocalStore(store);
  return { starsEarned, state: await getStudentState(studentId) };
}

export async function recordGameResult({ gameId, grade, score, starsEarned = 2, studentId = DEFAULT_STUDENT_ID }) {
  const state = await getStudentState(studentId);
  const nextStars = (state.profile.total_stars || 0) + starsEarned;

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('game_scores').insert({
        student_id: studentId,
        game_id: gameId,
        grade,
        score,
        stars_earned: starsEarned
      });
      await supabase
        .from('student_profiles')
        .update({ total_stars: nextStars, updated_at: new Date().toISOString() })
        .eq('id', studentId);
      return { starsEarned, state: await getStudentState(studentId) };
    } catch (err) {
      console.warn('Supabase game save fallback:', err.message);
    }
  }

  const store = readLocalStore();
  store.gameScores.unshift({
    id: `game-${Date.now()}`,
    game_id: gameId,
    grade,
    score,
    stars_earned: starsEarned,
    created_at: new Date().toISOString()
  });
  store.profiles[studentId].total_stars = nextStars;
  writeLocalStore(store);
  return { starsEarned, state: await getStudentState(studentId) };
}

export async function saveStudyNote({ grade, content, studentId = DEFAULT_STUDENT_ID }) {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('study_notes').upsert(
        {
          student_id: studentId,
          grade: Number(grade) || 4,
          content: String(content || ''),
          updated_at: new Date().toISOString()
        },
        { onConflict: 'student_id,grade' }
      );
      return { ok: true, grade, content };
    } catch (err) {
      console.warn('Supabase study note fallback:', err.message);
    }
  }

  const store = readLocalStore();
  store.studyNotes[grade] = String(content || '');
  writeLocalStore(store);
  return { ok: true, grade, content };
}

export async function awardBonusStars({ stars = 2, activityKey = null, studentId = DEFAULT_STUDENT_ID }) {
  const store = readLocalStore();
  if (isSupabaseConfigured && supabase) {
    const state = await getStudentState(studentId);
    const nextStars = (state.profile.total_stars || 0) + stars;
    await supabase
      .from('student_profiles')
      .update({ total_stars: nextStars, updated_at: new Date().toISOString() })
      .eq('id', studentId);
    return { starsEarned: stars, state: await getStudentState(studentId) };
  }

  if (activityKey) {
    if (store.scienceChecks[activityKey]) {
      return { starsEarned: 0, state: await getStudentState(studentId) };
    }
    store.scienceChecks[activityKey] = true;
  }
  store.profiles[studentId].total_stars = (store.profiles[studentId].total_stars || 0) + stars;
  writeLocalStore(store);
  return { starsEarned: stars, state: await getStudentState(studentId) };
}

export async function resetStudentProgress(studentId = DEFAULT_STUDENT_ID) {
  if (isSupabaseConfigured && supabase) {
    try {
      await Promise.all([
        supabase.from('skill_progress').delete().eq('student_id', studentId),
        supabase.from('quiz_attempts').delete().eq('student_id', studentId),
        supabase.from('game_scores').delete().eq('student_id', studentId),
        supabase.from('earned_awards').delete().eq('student_id', studentId),
        supabase.from('student_profiles').update({ total_stars: 0, active_outfit: 'classic_kuma' }).eq('id', studentId)
      ]);
      return await getStudentState(studentId);
    } catch (err) {
      console.warn('Supabase reset fallback:', err.message);
    }
  }

  const fresh = createDefaultStore();
  fresh.profiles[studentId].total_stars = 0;
  fresh.skillProgress = {};
  fresh.earnedAwards = [];
  writeLocalStore(fresh);
  return await getStudentState(studentId);
}
