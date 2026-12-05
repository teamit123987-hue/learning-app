import express from 'express';
import { isSupabaseConfigured } from '../config/supabase.js';
import {
  getGradesOverview,
  getGradeCurriculum,
  getSkillPracticeBundle,
  findSkillById,
  searchCurriculum
} from '../data/cambridgeCurriculum.js';
import { generateDynamicQuestion } from '../data/curriculumHelpers.js';
import {
  getStudentState,
  updateStudentPreferences,
  recordPracticeSubmission,
  markVideoCompleted,
  recordQuizAttempt,
  recordGameResult,
  saveStudyNote,
  awardBonusStars,
  resetStudentProgress
} from '../services/storageService.js';

const router = express.Router();

router.get('/health', async (_req, res) => {
  const state = await getStudentState();
  res.json({
    ok: true,
    service: 'cambridge-pioneers-api',
    supabaseConfigured: isSupabaseConfigured,
    storageMode: state.storageMode,
    timestamp: new Date().toISOString()
  });
});

router.get('/curriculum', (_req, res) => {
  res.json({
    curriculumName: 'Cambridge Primary & Lower Secondary (Grades 1–9)',
    grades: getGradesOverview()
  });
});

router.get('/curriculum/:grade', (req, res) => {
  const gradeNum = Number(req.params.grade);
  if (Number.isNaN(gradeNum) || gradeNum < 1 || gradeNum > 9) {
    return res.status(400).json({ error: 'Grade must be between 1 and 9.' });
  }
  res.json(getGradeCurriculum(gradeNum));
});

router.get('/skills/:skillId/questions', (req, res) => {
  const count = Math.min(20, Math.max(1, Number(req.query.count) || 10));
  const bundle = getSkillPracticeBundle(req.params.skillId, count);
  if (!bundle) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  res.json(bundle);
});

router.get('/skills/:skillId/question/:index', (req, res) => {
  const found = findSkillById(req.params.skillId);
  if (!found) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  const index = Math.max(0, Number(req.params.index) || 0);
  res.json({
    question: generateDynamicQuestion(found.skill, index)
  });
});

router.get('/search', (req, res) => {
  const q = String(req.query.q || '');
  res.json({
    query: q,
    results: searchCurriculum(q)
  });
});

router.get('/student', async (_req, res) => {
  const state = await getStudentState();
  res.json(state);
});

router.patch('/student/preferences', async (req, res) => {
  const profile = await updateStudentPreferences(req.body || {});
  res.json({ profile });
});

router.post('/practice/submit', async (req, res) => {
  const { skillId, userAnswer, expectedAnswer, isCorrect: clientFlag, timeDeltaSec } = req.body || {};
  if (!skillId) {
    return res.status(400).json({ error: 'skillId is required' });
  }

  let isCorrect = Boolean(clientFlag);
  if (expectedAnswer !== undefined && userAnswer !== undefined) {
    const norm = (v) => String(v).trim().toLowerCase().replace(/\s+/g, '');
    isCorrect = norm(userAnswer) === norm(expectedAnswer);
  }

  const result = await recordPracticeSubmission({
    skillId,
    isCorrect,
    timeDeltaSec
  });
  res.json({
    isCorrect,
    ...result
  });
});

router.post('/videos/:skillId/complete', async (req, res) => {
  const { bonusStars } = req.body || {};
  const result = await markVideoCompleted({
    skillId: req.params.skillId,
    bonusStars: Number(bonusStars) || 2
  });
  res.json(result);
});

router.post('/quizzes/submit', async (req, res) => {
  const { grade, subject, score, totalQuestions, details } = req.body || {};
  const result = await recordQuizAttempt({
    grade: Number(grade) || 4,
    subject: subject || 'math',
    score: Number(score) || 0,
    totalQuestions: Number(totalQuestions) || 5,
    details: Array.isArray(details) ? details : []
  });
  res.json(result);
});

router.post('/games/submit', async (req, res) => {
  const { gameId, grade, score, starsEarned } = req.body || {};
  const result = await recordGameResult({
    gameId: gameId || 'word-bubbles',
    grade: Number(grade) || 4,
    score: Number(score) || 0,
    starsEarned: Number(starsEarned) || 2
  });
  res.json(result);
});

router.post('/activity/star', async (req, res) => {
  const { stars, activityKey } = req.body || {};
  const result = await awardBonusStars({
    stars: Math.min(5, Math.max(1, Number(stars) || 2)),
    activityKey
  });
  res.json(result);
});

router.put('/notes/:grade', async (req, res) => {
  const grade = Number(req.params.grade) || 4;
  const { content } = req.body || {};
  const result = await saveStudyNote({ grade, content });
  res.json(result);
});

router.post('/student/reset', async (_req, res) => {
  const state = await resetStudentProgress();
  res.json({ state });
});

export default router;
