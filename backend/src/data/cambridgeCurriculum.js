import { GRADES_EARLY_YEARS } from './gradesEarlyYears.js';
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
import { getComputingModuleForGrade, getArtModuleForGrade } from './computingArtData.js';
import { generateDynamicQuestion } from './curriculumHelpers.js';

export const ALL_GRADES = {
  ...GRADES_EARLY_YEARS,
  ...GRADES_LOWER,
  ...GRADES_MIDDLE,
  ...GRADES_UPPER
};

export function coerceGrade(val, fallback = 4) {
  if (val === undefined || val === null || val === '') return fallback;
  const s = String(val).trim().toUpperCase();
  if (s === 'KG1' || s === 'KG 1' || s === 'EY2') return -1;
  if (s === 'KG2' || s === 'KG 2' || s === 'EY3') return 0;
  const matchG = s.match(/^G(\d)$/);
  if (matchG) return Number(matchG[1]);
  const n = Number(val);
  if (Number.isNaN(n)) return fallback;
  return Math.max(-1, Math.min(9, Math.round(n)));
}

export function formatGradeLabel(gradeNum) {
  const g = coerceGrade(gradeNum, 4);
  if (g === -1) return 'KG 1';
  if (g === 0) return 'KG 2';
  return `Grade ${g}`;
}

export function formatGradeShort(gradeNum) {
  const g = coerceGrade(gradeNum, 4);
  if (g === -1) return 'KG1';
  if (g === 0) return 'KG2';
  return `G${g}`;
}

export function getGradesOverview() {
  return Object.values(ALL_GRADES)
    .sort((a, b) => a.grade - b.grade)
    .map((g) => {
      const skills = g.topics.flatMap((t) => t.skills);
      return {
        grade: g.grade,
        code: g.code || formatGradeShort(g.grade),
        shortLabel: g.shortLabel || formatGradeShort(g.grade),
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

export function getGradeCurriculum(gradeInput) {
  const grade = coerceGrade(gradeInput, 4);
  const data = ALL_GRADES[grade] || ALL_GRADES[4];
  const bandKey = getGradeBandKey(grade);
  return {
    ...data,
    shortLabel: data.shortLabel || formatGradeShort(grade),
    science: SCIENCE_MODULES[bandKey],
    english: ENGLISH_MODULES[bandKey],
    computing: getComputingModuleForGrade(grade),
    art: getArtModuleForGrade(grade),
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

  for (const g of Object.values(ALL_GRADES).sort((a, b) => a.grade - b.grade)) {
    if (!q || g.label.toLowerCase().includes(q) || g.stage.toLowerCase().includes(q) || (g.shortLabel || '').toLowerCase().includes(q)) {
      results.push({
        kind: 'grade',
        grade: g.grade,
        title: g.label,
        subtitle: `${g.stage} • ${g.band}`,
        badge: g.emoji
      });
    }

    for (const topic of g.topics) {
      for (const skill of topic.skills) {
        const hay = `${skill.title} ${skill.videoTitle} ${skill.code} ${skill.cambridgeCode} ${topic.title}`.toLowerCase();
        if (!q || hay.includes(q)) {
          results.push({
            kind: 'skill',
            grade: g.grade,
            skillId: skill.id,
            code: skill.code,
            title: skill.title,
            subtitle: `${g.label} • ${topic.letter}: ${topic.title} (${skill.cambridgeCode})`,
            badge: g.emoji
          });
        }
      }
    }
  }
  return results.slice(0, 20);
}
