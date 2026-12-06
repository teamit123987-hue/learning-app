import express from 'express';
import { isSupabaseConfigured } from '../config/supabase.js';
import {
  synthesizeFreeSpeechWav,
  synthesizeGeminiFreeTtsWav,
  synthesizeElevenLabsMp3
} from '../services/ttsService.js';
import {
  coerceGrade,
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
  resetStudentProgress,
  createSignedUploadUrl,
  uploadBase64Asset,
  listLiveUploads,
  getCustomQuestionsForSkill,
  getCustomSkillById,
  createLearningResource,
  createCustomQuestion,
  createCustomEnglishItem,
  createCustomStudioItem,
  createCustomSkill,
  deleteAdminItem
} from '../services/storageService.js';

const router = express.Router();

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch((err) => {
    console.error('API Error:', err.message);
    res.status(400).json({ error: err.message || 'Server error' });
  });

router.get(
  '/health',
  asyncHandler(async (_req, res) => {
    const state = await getStudentState();
    res.json({
      ok: true,
      service: 'cambridge-pioneers-api',
      supabaseConfigured: isSupabaseConfigured,
      storageMode: state.storageMode,
      timestamp: new Date().toISOString()
    });
  })
);

router.get('/curriculum', (_req, res) => {
  res.json({
    curriculumName: 'Cambridge Early Years, Primary & Lower Secondary (KG 1 – Grade 9)',
    grades: getGradesOverview()
  });
});

router.get(
  '/curriculum/:grade',
  asyncHandler(async (req, res) => {
    const raw = String(req.params.grade).trim().toUpperCase();
    const isValid =
      raw === 'KG1' ||
      raw === 'KG2' ||
      raw === '-1' ||
      raw === '0' ||
      (!Number.isNaN(Number(raw)) && Number(raw) >= -1 && Number(raw) <= 9);

    if (!isValid) {
      return res.status(400).json({ error: 'Grade must be KG1, KG2, or between 1 and 9.' });
    }

    const cleanGrade = coerceGrade(raw, 4);
    const base = getGradeCurriculum(cleanGrade);
    const uploads = await listLiveUploads({ grade: cleanGrade });

    // Merge teacher-created custom skills into a topic if present
    const topics = [...(base.topics || [])];
    if (uploads.customSkills.length > 0) {
      topics.push({
        id: `teacher-skills-g${cleanGrade}`,
        grade: cleanGrade,
        subject: 'math',
        letter: '★',
        title: 'Teacher Uploaded Video & Skill Lessons',
        cambridgeStrand: 'Teacher Resources',
        skills: uploads.customSkills.map((sk, idx) => ({
          id: sk.id,
          code: sk.skill_code,
          grade: sk.grade,
          topicId: sk.topic_id,
          subject: sk.subject,
          title: sk.title,
          cambridgeCode: `IPS.${idx + 1}`,
          videoTitle: sk.video_title,
          videoUrl: sk.video_url,
          videoDurationSec: sk.video_duration_sec || 30,
          checkpointSec: sk.checkpoint_sec || 15,
          scene: 'numberLine',
          subtitleSteps: [
            { time: 0, text: `Teacher Lesson: ${sk.video_title}` },
            { time: 10, text: sk.example_json?.solutionSteps?.[0] || 'Follow the uploaded lesson steps carefully.' },
            { time: 20, text: 'Practice your new questions to earn SmartScore stars!' }
          ],
          checkpoint: {
            question: `Ready to practice "${sk.title}"?`,
            choices: ['Yes, start practicing!', 'Review steps again'],
            answer: 'Yes, start practicing!',
            explanation: 'Awesome focus — jump into Skill Practice next!'
          },
          keywords: sk.keywords_json || [],
          example: sk.example_json || { question: sk.title, solutionSteps: [] },
          isCustom: true
        }))
      });
    }

    // Merge custom quiz questions (include_in_quiz)
    const extraQuizQuestions = (uploads.questions || [])
      .filter((q) => q.include_in_quiz && Array.isArray(q.choices_json) && q.choices_json.length >= 2)
      .map((q) => ({
        id: `cq-${q.id}`,
        strand: `Teacher Upload • ${String(q.subject || 'math').toUpperCase()}`,
        prompt: q.prompt,
        choices: q.choices_json,
        answer: q.answer,
        hint: q.hint || 'Uploaded by your IPS teacher.',
        explanation: q.explanation || `Answer: ${q.answer}`
      }));

    // Merge custom Science / Computing / Art items into respective modules
    const mergeStudio = (moduleObj, subj) => {
      const extras = (uploads.studioItems || [])
        .filter((item) => (item.subject || 'science') === subj)
        .map((item) => ({
          id: `custom-${subj}-${item.id}`,
          strand: item.strand,
          cambridgeCode: item.cambridge_code || 'IPS Upload',
          icon: item.icon || '📘',
          title: item.title,
          summary: item.summary,
          experimentTitle: item.experiment_title,
          experimentControls: item.controls_json || [],
          factHint: item.fact_hint || '',
          arabicHint: item.fact_hint || '',
          mediaUrl: item.media_url,
          isCustom: true,
          check: {
            question: item.check_question,
            choices: item.check_choices_json || [],
            answer: item.check_answer,
            explanation: item.check_explanation
          }
        }));
      return {
        ...moduleObj,
        strands: [...(moduleObj?.strands || []), ...extras]
      };
    };

    res.json({
      ...base,
      topics,
      science: mergeStudio(base.science, 'science'),
      computing: mergeStudio(base.computing, 'computing'),
      art: mergeStudio(base.art, 'art'),
      checkpointQuiz: [...extraQuizQuestions, ...(base.checkpointQuiz || [])].slice(0, 8),
      uploadedResources: uploads.resources,
      uploadedEnglishItems: uploads.englishItems,
      uploadedQuestions: uploads.questions
    });
  })
);

router.get(
  '/skills/:skillId/questions',
  asyncHandler(async (req, res) => {
    const count = Math.min(20, Math.max(1, Number(req.query.count) || 10));
    const found = findSkillById(req.params.skillId);

    // Fetch admin custom questions safely
    const customRows = await getCustomQuestionsForSkill(req.params.skillId);

    const customQuestions = (customRows || []).map((q) => ({
      id: `cq-${q.id}`,
      type: q.question_type || 'choice',
      prompt: q.prompt,
      choices: Array.isArray(q.choices_json) ? q.choices_json : [],
      answer: q.answer,
      explanation: q.explanation || `The correct answer is ${q.answer}.`,
      isCustom: true
    }));

    if (found) {
      const bundle = getSkillPracticeBundle(req.params.skillId, count);
      return res.json({
        ...bundle,
        questions: [...customQuestions, ...bundle.questions]
      });
    }

    // Check if skillId is a teacher-uploaded custom skill
    const customSkill = await getCustomSkillById(req.params.skillId);

    if (!customSkill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    const fallbackQuestion = customQuestions.length
      ? customQuestions
      : [
          {
            id: `csq-${customSkill.id}`,
            type: 'choice',
            prompt: `Have you reviewed "${customSkill.title}" carefully?`,
            choices: ['Yes, ready for checkpoint!', 'Need a hint first'],
            answer: 'Yes, ready for checkpoint!',
            explanation: customSkill.example_json?.solutionSteps?.[0] || 'Keep building mastery!'
          }
        ];

    return res.json({
      skill: {
        id: customSkill.id,
        code: customSkill.skill_code,
        grade: customSkill.grade,
        title: customSkill.title,
        cambridgeCode: 'IPS Custom',
        videoTitle: customSkill.video_title,
        videoDurationSec: customSkill.video_duration_sec || 30,
        example: customSkill.example_json || {},
        keywords: customSkill.keywords_json || []
      },
      topicTitle: 'Teacher Uploaded Skills',
      gradeLabel: `Grade ${customSkill.grade}`,
      questions: fallbackQuestion
    });
  })
);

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

router.get(
  '/student',
  asyncHandler(async (_req, res) => {
    const state = await getStudentState();
    res.json(state);
  })
);

router.patch(
  '/student/preferences',
  asyncHandler(async (req, res) => {
    const profile = await updateStudentPreferences(req.body || {});
    res.json({ profile });
  })
);

router.post(
  '/practice/submit',
  asyncHandler(async (req, res) => {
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
  })
);

router.post(
  '/videos/:skillId/complete',
  asyncHandler(async (req, res) => {
    const { bonusStars } = req.body || {};
    const result = await markVideoCompleted({
      skillId: req.params.skillId,
      bonusStars: Number(bonusStars) || 2
    });
    res.json(result);
  })
);

router.post(
  '/quizzes/submit',
  asyncHandler(async (req, res) => {
    const { grade, subject, score, totalQuestions, details } = req.body || {};
    const result = await recordQuizAttempt({
      grade: coerceGrade(grade, 4),
      subject: subject || 'math',
      score: Number(score) || 0,
      totalQuestions: Number(totalQuestions) || 5,
      details: Array.isArray(details) ? details : []
    });
    res.json(result);
  })
);

router.post(
  '/games/submit',
  asyncHandler(async (req, res) => {
    const { gameId, grade, score, starsEarned } = req.body || {};
    const result = await recordGameResult({
      gameId: gameId || 'word-bubbles',
      grade: coerceGrade(grade, 4),
      score: Number(score) || 0,
      starsEarned: Number(starsEarned) || 2
    });
    res.json(result);
  })
);

router.post(
  '/activity/star',
  asyncHandler(async (req, res) => {
    const { stars, activityKey } = req.body || {};
    const result = await awardBonusStars({
      stars: Math.min(5, Math.max(1, Number(stars) || 2)),
      activityKey
    });
    res.json(result);
  })
);

router.put(
  '/notes/:grade',
  asyncHandler(async (req, res) => {
    const grade = coerceGrade(req.params.grade, 4);
    const { content } = req.body || {};
    const result = await saveStudyNote({ grade, content });
    res.json(result);
  })
);

router.post(
  '/student/reset',
  asyncHandler(async (_req, res) => {
    const state = await resetStudentProgress();
    res.json({ state });
  })
);

// =========================================================================
// LIVE SUPABASE ADMIN UPLOAD ROUTES
// =========================================================================

router.get(
  '/admin/uploads',
  asyncHandler(async (req, res) => {
    const data = await listLiveUploads({ grade: req.query.grade });
    res.json(data);
  })
);

router.post(
  '/admin/upload-url',
  asyncHandler(async (req, res) => {
    const { fileName, folder } = req.body || {};
    const signed = await createSignedUploadUrl({ fileName, folder: folder || 'learning-materials' });
    res.json(signed);
  })
);

router.post(
  '/admin/upload-file',
  asyncHandler(async (req, res) => {
    const { fileName, mimeType, base64Data, folder } = req.body || {};
    if (!base64Data) return res.status(400).json({ error: 'base64Data is required' });
    const uploaded = await uploadBase64Asset({
      fileName,
      mimeType,
      base64Data,
      folder: folder || 'learning-materials'
    });
    res.json(uploaded);
  })
);

router.post(
  '/admin/resources',
  asyncHandler(async (req, res) => {
    const created = await createLearningResource(req.body || {});
    res.json({ item: created });
  })
);

router.post(
  '/admin/questions',
  asyncHandler(async (req, res) => {
    const created = await createCustomQuestion(req.body || {});
    res.json({ item: created });
  })
);

router.post(
  '/admin/english',
  asyncHandler(async (req, res) => {
    const created = await createCustomEnglishItem(req.body || {});
    res.json({ item: created });
  })
);

router.post(
  '/admin/studio',
  asyncHandler(async (req, res) => {
    const created = await createCustomStudioItem(req.body || {});
    res.json({ item: created });
  })
);

router.post(
  '/admin/skills',
  asyncHandler(async (req, res) => {
    const created = await createCustomSkill(req.body || {});
    res.json({ item: created });
  })
);

router.delete(
  '/admin/uploads/:kind/:id',
  asyncHandler(async (req, res) => {
    const out = await deleteAdminItem({ kind: req.params.kind, id: req.params.id });
    res.json(out);
  })
);

function sendAudioWithRange(req, res, buffer, contentType) {
  const total = buffer.length;
  res.setHeader('Content-Type', contentType);
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', 'public, max-age=86400');

  const rangeHeader = req.headers.range;
  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(String(rangeHeader).trim());
    if (match) {
      const start = match[1] ? Number(match[1]) : 0;
      const end = match[2] ? Math.min(total - 1, Number(match[2])) : total - 1;
      if (start < total && end >= start) {
        const chunk = buffer.subarray(start, end + 1);
        res.status(206);
        res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
        res.setHeader('Content-Length', String(chunk.length));
        return res.send(chunk);
      }
    }
  }

  res.setHeader('Content-Length', String(total));
  return res.send(buffer);
}

router.get('/tts/status', (req, res) => {
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasEleven = Boolean(process.env.ELEVENLABS_API_KEY);
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);
  const hasGoogle = Boolean(process.env.GOOGLE_TTS_API_KEY);
  const provider = hasGemini
    ? 'gemini'
    : hasEleven
    ? 'elevenlabs'
    : hasOpenAI
    ? 'openai'
    : hasGoogle
    ? 'google'
    : 'free-local-tts';
  res.json({
    available: true,
    provider,
    humanNeural: provider !== 'free-local-tts'
  });
});

router.get(
  '/tts',
  asyncHandler(async (req, res) => {
    const text = String(req.query.text || '').trim().slice(0, 600);
    const lang = String(req.query.lang || 'en-GB').trim();
    const rate = Number(req.query.rate) || 1.0;
    if (!text) {
      return res.status(400).json({ error: 'text query parameter is required' });
    }

    // 1. Free Google AI Studio Gemini TTS (if GEMINI_API_KEY configured - zero credit card)
    if (process.env.GEMINI_API_KEY) {
      try {
        const out = await synthesizeGeminiFreeTtsWav(text, { apiKey: process.env.GEMINI_API_KEY, lang });
        return sendAudioWithRange(req, res, out.buffer, out.contentType);
      } catch {
        // Fall through cleanly
      }
    }

    // 2. Free ElevenLabs Multilingual TTS (if ELEVENLABS_API_KEY configured)
    if (process.env.ELEVENLABS_API_KEY) {
      try {
        const out = await synthesizeElevenLabsMp3(text, { apiKey: process.env.ELEVENLABS_API_KEY });
        return sendAudioWithRange(req, res, out.buffer, out.contentType);
      } catch {
        // Fall through cleanly
      }
    }

    // 3. Optional OpenAI / Google Cloud TTS
    if (process.env.OPENAI_API_KEY) {
      const apiRes = await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini-tts',
          voice: 'alloy',
          input: text,
          response_format: 'mp3'
        })
      });
      if (apiRes.ok) {
        return sendAudioWithRange(req, res, Buffer.from(await apiRes.arrayBuffer()), 'audio/mpeg');
      }
    }

    if (process.env.GOOGLE_TTS_API_KEY) {
      const isAr = lang.toLowerCase().startsWith('ar') || /[\u0600-\u06FF]/.test(text);
      const apiRes = await fetch(
        `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(process.env.GOOGLE_TTS_API_KEY)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            input: { text },
            voice: {
              languageCode: isAr ? 'ar-XA' : 'en-GB',
              ssmlGender: 'FEMALE'
            },
            audioConfig: { audioEncoding: 'MP3' }
          })
        }
      );
      if (apiRes.ok) {
        const data = await apiRes.json();
        return sendAudioWithRange(req, res, Buffer.from(data.audioContent || '', 'base64'), 'audio/mpeg');
      }
    }

    // 4. Built-in free WebAssembly eSpeak-NG WAV with DSP warm clarity filter & byte-range support
    const wavBuf = await synthesizeFreeSpeechWav(text, { lang, rate });
    return sendAudioWithRange(req, res, wavBuf, 'audio/wav');
  })
);

export default router;
