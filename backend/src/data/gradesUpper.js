import { makeSkill } from './curriculumHelpers.js';

/**
 * Pure Cambridge Lower Secondary English 0861 — Grades 7 to 9 (Stages 7–9)
 */
export const GRADES_UPPER = {
  7: {
    grade: 7,
    code: 'G7',
    shortLabel: 'G7',
    label: 'Grade 7',
    stage: 'Cambridge Lower Secondary English 0861 • Stage 7',
    band: 'Young Scholars',
    cefr: 'A2+',
    emoji: '📖',
    color: '#132645',
    description: 'Formal connectives, semicolons, implicit meaning & writer effects (0861 Stage 7).',
    topics: [
      {
        id: 'g7-en-tA',
        subject: 'english',
        letter: 'A',
        title: 'Formal Connectives & Writer’s Craft',
        cambridgeStrand: 'Reading & Structure (7Rv / 7Wg / 7Wc)',
        skills: [
          makeSkill({
            id: 'en7-a1',
            code: 'EN7.A1',
            grade: 7,
            topicId: 'g7-en-tA',
            subject: 'english',
            title: 'Formal linking adverbs & semicolon punctuation',
            cambridgeCode: '7Wg.01 / 7Ws.03',
            videoTitle: 'Writing with Precision: Semicolons & Connectives',
            duration: 34,
            subtitleSteps: [
              { time: 0, text: 'Lower Secondary essays shine when clauses link formally: however, consequently, moreover.' },
              { time: 12, text: 'A semicolon (;) joins two closely related complete sentences!' },
              { time: 24, text: 'Notice how implicit clues show feelings without stating them directly.' }
            ],
            checkpoint: {
              question: 'Which mark can replace "and" to join two closely related independent clauses?',
              choices: ['Semicolon (;)', 'Question mark (?)', 'Apostrophe (\')'],
              answer: 'Semicolon (;)',
              explanation: 'A semicolon smoothly links two related independent clauses!'
            },
            keywords: [
              { word: 'Consequently', arabic: 'ونتيجةً لذلك', def: 'Formal adverb meaning "as a result".' },
              { word: 'Inference', arabic: 'الاستنتاج', def: 'Reading between the lines from clues in the text.' }
            ],
            example: {
              prompt: 'Spot the formal connective showing addition:',
              visual: { kind: 'englishCard', badge: 'CONNECTIVE', word: 'Moreover', emoji: '🔗', hint: 'Adds another supporting point' },
              solutionSteps: ['"Moreover" adds a further strong point to an argument.'],
              answer: 'Moreover'
            },
            generatorKey: 'g7_rhetoric_connectives',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which word signals an opposite contrast formally?',
                choices: ['Nevertheless', 'Therefore', 'Similarly'],
                answer: 'Nevertheless',
                explanation: '"Nevertheless" contrasts a previous idea formally.'
              }
            ]
          })
        ]
      }
    ]
  },

  8: {
    grade: 8,
    code: 'G8',
    shortLabel: 'G8',
    label: 'Grade 8',
    stage: 'Cambridge Lower Secondary English 0861 • Stage 8',
    band: 'Young Scholars',
    cefr: 'B1-',
    emoji: '⚖️',
    color: '#132645',
    description: 'Rhetorical devices, tone shifts, counter-arguments & essays (0861 Stage 8).',
    topics: [
      {
        id: 'g8-en-tA',
        subject: 'english',
        letter: 'A',
        title: 'Rhetoric, Tone Shifts & Argumentative Writing',
        cambridgeStrand: 'Rhetoric & Analysis (8Ri / 8Wc)',
        skills: [
          makeSkill({
            id: 'en8-a1',
            code: 'EN8.A1',
            grade: 8,
            topicId: 'g8-en-tA',
            subject: 'english',
            title: 'Analyse persuasive rhetoric, tone & counter-arguments',
            cambridgeCode: '8Ri.04 / 8Wc.05',
            videoTitle: 'Persuasive Rhetoric: Ethos, Pathos & Counter-Points',
            duration: 36,
            subtitleSteps: [
              { time: 0, text: 'Strong speakers weave rhetorical questions, rule of three, and vivid imagery!' },
              { time: 12, text: 'Acknowledging a counter-argument then refuting it builds instant credibility.' },
              { time: 24, text: 'Watch how tone can shift from worried to hopeful across a passage.' }
            ],
            checkpoint: {
              question: 'What is a "counter-argument" inside a persuasive essay?',
              choices: [
                'Addressing the opposing viewpoint fairly before answering it',
                'Repeating the title ten times',
                'Writing without any punctuation'
              ],
              answer: 'Addressing the opposing viewpoint fairly before answering it',
              explanation: 'Evaluating and refuting an opposing view strengthens persuasion.'
            },
            keywords: [
              { word: 'Rhetorical Question', arabic: 'سؤال بلاغي', def: 'Question asked for dramatic effect rather than a literal reply.' },
              { word: 'Tone', arabic: 'نبرة النص', def: 'The writer’s attitude or mood conveyed through word choices.' }
            ],
            example: {
              prompt: 'Spot the "Rule of Three":',
              visual: { kind: 'englishCard', badge: 'RHETORIC 0861', word: 'Clear, Brave, True', emoji: '⚖️', hint: 'Three parallel powerful words' },
              solutionSteps: ['Grouping three balanced words boosts rhythm and memory.'],
              answer: 'Clear, Brave, True'
            },
            generatorKey: 'g8_9_exam_analysis',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which tone best describes an article urging urgent protection of coral reefs?',
                choices: ['Passionate and urgent', 'Indifferent and bored', 'Playfully nonsensical'],
                answer: 'Passionate and urgent',
                explanation: 'Action-focused language creates an urgent, passionate tone.'
              }
            ]
          })
        ]
      }
    ]
  },

  9: {
    grade: 9,
    code: 'G9',
    shortLabel: 'G9',
    label: 'Grade 9',
    stage: 'Cambridge Lower Secondary English 0861 • Stage 9 Checkpoint',
    band: 'Young Scholars',
    cefr: 'B1',
    emoji: '🎓',
    color: '#132645',
    description: 'Checkpoint synthesis, concise summaries, literary analysis & formal register (0861 Stage 9).',
    topics: [
      {
        id: 'g9-en-tA',
        subject: 'english',
        letter: 'A',
        title: 'Checkpoint Synthesis & Literary Evaluation',
        cambridgeStrand: 'Summary, Synthesis & Exam Prep (9Rs / 9Wc)',
        skills: [
          makeSkill({
            id: 'en9-a1',
            code: 'EN9.A1',
            grade: 9,
            topicId: 'g9-en-tA',
            subject: 'english',
            title: 'Distil key points for summaries & evaluate language choices',
            cambridgeCode: '9Rs.02 / 9Rv.04',
            videoTitle: 'Cambridge Checkpoint: Summary & Critical Evaluation',
            duration: 36,
            subtitleSteps: [
              { time: 0, text: 'Great Checkpoint summaries select core facts concisely in your own words!' },
              { time: 12, text: 'Leave out extra anecdotes and long quotes when summarising.' },
              { time: 24, text: 'Analyse WHY an author chose specific verbs or imagery to shape mood.' }
            ],
            checkpoint: {
              question: 'When writing a Cambridge 0861 summary, what should you avoid?',
              choices: ['Unnecessary anecdotes and personal opinions', 'Concise topic grouping', 'Your own paraphrased wording'],
              answer: 'Unnecessary anecdotes and personal opinions',
              explanation: 'Summaries stick objectively to main factual points concisely.'
            },
            keywords: [
              { word: 'Paraphrase', arabic: 'إعادة صياغة', def: 'Expressing an idea clearly in your own concise words.' },
              { word: 'Evaluate', arabic: 'تقييم نقدي', def: 'Judging how effectively a writer’s choices create impact.' }
            ],
            example: {
              prompt: 'Pick the most concise formal register equivalent of "a whole bunch of folks":',
              visual: { kind: 'englishCard', badge: 'FORMAL REGISTER', word: 'Numerous citizens', emoji: '🎓', hint: 'Academic Checkpoint style' },
              solutionSteps: ['Replace slang "bunch of folks" with formal "numerous citizens".'],
              answer: 'Numerous citizens'
            },
            generatorKey: 'g8_9_exam_analysis',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which phrase shows Formal Academic Register?',
                choices: ['Evidence demonstrates significant progress.', 'Loads of awesome stuff happened!', 'It was totally epic, right?'],
                answer: 'Evidence demonstrates significant progress.',
                explanation: 'Formal writing uses objective, precise vocabulary rather than slang.'
              }
            ]
          })
        ]
      }
    ]
  }
};
