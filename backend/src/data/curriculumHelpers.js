/**
 * Builds grade-calibrated IPS English Language skills & dynamic question generators
 * (Phonics, Sight Words, Vocabulary, Grammar, Punctuation & Reading Comprehension)
 * strictly for English Learning from KG 1 (age 4) through Grade 9.
 * Every class provides 10 rich skills and 10 practice questions per skill.
 */

export function makeSkill({
  id,
  code,
  grade,
  topicId,
  subject = 'english',
  title,
  cambridgeCode = '',
  videoTitle,
  duration = 26,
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
  { letter: 'D', sound: '/d/', word: 'Dog 🐶', distractors: ['Apple 🍎', 'Hat 🎩', 'Tree 🌳'] },
  { letter: 'F', sound: '/f/', word: 'Fish 🐟', distractors: ['Cat 🐱', 'Moon 🌙', 'Book 📘'] },
  { letter: 'H', sound: '/h/', word: 'Hat 🎩', distractors: ['Sun ☀️', 'Apple 🍎', 'Car 🚗'] },
  { letter: 'M', sound: '/m/', word: 'Moon 🌙', distractors: ['Dog 🐶', 'Star ⭐', 'Cup 🥤'] },
  { letter: 'P', sound: '/p/', word: 'Pen 🖊️', distractors: ['Ball ⚽', 'Frog 🐸', 'Sun ☀️'] }
];

const CVC_CARDS = [
  { letters: ['C', 'A', 'T'], word: 'cat 🐱', clue: 'Meow pet', distractors: ['dog 🐶', 'sun ☀️', 'bus 🚌'] },
  { letters: ['S', 'U', 'N'], word: 'sun ☀️', clue: 'Warm yellow sky light', distractors: ['hat 🎩', 'cat 🐱', 'cup 🥤'] },
  { letters: ['H', 'A', 'T'], word: 'hat 🎩', clue: 'Wear it on your head', distractors: ['dog 🐶', 'bed 🛏️', 'pen 🖊️'] },
  { letters: ['D', 'O', 'G'], word: 'dog 🐶', clue: 'Happy puppy friend', distractors: ['cat 🐱', 'sun ☀️', 'bus 🚌'] },
  { letters: ['B', 'E', 'D'], word: 'bed 🛏️', clue: 'Sleep here at night', distractors: ['hat 🎩', 'car 🚗', 'sun ☀️'] },
  { letters: ['B', 'U', 'S'], word: 'bus 🚌', clue: 'School yellow ride', distractors: ['cup 🥤', 'cat 🐱', 'dog 🐶'] },
  { letters: ['C', 'U', 'P'], word: 'cup 🥤', clue: 'Drink water from it', distractors: ['sun ☀️', 'bed 🛏️', 'pen 🖊️'] },
  { letters: ['P', 'E', 'N'], word: 'pen 🖊️', clue: 'Use it to write', distractors: ['hat 🎩', 'bus 🚌', 'cat 🐱'] },
  { letters: ['F', 'O', 'X'], word: 'fox 🦊', clue: 'Clever orange forest animal', distractors: ['dog 🐶', 'cup 🥤', 'bed 🛏️'] },
  { letters: ['B', 'O', 'X'], word: 'box 📦', clue: 'Put toys inside it', distractors: ['pen 🖊️', 'sun ☀️', 'hat 🎩'] }
];

const SIGHT_VOWEL_CARDS = [
  { prompt: 'Which word has the SHORT /i/ sound?', answer: 'fish 🐟', wrong: ['cake 🎂', 'boat ⛵', 'moon 🌙'], explanation: '"fish" has the short /i/ vowel sound.' },
  { prompt: 'Which word has the SHORT /a/ sound?', answer: 'map 🗺️', wrong: ['bee 🐝', 'kite 🪁', 'boat ⛵'], explanation: '"map" has the short /a/ sound.' },
  { prompt: 'Which word has the SHORT /o/ sound?', answer: 'frog 🐸', wrong: ['tree 🌳', 'bike 🚲', 'rain 🌧️'], explanation: '"frog" has the short /o/ sound.' },
  { prompt: 'Which word has the SHORT /e/ sound?', answer: 'nest 🪺', wrong: ['cake 🎂', 'sun ☀️', 'star ⭐'], explanation: '"nest" uses the short /e/ vowel.' },
  { prompt: 'Pick the sentence starting with a CAPITAL letter:', answer: 'We love reading.', wrong: ['we love reading.', 'wE love reading.', 'we Love Reading.'], explanation: 'Sentences always begin with an uppercase capital letter.' },
  { prompt: 'Pick the correct punctuation at the end of a question:', answer: 'Where is my book?', wrong: ['Where is my book.', 'Where is my book,', 'Where is my book'], explanation: 'Questions end with a question mark (?).' },
  { prompt: 'Choose the right joining word: "Amir has a pen ___ a book."', answer: 'and', wrong: ['very', 'blue', 'jump'], explanation: '"and" connects two things cleanly.' },
  { prompt: 'Which word rhymes with "star"?', answer: 'car', wrong: ['tree', 'dog', 'pen'], explanation: '"star" and "car" end with the -ar sound.' },
  { prompt: 'Pick the opposite of "happy":', answer: 'sad', wrong: ['big', 'fast', 'red'], explanation: '"sad" is the opposite meaning of "happy".' },
  { prompt: 'Choose the naming word (NOUN):', answer: 'table', wrong: ['run', 'happy', 'quickly'], explanation: '"table" names a real object, so it is a noun.' }
];

const PLURAL_CARDS = [
  { sg: 'apple', pl: 'apples', wrong: ['applez', 'applees', 'appls'] },
  { sg: 'box', pl: 'boxes', wrong: ['boxs', 'boxies', 'boxen'] },
  { sg: 'bus', pl: 'buses', wrong: ['buss', 'busz', 'busses'] },
  { sg: 'book', pl: 'books', wrong: ['bookes', 'bookies', 'bookz'] },
  { sg: 'fox', pl: 'foxes', wrong: ['foxs', 'foxies', 'foxz'] },
  { sg: 'story', pl: 'stories', wrong: ['storys', 'storyes', 'storeis'] },
  { sg: 'dish', pl: 'dishes', wrong: ['dishs', 'dishies', 'dishez'] },
  { sg: 'tree', pl: 'trees', wrong: ['treees', 'treis', 'treez'] },
  { sg: 'city', pl: 'cities', wrong: ['citys', 'cityes', 'citis'] },
  { sg: 'brush', pl: 'brushes', wrong: ['brushs', 'brushies', 'brushez'] }
];

const PAST_TENSE_CARDS = [
  { base: 'walk', past: 'walked', wrong: ['walking', 'walks', 'walked-ed'] },
  { base: 'go', past: 'went', wrong: ['goed', 'going', 'goes'] },
  { base: 'see', past: 'saw', wrong: ['seed', 'seeing', 'seen'] },
  { base: 'play', past: 'played', wrong: ['plaied', 'playing', 'plays'] },
  { base: 'write', past: 'wrote', wrong: ['writed', 'writing', 'writes'] },
  { base: 'eat', past: 'ate', wrong: ['eated', 'eating', 'eats'] },
  { base: 'make', past: 'made', wrong: ['maked', 'making', 'makes'] },
  { base: 'jump', past: 'jumped', wrong: ['jumpd', 'jumping', 'jumps'] },
  { base: 'run', past: 'ran', wrong: ['runned', 'running', 'runs'] },
  { base: 'take', past: 'took', wrong: ['taked', 'taking', 'takes'] }
];

const CONJUNCTION_CARDS = [
  { prompt: 'Maya wore her warm coat ___ it was cold outside.', answer: 'because', wrong: ['or', 'until', 'without'], explanation: '"because" gives the reason why.' },
  { prompt: 'Ali finished reading early, ___ he started a new story.', answer: 'so', wrong: ['because', 'unless', 'while'], explanation: '"so" shows the result.' },
  { prompt: '___ it rained all morning, the team still smiled.', answer: 'Although', wrong: ['Because', 'And', 'Too'], explanation: '"Although" connects contrasting ideas.' },
  { prompt: 'Wash your hands carefully ___ eating lunch.', answer: 'before', wrong: ['unless', 'because', 'or'], explanation: '"before" shows time order cleanly.' },
  { prompt: 'You may read a storybook ___ practice spelling words.', answer: 'or', wrong: ['unless', 'since', 'while'], explanation: '"or" offers a choice.' },
  { prompt: 'Wait quietly in line ___ your teacher arrives.', answer: 'until', wrong: ['because', 'but', 'and'], explanation: '"until" marks an endpoint in time.' },
  { prompt: 'Which word uses prefix "un-" for "not fair"?', answer: 'unfair', wrong: ['refair', 'prefair', 'disfair'], explanation: 'The prefix "un-" means not.' },
  { prompt: 'Pick the vivid SYNONYM for "big":', answer: 'enormous', wrong: ['tiny', 'quiet', 'narrow'], explanation: '"enormous" means very huge.' },
  { prompt: 'Which sentence uses speech marks correctly?', answer: 'Lina said, "Let us read together!"', wrong: ['"Lina said" Let us read.', 'Lina said, Let us read!', 'Lina "said Let us read"'], explanation: 'Speech marks enclose only spoken words.' },
  { prompt: 'Pick the word with a suffix showing action happened carefully:', answer: 'carefully', wrong: ['careless', 'uncare', 'caringly'], explanation: 'Adding "-fully" describes how an action happens.' }
];

const MODAL_FIGURATIVE_CARDS = [
  { prompt: 'Which sentence is a SIMILE (using "like" or "as")?', answer: 'White clouds floated like soft cotton.', wrong: ['Clouds are in the sky.', 'We walked home early.', 'Open your blue notebook.'], explanation: 'A simile compares using "like" or "as".' },
  { prompt: 'Pick the modal verb giving friendly advice: "You ___ look before crossing."', answer: 'should', wrong: ['never', 'happy', 'quickly'], explanation: '"should" gives advice.' },
  { prompt: 'Which sentence uses a METAPHOR (direct comparison)?', answer: 'The classroom was a buzzing beehive.', wrong: ['The room has wooden desks.', 'Students read books.', 'The sun is yellow.'], explanation: 'A metaphor calls one thing another directly.' },
  { prompt: 'Pick the modal verb showing high certainty:', answer: 'will', wrong: ['might', 'could', 'maybe'], explanation: '"will" expresses certainty.' },
  { prompt: 'Identify ALLITERATION in these phrases:', answer: 'Silent silver sails swept slowly', wrong: ['A boat crossed blue water', 'Two friendly boys talked', 'Sunbeams warmed the rocks'], explanation: 'Alliteration repeats the initial /s/ sound.' },
  { prompt: 'Which modal verb expresses gentle possibility?', answer: 'might', wrong: ['must', 'did', 'were'], explanation: '"might" shows something is possible.' },
  { prompt: 'Pick the vivid verb replacing "walked slowly":', answer: 'strolled', wrong: ['sat', 'shouted', 'wrote'], explanation: '"strolled" paints a clear picture.' },
  { prompt: 'Which sentence starts with a fronted adverbial followed by a comma?', answer: 'Early that morning, explorers set sail.', wrong: ['Explorers set sail early morning.', 'Sailed boats, did they?', 'The boats were blue.'], explanation: '"Early that morning," sets when the event happened.' },
  { prompt: 'Pick the correct relative pronoun for people: "The writer ___ won the prize smiled."', answer: 'who', wrong: ['which', 'where', 'what'], explanation: '"who" refers to people cleanly.' },
  { prompt: 'Choose the strong persuasive opening:', answer: 'Every young learner deserves clean school gardens.', wrong: ['Maybe gardens are okay.', 'Trees exist outdoors.', 'I saw a leaf once.'], explanation: 'Strong topic statements clearly state an opinion.' }
];

const CLAUSE_PASSIVE_CARDS = [
  { prompt: 'Convert to PASSIVE voice: "Students planted the palm trees."', answer: 'The palm trees were planted by students.', wrong: ['Students were planting trees.', 'Trees planted students.', 'Planting trees happens now.'], explanation: 'In passive voice, the object becomes the subject ("were planted").' },
  { prompt: 'Identify the SUBORDINATE clause: "Although the wind blew hard, the dhow sailed safely."', answer: 'Although the wind blew hard', wrong: ['the dhow sailed safely', 'the wind', 'sailed safely'], explanation: '"Although the wind blew hard" depends on the main clause.' },
  { prompt: 'Choose the formal academic synonym for "help":', answer: 'assist', wrong: ['bug', 'hang out', 'chatter'], explanation: '"assist" matches formal writing register.' },
  { prompt: 'Pick the sentence with a properly placed colon introducing a list:', answer: 'Pack three items: a map, a pen, and water.', wrong: ['Pack: three items a map and pen.', 'Pack three items, a map: and water.', 'Pack three: items.'], explanation: 'A colon follows a complete clause before listing items.' },
  { prompt: 'Convert to ACTIVE voice: "The award was won by Grade 6."', answer: 'Grade 6 won the award.', wrong: ['The award winning Grade 6.', 'Was won Grade 6 the award.', 'Grade 6 was won.'], explanation: 'Active voice puts the doer ("Grade 6") first.' },
  { prompt: 'Which relative pronoun introduces extra info about a place?', answer: 'where', wrong: ['who', 'whom', 'whose'], explanation: '"where" refers cleanly to places.' },
  { prompt: 'Spot the cohesive adverb showing addition:', answer: 'Furthermore', wrong: ['However', 'Therefore', 'Meanwhile'], explanation: '"Furthermore" adds a supporting point.' },
  { prompt: 'Pick the sentence using a dash cleanly for emphasis:', answer: 'She opened the letter — inside lay golden tickets!', wrong: ['She opened — the letter inside.', 'Inside — lay golden.', 'She — opened the.'], explanation: 'A single dash creates dramatic pause and emphasis.' },
  { prompt: 'Which word is a noun derived from "decide"?', answer: 'decision', wrong: ['decidingly', 'decisive', 'decideful'], explanation: '"decision" is the noun form of "decide".' },
  { prompt: 'Choose the formal balanced phrase:', answer: 'On the other hand,', wrong: ['Anyways guys,', 'Totally awesome,', 'No way at all,'], explanation: 'Formal discussions balance views smoothly.' }
];

const CONNECTIVE_UPPER_CARDS = [
  { prompt: 'Choose the best contrasting connective: "The ocean voyage was risky; ___, the sailors navigated safely."', answer: 'nevertheless', wrong: ['because', 'for example', 'so'], explanation: '"nevertheless" signals strong contrast after a semicolon.' },
  { prompt: 'Identify the literary device: "The wind whispered secrets through the tall palm trees."', answer: 'Personification', wrong: ['Simile', 'Pronoun', 'Rhyme'], explanation: 'Giving human whispering to wind is personification.' },
  { prompt: 'Which connective shows cause and result formally?', answer: 'Consequently', wrong: ['Meanwhile', 'Similarly', 'Conversely'], explanation: '"Consequently" means "as a direct result".' },
  { prompt: 'Spot the correct use of a semicolon joining two balanced main clauses:', answer: 'Lanterns lit the courtyard; scholars gathered to read.', wrong: ['Lanterns lit; the courtyard.', 'Although lanterns lit; scholars read.', 'Lanterns lit, scholars; read.'], explanation: 'A semicolon links two closely related independent clauses.' },
  { prompt: 'What effect does a short one-sentence paragraph create after long tension?', answer: 'Sudden dramatic impact and focus', wrong: ['Boring repetition', 'Dictionary definitions', 'Casual slang humor'], explanation: 'Short isolated sentences heighten suspense and impact.' },
  { prompt: 'Pick the persuasive rhetorical question:', answer: 'Who among us can ignore our duty to preserve heritage?', wrong: ['Our heritage is historical.', 'People visit museums on Fridays.', 'Write three paragraphs below.'], explanation: 'A rhetorical question nudges the reader without needing a direct answer.' },
  { prompt: 'Identify the tone of a balanced newspaper editorial:', answer: 'Measured, analytical, and objective', wrong: ['Silly and chaotic', 'Dreamy nursery rhyme', 'Informal text message'], explanation: 'Editorials weigh evidence with measured analytical tone.' },
  { prompt: 'Pick the best summary technique:', answer: 'Paraphrase core points concisely in your own words', wrong: ['Copy entire paragraphs word for word', 'Add personal stories not in the text', 'Only list adjectives'], explanation: 'Summaries distil central ideas concisely using your own words.' },
  { prompt: 'Choose the most precise academic verb replacing "showed":', answer: 'demonstrated', wrong: ['did', 'got', 'put'], explanation: '"demonstrated" communicates clear evidence in analytical essays.' },
  { prompt: 'What does "irony" rely on in literature?', answer: 'A sharp contrast between expectation and reality', wrong: ['Exact alphabetical order', 'Rhyming every line', 'Using only nouns'], explanation: 'Irony highlights a deliberate contrast between what seems true and reality.' }
];

const GENERATORS = {
  kg1_phonics: (skill, i) => {
    const c = KG1_PHONICS_CARDS[i % KG1_PHONICS_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: `Which picture starts with "${c.letter}"?`,
      visual: { kind: 'englishCard', badge: `LETTER ${c.letter}`, word: c.letter, emoji: '🔤', hint: `Starts with ${c.letter}` },
      choices: shuffle([c.word, ...c.distractors.slice(0, 2)]),
      answer: c.word,
      explanation: `${c.word} starts with the letter ${c.letter}!`
    };
  },
  kg2_cvc: (skill, i) => {
    const c = CVC_CARDS[i % CVC_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: `Blend the sounds ${c.letters.join(' - ')}. What word do they make?`,
      visual: { kind: 'phonicsTiles', letters: c.letters, emoji: '✨', hint: c.clue },
      choices: shuffle([c.word, ...c.distractors]),
      answer: c.word,
      explanation: `${c.letters.join(' + ')} spells ${c.word}!`
    };
  },
  g1_sight_vowel: (skill, i) => {
    const c = SIGHT_VOWEL_CARDS[i % SIGHT_VOWEL_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: c.prompt,
      visual: { kind: 'englishCard', badge: 'GRADE 1 ENGLISH', word: 'Sound & Word Check', emoji: '🌱', hint: 'Read carefully' },
      choices: shuffle([c.answer, ...c.wrong]),
      answer: c.answer,
      explanation: c.explanation
    };
  },
  g2_plurals_verbs: (skill, i) => {
    const p = PLURAL_CARDS[i % PLURAL_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: `What is the plural of "${p.sg}" (more than one)?`,
      visual: { kind: 'englishCard', badge: 'PLURAL WORDS', word: `1 ${p.sg} → 2 ?`, emoji: '📚', hint: 'Watch -s, -es, or -ies' },
      choices: shuffle([p.pl, ...p.wrong]),
      answer: p.pl,
      explanation: `More than one ${p.sg} is "${p.pl}".`
    };
  },
  g3_past_punct: (skill, i) => {
    const item = PAST_TENSE_CARDS[i % PAST_TENSE_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: `Choose the PAST TENSE of "${item.base}" (Yesterday, I ___):`,
      visual: { kind: 'sentenceFocus', parts: ['Yesterday, I', '___', 'at school.'], highlightIndex: 1 },
      choices: shuffle([item.past, ...item.wrong]),
      answer: item.past,
      explanation: `The past tense of "${item.base}" is "${item.past}".`
    };
  },
  g4_conjunctions: (skill, i) => {
    const item = CONJUNCTION_CARDS[i % CONJUNCTION_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: item.prompt,
      visual: { kind: 'englishCard', badge: 'GRADE 4 GRAMMAR', word: 'Connect Clauses', emoji: '🔗', hint: 'Check meaning of both parts' },
      choices: shuffle([item.answer, ...item.wrong]),
      answer: item.answer,
      explanation: item.explanation
    };
  },
  g5_modals_figurative: (skill, i) => {
    const item = MODAL_FIGURATIVE_CARDS[i % MODAL_FIGURATIVE_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: item.prompt,
      visual: { kind: 'englishCard', badge: 'GRADE 5 STYLE', word: 'Style & Modals', emoji: '✍️', hint: 'Check imagery or tone' },
      choices: shuffle([item.answer, ...item.wrong]),
      answer: item.answer,
      explanation: item.explanation
    };
  },
  g6_clauses_passive: (skill, i) => {
    const item = CLAUSE_PASSIVE_CARDS[i % CLAUSE_PASSIVE_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: item.prompt,
      visual: { kind: 'englishCard', badge: 'GRADE 6 CLAUSES', word: 'Voice & Cohesion', emoji: '🧭', hint: 'Notice subject & focus' },
      choices: shuffle([item.answer, ...item.wrong]),
      answer: item.answer,
      explanation: item.explanation
    };
  },
  g7_rhetoric_connectives: (skill, i) => {
    const item = CONNECTIVE_UPPER_CARDS[i % CONNECTIVE_UPPER_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: item.prompt,
      visual: { kind: 'englishCard', badge: 'GRADE 7–9 ENGLISH', word: 'Precision & Effect', emoji: '📖', hint: 'Analyze tone and logic' },
      choices: shuffle([item.answer, ...item.wrong]),
      answer: item.answer,
      explanation: item.explanation
    };
  },
  g8_9_exam_analysis: (skill, i) => {
    const item = CONNECTIVE_UPPER_CARDS[(i + 4) % CONNECTIVE_UPPER_CARDS.length];
    return {
      id: `${skill.id}-dyn-${i}`,
      type: 'choice',
      prompt: item.prompt,
      visual: { kind: 'englishCard', badge: 'ANALYSIS & RHETORIC', word: 'Critical Reading', emoji: '🎓', hint: 'Evaluate writer craft carefully' },
      choices: shuffle([item.answer, ...item.wrong]),
      answer: item.answer,
      explanation: item.explanation
    };
  }
};

export function generateDynamicQuestion(skill, index = 0) {
  const bank = skill.questionBank || [];
  if (index < bank.length) {
    return { ...bank[index], id: `${skill.id}-q-${index}` };
  }

  // Deterministic skill offset so different skills within the same grade vary cleanly
  const skillSeed = String(skill.id || '')
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const fn = GENERATORS[skill.generatorKey];
  if (fn) {
    return fn(skill, skillSeed + index);
  }

  const fallback = bank[index % Math.max(1, bank.length)];
  return { ...fallback, id: `${skill.id}-q-${index}` };
}

/**
 * Expands concise English lesson specs into full curriculum skill objects
 * (2 Topics x 5 Skills = 10 Videos & Practice Skills per class, zero duplicate boilerplate).
 */
export function buildGradeEntry({
  grade,
  code,
  shortLabel,
  label,
  stage,
  band,
  cefr,
  emoji,
  color,
  description,
  subject = 'english',
  topicA,
  topicB
}) {
  const mapTopic = (tp, letter) => {
    const topicId = `${code.toLowerCase()}-en-t${letter}`;
    return {
      id: topicId,
      grade,
      subject,
      letter,
      title: tp.title,
      cambridgeStrand: tp.strand,
      skills: tp.skills.map((s, idx) =>
        makeSkill({
          id: s.id,
          code: `${code}.${letter}${idx + 1}`,
          grade,
          topicId,
          subject,
          title: s.title,
          cambridgeCode: s.badge || `${code}.${letter}${idx + 1}`,
          videoTitle: s.videoTitle || s.title,
          duration: s.duration || (grade <= 0 ? 22 : 28),
          subtitleSteps: [
            { time: 0, text: s.steps[0] },
            { time: 8, text: s.steps[1] },
            { time: 16, text: s.steps[2] }
          ],
          checkpoint: {
            question: s.q,
            choices: s.choices,
            answer: s.answer,
            explanation: s.explain
          },
          keywords: s.kw || [],
          example: {
            prompt: s.q,
            visual: {
              kind: 'englishCard',
              badge: label.toUpperCase(),
              word: s.answer,
              emoji: s.emoji || emoji,
              hint: s.explain
            },
            solutionSteps: s.steps.slice(0, 2),
            answer: s.answer
          },
          generatorKey: s.gen,
          questionBank: [
            {
              type: 'choice',
              prompt: s.q,
              visual: {
                kind: 'englishCard',
                badge: s.badge || label.toUpperCase(),
                word: s.title,
                emoji: s.emoji || emoji,
                hint: tp.title
              },
              choices: s.choices,
              answer: s.answer,
              explanation: s.explain
            }
          ]
        })
      )
    };
  };

  return {
    grade,
    code,
    shortLabel,
    label,
    stage,
    band,
    cefr,
    emoji,
    color,
    description,
    topics: [mapTopic(topicA, 'A'), mapTopic(topicB, 'B')]
  };
}
