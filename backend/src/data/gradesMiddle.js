import { makeSkill } from './curriculumHelpers.js';

/**
 * Pure Cambridge Primary English 0058 — Grades 4 to 6 (Upper Primary)
 */
export const GRADES_MIDDLE = {
  4: {
    grade: 4,
    code: 'G4',
    shortLabel: 'G4',
    label: 'Grade 4',
    stage: 'Cambridge Primary English 0058 • Stage 4',
    band: 'Junior Adventurers',
    cefr: 'A1+',
    emoji: '⛵',
    color: '#1a5e56',
    description: 'Complex sentences, conjunctions, prefixes & synonyms (Cambridge English 0058 Stage 4).',
    topics: [
      {
        id: 'g4-en-tA',
        subject: 'english',
        letter: 'A',
        title: 'Conjunctions & Multi-Clause Sentences',
        cambridgeStrand: 'Grammar & Sentence Structure (4Wg.05)',
        skills: [
          makeSkill({
            id: 'en4-a1',
            code: 'EN4.A1',
            grade: 4,
            topicId: 'g4-en-tA',
            subject: 'english',
            title: 'Join clauses with because, although & when',
            cambridgeCode: '4Wg.05',
            videoTitle: 'Linking Ideas Smoothly with Conjunctions',
            duration: 32,
            subtitleSteps: [
              { time: 0, text: 'Subordinating conjunctions join a main idea with an extra clause!' },
              { time: 11, text: 'Use "because" for reason, "when" for time, and "although" for contrast.' },
              { time: 22, text: 'Example: Although the wind blew hard, the boat sailed safely.' }
            ],
            checkpoint: {
              question: 'Pick the best link: "She carried an umbrella ___ clouds filled the sky."',
              choices: ['because', 'unless', 'or'],
              answer: 'because',
              explanation: '"because" shows the reason why she carried an umbrella!'
            },
            keywords: [
              { word: 'Conjunction', arabic: 'أداة ربط', def: 'A joining word such as because, although, when, or so.' },
              { word: 'Clause', arabic: 'جملة فرعية', def: 'A group of words containing a subject and a verb.' }
            ],
            example: {
              prompt: 'Pick the best conjunction for contrast: "___ it was early, the market felt lively."',
              visual: { kind: 'sentenceFocus', parts: ['Although', 'it was early, the market felt lively.'], highlightIndex: 0 },
              solutionSteps: ['Contrast early hour with lively crowd.', '"Although" connects contrasting ideas!'],
              answer: 'Although'
            },
            generatorKey: 'g4_conjunctions',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which word means the opposite of "happy" using a prefix?',
                choices: ['unhappy', 'happiness', 'happily'],
                answer: 'unhappy',
                explanation: 'Adding the prefix "un-" creates the opposite word unhappy.'
              },
              {
                type: 'choice',
                prompt: 'Which word is a vivid SYNONYM for "big"?',
                choices: ['enormous', 'tiny', 'quiet'],
                answer: 'enormous',
                explanation: '"enormous" means very large, matching big!'
              }
            ]
          })
        ]
      }
    ]
  },

  5: {
    grade: 5,
    code: 'G5',
    shortLabel: 'G5',
    label: 'Grade 5',
    stage: 'Cambridge Primary English 0058 • Stage 5',
    band: 'Junior Adventurers',
    cefr: 'A2',
    emoji: '🏰',
    color: '#1a5e56',
    description: 'Modal verbs, direct speech punctuation & similes/metaphors (0058 Stage 5).',
    topics: [
      {
        id: 'g5-en-tA',
        subject: 'english',
        letter: 'A',
        title: 'Figurative Language & Modal Verbs',
        cambridgeStrand: 'Style & Vocabulary (5Rv / 5Wg)',
        skills: [
          makeSkill({
            id: 'en5-a1',
            code: 'EN5.A1',
            grade: 5,
            topicId: 'g5-en-tA',
            subject: 'english',
            title: 'Similes, metaphors & modal verbs (must / might)',
            cambridgeCode: '5Rv.03 / 5Wg.04',
            videoTitle: 'Painting Pictures with Similes & Modals',
            duration: 34,
            subtitleSteps: [
              { time: 0, text: 'A simile compares using "like" or "as": brave as a lion!' },
              { time: 11, text: 'A metaphor calls one thing another directly: the stars were silver diamonds.' },
              { time: 22, text: 'Modal verbs like must, should, and might show certainty or advice.' }
            ],
            checkpoint: {
              question: 'Identify the METAPHOR:',
              choices: ['The calm sea was a shiny mirror.', 'The sea looked as flat as glass.', 'The sea is deep blue.'],
              answer: 'The calm sea was a shiny mirror.',
              explanation: 'A metaphor directly says one thing IS another without using like/as.'
            },
            keywords: [
              { word: 'Simile', arabic: 'تشبيه', def: 'Comparing two things using "like" or "as".' },
              { word: 'Metaphor', arabic: 'استعارة', def: 'Describing something as if it actually IS something else.' }
            ],
            example: {
              prompt: 'Spot the modal verb: "Students should read daily."',
              visual: { kind: 'sentenceFocus', parts: ['Students', 'should', 'read daily.'], highlightIndex: 1 },
              solutionSteps: ['"should" expresses helpful advice before the main verb "read".'],
              answer: 'should'
            },
            generatorKey: 'g5_modals_figurative',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which speech sentence is punctuated correctly?',
                choices: ['"Look at the harbour!" cried Tariq.', 'Look at the harbour! cried Tariq.', '"Look at the harbour"! cried Tariq'],
                answer: '"Look at the harbour!" cried Tariq.',
                explanation: 'Keep spoken words and end punctuation inside speech marks.'
              }
            ]
          })
        ]
      }
    ]
  },

  6: {
    grade: 6,
    code: 'G6',
    shortLabel: 'G6',
    label: 'Grade 6',
    stage: 'Cambridge Primary English 0058 • Stage 6 Checkpoint',
    band: 'Junior Adventurers',
    cefr: 'A2',
    emoji: '🧭',
    color: '#1a5e56',
    description: 'Active/Passive voice, relative clauses & persuasive Cambridge essays (0058 Stage 6).',
    topics: [
      {
        id: 'g6-en-tA',
        subject: 'english',
        letter: 'A',
        title: 'Passive Voice & Relative Clauses',
        cambridgeStrand: 'Grammar & Cohesion (6Wg.02 / 6Wc)',
        skills: [
          makeSkill({
            id: 'en6-a1',
            code: 'EN6.A1',
            grade: 6,
            topicId: 'g6-en-tA',
            subject: 'english',
            title: 'Convert active/passive voice & use who/which clauses',
            cambridgeCode: '6Wg.02',
            videoTitle: 'Mastering Active vs Passive Voice',
            duration: 34,
            subtitleSteps: [
              { time: 0, text: 'In Active voice, the subject acts: The artist painted a mural.' },
              { time: 11, text: 'In Passive voice, the object leads: A mural was painted by the artist.' },
              { time: 23, text: 'Relative pronouns who, which, and where add rich extra detail!' }
            ],
            checkpoint: {
              question: 'Which sentence is written in the PASSIVE voice?',
              choices: ['The golden trophy was lifted by the team.', 'The team lifted the golden trophy.', 'Lift the trophy carefully!'],
              answer: 'The golden trophy was lifted by the team.',
              explanation: 'Passive voice places the receiver first using "was lifted by".'
            },
            keywords: [
              { word: 'Passive Voice', arabic: 'المبني للمجهول', def: 'Subject receives the action (was written, were built).' },
              { word: 'Relative Clause', arabic: 'جملة موصولة', def: 'Adds detail starting with who, which, that, or where.' }
            ],
            example: {
              prompt: 'Pick the right relative pronoun: "The bridge ___ crosses the bay is historic."',
              visual: { kind: 'sentenceFocus', parts: ['The bridge', 'which', 'crosses the bay is historic.'], highlightIndex: 1 },
              solutionSteps: ['"bridge" is a thing, so use "which" (or "that").'],
              answer: 'which'
            },
            generatorKey: 'g6_clauses_passive',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which purpose does a persuasive letter mainly aim for?',
                choices: ['To convince the reader with clear reasons', 'To list random numbers', 'To repeat a single word'],
                answer: 'To convince the reader with clear reasons',
                explanation: 'Persuasive writing uses strong reasons and rhetorical techniques.'
              }
            ]
          })
        ]
      }
    ]
  }
};
