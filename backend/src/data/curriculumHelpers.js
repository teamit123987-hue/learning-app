/**
 * Builds grade-calibrated English Language skills & dynamic English practice generators
 * (Phonics, Sight Words, Vocabulary, Grammar, Punctuation & Reading Comprehension)
 * strictly for English Learning from KG 1 (age 4) through Grade 9.
 */

export function makeSkill({
  id,
  code,
  grade,
  topicId,
  subject = 'english',
  title,
  cambridgeCode,
  videoTitle,
  duration = 28,
  scene = 'englishCard',
  subtitleSteps,
  checkpoint,
  keywords = [],
  example,
  questionBank = [],
  generatorKey = null
}) {
  return {
    id,
    code,
    grade,
    topicId,
    subject,
    title,
    cambridgeCode,
    videoTitle: videoTitle || title,
    videoDurationSec: duration,
    checkpointSec: Math.round(duration / 2),
    scene,
    subtitleSteps,
    checkpoint,
    keywords,
    example,
    questionBank,
    generatorKey
  };
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const KG1_PHONICS_CARDS = [
  { letter: 'S', sound: '/s/', word: 'Sun ☀️', distractors: ['Apple 🍎', 'Cat 🐱', 'Ball ⚽'] },
  { letter: 'A', sound: '/a/', word: 'Apple 🍎', distractors: ['Sun ☀️', 'Dog 🐶', 'Fish 🐟'] },
  { letter: 'T', sound: '/t/', word: 'Tiger 🐯', distractors: ['Sun ☀️', 'Apple 🍎', 'Duck 🦆'] },
  { letter: 'C', sound: '/k/', word: 'Cat 🐱', distractors: ['Moon 🌙', 'Star ⭐', 'Bus 🚌'] },
  { letter: 'B', sound: '/b/', word: 'Ball ⚽', distractors: ['Sun ☀️', 'Cat 🐱', 'Ant 🐜'] },
  { letter: 'D', sound: '/d/', word: 'Dog 🐶', distractors: ['Apple 🍎', 'Hat 🎩', 'Tree 🌳'] }
];

const CVC_CARDS = [
  { letters: ['C', 'A', 'T'], word: 'cat 🐱', clue: 'Meow pet', distractors: ['dog 🐶', 'sun ☀️', 'bus 🚌'] },
  { letters: ['S', 'U', 'N'], word: 'sun ☀️', clue: 'Warm yellow sky light', distractors: ['hat 🎩', 'cat 🐱', 'cup 🥤'] },
  { letters: ['H', 'A', 'T'], word: 'hat 🎩', clue: 'Wear it on your head', distractors: ['dog 🐶', 'bed 🛏️', 'pen 🖊️'] },
  { letters: ['D', 'O', 'G'], word: 'dog 🐶', clue: 'Happy puppy friend', distractors: ['cat 🐱', 'sun ☀️', 'bus 🚌'] }
];

const PLURAL_CARDS = [
  { sg: 'apple', pl: 'apples', wrong: ['applez', 'applees', 'appls'] },
  { sg: 'box', pl: 'boxes', wrong: ['boxs', 'boxies', 'boxen'] },
  { sg: 'bus', pl: 'buses', wrong: ['buss', 'busz', 'busses'] },
  { sg: 'book', pl: 'books', wrong: ['bookes', 'bookies', 'bookz'] }
];

const PAST_TENSE_CARDS = [
  { base: 'walk', past: 'walked', wrong: ['walking', 'walks', 'walked-ed'] },
  { base: 'go', past: 'went', wrong: ['goed', 'going', 'goes'] },
  { base: 'see', past: 'saw', wrong: ['seed', 'seeing', 'seen'] },
  { base: 'play', past: 'played', wrong: ['plaied', 'playing', 'plays'] }
];

const CONJUNCTION_CARDS = [
  {
    prompt: 'Maya wore her warm coat ___ it was cold outside.',
    answer: 'because',
    wrong: ['or', 'until', 'without'],
    explanation: '"because" explains the reason why Maya wore her coat.'
  },
  {
    prompt: 'Ali finished reading early, ___ he started a new story.',
    answer: 'so',
    wrong: ['because', 'unless', 'while'],
    explanation: '"so" shows the result of finishing early.'
  },
  {
    prompt: '___ it rained all morning, the team still smiled.',
    answer: 'Although',
    wrong: ['Because', 'And', 'Too'],
    explanation: '"Although" connects two contrasting ideas smoothly.'
  }
];

const MODAL_FIGURATIVE_CARDS = [
  {
    prompt: 'Which sentence is a SIMILE (using "like" or "as")?',
    answer: 'The white clouds floated like soft cotton.',
    wrong: ['The clouds are in the sky.', 'We walked home early.', 'Open the blue book now.'],
    explanation: 'A simile compares two things using "like" or "as".'
  },
  {
    prompt: 'Pick the modal verb showing strong advice: "You ___ look both ways before crossing."',
    answer: 'should',
    wrong: ['never', 'happy', 'quickly'],
    explanation: '"should" gives clear helpful advice.'
  }
];

const CONNECTIVE_UPPER_CARDS = [
  {
    prompt: 'Choose the best formal contrasting connective: "The ocean voyage was risky; ___, the sailors navigated safely."',
    answer: 'nevertheless',
    wrong: ['because', 'for example', 'so'],
    explanation: '"nevertheless" signals strong formal contrast after a semicolon.'
  },
  {
    prompt: 'Identify the literary device: "The wind whispered secrets through the tall palm trees."',
    answer: 'Personification',
    wrong: ['Simile', 'Pronoun', 'Rhyme'],
    explanation: 'Giving human whispering to wind is personification.'
  }
];

export function generateDynamicQuestion(skill, index = 0) {
  const bank = skill.questionBank || [];
  if (index < bank.length) {
    return { ...bank[index], id: `${skill.id}-q-${index}` };
  }

  const key = skill.generatorKey;
  if (!key) {
    const fallback = bank[index % Math.max(1, bank.length)];
    return { ...fallback, id: `${skill.id}-q-${index}` };
  }

  if (key === 'kg1_phonics') {
    const c = KG1_PHONICS_CARDS[index % KG1_PHONICS_CARDS.length];
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `Which picture starts with "${c.letter}"?`,
      visual: { kind: 'englishCard', badge: `LETTER ${c.letter}`, word: c.letter, emoji: '🔤', hint: `Sound ${c.sound}` },
      choices: shuffle([c.word, ...c.distractors.slice(0, 2)]),
      answer: c.word,
      explanation: `${c.word} starts with the sound ${c.sound}!`
    };
  }

  if (key === 'kg2_cvc') {
    const c = CVC_CARDS[index % CVC_CARDS.length];
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `Blend the sounds ${c.letters.join(' - ')}. What word do they make?`,
      visual: { kind: 'phonicsTiles', letters: c.letters, emoji: '✨', hint: c.clue },
      choices: shuffle([c.word, ...c.distractors]),
      answer: c.word,
      explanation: `${c.letters.join(' + ')} spells ${c.word}!`
    };
  }

  if (key === 'g1_sight_vowel' || key === 'g2_plurals_verbs') {
    const p = PLURAL_CARDS[index % PLURAL_CARDS.length];
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `What is the plural of "${p.sg}" (more than one)?`,
      visual: { kind: 'englishCard', badge: 'PLURAL WORDS', word: `1 ${p.sg} → 2 ?`, emoji: '📚', hint: 'Add -s or -es after x/s' },
      choices: shuffle([p.pl, ...p.wrong]),
      answer: p.pl,
      explanation: `More than one ${p.sg} is "${p.pl}".`
    };
  }

  if (key === 'g3_past_punct') {
    const item = PAST_TENSE_CARDS[index % PAST_TENSE_CARDS.length];
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: `Choose the PAST TENSE of "${item.base}" (Yesterday, I ___):`,
      visual: { kind: 'sentenceFocus', parts: ['Yesterday, I', '___', 'at school.'], highlightIndex: 1 },
      choices: shuffle([item.past, ...item.wrong]),
      answer: item.past,
      explanation: `The past tense of "${item.base}" is "${item.past}".`
    };
  }

  if (key === 'g4_conjunctions' || key === 'g6_clauses_passive') {
    const item = CONJUNCTION_CARDS[index % CONJUNCTION_CARDS.length];
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: item.prompt,
      visual: { kind: 'englishCard', badge: 'GRAMMAR LINK', word: 'Connect Clauses', emoji: '🔗', hint: 'Check meaning of both clauses' },
      choices: shuffle([item.answer, ...item.wrong]),
      answer: item.answer,
      explanation: item.explanation
    };
  }

  if (key === 'g5_modals_figurative') {
    const item = MODAL_FIGURATIVE_CARDS[index % MODAL_FIGURATIVE_CARDS.length];
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: item.prompt,
      visual: { kind: 'englishCard', badge: 'CAMBRIDGE 0058', word: 'Style & Modals', emoji: '✍️', hint: 'Look for comparison words or modal tone' },
      choices: shuffle([item.answer, ...item.wrong]),
      answer: item.answer,
      explanation: item.explanation
    };
  }

  if (key === 'g7_rhetoric_connectives' || key === 'g8_9_exam_analysis') {
    const item = CONNECTIVE_UPPER_CARDS[index % CONNECTIVE_UPPER_CARDS.length];
    return {
      id: `${skill.id}-dyn-${index}`,
      type: 'choice',
      prompt: item.prompt,
      visual: { kind: 'englishCard', badge: 'LOWER SECONDARY 0861', word: 'Precision & Effect', emoji: '📖', hint: 'Read tone and logic carefully' },
      choices: shuffle([item.answer, ...item.wrong]),
      answer: item.answer,
      explanation: item.explanation
    };
  }

  const fallback = bank[index % Math.max(1, bank.length)];
  return { ...fallback, id: `${skill.id}-q-${index}` };
}
