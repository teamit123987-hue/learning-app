import { buildGradeEntry } from './curriculumHelpers.js';

/**
 * Pure IPS English Early Years (KG 1 = Age 4, KG 2 = Age 5)
 * 10 Video & Practice Lessons per class — strictly English sounds, words & stories.
 */
export const GRADES_EARLY_YEARS = {
  [-1]: buildGradeEntry({
    grade: -1,
    code: 'KG1',
    shortLabel: 'KG1',
    label: 'KG 1',
    stage: 'Early Years English • Age 4',
    band: 'Little Explorers',
    cefr: 'Starters',
    emoji: '🌱',
    color: '#b8862b',
    description: 'Easy letter sounds, animal & colour picture words, and happy songs for 4-year-olds.',
    subject: 'early_years',
    topicA: {
      title: 'First Letter Sounds',
      strand: 'Early Phonics • Letter Sounds',
      skills: [
        { id: 'kg1-a1', title: 'Say S, A, T sounds', videoTitle: 'Sun, Apple & Tiger', badge: 'PHONICS 1', emoji: '☀️', steps: ['Hi! S says sss for sun!', 'A says a for apple!', 'T says t for tiger!'], q: 'Which picture starts with S?', choices: ['Sun ☀️', 'Apple 🍎', 'Cat 🐱'], answer: 'Sun ☀️', explain: 'Sun starts with /s/!', kw: [{ word: 'Sun', arabic: 'شمس', def: 'Bright yellow sun.' }], gen: 'kg1_phonics' },
        { id: 'kg1-a2', title: 'Meet letter C & D', videoTitle: 'Cute Cat & Happy Dog', badge: 'PHONICS 2', emoji: '🐱', steps: ['C says kuh for cat!', 'D says duh for dog!', 'Say cat and dog with a smile!'], q: 'Which animal starts with C?', choices: ['Cat 🐱', 'Dog 🐶', 'Fish 🐟'], answer: 'Cat 🐱', explain: 'Cat starts with C!', kw: [{ word: 'Cat', arabic: 'قطة', def: 'Pet that says meow.' }], gen: 'kg1_phonics' },
        { id: 'kg1-a3', title: 'Fun B & P sounds', videoTitle: 'Blue Ball & Pink Pen', badge: 'PHONICS 3', emoji: '⚽', steps: ['B says b for ball!', 'P says p for pen!', 'Bounce the big ball!'], q: 'Which toy starts with B?', choices: ['Ball ⚽', 'Apple 🍎', 'Hat 🎩'], answer: 'Ball ⚽', explain: 'Ball starts with B!', kw: [{ word: 'Ball', arabic: 'كرة', def: 'Round toy to roll.' }], gen: 'kg1_phonics' },
        { id: 'kg1-a4', title: 'Easy F & M sounds', videoTitle: 'Blue Fish & Moon', badge: 'PHONICS 4', emoji: '🐟', steps: ['F says f for fish!', 'M says m for moon!', 'Swim little fish!'], q: 'Which swims and starts with F?', choices: ['Fish 🐟', 'Cat 🐱', 'Sun ☀️'], answer: 'Fish 🐟', explain: 'Fish starts with F!', kw: [{ word: 'Fish', arabic: 'سمكة', def: 'Lives in blue water.' }], gen: 'kg1_phonics' },
        { id: 'kg1-a5', title: 'Find H & P pictures', videoTitle: 'Hat on My Head', badge: 'PHONICS 5', emoji: '🎩', steps: ['H says h for hat!', 'Wear a funny hat!', 'Say hat out loud!'], q: 'Which thing starts with H?', choices: ['Hat 🎩', 'Ball ⚽', 'Sun ☀️'], answer: 'Hat 🎩', explain: 'Hat starts with H!', kw: [{ word: 'Hat', arabic: 'قبعة', def: 'Wear it on your head.' }], gen: 'kg1_phonics' }
      ]
    },
    topicB: {
      title: 'Colours, Pets & Rhymes',
      strand: 'Listening & Speaking Readiness',
      skills: [
        { id: 'kg1-b1', title: 'Easy Colour Words', videoTitle: 'Red, Blue & Yellow', badge: 'WORDS 1', emoji: '🍎', steps: ['Look at a red apple!', 'Look at the yellow sun!', 'Look at the blue sea!'], q: 'What colour is the bright apple?', choices: ['Red ❤️', 'Black ⬛', 'White ⬜'], answer: 'Red ❤️', explain: 'The sweet apple is red!', kw: [{ word: 'Red', arabic: 'أحمر', def: 'Apple colour.' }], gen: 'kg1_phonics' },
        { id: 'kg1-b2', title: 'Happy Farm Animals', videoTitle: 'Cow, Duck & Dog', badge: 'WORDS 2', emoji: '🐶', steps: ['Duck says quack quack!', 'Dog says woof woof!', 'Cow says moo!'], q: 'Who says WOOF WOOF?', choices: ['Dog 🐶', 'Duck 🦆', 'Fish 🐟'], answer: 'Dog 🐶', explain: 'A friendly dog says woof!', kw: [{ word: 'Dog', arabic: 'كلب', def: 'Playful puppy.' }], gen: 'kg1_phonics' },
        { id: 'kg1-b3', title: 'Rhyming Cat & Hat', videoTitle: 'Words That Sound Alike', badge: 'RHYME 1', emoji: '🎩', steps: ['Cat and hat rhyme!', 'They end with -at!', 'Say cat, hat, bat!'], q: 'Which word rhymes with CAT?', choices: ['Hat 🎩', 'Sun ☀️', 'Bus 🚌'], answer: 'Hat 🎩', explain: 'Cat and Hat sound alike!', kw: [{ word: 'Hat', arabic: 'قبعة', def: 'Rhymes with cat.' }], gen: 'kg1_phonics' },
        { id: 'kg1-b4', title: 'Friendly Morning Hellos', videoTitle: 'Hello & Thank You', badge: 'SPEAK 1', emoji: '👋', steps: ['Wave and say Hello!', 'Smile and say Good morning!', 'Always say Thank you!'], q: 'What do we say when we meet?', choices: ['Hello! 👋', 'Sleep! 😴', 'Stop! 🛑'], answer: 'Hello! 👋', explain: 'Hello is a kind greeting!', kw: [{ word: 'Hello', arabic: 'مرحباً', def: 'Friendly wave.' }], gen: 'kg1_phonics' },
        { id: 'kg1-b5', title: 'One, Two, Three Stars', videoTitle: 'Simple Count & Say', badge: 'WORDS 3', emoji: '⭐', steps: ['I see one big star!', 'I see two green trees!', 'Three happy birds sing!'], q: 'Look up high at night: what shines?', choices: ['Star ⭐', 'Shoe 👟', 'Bed 🛏️'], answer: 'Star ⭐', explain: 'Stars shine bright!', kw: [{ word: 'Star', arabic: 'نجمة', def: 'Shines in the sky.' }], gen: 'kg1_phonics' }
      ]
    }
  }),

  [0]: buildGradeEntry({
    grade: 0,
    code: 'KG2',
    shortLabel: 'KG2',
    label: 'KG 2',
    stage: 'Early Years English • Age 5',
    band: 'Little Explorers',
    cefr: 'Foundation',
    emoji: '☀️',
    color: '#b8862b',
    description: 'Smooth 3-letter blending, short rhymes, and friendly sentences for 5-year-olds.',
    subject: 'early_years',
    topicA: {
      title: '3-Letter Word Blending',
      strand: 'CVC Phonics Blending',
      skills: [
        { id: 'kg2-a1', title: 'Blend C-A-T & S-U-N', videoTitle: 'Read 3-Letter Words', badge: 'CVC 1', emoji: '☀️', steps: ['Say C + A + T gently.', 'Slide them fast: cat!', 'Now blend S + U + N: sun!'], q: 'What word do S - U - N make?', choices: ['sun ☀️', 'bed 🛏️', 'dog 🐶'], answer: 'sun ☀️', explain: 's-u-n blends to make sun!', kw: [{ word: 'Sun', arabic: 'شمس', def: 'Bright yellow star.' }], gen: 'kg2_cvc' },
        { id: 'kg2-a2', title: 'Blend H-A-T & M-A-P', videoTitle: 'Short /a/ Family', badge: 'CVC 2', emoji: '🎩', steps: ['H + A + T spells hat!', 'M + A + P spells map!', 'Say both words aloud!'], q: 'Blend H - A - T:', choices: ['hat 🎩', 'bus 🚌', 'pen 🖊️'], answer: 'hat 🎩', explain: 'h-a-t makes hat!', kw: [{ word: 'Hat', arabic: 'قبعة', def: 'Goes on your head.' }], gen: 'kg2_cvc' },
        { id: 'kg2-a3', title: 'Blend D-O-G & F-O-X', videoTitle: 'Short /o/ Words', badge: 'CVC 3', emoji: '🐶', steps: ['D + O + G says dog!', 'F + O + X says fox!', 'Spot the middle o sound!'], q: 'Which word is F - O - X?', choices: ['fox 🦊', 'cup 🥤', 'hat 🎩'], answer: 'fox 🦊', explain: 'f-o-x spells fox!', kw: [{ word: 'Fox', arabic: 'ثعلب', def: 'Orange forest animal.' }], gen: 'kg2_cvc' },
        { id: 'kg2-a4', title: 'Blend B-E-D & P-E-N', videoTitle: 'Short /e/ Words', badge: 'CVC 4', emoji: '🛏️', steps: ['B + E + D spells bed!', 'P + E + N spells pen!', 'Write neatly with your pen!'], q: 'Blend P - E - N:', choices: ['pen 🖊️', 'bus 🚌', 'sun ☀️'], answer: 'pen 🖊️', explain: 'p-e-n makes pen!', kw: [{ word: 'Pen', arabic: 'قلم', def: 'Writes on paper.' }], gen: 'kg2_cvc' },
        { id: 'kg2-a5', title: 'Blend C-U-P & B-U-S', videoTitle: 'Short /u/ Words', badge: 'CVC 5', emoji: '🚌', steps: ['C + U + P makes cup!', 'B + U + S makes bus!', 'Climb onto the school bus!'], q: 'Which ride is B - U - S?', choices: ['bus 🚌', 'box 📦', 'cat 🐱'], answer: 'bus 🚌', explain: 'b-u-s spells bus!', kw: [{ word: 'Bus', arabic: 'حافلة', def: 'Yellow ride to school.' }], gen: 'kg2_cvc' }
      ]
    },
    topicB: {
      title: 'Sight Words & Short Sentences',
      strand: 'Early Reading & Sentences',
      skills: [
        { id: 'kg2-b1', title: 'Sight Words: The, Is, My', videoTitle: 'Read Tiny Helpers Fast', badge: 'SIGHT 1', emoji: '📖', steps: ['See "the" with your eyes!', 'Say "my" and "is" fast!', 'Put them in a fun line!'], q: 'Fill in: "___ sun is warm."', choices: ['The', 'Jump', 'Cat'], answer: 'The', explain: '"The sun is warm." starts smoothly!', kw: [{ word: 'The', arabic: 'الـ', def: 'Useful story word.' }], gen: 'kg2_cvc' },
        { id: 'kg2-b2', title: 'Action Words: Run & Hop', videoTitle: 'Jump, Run & Read', badge: 'VERBS 1', emoji: '🐸', steps: ['A frog can hop!', 'Kids can run fast!', 'Action words show movement!'], q: 'What can a little green frog do?', choices: ['hop 🐸', 'hat 🎩', 'cup 🥤'], answer: 'hop 🐸', explain: 'Frogs hop high!', kw: [{ word: 'Hop', arabic: 'يقفز', def: 'Little jump.' }], gen: 'kg2_cvc' },
        { id: 'kg2-b3', title: 'Start with Capital Letters', videoTitle: 'Big Letter First!', badge: 'CAPS 1', emoji: '✍️', steps: ['Start sentences with a BIG letter!', 'Always finish with a dot (.)!', 'Check your sentence end!'], q: 'Which sentence is written neatly?', choices: ['I see a sun.', 'i see a sun', 'See a SUN cat'], answer: 'I see a sun.', explain: 'Begin with big I and end with a full stop!', kw: [{ word: 'Dot', arabic: 'نقطة', def: 'Ends a sentence.' }], gen: 'kg2_cvc' },
        { id: 'kg2-b4', title: 'Spot SH & CH Opening Sounds', videoTitle: 'Happy Digraph Teams', badge: 'TEAMS 1', emoji: '🚢', steps: ['S + H team up to say /sh/ in ship!', 'C + H team up to say /ch/ in chair!', 'Two letters make one cool sound!'], q: 'Which word starts with SH?', choices: ['ship 🚢', 'dog 🐶', 'bed 🛏️'], answer: 'ship 🚢', explain: 'Ship starts with /sh/!', kw: [{ word: 'Ship', arabic: 'سفينة', def: 'Sails on sea.' }], gen: 'kg2_cvc' },
        { id: 'kg2-b5', title: 'Build a 4-Word Sentence', videoTitle: 'Put Words Together', badge: 'SENT 1', emoji: '🌟', steps: ['Pick "I see".', 'Add "a cat."!', 'Now read: I see a cat.'], q: 'Choose the clear 4-word sentence:', choices: ['I see a cat.', 'Cat a I.', 'See ball green.'], answer: 'I see a cat.', explain: 'Words stay in neat order with a full stop.', kw: [{ word: 'See', arabic: 'يرى', def: 'Look with your eyes.' }], gen: 'kg2_cvc' }
      ]
    }
  })
};
