import { makeSkill } from './curriculumHelpers.js';

/**
 * Pure Cambridge Primary English 0058 — Grades 1 to 3 (Lower Primary)
 */
export const GRADES_LOWER = {
  1: {
    grade: 1,
    code: 'G1',
    shortLabel: 'G1',
    label: 'Grade 1',
    stage: 'Cambridge Primary English 0058 • Stage 1',
    band: 'Little Explorers',
    cefr: 'Pre-A1',
    emoji: '🐪',
    color: '#b8862b',
    description: 'Short vowels, nouns, capital letters & full stops (Cambridge English 0058 Stage 1).',
    topics: [
      {
        id: 'g1-en-tA',
        subject: 'english',
        letter: 'A',
        title: 'Short Vowels & Naming Words (Nouns)',
        cambridgeStrand: 'Phonics & Word Structure (1Rw / 1Wg)',
        skills: [
          makeSkill({
            id: 'en1-a1',
            code: 'EN1.A1',
            grade: 1,
            topicId: 'g1-en-tA',
            subject: 'english',
            title: 'Short vowels (a, e, i, o, u) & simple nouns',
            cambridgeCode: '1Rw.01 / 1Wg.01',
            videoTitle: 'Short Vowel Sounds & Naming Words',
            duration: 28,
            subtitleSteps: [
              { time: 0, text: 'Vowels a, e, i, o, u sit inside almost every word!' },
              { time: 10, text: 'Nouns are naming words for a person, place, or thing like book or cat.' },
              { time: 20, text: 'Always begin a sentence with a capital letter and end with a full stop.' }
            ],
            checkpoint: {
              question: 'Which word is a NOUN (a naming word)?',
              choices: ['Book 📖', 'Jump', 'Happy'],
              answer: 'Book 📖',
              explanation: 'A book is a thing, so book is a noun!'
            },
            keywords: [
              { word: 'Noun', arabic: 'اسم', def: 'A word that names a person, animal, place, or thing.' },
              { word: 'Vowel', arabic: 'حرف علة', def: 'The letters a, e, i, o, u.' }
            ],
            example: {
              prompt: 'Spot the noun in: "The red bus stops."',
              visual: { kind: 'sentenceFocus', parts: ['The red', 'bus', 'stops.'], highlightIndex: 1 },
              solutionSteps: ['"bus" names a vehicle.', 'So "bus" is the noun!'],
              answer: 'bus'
            },
            generatorKey: 'g1_sight_vowel',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which word has the short /i/ sound?',
                choices: ['fish 🐟', 'boat ⛵', 'cake 🍰'],
                answer: 'fish 🐟',
                explanation: 'Fish has the short /i/ vowel sound.'
              },
              {
                type: 'choice',
                prompt: 'Which sentence uses a capital letter and full stop correctly?',
                choices: ['The cat naps.', 'the cat naps', 'The cat naps?'],
                answer: 'The cat naps.',
                explanation: 'Begin with capital T and end a telling sentence with a full stop (.).'
              }
            ]
          })
        ]
      }
    ]
  },

  2: {
    grade: 2,
    code: 'G2',
    shortLabel: 'G2',
    label: 'Grade 2',
    stage: 'Cambridge Primary English 0058 • Stage 2',
    band: 'Little Explorers',
    cefr: 'Pre-A1+',
    emoji: '🌴',
    color: '#b8862b',
    description: 'Plurals (-s / -es), describing adjectives & joining sentences (Cambridge 0058 Stage 2).',
    topics: [
      {
        id: 'g2-en-tA',
        subject: 'english',
        letter: 'A',
        title: 'Plurals (-s / -es) & Adjectives',
        cambridgeStrand: 'Grammar & Vocabulary (2Wg / 2Wv)',
        skills: [
          makeSkill({
            id: 'en2-a1',
            code: 'EN2.A1',
            grade: 2,
            topicId: 'g2-en-tA',
            subject: 'english',
            title: 'Form plurals (-s, -es) and spot adjectives',
            cambridgeCode: '2Wg.03 / 2Wv.02',
            videoTitle: 'One or More? Plurals and Describing Words',
            duration: 30,
            subtitleSteps: [
              { time: 0, text: 'Add -s to most nouns: one book becomes two books!' },
              { time: 11, text: 'Words ending in s, x, ch, or sh add -es: one box becomes two boxes.' },
              { time: 21, text: 'Adjectives describe nouns, like tall tree or sunny sky.' }
            ],
            checkpoint: {
              question: 'What is the plural of "box"?',
              choices: ['boxes', 'boxs', 'boxies'],
              answer: 'boxes',
              explanation: 'Words ending in x take -es to form the plural: boxes!'
            },
            keywords: [
              { word: 'Plural', arabic: 'جمع', def: 'More than one person, animal, or thing.' },
              { word: 'Adjective', arabic: 'صفة', def: 'A describing word that tells more about a noun.' }
            ],
            example: {
              prompt: 'Find the adjective in: "Lina saw a bright lantern."',
              visual: { kind: 'sentenceFocus', parts: ['Lina saw a', 'bright', 'lantern.'], highlightIndex: 1 },
              solutionSteps: ['"bright" describes the lantern.', 'So "bright" is the adjective!'],
              answer: 'bright'
            },
            generatorKey: 'g2_plurals_verbs',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which word is an ADJECTIVE?',
                choices: ['sunny', 'school', 'walked'],
                answer: 'sunny',
                explanation: '"sunny" is an adjective describing weather or sky.'
              },
              {
                type: 'choice',
                prompt: 'Choose the right joining word: "Amir smiled ___ waved hello."',
                choices: ['and', 'under', 'book'],
                answer: 'and',
                explanation: '"and" joins two actions cleanly.'
              }
            ]
          })
        ]
      }
    ]
  },

  3: {
    grade: 3,
    code: 'G3',
    shortLabel: 'G3',
    label: 'Grade 3',
    stage: 'Cambridge Primary English 0058 • Stage 3',
    band: 'Junior Adventurers',
    cefr: 'A1',
    emoji: '🏮',
    color: '#1a5e56',
    description: 'Past & present verbs, punctuation marks (? ! ,) and story paragraphs (0058 Stage 3).',
    topics: [
      {
        id: 'g3-en-tA',
        subject: 'english',
        letter: 'A',
        title: 'Past Tense Verbs & Punctuation',
        cambridgeStrand: 'Grammar & Punctuation (3Wg.04 / 3Wp.01)',
        skills: [
          makeSkill({
            id: 'en3-a1',
            code: 'EN3.A1',
            grade: 3,
            topicId: 'g3-en-tA',
            subject: 'english',
            title: 'Regular (-ed) & irregular past tense verbs',
            cambridgeCode: '3Wg.04',
            videoTitle: 'Time Travel Verbs: Past & Present',
            duration: 32,
            subtitleSteps: [
              { time: 0, text: 'Verbs tell us WHEN an action happens: today or yesterday.' },
              { time: 11, text: 'Regular verbs add -ed for the past: play becomes played.' },
              { time: 22, text: 'Irregular verbs change completely: go becomes went, see becomes saw!' }
            ],
            checkpoint: {
              question: 'Complete: "Yesterday, Sami ___ to the library."',
              choices: ['went', 'goed', 'going'],
              answer: 'went',
              explanation: '"went" is the irregular past tense of go!'
            },
            keywords: [
              { word: 'Past Tense', arabic: 'الزمن الماضي', def: 'Verb form showing an action already happened.' },
              { word: 'Verb', arabic: 'فعل', def: 'An action or state word like run, read, or was.' }
            ],
            example: {
              prompt: 'Change "watch" to past tense:',
              visual: { kind: 'englishCard', badge: 'PAST VERB', word: 'watch + ed', emoji: '⏱️', hint: 'Regular verb' },
              solutionSteps: ['"watch" is a regular verb.', 'Add -ed: watched!'],
              answer: 'watched'
            },
            generatorKey: 'g3_past_punct',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which end mark fits an excited sentence: "What a tall sailboat___"',
                choices: ['!', '?', ','],
                answer: '!',
                explanation: 'Use an exclamation mark (!) for strong feeling or surprise.'
              },
              {
                type: 'choice',
                prompt: 'What is the past tense of "see"?',
                choices: ['saw', 'seed', 'sees'],
                answer: 'saw',
                explanation: '"saw" is the irregular past tense of see.'
              }
            ]
          })
        ]
      }
    ]
  }
};
