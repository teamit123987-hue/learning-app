/**
 * Pure Cambridge English Modules (L·R·S·W), Age-Calibrated KG1–G9 English Games,
 * English Checkpoint Quizzes, Journey Atlas & Explorer Outfits.
 * Zero maths/science/computing/art modules.
 */

export const SCIENCE_MODULES = {}; // Legacy empty export retained safely for compatibility

export const ENGLISH_MODULES = {
  kg1: {
    frameworkCode: 'EY-EN',
    stage: 'Cambridge Early Years • KG 1 (Age 4)',
    passageTitle: 'Sunny Cat 🐱',
    sentences: [
      'Hi! I am a cute cat.',
      'I see a big yellow sun.',
      'I love my red ball!'
    ],
    readingQuestion: 'What does the cat see?',
    readingChoices: ['A yellow sun ☀️', 'A blue boat ⛵', 'A snow bear 🐻‍❄️'],
    readingAnswer: 'A yellow sun ☀️',
    vocab: [
      { word: 'Cat', arabic: 'قطة', def: 'A cute pet that says meow!' },
      { word: 'Sun', arabic: 'شمس', def: 'Warm yellow light in the sky.' },
      { word: 'Red', arabic: 'أحمر', def: 'Bright red apple color.' }
    ],
    listeningPrompt: 'Hello! Look at the yellow sun!',
    listeningQuestion: 'What color is the sun?',
    listeningChoices: ['Yellow ☀️', 'Black ⬛', 'Purple 💜'],
    listeningAnswer: 'Yellow ☀️',
    speakingTarget: 'Hello red sun.',
    speakingPrompt: 'Say 3 easy words loudly with a big smile!',
    speakingArabic: 'قل هذه الكلمات الثلاث السهلة بصوت واضح',
    spellingWord: { word: 'CAT', clue: 'Cute pet that says meow', arabic: 'قطة', emoji: '🐱' },
    writingPrompt: 'Tap an easy word below (or type 1 word!)',
    writingKeywords: ['cat', 'sun', 'red', 'ball']
  },
  early: {
    frameworkCode: 'EY-CLL',
    stage: 'Cambridge Early Years • KG 2 (Age 5)',
    passageTitle: 'Gemi & Mia’s Garden',
    sentences: [
      'One sunny morning, Mia and Gemi played in the green garden.',
      'Rafi spotted five sweet red apples under the tall palm tree.',
      'They smiled cheerfully and said, "Let us read a fun book!"'
    ],
    readingQuestion: 'Where did Mia and Gemi play?',
    readingChoices: ['In the green garden 🌱', 'Inside an airplane ✈️', 'On an icy mountain 🏔️'],
    readingAnswer: 'In the green garden 🌱',
    vocab: [
      { word: 'Sunny', arabic: 'مشمس', def: 'Warm and bright with sunbeams.' },
      { word: 'Garden', arabic: 'حديقة', def: 'A lovely green place with trees and flowers.' },
      { word: 'Book', arabic: 'كتاب', def: 'Pages with pictures and fun stories to read.' }
    ],
    listeningPrompt: 'Mia the butterfly sat on a bright yellow flower in the garden.',
    listeningQuestion: 'Where did Mia sit?',
    listeningChoices: ['A yellow flower 🌸', 'A cold stone 🪨', 'A red bus 🚌'],
    listeningAnswer: 'A yellow flower 🌸',
    speakingTarget: 'I see a sunny green garden.',
    speakingPrompt: 'Tap the mic and read the easy sentence clearly!',
    speakingArabic: 'أرى حديقة خضراء مشمسة',
    spellingWord: { word: 'SUN', clue: 'Warm yellow star in the sky', arabic: 'شمس', emoji: '☀️' },
    writingPrompt: 'Tap words or type a short sentence about the sunny garden!',
    writingKeywords: ['sun', 'cat', 'book', 'happy']
  },
  lower: {
    frameworkCode: '0058',
    stage: 'Cambridge Primary English 0058 • Stages 1–3',
    passageTitle: 'The Lantern Market Walk',
    sentences: [
      'Early in the morning, Amir and Lina walked to the lively market with their notebook.',
      'They saw shiny glowing lanterns and greeted every friendly shopkeeper.',
      'Before going home, Lina wrote three colorful sentences about what she saw.'
    ],
    readingQuestion: 'What did Lina write in her notebook (1Ri.05)?',
    readingChoices: ['Three colorful sentences', 'A math geometry test', 'A list of winter coats'],
    readingAnswer: 'Three colorful sentences',
    vocab: [
      { word: 'Lively', arabic: 'حيوي ونشيط', def: 'Full of cheerful energy and friendly people.' },
      { word: 'Greeted', arabic: 'حيّا / رحّب', def: 'Said hello politely with a warm smile.' },
      { word: 'Notebook', arabic: 'دفتر ملاحظات', def: 'A small book used for writing ideas and stories.' }
    ],
    listeningPrompt: 'Amir and Lina visited the morning market and bought two glowing lanterns.',
    listeningQuestion: 'When did Amir and Lina visit the market (1SLs.01)?',
    listeningChoices: ['Early in the morning', 'Late at midnight', 'During a storm'],
    listeningAnswer: 'Early in the morning',
    speakingTarget: 'Early in the morning Amir and Lina walked to the market.',
    speakingPrompt: 'Speak clearly with pauses at full stops (Cambridge 1SLp.01)!',
    speakingArabic: 'اقرأ الجملة بصوت واضح وهادئ',
    spellingWord: { word: 'STAR', clue: 'Shines brightly in the night sky', arabic: 'نجمة', emoji: '⭐' },
    writingPrompt: 'Write 2 short sentences using capital letters, full stops, and "and".',
    writingKeywords: ['morning', 'happy', 'saw', 'and']
  },
  middle: {
    frameworkCode: '0058',
    stage: 'Cambridge Primary English 0058 • Stages 4–6',
    passageTitle: 'The Watchtower & Harbour',
    sentences: [
      'Last Friday, our English class visited an ancient stone fortress overlooking a peaceful harbour.',
      'From the tall round tower, we spotted wooden sailboats gliding smoothly across the turquoise sea.',
      'Our guide explained how clever builders crafted thick stone walls hundreds of years ago.'
    ],
    readingQuestion: 'What did the class see from the tall round tower?',
    readingChoices: ['Wooden sailboats gliding on the sea', 'Snow trains in winter', 'Tall glass skyscrapers'],
    readingAnswer: 'Wooden sailboats gliding on the sea',
    vocab: [
      { word: 'Ancient', arabic: 'قديم جداً', def: 'Belonging to the very distant past.' },
      { word: 'Harbour', arabic: 'ميناء', def: 'A sheltered coast bay where boats dock safely.' },
      { word: 'Peaceful', arabic: 'هادئ', def: 'Quiet, calm, and relaxing.' }
    ],
    listeningPrompt: 'On Tuesday, Maya sketched the grand stone arch beside the school library.',
    listeningQuestion: 'What did Maya sketch?',
    listeningChoices: ['A grand stone arch', 'A blue bicycle', 'A desert tent'],
    listeningAnswer: 'A grand stone arch',
    speakingTarget: 'From the tall tower we spotted sailboats gliding smoothly.',
    speakingPrompt: 'Read aloud with smooth expression and clear word endings!',
    speakingArabic: 'اقرأ بتعبير جميل ونطق سليم لنهايات الكلمات',
    spellingWord: { word: 'FORT', clue: 'Historic stone castle protecting a town', arabic: 'حصن', emoji: '🏰' },
    writingPrompt: 'Write 2–3 sentences describing a landmark using "because" or adjectives.',
    writingKeywords: ['ancient', 'tall', 'because', 'harbour']
  },
  upper: {
    frameworkCode: '0861',
    stage: 'Cambridge Lower Secondary English 0861 • Stages 7–9',
    passageTitle: 'Navigators Across Time',
    sentences: [
      'For centuries, skilled navigators read monsoon winds and star constellations to sail safely between distant ports.',
      'Although modern GPS tools guide vessels today, maritime museums preserve ancient journals as symbols of ingenuity.',
      'Consequently, reading historical travelogues reveals how language and storytelling connected diverse cultures.'
    ],
    readingQuestion: 'How does the author contrast past navigators with modern vessels (7Ri.04)?',
    readingChoices: [
      'Winds and stars guided early ships, while GPS guides vessels today',
      'Sailors stayed strictly inside inland libraries',
      'Museums discarded every maritime diary'
    ],
    readingAnswer: 'Winds and stars guided early ships, while GPS guides vessels today',
    vocab: [
      { word: 'Ingenuity', arabic: 'براعة وإبداع', def: 'Clever, inventive skill in solving challenges.' },
      { word: 'Consequently', arabic: 'ونتيجةً لذلك', def: 'Formal linking adverb showing cause and result.' },
      { word: 'Preserve', arabic: 'يحافظ على', def: 'Protect heritage or writing for future generations.' }
    ],
    listeningPrompt: 'Although historic diaries survived centuries at sea, careful archivists must still protect fragile pages.',
    listeningQuestion: 'Why do archivists protect historic diaries (7SLs.01)?',
    listeningChoices: ['Their pages are fragile', 'They want to hide stories', 'Sea salt turns pages gold'],
    listeningAnswer: 'Their pages are fragile',
    speakingTarget: 'Reading historical travelogues reveals how storytelling connected diverse cultures.',
    speakingPrompt: 'Deliver your statement with confident pace and emphasis (7SLm.01)!',
    speakingArabic: 'تحدث بثقة مع تنويع النبرة والوضوح',
    spellingWord: { word: 'VOICE', clue: 'Distinct tone and style in a writer’s words', arabic: 'أسلوب وصوت', emoji: '📖' },
    writingPrompt: 'Write a formal paragraph using "Although" or "Consequently" with varied punctuation.',
    writingKeywords: ['although', 'consequently', 'preserve', 'moreover']
  }
};

export function getGradeBandKey(grade) {
  const g = Number(grade);
  if (g === -1) return 'kg1';
  if (g === 0) return 'early';
  if (g <= 3) return 'lower';
  if (g <= 6) return 'middle';
  return 'upper';
}

export function getGamesForGrade(grade) {
  const band = getGradeBandKey(grade);
  const bubblePairs =
    band === 'kg1'
      ? [
          { id: 'p1', left: 'Cat 🐱', right: 'C-A-T', hint: 'Meow pet', emoji: '🐱' },
          { id: 'p2', left: 'Sun ☀️', right: 'Starts with S', hint: 'Yellow sun', emoji: '☀️' },
          { id: 'p3', left: 'Apple 🍎', right: 'Red', hint: 'Sweet fruit', emoji: '🍎' },
          { id: 'p4', left: 'Dog 🐶', right: 'Woof!', hint: 'Puppy sound', emoji: '🐶' },
          { id: 'p5', left: 'Hat 🎩', right: 'Rhymes with Cat', hint: '-at rhyme', emoji: '🎩' }
        ]
      : band === 'early'
      ? [
          { id: 'p1', left: 's - u - n', right: 'sun ☀️', hint: 'Blend s + u + n', emoji: '☀️' },
          { id: 'p2', left: 'c - a - t', right: 'cat 🐱', hint: 'Blend c + a + t', emoji: '🐱' },
          { id: 'p3', left: 'sh', right: 'ship 🚢', hint: 'Opening sound', emoji: '🚢' },
          { id: 'p4', left: 'ch', right: 'chair 🪑', hint: 'Opening sound', emoji: '🪑' },
          { id: 'p5', left: 'hello', right: 'Friendly greeting 👋', hint: 'Be kind!', emoji: '👋' }
        ]
      : band === 'lower'
      ? [
          { id: 'p1', left: 'Box (Plural)', right: 'Boxes', hint: 'Add -es after x', emoji: '📦' },
          { id: 'p2', left: 'Go (Past)', right: 'Went', hint: 'Irregular past verb', emoji: '🚶' },
          { id: 'p3', left: 'See (Past)', right: 'Saw', hint: 'Yesterday I saw...', emoji: '👀' },
          { id: 'p4', left: 'Sunny', right: 'Adjective', hint: 'Describes a noun', emoji: '☀️' },
          { id: 'p5', left: 'Book', right: 'Noun', hint: 'Naming word', emoji: '📖' }
        ]
      : band === 'middle'
      ? [
          { id: 'p1', left: 'Enormous', right: 'Synonym of Big', hint: 'Means very huge', emoji: '🐘' },
          { id: 'p2', left: 'Unhappy', right: 'Prefix un-', hint: 'Makes the opposite', emoji: '😕' },
          { id: 'p3', left: 'Brave as a lion', right: 'Simile', hint: 'Uses as / like', emoji: '🦁' },
          { id: 'p4', left: 'Because', right: 'Reason link', hint: 'Explains why', emoji: '🔗' },
          { id: 'p5', left: 'Was built', right: 'Passive Voice', hint: 'Receiver comes first', emoji: '🏰' }
        ]
      : [
          { id: 'p1', left: 'Consequently', right: 'Result connective', hint: 'Means as a result', emoji: '📝' },
          { id: 'p2', left: 'Although', right: 'Contrast link', hint: 'Contrasts clauses', emoji: '⚖️' },
          { id: 'p3', left: 'Wind whispered', right: 'Personification', hint: 'Human trait', emoji: '🍃' },
          { id: 'p4', left: 'Semicolon (;)', right: 'Joins clauses', hint: 'Links related sentences', emoji: '✍️' },
          { id: 'p5', left: 'Paraphrase', right: 'Use own words', hint: 'Summary skill', emoji: '📖' }
        ];

  const builderSequences =
    band === 'kg1'
      ? [
          { title: 'Put words in order: I see sun', items: ['I', 'see', 'sun'] },
          { title: 'Spell CAT in order', items: ['C', 'A', 'T'] },
          { title: 'Build: Red apple', items: ['A', 'red', 'apple'] }
        ]
      : band === 'early'
      ? [
          { title: 'Build Sentence: I see a cat.', items: ['I', 'see', 'a', 'cat.'] },
          { title: 'Build Sentence: The sun is warm.', items: ['The', 'sun', 'is', 'warm.'] },
          { title: 'Spell SHIP in order', items: ['S', 'H', 'I', 'P'] }
        ]
      : band === 'lower'
      ? [
          { title: 'Order Sentence: Lina read a fun book.', items: ['Lina', 'read', 'a', 'fun', 'book.'] },
          { title: 'Order Sentence: Yesterday we went to school.', items: ['Yesterday', 'we', 'went', 'to', 'school.'] }
        ]
      : band === 'middle'
      ? [
          { title: 'Build Complex Sentence', items: ['Although', 'clouds', 'gathered,', 'we', 'smiled.'] },
          { title: 'Order Passive Sentence', items: ['The', 'letter', 'was', 'written', 'neatly.'] }
        ]
      : [
          { title: 'Order Essay Structure', items: ['Hook', 'Thesis Statement', 'Evidence Paragraph', 'Counter-Argument', 'Conclusion'] },
          { title: 'Order Formal Contrast', items: ['Although', 'progress', 'was slow,', 'scholars', 'persevered.'] }
        ];

  return { bubblePairs, builderSequences };
}

export function getCheckpointQuizForGrade(grade, englishTopics) {
  const questions = [];
  for (const topic of englishTopics) {
    for (const skill of topic.skills) {
      if (skill.questionBank && skill.questionBank[0]) {
        for (const q of skill.questionBank) {
          if (questions.length >= 4) break;
          if (q.choices && q.choices.length >= 2) {
            questions.push({
              id: `quiz-g${grade}-${skill.id}-${questions.length}`,
              strand: `Cambridge English • ${topic.title}`,
              prompt: q.prompt,
              choices: q.choices,
              answer: q.answer,
              hint: skill.keywords?.[0]?.def || `Think carefully about ${topic.title}.`,
              explanation: q.explanation,
              visual: q.visual
            });
          }
        }
      }
    }
  }

  const mod = ENGLISH_MODULES[getGradeBandKey(grade)] || ENGLISH_MODULES.middle;
  if (questions.length < 5 && mod.readingQuestion) {
    questions.push({
      id: `quiz-g${grade}-read`,
      strand: 'Reading Comprehension',
      prompt: mod.readingQuestion,
      choices: mod.readingChoices,
      answer: mod.readingAnswer,
      hint: `Read "${mod.passageTitle}" closely!`,
      explanation: `In "${mod.passageTitle}", the answer is "${mod.readingAnswer}".`
    });
  }
  if (questions.length < 5 && mod.listeningQuestion) {
    questions.push({
      id: `quiz-g${grade}-listen`,
      strand: 'Listening Comprehension',
      prompt: mod.listeningQuestion,
      choices: mod.listeningChoices,
      answer: mod.listeningAnswer,
      hint: 'Remember what you heard in the Listening clip!',
      explanation: `Correct! "${mod.listeningAnswer}" matches the listening audio.`
    });
  }
  return questions.slice(0, 5);
}

export const ATLAS_STOPS = [
  { id: 'stop-1', name: 'Storyteller Gate', subtitle: 'Phonics & First Words', starsNeeded: 0, badge: '📖', fact: 'Every English speaker begins with curiosity, clear sounds, and friendly words.' },
  { id: 'stop-2', name: 'Lantern Library', subtitle: 'Reading & Listening', starsNeeded: 6, badge: '🏮', fact: 'Earn 6 Golden Stars by listening closely and exploring Cambridge stories.' },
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
