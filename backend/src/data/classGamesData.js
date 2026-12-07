/**
 * Truly distinct interactive mini-game configurations for ALL 11 IPS English classes (-1..9).
 * Each grade has 3 custom game modes backed by distinct interactive gameplay mechanics
 * (balloon-pop, basket-catch, memory-flip, word-train, word-rain, hangman,
 * word-search, track-switch, word-scramble, sentence-surgeon).
 */

function buildWordSearchGrid(words, size = 6, seed = 7) {
  const grid = Array.from({ length: size }, () => Array(size).fill(''));
  const placements = [];

  words.forEach((rawWord, idx) => {
    const w = String(rawWord || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, size);
    let placed = false;
    // Place alternately horizontally and vertically without collisions
    for (let attempt = 0; attempt < size * size && !placed; attempt++) {
      const horiz = (idx + attempt) % 2 === 0;
      const r = horiz ? (idx + attempt) % size : attempt % Math.max(1, size - w.length + 1);
      const c = horiz ? attempt % Math.max(1, size - w.length + 1) : (idx * 2 + attempt) % size;

      let fits = true;
      for (let k = 0; k < w.length; k++) {
        const rr = horiz ? r : r + k;
        const cc = horiz ? c + k : c;
        if (rr >= size || cc >= size) {
          fits = false;
          break;
        }
        if (grid[rr][cc] !== '' && grid[rr][cc] !== w[k]) {
          fits = false;
          break;
        }
      }
      if (fits) {
        const cells = [];
        for (let k = 0; k < w.length; k++) {
          const rr = horiz ? r : r + k;
          const cc = horiz ? c + k : c;
          grid[rr][cc] = w[k];
          cells.push(`${rr}-${cc}`);
        }
        placements.push({ word: w, cells });
        placed = true;
      }
    }
  });

  const filler = 'AEIOURSTLNMDPHCB';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c]) {
        grid[r][c] = filler[(r * 7 + c * 11 + seed) % filler.length];
      }
    }
  }
  return { grid, placements };
}

export const CLASS_GAMES = {
  [-1]: {
    badge: 'KG 1 • AGE 4',
    easyNoTimer: true,
    modes: [
      {
        id: 'balloon-pop',
        engine: 'balloon-pop',
        icon: '🎈',
        title: 'Pop the Sound Balloon',
        desc: 'Tap the floating letter balloon!',
        color: 'bg-[#0d7377]',
        rounds: [
          { prompt: 'Pop Sun ☀️ (S)', answer: 'S', items: [{ label: 'S', emoji: '☀️' }, { label: 'A', emoji: '🍎' }, { label: 'T', emoji: '🐯' }, { label: 'C', emoji: '🐱' }] },
          { prompt: 'Pop Apple 🍎 (A)', answer: 'A', items: [{ label: 'A', emoji: '🍎' }, { label: 'B', emoji: '⚽' }, { label: 'D', emoji: '🐶' }, { label: 'S', emoji: '☀️' }] },
          { prompt: 'Pop Cat 🐱 (C)', answer: 'C', items: [{ label: 'C', emoji: '🐱' }, { label: 'F', emoji: '🐟' }, { label: 'M', emoji: '🌙' }, { label: 'A', emoji: '🍎' }] },
          { prompt: 'Pop Dog 🐶 (D)', answer: 'D', items: [{ label: 'D', emoji: '🐶' }, { label: 'H', emoji: '🎩' }, { label: 'B', emoji: '⚽' }, { label: 'S', emoji: '☀️' }] },
          { prompt: 'Pop Ball ⚽ (B)', answer: 'B', items: [{ label: 'B', emoji: '⚽' }, { label: 'T', emoji: '🐯' }, { label: 'C', emoji: '🐱' }, { label: 'F', emoji: '🐟' }] }
        ]
      },
      {
        id: 'basket-catch',
        engine: 'basket-catch',
        icon: '🧺',
        title: 'Picnic Toy Basket',
        desc: 'Tap pets or fruits into the basket!',
        color: 'bg-[#b8862b]',
        rounds: [
          {
            goal: 'Put all 3 Cute Pets in the basket! 🐾',
            items: [
              { id: 'cat', label: 'Cat', emoji: '🐱', match: true },
              { id: 'apple', label: 'Apple', emoji: '🍎', match: false },
              { id: 'dog', label: 'Dog', emoji: '🐶', match: true },
              { id: 'bus', label: 'Bus', emoji: '🚌', match: false },
              { id: 'fish', label: 'Fish', emoji: '🐟', match: true },
              { id: 'hat', label: 'Hat', emoji: '🎩', match: false }
            ]
          },
          {
            goal: 'Put all 3 Yummy Fruits in the basket! 🍎',
            items: [
              { id: 'apple', label: 'Apple', emoji: '🍎', match: true },
              { id: 'bed', label: 'Bed', emoji: '🛏️', match: false },
              { id: 'banana', label: 'Banana', emoji: '🍌', match: true },
              { id: 'star', label: 'Star', emoji: '⭐', match: false },
              { id: 'grapes', label: 'Grapes', emoji: '🍇', match: true },
              { id: 'pen', label: 'Pen', emoji: '🖊️', match: false }
            ]
          }
        ]
      },
      {
        id: 'memory-flip',
        engine: 'memory-flip',
        icon: '🎴',
        title: 'Picture Twin Flip',
        desc: 'Flip cards to find matching animal twins!',
        color: 'bg-[#132645]',
        pairs: [
          { id: 'cat', a: '🐱 Cat', b: '🐱 Cat' },
          { id: 'sun', a: '☀️ Sun', b: '☀️ Sun' },
          { id: 'app', a: '🍎 Apple', b: '🍎 Apple' }
        ]
      }
    ]
  },

  [0]: {
    badge: 'KG 2 • AGE 5',
    easyNoTimer: true,
    modes: [
      {
        id: 'word-train',
        engine: 'word-train',
        icon: '🚂',
        title: 'Word Builder Train',
        desc: 'Tap rolling letter cars to build words!',
        color: 'bg-[#132645]',
        words: [
          { word: 'CAT', emoji: '🐱', clue: 'Meow pet', extra: 'M' },
          { word: 'SUN', emoji: '☀️', clue: 'Yellow sky star', extra: 'B' },
          { word: 'FOX', emoji: '🦊', clue: 'Orange tail', extra: 'P' },
          { word: 'BUS', emoji: '🚌', clue: 'School ride', extra: 'T' }
        ]
      },
      {
        id: 'memory-flip',
        engine: 'memory-flip',
        icon: '🎴',
        title: 'Picture ↔ Word Flip',
        desc: 'Match emojis with 3-letter words!',
        color: 'bg-[#0d7377]',
        pairs: [
          { id: 'sun', a: '☀️', b: 'SUN' },
          { id: 'fox', a: '🦊', b: 'FOX' },
          { id: 'hat', a: '🎩', b: 'HAT' },
          { id: 'bus', a: '🚌', b: 'BUS' }
        ]
      },
      {
        id: 'balloon-pop',
        engine: 'balloon-pop',
        icon: '🎈',
        title: 'CVC Rhyme Balloon Sky',
        desc: 'Pop matching rhyming word balloons!',
        color: 'bg-[#8f1d21]',
        rounds: [
          { prompt: 'Pop what rhymes with CAT!', answer: 'HAT', items: [{ label: 'HAT', emoji: '🎩' }, { label: 'SUN', emoji: '☀️' }, { label: 'DOG', emoji: '🐶' }, { label: 'BED', emoji: '🛏️' }] },
          { prompt: 'Pop what rhymes with SUN!', answer: 'RUN', items: [{ label: 'RUN', emoji: '🏃' }, { label: 'CAT', emoji: '🐱' }, { label: 'BOX', emoji: '📦' }, { label: 'PEN', emoji: '🖊️' }] },
          { prompt: 'Pop what starts with SH!', answer: 'SHIP', items: [{ label: 'SHIP', emoji: '🚢' }, { label: 'DOG', emoji: '🐶' }, { label: 'CUP', emoji: '🥤' }, { label: 'ANT', emoji: '🐜' }] }
        ]
      }
    ]
  },

  [1]: {
    badge: 'GRADE 1 • VOWELS & NOUNS',
    easyNoTimer: false,
    modes: [
      {
        id: 'word-rain',
        engine: 'word-rain',
        icon: '🌧️',
        title: 'Short-Vowel Rain Catcher',
        desc: 'Catch falling words with short vowels or nouns!',
        color: 'bg-[#0d7377]',
        rule: 'Tap drops that are REAL NOUNS (people, places, things)!',
        drops: [
          { text: '🐟 fish', good: true },
          { text: '📚 book', good: true },
          { text: '🍎 apple', good: true },
          { text: '🪑 table', good: true },
          { text: 'jumped', good: false },
          { text: 'quickly', good: false },
          { text: 'very', good: false }
        ]
      },
      {
        id: 'hangman',
        engine: 'hangman',
        icon: '🌴',
        title: 'Island Word Rescue',
        desc: 'Pick A–Z letters to unlock secret Grade 1 words!',
        color: 'bg-[#b8862b]',
        puzzles: [
          { word: 'APPLE', clue: 'Sweet red fruit starting with A', emoji: '🍎' },
          { word: 'STAR', clue: 'Rhymes with car, shines at night', emoji: '⭐' },
          { word: 'TABLE', clue: 'Noun in the classroom', emoji: '🪑' }
        ]
      },
      {
        id: 'memory-flip',
        engine: 'memory-flip',
        icon: '🎴',
        title: 'Opposites Flip Board',
        desc: 'Flip & match opposite words!',
        color: 'bg-[#132645]',
        pairs: [
          { id: 'hot', a: 'Hot 🔥', b: 'Cold 🧊' },
          { id: 'hap', a: 'Happy 😊', b: 'Sad 😢' },
          { id: 'big', a: 'Big 🐘', b: 'Small 🐜' },
          { id: 'day', a: 'Day ☀️', b: 'Night 🌙' }
        ]
      }
    ]
  },

  [2]: {
    badge: 'GRADE 2 • PLURALS & ADJECTIVES',
    easyNoTimer: false,
    modes: [
      {
        id: 'word-scramble',
        engine: 'word-scramble',
        icon: '🔤',
        title: 'Compound & Plural Scramble',
        desc: 'Unscramble shuffled letter tiles fast!',
        color: 'bg-[#8f1d21]',
        puzzles: [
          { word: 'RAINBOW', clue: 'Rain + bow makes a colourful arch!', emoji: '🌈' },
          { word: 'BOXES', clue: 'Plural of box (add -es)', emoji: '📦' },
          { word: 'GOLDEN', clue: 'Describing word for shiny gold', emoji: '✨' },
          { word: 'STORIES', clue: 'Plural of story (-ies)', emoji: '📚' }
        ]
      },
      {
        id: 'word-rain',
        engine: 'word-rain',
        icon: '🌧️',
        title: 'True Plural Rain Drop',
        desc: 'Catch correctly spelled plurals before splashdown!',
        color: 'bg-[#0d7377]',
        rule: 'Tap ONLY correctly spelled PLURALS!',
        drops: [
          { text: 'boxes', good: true },
          { text: 'cities', good: true },
          { text: 'dishes', good: true },
          { text: 'stories', good: true },
          { text: 'boxs', good: false },
          { text: 'citys', good: false },
          { text: 'storys', good: false }
        ]
      },
      {
        id: 'hangman',
        engine: 'hangman',
        icon: '🌴',
        title: 'Adjective Island Hunter',
        desc: 'Guess vivid Grade 2 describing words!',
        color: 'bg-[#132645]',
        puzzles: [
          { word: 'GARDEN', clue: 'Sunny green place with flowers', emoji: '🌱' },
          { word: 'BRIGHT', clue: 'Adjective meaning full of light', emoji: '☀️' },
          { word: 'GLIDE', clue: 'Action verb showing smooth movement', emoji: '⛵' }
        ]
      }
    ]
  },

  [3]: {
    badge: 'GRADE 3 • PAST TENSE & SPEECH',
    easyNoTimer: false,
    modes: [
      {
        id: 'hangman',
        engine: 'hangman',
        icon: '🌴',
        title: 'Past-Tense Code Rescue',
        desc: 'Spell hidden irregular past-tense verbs!',
        color: 'bg-[#1a5e56]',
        puzzles: [
          { word: 'WROTE', clue: 'Past tense of "write"', emoji: '✍️' },
          { word: 'QUIETLY', clue: 'Adverb ending in -ly meaning soft', emoji: '🤫' },
          { word: 'LANTERN', clue: 'Glowing lamp held at markets', emoji: '🏮' }
        ]
      },
      {
        id: 'track-switch',
        engine: 'track-switch',
        icon: '🚂',
        title: 'Dialogue & Apostrophe Switch',
        desc: 'Route clean sentences vs fixes onto the right track!',
        color: 'bg-[#132645]',
        leftLabel: 'CLEAN ✓',
        rightLabel: 'NEEDS FIX ✗',
        cards: [
          { text: 'Ali asked, "Ready to sail?"', ans: 'left', explain: 'Quotes wrap only spoken words.' },
          { text: 'Yesterday Amir goed home.', ans: 'right', explain: 'Irregular past of go is "went"!' },
          { text: "That is Lina's lantern.", ans: 'left', explain: "Singular owner uses apostrophe 's cleanly." },
          { text: 'We dont have school Friday.', ans: 'right', explain: "Needs apostrophe: don't." },
          { text: 'After lunch, we read books.', ans: 'left', explain: 'Comma sits cleanly after time opener.' }
        ]
      },
      {
        id: 'memory-flip',
        engine: 'memory-flip',
        icon: '🎴',
        title: 'Verb & Contraction Pairs',
        desc: 'Flip and pair present verbs with past forms!',
        color: 'bg-[#b8862b]',
        pairs: [
          { id: 'go', a: 'Go', b: 'Went' },
          { id: 'wr', a: 'Write', b: 'Wrote' },
          { id: 'cn', a: 'Cannot', b: "Can't" },
          { id: 'dn', a: 'Do not', b: "Don't" }
        ]
      }
    ]
  },

  [4]: {
    badge: 'GRADE 4 • CLAUSES & PREFIXES',
    easyNoTimer: false,
    modes: [
      {
        id: 'word-search',
        engine: 'word-search',
        icon: '🔍',
        title: '7×7 Clause & Prefix Hunt',
        desc: 'Tap first and last letters in the grid!',
        color: 'bg-[#0d7377]',
        ...buildWordSearchGrid(['PREFIX', 'SUFFIX', 'REREAD', 'FACT'], 7, 11)
      },
      {
        id: 'word-scramble',
        engine: 'word-scramble',
        icon: '🔤',
        title: 'Synonym & Affix Scramble',
        desc: 'Order letters to spell Grade 4 vocabulary!',
        color: 'bg-[#132645]',
        puzzles: [
          { word: 'ENORMOUS', clue: 'Vivid synonym meaning very huge', emoji: '🐘' },
          { word: 'FEARLESS', clue: 'Suffix -less meaning without fear', emoji: '🦁' },
          { word: 'BECAUSE', clue: 'Connective explaining WHY', emoji: '🔗' },
          { word: 'ANCIENT', clue: 'Adjective meaning very old', emoji: '🏰' }
        ]
      },
      {
        id: 'track-switch',
        engine: 'track-switch',
        icon: '🚂',
        title: 'Comma & Fact Express',
        desc: 'Sort Provable Facts vs Personal Opinions!',
        color: 'bg-[#8f1d21]',
        leftLabel: 'FACT 📊',
        rightLabel: 'OPINION 💭',
        cards: [
          { text: 'Water boils at 100°C.', ans: 'left', explain: 'Scientifically measurable fact.' },
          { text: 'Summer is the nicest season.', ans: 'right', explain: 'Personal preference.' },
          { text: 'Wooden dhows docked at the bay.', ans: 'left', explain: 'Observable factual event.' },
          { text: 'Harbour painting is the coolest hobby.', ans: 'right', explain: 'Taste judgement.' }
        ]
      }
    ]
  },

  [5]: {
    badge: 'GRADE 5 • IMAGERY & MODALS',
    easyNoTimer: false,
    modes: [
      {
        id: 'word-search',
        engine: 'word-search',
        icon: '🔍',
        title: 'Poetic Craft Grid (7×7)',
        desc: 'Hunt figurative terms inside the grid!',
        color: 'bg-[#1a5e56]',
        ...buildWordSearchGrid(['SIMILE', 'MODAL', 'STANZA', 'VIVID'], 7, 19)
      },
      {
        id: 'sentence-surgeon',
        engine: 'sentence-surgeon',
        icon: '🩺',
        title: 'Imagery & Modal Clinic',
        desc: 'Tap the weak word in each sentence & upgrade it!',
        color: 'bg-[#8f1d21]',
        cases: [
          { tokens: ['Clouds', 'drifted', 'almost-same', 'soft', 'cotton.'], badIdx: 2, options: ['like', 'because'], answer: 'like', explain: 'Similes compare vividly using "like" or "as".' },
          { tokens: ['You', 'musted', 'drink', 'clean', 'water.'], badIdx: 1, options: ['should', 'happy'], answer: 'should', explain: '"should" is a proper modal verb giving advice.' },
          { tokens: ['The', 'poet', 'which', 'won', 'smiled.'], badIdx: 2, options: ['who', 'where'], answer: 'who', explain: 'Use relative pronoun "who" for people.' },
          { tokens: ['Late', 'at', 'night', 'lanterns', 'glowed.'], badIdx: 2, options: ['night,', 'night;'], answer: 'night,', explain: 'Add a comma right after a fronted adverbial!' }
        ]
      },
      {
        id: 'hangman',
        engine: 'hangman',
        icon: '🌴',
        title: 'Style & Poetry Hangman',
        desc: 'Uncover Grade 5 figurative & persuasive terms!',
        color: 'bg-[#132645]',
        puzzles: [
          { word: 'METAPHOR', clue: 'Direct comparison calling A another B', emoji: '🔥' },
          { word: 'SHIELD', clue: '"His courage was an unbreakable ___"', emoji: '🛡️' },
          { word: 'STROLLED', clue: 'Vivid verb for walked slowly', emoji: '🚶' }
        ]
      }
    ]
  },

  [6]: {
    badge: 'GRADE 6 • PASSIVE & REGISTER',
    easyNoTimer: false,
    modes: [
      {
        id: 'track-switch',
        engine: 'track-switch',
        icon: '🚂',
        title: 'Active vs Passive Sorter',
        desc: 'Route each clause smoothly to Active or Passive!',
        color: 'bg-[#132645]',
        leftLabel: 'ACTIVE 🏃',
        rightLabel: 'PASSIVE 🔄',
        cards: [
          { text: 'Grade 6 painted the mural.', ans: 'left', explain: 'Doer (Grade 6) acts as subject.' },
          { text: 'Palm trees were planted by students.', ans: 'right', explain: 'Receiver leads with "were planted".' },
          { text: 'The prize was won last Friday.', ans: 'right', explain: 'Focuses on the event/receiver.' },
          { text: 'Captains charted a calm course.', ans: 'left', explain: 'Subject captains perform the verb.' }
        ]
      },
      {
        id: 'word-search',
        engine: 'word-search',
        icon: '🔍',
        title: '7×7 Formal Register Grid',
        desc: 'Find formal Grade 6 academic terms!',
        color: 'bg-[#0d7377]',
        ...buildWordSearchGrid(['PASSIVE', 'ASSIST', 'HYPHEN', 'CLAUSE'], 7, 23)
      },
      {
        id: 'word-scramble',
        engine: 'word-scramble',
        icon: '🔤',
        title: 'Cohesion Anagram Lab',
        desc: 'Unscramble cohesive adverbs & punctuation words!',
        color: 'bg-[#b8862b]',
        puzzles: [
          { word: 'MOREOVER', clue: 'Formal connective adding a point', emoji: '🌉' },
          { word: 'COLON', clue: 'Punctuation (:) introducing a list', emoji: '📋' },
          { word: 'ALTHOUGH', clue: 'Subordinating contrast conjunction', emoji: '⚖️' }
        ]
      }
    ]
  },

  [7]: {
    badge: 'GRADE 7 • RHETORIC & SYNTAX',
    easyNoTimer: false,
    modes: [
      {
        id: 'sentence-surgeon',
        engine: 'sentence-surgeon',
        icon: '🩺',
        title: 'Semicolon & Participle Surgeon',
        desc: 'Tap the broken comma splice or weak verb to heal it!',
        color: 'bg-[#8f1d21]',
        cases: [
          { tokens: ['Waves', 'rose', 'high', ',', 'nevertheless,', 'dhows', 'held.'], badIdx: 3, options: [';', '?'], answer: ';', explain: 'Semicolon joins balanced main clauses before "nevertheless".' },
          { tokens: ['The', 'evidence', 'does', 'clear', 'growth.'], badIdx: 2, options: ['demonstrates', 'talks'], answer: 'demonstrates', explain: '"demonstrates" is a sharp analytical verb.' },
          { tokens: ['Music', 'filled', 'halls', ',', 'lanterns', 'swayed.'], badIdx: 3, options: [';', '!'], answer: ';', explain: 'Fix comma splices with a semicolon cleanly.' },
          { tokens: ['The', 'preserve', 'of', 'journals', 'matters.'], badIdx: 1, options: ['preservation', 'preservingly'], answer: 'preservation', explain: 'Use nominalized noun "preservation" in formal prose.' }
        ]
      },
      {
        id: 'word-search',
        engine: 'word-search',
        icon: '🔍',
        title: '7×7 Literary Citadel Hunt',
        desc: 'Locate subtle analytical Grade 7 terms!',
        color: 'bg-[#132645]',
        ...buildWordSearchGrid(['TONE', 'MOOD', 'SUBTEXT', 'SYNTAX'], 7, 31)
      },
      {
        id: 'track-switch',
        engine: 'track-switch',
        icon: '🚂',
        title: 'Connective Track Sorter',
        desc: 'Sort formal links: Contrast vs Result!',
        color: 'bg-[#0d7377]',
        leftLabel: 'CONTRAST ⚖️',
        rightLabel: 'RESULT ➡️',
        cards: [
          { text: 'Nevertheless,', ans: 'left', explain: 'Signals sharp formal contrast.' },
          { text: 'Consequently,', ans: 'right', explain: 'Shows direct cause and outcome.' },
          { text: 'Conversely,', ans: 'left', explain: 'Swings toward opposing view.' },
          { text: 'Therefore,', ans: 'right', explain: 'Draws logical conclusion.' }
        ]
      }
    ]
  },

  [8]: {
    badge: 'GRADE 8 • ARGUMENTS & IRONY',
    easyNoTimer: false,
    modes: [
      {
        id: 'word-search',
        engine: 'word-search',
        icon: '🔍',
        title: '7×7 Rhetoric & Persuasion Grid',
        desc: 'Locate Aristotle appeals and irony words!',
        color: 'bg-[#0d7377]',
        ...buildWordSearchGrid(['ETHOS', 'PATHOS', 'LOGOS', 'IRONY'], 7, 41)
      },
      {
        id: 'hangman',
        engine: 'hangman',
        icon: '🌴',
        title: 'Argument Vault Hangman',
        desc: 'Crack core Grade 8 rhetorical analysis vocabulary!',
        color: 'bg-[#132645]',
        puzzles: [
          { word: 'RHETORIC', clue: 'Art of persuasive speaking and writing', emoji: '🎤' },
          { word: 'REBUTTAL', clue: 'Refuting a counter-argument calmly', emoji: '🛡️' },
          { word: 'PARADOX', clue: 'True statement that sounds contradictory', emoji: '🎭' }
        ]
      },
      {
        id: 'sentence-surgeon',
        engine: 'sentence-surgeon',
        icon: '🩺',
        title: 'Bias & Tone Clinic',
        desc: 'Spot loaded or unembedded phrasing and fix it!',
        color: 'bg-[#8f1d21]',
        cases: [
          { tokens: ['While', 'critics', 'are-dumb,', 'evidence', 'stands.'], badIdx: 2, options: ['cite initial costs,', 'whisper loudly'], answer: 'cite initial costs,', explain: 'Concede respectfully rather than insulting critics.' },
          { tokens: ['Text', 'A', 'shows', 'sea;', 'similar-bad', 'Text', 'B', 'differs.'], badIdx: 4, options: ['whereas', 'also'], answer: 'whereas', explain: '"Whereas" contrasts two viewpoints crisply.' },
          { tokens: ['Coral', 'surveys', 'prove', 'facts:', 'awesome!', 'data.'], badIdx: 4, options: ['measurable', 'totally-epic'], answer: 'measurable', explain: 'Academic logos prefers objective adjectives.' }
        ]
      }
    ]
  },

  [9]: {
    badge: 'GRADE 9 • DISTINCTION MASTERY',
    easyNoTimer: false,
    modes: [
      {
        id: 'sentence-surgeon',
        engine: 'sentence-surgeon',
        icon: '🩺',
        title: 'Concision & Distinction Surgeon',
        desc: 'Cut redundant filler & heal syntax errors!',
        color: 'bg-[#132645]',
        cases: [
          { tokens: ['Change', 'starts', 'at-this-current-moment', 'across', 'schools.'], badIdx: 2, options: ['now', 'inside-all-eras'], answer: 'now', explain: 'Trim wordy padding cleanly down to "now".' },
          { tokens: ['Storms', 'swept', 'inland', ',', 'however,', 'walls', 'endured.'], badIdx: 3, options: [';', '!'], answer: ';', explain: 'Avoid comma splices before transitional "however".' },
          { tokens: ['Because-of-the-fact', 'evidence', 'aligns,', 'readers', 'concur.'], badIdx: 0, options: ['Because', 'Considering-all'], answer: 'Because', explain: 'Concise prose prefers single sharp subordinators.' }
        ]
      },
      {
        id: 'word-search',
        engine: 'word-search',
        icon: '🔍',
        title: '7×7 Scholar Synthesis Grid',
        desc: 'Find critical essay terms inside the 7×7 grid!',
        color: 'bg-[#0d7377]',
        ...buildWordSearchGrid(['THESIS', 'MOTIF', 'NUANCE', 'PROSE'], 7, 53)
      },
      {
        id: 'hangman',
        engine: 'hangman',
        icon: '🌴',
        title: 'Distinction Code-Cracker',
        desc: 'Uncover top-tier Grade 9 analytical vocabulary!',
        color: 'bg-[#8f1d21]',
        puzzles: [
          { word: 'AMBIVALENT', clue: 'Holding simultaneous mixed feelings', emoji: '🔬' },
          { word: 'FORESHADOW', clue: 'Subtle early clue of future events', emoji: '⏳' },
          { word: 'CONCISION', clue: 'Clean clarity using zero extra padding', emoji: '✨' }
        ]
      }
    ]
  }
};
