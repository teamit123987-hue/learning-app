import { makeSkill } from './curriculumHelpers.js';

/**
 * Cambridge Early Years Handbook 2026 & Phonics/Handwriting Framework
 * Encodes KG 1 (grade: -1, EY2 Ages 4-5) and KG 2 (grade: 0, EY3 Ages 5-6)
 */
export const GRADES_EARLY_YEARS = {
  [-1]: {
    grade: -1,
    code: 'KG1',
    shortLabel: 'KG1',
    label: 'KG 1',
    stage: 'Cambridge Early Years • EY2 (Ages 4–5)',
    band: 'Early Years (KG 1)',
    cefr: 'Pre-A1 Starters',
    emoji: '🧸',
    color: '#e67e22',
    description:
      'Play-based Cambridge Early Years discovery: Mia, Gemi & Rafi stories, SATPIN letter sounds, counting 1–10, shapes & creative play.',
    topics: [
      {
        id: 'kg1-cll',
        grade: -1,
        subject: 'early_years',
        letter: 'A',
        title: 'Communication, Language & Phonics (EY2)',
        cambridgeStrand: 'Cambridge Early Years • Communication & Phonics Step 1',
        skills: [
          makeSkill({
            id: 'kg1-a1',
            code: 'KG1-A.1',
            grade: -1,
            topicId: 'kg1-cll',
            title: 'Letter Sounds s, a, t, p with Gemi',
            cambridgeCode: 'EY2.CLL.1',
            videoTitle: 'Hear and match the sounds s, a, t, p',
            duration: 28,
            scene: 'dotGrid',
            subtitleSteps: [
              { time: 0, text: 'Hello KG 1! Meet Gemi the orangutan and Mia the butterfly!' },
              { time: 6, text: 'Listen carefully: s is for sun, a is for apple, t is for tiger, p is for panda.' },
              { time: 14, text: 'Quick check: Which picture starts with the letter sound /s/?' },
              { time: 21, text: 'Say the sound aloud cleanly and trace the letter in the air!' }
            ],
            checkpoint: {
              question: 'Which word starts with the sound /s/?',
              choices: ['Sun ☀️', 'Apple 🍎', 'Tiger 🐯'],
              answer: 'Sun ☀️',
              explanation: 'Sun starts with /s/ (sss-un)!'
            },
            keywords: [
              { word: 'Phoneme', arabic: 'صوت الحرف', def: 'The single sound a letter makes, like /s/ in sun.' },
              { word: 'Rhyme', arabic: 'قافية', def: 'Words that end with the same sound, like cat and hat.' }
            ],
            example: {
              question: 'Which picture begins with the /a/ sound?',
              solutionSteps: [
                'Say each word slowly: Apple (a-pple), Ball (b-all).',
                'Hear the /a/ sound at the beginning of Apple!',
                'Answer: Apple 🍎'
              ]
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which word begins with the sound /s/?',
                choices: ['Star ⭐', 'Ball ⚽', 'Cup 🥤'],
                answer: 'Star ⭐',
                explanation: 'Star starts with the letter sound /s/!'
              },
              {
                type: 'choice',
                prompt: 'Which word rhymes with CAT?',
                choices: ['Hat 🎩', 'Dog 🐶', 'Fish 🐟'],
                answer: 'Hat 🎩',
                explanation: 'Cat and Hat both end in -at!'
              },
              {
                type: 'choice',
                prompt: 'Which picture starts with /t/?',
                choices: ['Tiger 🐯', 'Ant 🐜', 'Sun ☀️'],
                answer: 'Tiger 🐯',
                explanation: 'Tiger begins with the /t/ sound.'
              }
            ]
          }),
          makeSkill({
            id: 'kg1-a2',
            code: 'KG1-A.2',
            grade: -1,
            topicId: 'kg1-cll',
            title: 'Listening & Understanding Stories',
            cambridgeCode: 'EY2.CLL.2',
            videoTitle: 'Rafi & Kiho: Following story clues together',
            duration: 28,
            scene: 'additionBlocks',
            subtitleSteps: [
              { time: 0, text: 'Cambridge Early Years helps us listen, imagine, and talk about stories!' },
              { time: 8, text: 'Follow: Discover, Decide, Do as Rafi explores the garden.' },
              { time: 15, text: 'Pause question: What do green plants need in the garden?' },
              { time: 22, text: 'Great listening earns your Early Years badge!' }
            ],
            checkpoint: {
              question: 'Which friend in Cambridge Early Years is a butterfly?',
              choices: ['Mia 🦋', 'Gemi 🦧', 'Rafi 🐆'],
              answer: 'Mia 🦋',
              explanation: 'Mia is our curious butterfly who loves phonics and stories!'
            },
            keywords: [
              { word: 'Listen', arabic: 'يستمع', def: 'Pay close attention with your ears during story time.' },
              { word: 'Character', arabic: 'شخصية القصة', def: 'A person or animal inside a story.' }
            ],
            example: {
              question: 'If it starts raining outside, what should Rafi wear?',
              solutionSteps: [
                'Think about keeping dry in rain.',
                'A raincoat or umbrella keeps rain off!',
                'Answer: Umbrella ☂️'
              ]
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which Early Years character is a colourful chameleon who changes colour?',
                choices: ['Kiho 🦎', 'Gemi 🦧', 'Mia 🦋'],
                answer: 'Kiho 🦎',
                explanation: 'Kiho the chameleon explores colours and shapes!'
              },
              {
                type: 'choice',
                prompt: 'Which animal lives in the ocean and swims with fins?',
                choices: ['Fish 🐟', 'Bird 🐦', 'Camel 🐪'],
                answer: 'Fish 🐟',
                explanation: 'Fish live in water and breathe through gills.'
              }
            ]
          })
        ]
      },
      {
        id: 'kg1-mat',
        grade: -1,
        subject: 'math',
        letter: 'B',
        title: 'Early Years Mathematics & Shapes (EY2)',
        cambridgeStrand: 'Cambridge Early Years • Mathematics & Creative Expression',
        skills: [
          makeSkill({
            id: 'kg1-b1',
            code: 'KG1-B.1',
            grade: -1,
            topicId: 'kg1-mat',
            title: 'Count playful objects from 1 to 10',
            cambridgeCode: 'EY2.M.01',
            videoTitle: 'One-by-one finger counting with stars & fruit',
            duration: 28,
            scene: 'dotGrid',
            generatorKey: 'count_to_20',
            subtitleSteps: [
              { time: 0, text: 'Point to each object slowly and say one number word for each one.' },
              { time: 8, text: '1, 2, 3, 4, 5! The last number you say tells how many there are.' },
              { time: 15, text: 'Quick Check: Count the golden stars on the board!' },
              { time: 22, text: 'Awesome counting! Try practicing up to 10 now!' }
            ],
            checkpoint: {
              question: 'How many stars? ⭐⭐⭐',
              choices: ['2', '3', '4'],
              answer: '3',
              explanation: 'Point and count: 1, 2, 3 stars!'
            },
            keywords: [
              { word: 'Count', arabic: 'يَعُدّ', def: 'Say one number for every object you touch.' },
              { word: 'More / Fewer', arabic: 'أكثر / أقل', def: 'Compare two groups to see which is bigger.' }
            ],
            example: {
              question: 'Count the apples: 🍎🍎🍎🍎',
              solutionSteps: ['Point from left to right: 1, 2, 3, 4.', 'The last number is 4.'],
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Count the butterflies: 🦋🦋🦋🦋🦋',
                visual: { kind: 'dotGrid', count: 5, emoji: '🦋' },
                choices: ['4', '5', '6'],
                answer: '5',
                explanation: '1, 2, 3, 4, 5 butterflies!'
              },
              {
                type: 'choice',
                prompt: 'Count the stars: ⭐⭐⭐⭐⭐⭐⭐',
                visual: { kind: 'dotGrid', count: 7, emoji: '⭐' },
                choices: ['6', '7', '8'],
                answer: '7',
                explanation: 'There are 7 golden stars!'
              }
            ]
          }),
          makeSkill({
            id: 'kg1-b2',
            code: 'KG1-B.2',
            grade: -1,
            topicId: 'kg1-mat',
            title: 'Circles, Triangles, Squares & Patterns',
            cambridgeCode: 'EY2.M.02',
            videoTitle: 'Spotting shapes & ABAB patterns everywhere',
            duration: 28,
            scene: 'additionBlocks',
            subtitleSteps: [
              { time: 0, text: 'Look around your classroom — shapes are everywhere!' },
              { time: 7, text: 'A circle is round like the sun. A triangle has 3 straight sides.' },
              { time: 15, text: 'Patterns repeat in order: Red, Blue, Red, Blue... what comes next?' },
              { time: 22, text: 'Shapes and colours also help us create in Art & Design!' }
            ],
            checkpoint: {
              question: 'What comes next in the pattern: 🔴 🔵 🔴 🔵 🔴 __?',
              choices: ['🔴 Red', '🔵 Blue', '🟡 Yellow'],
              answer: '🔵 Blue',
              explanation: 'Red and Blue take turns, so after Red comes Blue!'
            },
            keywords: [
              { word: 'Pattern', arabic: 'نمط متكرر', def: 'Shapes or colours that repeat in a rule.' },
              { word: 'Circle', arabic: 'دائرة', def: 'A completely round flat shape with no corners.' }
            ],
            example: {
              question: 'Which shape has 3 sides and 3 corners?',
              solutionSteps: ['Count the sides: 1, 2, 3.', 'A triangle has 3 sides!']
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which shape is round with 0 corners like a wheel?',
                choices: ['Circle ⚪', 'Square 🟦', 'Triangle 🔺'],
                answer: 'Circle ⚪',
                explanation: 'A circle is curved all the way around with zero corners.'
              },
              {
                type: 'choice',
                prompt: 'Complete the pattern: ⭐ 🌙 ⭐ 🌙 ⭐ __',
                choices: ['⭐ Star', '🌙 Moon', '☀️ Sun'],
                answer: '🌙 Moon',
                explanation: 'Star, Moon repeats cleanly!'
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
    stage: 'Cambridge Early Years • EY3 (Ages 5–6)',
    band: 'Early Years (KG 2)',
    cefr: 'A1 Foundation',
    emoji: '🦋',
    color: '#0d9488',
    description:
      'Bridging to Cambridge Primary: Phonics digraphs (sh, ch, th), adding & subtracting up to 20, telling hour time & Check Together.',
    topics: [
      {
        id: 'kg2-mat',
        grade: 0,
        subject: 'math',
        letter: 'A',
        title: 'Numbers to 20, Adding & Taking Away (EY3)',
        cambridgeStrand: 'Cambridge Early Years • Mathematics Bridging to Primary',
        skills: [
          makeSkill({
            id: 'kg2-a1',
            code: 'KG2-A.1',
            grade: 0,
            topicId: 'kg2-mat',
            title: 'Count & order numbers up to 20',
            cambridgeCode: 'EY3.M.01',
            videoTitle: 'Counting tens & extras up to 20',
            duration: 30,
            scene: 'numberLine',
            generatorKey: 'count_to_20',
            subtitleSteps: [
              { time: 0, text: 'In KG 2, we count confidently all the way to 20!' },
              { time: 8, text: 'Group 10 together first, then count on: 11, 12, 13...' },
              { time: 15, text: 'Check Together quiz: Which number comes right after 14?' },
              { time: 23, text: 'You are ready for Grade 1 Cambridge Primary Mathematics!' }
            ],
            checkpoint: {
              question: 'Which number comes right after 14?',
              choices: ['13', '15', '16'],
              answer: '15',
              explanation: 'Counting on one more from 14 gives 15!'
            },
            keywords: [
              { word: 'After / Next', arabic: 'العدد التالي', def: 'Add 1 to find the next number on the track.' },
              { word: 'Ten Frame', arabic: 'إطار العشرة', def: 'A 2×5 grid that helps us see 10 clearly.' }
            ],
            example: {
              question: 'Count 10 apples + 3 more apples.',
              solutionSteps: ['Start at 10.', 'Count on 3: 11, 12, 13!']
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which number is GREATER: 16 or 12?',
                choices: ['16', '12', 'They are equal'],
                answer: '16',
                explanation: '16 is further right on the number line than 12.'
              },
              {
                type: 'choice',
                prompt: 'Count the stars: 10 + 4 more = ?',
                visual: { kind: 'additionBlocks', a: 10, b: 4 },
                choices: ['13', '14', '15'],
                answer: '14',
                explanation: 'One ten and 4 ones makes 14!'
              }
            ]
          }),
          makeSkill({
            id: 'kg2-a2',
            code: 'KG2-A.2',
            grade: 0,
            topicId: 'kg2-mat',
            title: 'Adding groups & taking away within 10',
            cambridgeCode: 'EY3.M.02',
            videoTitle: 'Putting sets together & counting what is left',
            duration: 30,
            scene: 'additionBlocks',
            generatorKey: 'add_within_20',
            subtitleSteps: [
              { time: 0, text: 'Adding means putting two groups together to find the total.' },
              { time: 8, text: 'If Rafi has 4 dates and finds 3 more, 4 + 3 = 7!' },
              { time: 15, text: 'Solve the checkpoint: What is 5 + 3?' },
              { time: 23, text: 'Try the Practice Arena to reach SmartScore 80+!' }
            ],
            checkpoint: {
              question: '5 apples + 3 apples = ?',
              choices: ['7', '8', '9'],
              answer: '8',
              explanation: 'Start at 5 and count on 3: 6, 7, 8!'
            },
            keywords: [
              { word: 'Add (+)', arabic: 'جمع', def: 'Combine groups to make a bigger total.' },
              { word: 'Subtract (−)', arabic: 'طرح', def: 'Take away some to find how many remain.' }
            ],
            example: {
              question: '6 − 2 = ?',
              solutionSteps: ['Hold up 6 fingers.', 'Put 2 fingers down.', '4 fingers are left!']
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'What is 4 + 5?',
                visual: { kind: 'additionBlocks', a: 4, b: 5 },
                choices: ['8', '9', '10'],
                answer: '9',
                explanation: '4 + 5 = 9.'
              },
              {
                type: 'choice',
                prompt: 'You have 8 grapes and eat 3. How many are left?',
                visual: { kind: 'numberLineJump', start: 8, jump: -3, min: 0, max: 12 },
                choices: ['4', '5', '6'],
                answer: '5',
                explanation: '8 − 3 = 5.'
              }
            ]
          })
        ]
      },
      {
        id: 'kg2-phonics',
        grade: 0,
        subject: 'early_years',
        letter: 'B',
        title: 'Phonics Digraphs, Shapes & Measure (EY3)',
        cambridgeStrand: 'Cambridge Phonics Step 2 & Understanding the World',
        skills: [
          makeSkill({
            id: 'kg2-b1',
            code: 'KG2-B.1',
            grade: 0,
            topicId: 'kg2-phonics',
            title: 'Blend digraphs sh, ch, th & CVC words',
            cambridgeCode: 'EY3.CLL.1',
            videoTitle: 'Two letters making one sound: sh, ch, th',
            duration: 30,
            scene: 'additionBlocks',
            subtitleSteps: [
              { time: 0, text: 'In KG 2, two letters team up to make ONE sound — called a digraph!' },
              { time: 8, text: 'sh in ship 🚢, ch in chair 🪑, th in thumb 👍!' },
              { time: 16, text: 'Quick Check: Which digraph starts the word SHIP?' },
              { time: 24, text: 'Blend sounds together to read short words like cat, sun, fish!' }
            ],
            checkpoint: {
              question: 'Which two letters make the opening sound in SHIP 🚢?',
              choices: ['sh', 'ch', 'th'],
              answer: 'sh',
              explanation: 's + h team up to say /sh/ as in ship!'
            },
            keywords: [
              { word: 'Digraph', arabic: 'حرفان لصوت واحد', def: 'Two letters together making one sound, like sh or ch.' },
              { word: 'Blend', arabic: 'دمج الأصوات', def: 'Push letter sounds smoothly together to read a word.' }
            ],
            example: {
              question: 'Blend the sounds: /f/ - /i/ - /sh/',
              solutionSteps: ['Say /f/, then /i/, then /sh/.', 'Smoothly: f-i-sh -> FISH 🐟!']
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which digraph starts the word CHEESE 🧀?',
                choices: ['ch', 'sh', 'th'],
                answer: 'ch',
                explanation: 'Cheese starts with the /ch/ digraph.'
              },
              {
                type: 'choice',
                prompt: 'Which word is made by blending /s/ + /u/ + /n/?',
                choices: ['sun ☀️', 'sit', 'bag'],
                answer: 'sun ☀️',
                explanation: '/s/-/u/-/n/ blends to say sun!'
              }
            ]
          }),
          makeSkill({
            id: 'kg2-b2',
            code: 'KG2-B.2',
            grade: 0,
            topicId: 'kg2-phonics',
            title: '2D vs 3D Shapes & Living Things',
            cambridgeCode: 'EY3.UTW.1',
            videoTitle: 'Flat shapes, solid cubes & what plants need',
            duration: 28,
            scene: 'dotGrid',
            subtitleSteps: [
              { time: 0, text: 'Let us explore shapes AND living things around us!' },
              { time: 7, text: 'A cube is a 3D solid box with 6 square faces.' },
              { time: 15, text: 'Plants are alive — they need sunlight and water to grow!' },
              { time: 22, text: 'Discover, Decide, Do! You are ready for Grade 1!' }
            ],
            checkpoint: {
              question: 'Which object is a 3D solid sphere?',
              choices: ['Football ⚽', 'Flat paper ⬜', 'Triangle ruler 📐'],
              answer: 'Football ⚽',
              explanation: 'A football is round in all directions — it is a 3D sphere!'
            },
            keywords: [
              { word: '3D Shape', arabic: 'شكل ثلاثي الأبعاد', def: 'A solid shape you can hold, like a cube or sphere.' },
              { word: 'Living Thing', arabic: 'كائن حي', def: 'Grows, needs water and food/sunlight (plants and animals).' }
            ],
            example: {
              question: 'What happens if a bean seed gets soil, water and sunlight?',
              solutionSteps: ['Seeds sprout roots downward.', 'A green shoot grows up toward the sun!']
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which of these is a LIVING thing that grows?',
                choices: ['Palm Tree 🌴', 'Plastic Toy 🧸', 'Glass Cup 🥛'],
                answer: 'Palm Tree 🌴',
                explanation: 'Trees grow and make food from sunlight and water.'
              },
              {
                type: 'choice',
                prompt: 'How many sides does a rectangle have?',
                choices: ['3', '4', '5'],
                answer: '4',
                explanation: 'A rectangle has 4 straight sides and 4 square corners.'
              }
            ]
          })
        ]
      }
    ]
  }
};
