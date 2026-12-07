import { LRSW_TIERS, CLASS_GAMES } from './englishContent10.js';

export const SCIENCE_MODULES = {}; // Legacy empty export retained safely

export function getGradeBandKey(grade) {
  const g = Number(grade);
  if (g === -1) return 'kg1';
  if (g === 0) return 'early';
  if (g <= 3) return 'lower';
  if (g <= 6) return 'middle';
  return 'upper';
}

/**
 * Normalizes each L·R·S·W tier so both full 10-lesson arrays AND legacy single-item fields work cleanly.
 */
function buildModuleForTier(tier) {
  const l0 = tier.listeningItems[0];
  const r0 = tier.readingItems[0];
  const s0 = tier.speakingItems[0];
  const w0 = tier.writingItems[0];

  return {
    frameworkCode: tier.frameworkCode,
    stage: tier.stage,
    listeningItems: tier.listeningItems,
    readingItems: tier.readingItems,
    speakingItems: tier.speakingItems,
    writingItems: tier.writingItems,
    // Backward-compatible primary Lesson 1 fields
    listeningPrompt: l0.prompt,
    listeningQuestion: l0.q,
    listeningChoices: l0.choices,
    listeningAnswer: l0.answer,
    passageTitle: r0.title,
    sentences: r0.sentences,
    readingQuestion: r0.q,
    readingChoices: r0.choices,
    readingAnswer: r0.answer,
    vocab: r0.vocab,
    speakingTarget: s0.target,
    speakingPrompt: s0.prompt,
    speakingArabic: s0.arabic,
    spellingWord: { word: w0.word, clue: w0.clue, arabic: w0.arabic, emoji: w0.emoji },
    writingPrompt: w0.writingPrompt,
    writingKeywords: w0.writingKeywords
  };
}

export const ENGLISH_MODULES = {
  kg1: buildModuleForTier(LRSW_TIERS.kg1),
  early: buildModuleForTier(LRSW_TIERS.early),
  lower: buildModuleForTier(LRSW_TIERS.lower),
  middle: buildModuleForTier(LRSW_TIERS.middle),
  upper: buildModuleForTier(LRSW_TIERS.upper)
};

export function getGamesForGrade(grade) {
  const gNum = Math.max(-1, Math.min(9, Number(grade ?? 4)));
  return CLASS_GAMES[gNum] || CLASS_GAMES[4];
}

export function getCheckpointQuizForGrade(grade, englishTopics) {
  const questions = [];
  for (const topic of englishTopics || []) {
    for (const skill of topic.skills || []) {
      for (const q of skill.questionBank || []) {
        if (questions.length >= 8) break;
        if (q.choices && q.choices.length >= 2) {
          questions.push({
            id: `quiz-g${grade}-${skill.id}-${questions.length}`,
            strand: `IPS English • ${topic.title}`,
            prompt: q.prompt,
            choices: q.choices,
            answer: q.answer,
            hint: skill.keywords?.[0]?.def || `Think carefully about ${topic.title}.`,
            explanation: q.explanation,
            visual: q.visual
          });
        }
      }
      if (questions.length >= 8) break;
    }
    if (questions.length >= 8) break;
  }

  const mod = ENGLISH_MODULES[getGradeBandKey(grade)] || ENGLISH_MODULES.middle;
  if (questions.length < 10 && mod.readingItems?.[1]) {
    const r = mod.readingItems[1];
    questions.push({
      id: `quiz-g${grade}-read`,
      strand: 'Reading Comprehension',
      prompt: r.q,
      choices: r.choices,
      answer: r.answer,
      hint: `Think about "${r.title}"!`,
      explanation: `In "${r.title}", the answer is "${r.answer}".`
    });
  }
  if (questions.length < 10 && mod.listeningItems?.[1]) {
    const l = mod.listeningItems[1];
    questions.push({
      id: `quiz-g${grade}-listen`,
      strand: 'Listening Comprehension',
      prompt: l.q,
      choices: l.choices,
      answer: l.answer,
      hint: `Listen cue: ${l.title}`,
      explanation: `Correct! "${l.answer}" matches the listening check.`
    });
  }
  return questions.slice(0, 10);
}

export const ATLAS_STOPS = [
  { id: 'stop-1', name: 'Storyteller Gate', subtitle: 'Phonics & First Words', starsNeeded: 0, badge: '📖', fact: 'Every English speaker begins with curiosity, clear sounds, and friendly words.' },
  { id: 'stop-2', name: 'Lantern Library', subtitle: 'Reading & Listening', starsNeeded: 6, badge: '🏮', fact: 'Earn 6 Golden Stars by listening closely and exploring fun English stories.' },
  { id: 'stop-3', name: 'Harbour Stage', subtitle: 'Speaking & Writing', starsNeeded: 14, badge: '⛵', fact: 'At 14 Stars, your pronunciation and grammar fluency shine across classes!' },
  { id: 'stop-4', name: 'Summit Academy', subtitle: 'English Mastery', starsNeeded: 24, badge: '🎓', fact: 'Reach 24 Golden Stars to unlock top International Pioneers English honours!' }
];

export const MASCOT_OUTFITS = [
  { id: 'classic_kuma', name: 'Classic Explorer Hat', icon: '🧢', starsNeeded: 0 },
  { id: 'desert_explorer', name: 'Reading Goggles', icon: '🥽', starsNeeded: 6 },
  { id: 'science_lab', name: 'Storyteller Jacket', icon: '🧥', starsNeeded: 12 },
  { id: 'golden_cape', name: 'Speaker Gold Cape', icon: '🦸', starsNeeded: 18 },
  { id: 'scholar_specs', name: 'Master Writer Specs', icon: '👓', starsNeeded: 25 }
];
