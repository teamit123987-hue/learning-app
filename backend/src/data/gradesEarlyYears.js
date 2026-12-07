import { makeSkill } from './curriculumHelpers.js';

/**
 * Pure Cambridge English Early Years (KG 1 = Age 4 Pre-A1, KG 2 = Age 5 Foundation)
 * Strictly English language, letter sounds, pictures & simple words — NO maths.
 */
export const GRADES_EARLY_YEARS = {
  [-1]: {
    grade: -1,
    code: 'KG1',
    shortLabel: 'KG1',
    label: 'KG 1',
    stage: 'Cambridge Early Years English • EY2 (Age 4)',
    band: 'Early Years (KG 1)',
    cefr: 'Pre-A1 Starters',
    emoji: '🌱',
    color: '#e67e22',
    description: 'Gentle ABC letter sounds, animal & color picture words, and happy rhymes for 4-year-olds.',
    topics: [
      {
        id: 'kg1-en-tA',
        grade: -1,
        subject: 'early_years',
        letter: 'A',
        title: 'ABC Sounds (S, A, T, P)',
        cambridgeStrand: 'Early Phonics • Letter Sounds',
        skills: [
          makeSkill({
            id: 'kg1-a1',
            code: 'KG1.A1',
            grade: -1,
            topicId: 'kg1-en-tA',
            subject: 'early_years',
            title: 'Say easy sounds: S, A, T',
            cambridgeCode: 'EY2.EN.1',
            videoTitle: 'Fun Sounds: Sun, Apple, Tiger',
            duration: 24,
            subtitleSteps: [
              { time: 0, text: 'Hi! S is for sun!' },
              { time: 8, text: 'A is for red apple!' },
              { time: 16, text: 'T is for cute tiger!' }
            ],
            checkpoint: {
              question: 'Which picture says /s/ like SUN?',
              choices: ['Sun ☀️', 'Apple 🍎', 'Cat 🐱'],
              answer: 'Sun ☀️',
              explanation: 'Sun starts with /s/!'
            },
            keywords: [
              { word: 'Sun', arabic: 'شمس', def: 'Yellow sun in the sky.' },
              { word: 'Apple', arabic: 'تفاحة', def: 'Sweet red apple.' }
            ],
            example: {
              prompt: 'Pick the picture for S:',
              visual: { kind: 'englishCard', badge: 'LETTER S', word: 'Sun', emoji: '☀️', hint: 'S says sss' },
              solutionSteps: ['Say /s/!', 'Sun starts with /s/!'],
              answer: 'Sun ☀️'
            },
            generatorKey: 'kg1_phonics',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which picture starts with S?',
                visual: { kind: 'englishCard', badge: 'S SOUND', word: 'S', emoji: '☀️', hint: 'S says sun' },
                choices: ['Sun ☀️', 'Apple 🍎', 'Dog 🐶'],
                answer: 'Sun ☀️',
                explanation: 'Sun starts with S!'
              },
              {
                type: 'choice',
                prompt: 'Which picture starts with A?',
                visual: { kind: 'englishCard', badge: 'A SOUND', word: 'A', emoji: '🍎', hint: 'A says apple' },
                choices: ['Apple 🍎', 'Ball ⚽', 'Cat 🐱'],
                answer: 'Apple 🍎',
                explanation: 'Apple starts with A!'
              }
            ]
          }),
          makeSkill({
            id: 'kg1-a2',
            code: 'KG1.A2',
            grade: -1,
            topicId: 'kg1-en-tA',
            subject: 'early_years',
            title: 'Easy Pet & Color Words',
            cambridgeCode: 'EY2.EN.2',
            videoTitle: 'Cat, Dog & Red Apple',
            duration: 24,
            subtitleSteps: [
              { time: 0, text: 'Look! A cute cat says meow.' },
              { time: 8, text: 'Look! A happy dog says woof.' },
              { time: 16, text: 'The apple is bright red!' }
            ],
            checkpoint: {
              question: 'Which animal says MEOW?',
              choices: ['Cat 🐱', 'Duck 🦆', 'Fish 🐟'],
              answer: 'Cat 🐱',
              explanation: 'A cat says meow!'
            },
            keywords: [
              { word: 'Cat', arabic: 'قطة', def: 'Soft pet cat.' },
              { word: 'Red', arabic: 'أحمر', def: 'Color of a red apple.' }
            ],
            example: {
              prompt: 'Match the word CAT:',
              visual: { kind: 'englishCard', badge: 'FIRST WORD', word: 'Cat', emoji: '🐱', hint: 'Soft cute pet' },
              solutionSteps: ['Look at the cute cat 🐱.'],
              answer: 'Cat 🐱'
            },
            generatorKey: 'kg1_phonics',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Tap the cute CAT!',
                visual: { kind: 'englishCard', badge: 'FIND WORD', word: 'Cat', emoji: '🐱', hint: 'Says meow' },
                choices: ['Cat 🐱', 'Bus 🚌', 'Sun ☀️'],
                answer: 'Cat 🐱',
                explanation: 'Yay! That is Cat!'
              },
              {
                type: 'choice',
                prompt: 'What color is an Apple?',
                visual: { kind: 'englishCard', badge: 'COLOR', word: 'Red', emoji: '🍎', hint: 'Red apple' },
                choices: ['Red 🍎', 'Blue 🐳', 'Black ⬛'],
                answer: 'Red 🍎',
                explanation: 'Apple is Red!'
              }
            ]
          })
        ]
      },
      {
        id: 'kg1-en-tB',
        grade: -1,
        subject: 'early_years',
        letter: 'B',
        title: 'Rhymes & Friendly Hellos',
        cambridgeStrand: 'Speaking & Listening Readiness',
        skills: [
          makeSkill({
            id: 'kg1-b1',
            code: 'KG1.B1',
            grade: -1,
            topicId: 'kg1-en-tB',
            subject: 'early_years',
            title: 'Fun Rhymes: Cat & Hat',
            cambridgeCode: 'EY2.EN.3',
            videoTitle: 'Words that Sound Alike: Cat and Hat',
            duration: 24,
            subtitleSteps: [
              { time: 0, text: 'Cat and Hat sound the same at the end!' },
              { time: 8, text: 'Sun and Fun rhyme too!' },
              { time: 16, text: 'Say with me: Cat, Hat!' }
            ],
            checkpoint: {
              question: 'Which word rhymes with CAT?',
              choices: ['Hat 🎩', 'Sun ☀️', 'Dog 🐶'],
              answer: 'Hat 🎩',
              explanation: 'Cat and Hat sound the same!'
            },
            keywords: [
              { word: 'Hat', arabic: 'قبعة', def: 'Wear it on your head.' },
              { word: 'Hello', arabic: 'مرحباً', def: 'A friendly smile word!' }
            ],
            example: {
              prompt: 'What rhymes with CAT?',
              visual: { kind: 'englishCard', badge: 'RHYME', word: 'Cat / Hat', emoji: '🎩', hint: 'Both end in -at' },
              solutionSteps: ['Cat... Hat!'],
              answer: 'Hat 🎩'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which word rhymes with CAT?',
                choices: ['Hat 🎩', 'Ball ⚽', 'Cup 🥤'],
                answer: 'Hat 🎩',
                explanation: 'Cat and Hat rhyme!'
              },
              {
                type: 'choice',
                prompt: 'Which word says HELLO to friends?',
                choices: ['Hello! 👋', 'Sleep', 'Box'],
                answer: 'Hello! 👋',
                explanation: 'We smile and say Hello!'
              }
            ]
          })
        ]
      }
    ]
  },

  [0]: {
    grade: 0,
    code: 'KG2',
    shortLabel: 'KG2',
    label: 'KG 2',
    stage: 'Cambridge Early Years English • EY3 (Age 5)',
    band: 'Early Years (KG 2)',
    cefr: 'A1 Foundation',
    emoji: '☀️',
    color: '#0d9488',
    description: 'Blending 3-letter words (cat, sun, dog), digraphs (sh, ch, th), and simple 3-word sentences.',
    topics: [
      {
        id: 'kg2-en-tA',
        grade: 0,
        subject: 'early_years',
        letter: 'A',
        title: 'Blend 3-Letter Words (CVC)',
        cambridgeStrand: 'Phonics • Consonant-Vowel-Consonant',
        skills: [
          makeSkill({
            id: 'kg2-a1',
            code: 'KG2.A1',
            grade: 0,
            topicId: 'kg2-en-tA',
            subject: 'early_years',
            title: 'Blend c-a-t, s-u-n & d-o-g',
            cambridgeCode: 'EY3.EN.1',
            videoTitle: 'Push Sounds Together: C-A-T makes Cat',
            duration: 28,
            subtitleSteps: [
              { time: 0, text: 'Let us blend 3 letters into a real word!' },
              { time: 10, text: 'C - A - T says cat! S - U - N says sun!' },
              { time: 20, text: 'Blend sounds smoothly from left to right.' }
            ],
            checkpoint: {
              question: 'Blend /s/ - /u/ - /n/. Which word is it?',
              choices: ['sun ☀️', 'cat 🐱', 'pen 🖊️'],
              answer: 'sun ☀️',
              explanation: 's-u-n blends to say sun!'
            },
            keywords: [
              { word: 'Blend', arabic: 'دمج الأصوات', def: 'Push letter sounds together smoothly.' },
              { word: 'Sun', arabic: 'شمس', def: 'Warm bright star shining in the sky.' }
            ],
            example: {
              prompt: 'Blend the letters C - A - T:',
              visual: { kind: 'phonicsTiles', letters: ['C', 'A', 'T'], emoji: '🐱', hint: 'Say c-a-t fast' },
              solutionSteps: ['Say /c/, then /a/, then /t/.', 'Put them together: CAT!'],
              answer: 'cat 🐱'
            },
            generatorKey: 'kg2_cvc',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which word is C - A - T?',
                visual: { kind: 'phonicsTiles', letters: ['C', 'A', 'T'], emoji: '🐱', hint: 'Furry pet' },
                choices: ['cat 🐱', 'dog 🐶', 'sun ☀️'],
                answer: 'cat 🐱',
                explanation: 'C-A-T spells cat!'
              },
              {
                type: 'choice',
                prompt: 'Which word is S - U - N?',
                visual: { kind: 'phonicsTiles', letters: ['S', 'U', 'N'], emoji: '☀️', hint: 'Bright sky light' },
                choices: ['sun ☀️', 'hat 🎩', 'bus 🚌'],
                answer: 'sun ☀️',
                explanation: 'S-U-N spells sun!'
              }
            ]
          }),
          makeSkill({
            id: 'kg2-a2',
            code: 'KG2.A2',
            grade: 0,
            topicId: 'kg2-en-tA',
            subject: 'early_years',
            title: 'Digraphs sh, ch & Short Sentences',
            cambridgeCode: 'EY3.EN.2',
            videoTitle: 'Two Letters, One Sound: Ship & Chair',
            duration: 28,
            subtitleSteps: [
              { time: 0, text: 'S and H team up to say /sh/ as in ship!' },
              { time: 10, text: 'C and H team up to say /ch/ as in chair!' },
              { time: 20, text: 'Now read: I see a big ship.' }
            ],
            checkpoint: {
              question: 'Which sound starts SHIP 🚢?',
              choices: ['sh', 'ch', 'st'],
              answer: 'sh',
              explanation: 'Ship starts with sh!'
            },
            keywords: [
              { word: 'Digraph', arabic: 'حرفان لصوت واحد', def: 'Two letters making one sound like sh or ch.' },
              { word: 'Sentence', arabic: 'جملة', def: 'Words put together to tell a small idea.' }
            ],
            example: {
              prompt: 'Pick the word starting with sh:',
              visual: { kind: 'englishCard', badge: 'SH SOUND', word: 'Ship', emoji: '🚢', hint: 'Sails on water' },
              solutionSteps: ['Sh says /sh/ in Ship!'],
              answer: 'Ship 🚢'
            },
            generatorKey: 'kg2_cvc',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which picture starts with sh?',
                choices: ['Ship 🚢', 'Cat 🐱', 'Ball ⚽'],
                answer: 'Ship 🚢',
                explanation: 'Ship starts with sh!'
              },
              {
                type: 'choice',
                prompt: 'Finish the easy sentence: "I see a red ___."',
                choices: ['apple 🍎', 'jump', 'run'],
                answer: 'apple 🍎',
                explanation: '"I see a red apple." makes a clear sentence!'
              }
            ]
          })
        ]
      }
    ]
  }
};
