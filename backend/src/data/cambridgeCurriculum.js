import { GRADES_LOWER } from './gradesLower.js';
import { GRADES_MIDDLE } from './gradesMiddle.js';
import { GRADES_UPPER } from './gradesUpper.js';
import {
  SCIENCE_MODULES,
  ENGLISH_MODULES,
  getGradeBandKey,
  getGamesForGrade,
  getCheckpointQuizForGrade,
  ATLAS_STOPS,
  MASCOT_OUTFITS
} from './scienceEnglishData.js';
import { generateDynamicQuestion } from './curriculumHelpers.js';

export const ALL_GRADES = {
  ...GRADES_LOWER,
  ...GRADES_MIDDLE,
  ...GRADES_UPPER
};

export function getGradesOverview() {
  return Object.values(ALL_GRADES).map((g) => {
    const skills = g.topics.flatMap((t) => t.skills);
    return {
      grade: g.grade,
      label: g.label,
      stage: g.stage,
      band: g.band,
      cefr: g.cefr,
      emoji: g.emoji,
      color: g.color,
      description: g.description,
      topicCount: g.topics.length,
      skillCount: skills.length,
      videoCount: skills.length,
      gameCount: 3
    };
  });
}

export function getGradeCurriculum(gradeNum) {
  const grade = Math.max(1, Math.min(9, Number(gradeNum) || 4));
  const data = ALL_GRADES[grade];
  const bandKey = getGradeBandKey(grade);
  return {
    ...data,
    science: SCIENCE_MODULES[bandKey],
    english: ENGLISH_MODULES[bandKey],
    games: getGamesForGrade(grade),
    checkpointQuiz: getCheckpointQuizForGrade(grade, data.topics),
    atlasStops: ATLAS_STOPS,
    outfits: MASCOT_OUTFITS
  };
}

export function findSkillById(skillId) {
  for (const g of Object.values(ALL_GRADES)) {
    for (const topic of g.topics) {
      const found = topic.skills.find((s) => s.id === skillId || s.code === skillId);
      if (found) return { skill: found, topic, gradeData: g };
    }
  }
  return null;
}

export function getSkillPracticeBundle(skillId, count = 10) {
  const found = findSkillById(skillId);
  if (!found) return null;
  const { skill, topic, gradeData } = found;
  const questions = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateDynamicQuestion(skill, i));
  }
  return {
    skill: {
      id: skill.id,
      code: skill.code,
      grade: skill.grade,
      title: skill.title,
      cambridgeCode: skill.cambridgeCode,
      videoTitle: skill.videoTitle,
      videoDurationSec: skill.videoDurationSec,
      example: skill.example,
      keywords: skill.keywords
    },
    topicTitle: topic.title,
    gradeLabel: gradeData.label,
    questions
  };
}

export function searchCurriculum(query = '') {
  const q = query.trim().toLowerCase();
  const results = [];

  for (const g of Object.values(ALL_GRADES)) {
    if (!q || g.label.toLowerCase().includes(q) || g.stage.toLowerCase().includes(q)) {
      results.push({
        kind: 'grade',
        grade: g.grade,
        title: `${g.label} — ${g.stage}`,
        subtitle: g.description,
        badge: g.emoji
      });
    }
    for (const topic of g.topics) {
      for (const skill of topic.skills) {
        const hay = `${skill.title} ${skill.videoTitle} ${skill.code} ${topic.title} ${skill.keywords.map((k) => k.word).join(' ')}`.toLowerCase();
        if (!q || hay.includes(q)) {
          results.push({
            kind: 'skill',
            grade: g.grade,
            skillId: skill.id,
            code: skill.code,
            title: skill.title,
            subtitle: `${g.label} • ${topic.letter}. ${topic.title} • Video ${skill.videoDurationSec}s`,
            badge: '🎬'
          });
        }
      }
    }
  }

  return results.slice(0, 18);
}
