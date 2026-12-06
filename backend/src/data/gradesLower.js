import { makeSkill } from './curriculumHelpers.js';

export const GRADES_LOWER = {
  1: {
    grade: 1,
    label: 'Grade 1',
    stage: 'Cambridge Primary • Stage 1',
    band: 'Little Explorers',
    cefr: 'Stage 1 Foundation',
    emoji: '🌱',
    color: '#b8862b',
    description: 'Numbers to 20, early addition & subtraction, 2D/3D shapes, and simple measurement.',
    topics: [
      {
        id: 'g1-tA',
        letter: 'A',
        title: 'Numbers & Counting to 20',
        cambridgeStrand: 'Number (1Nc)',
        skills: [
          makeSkill({
            id: 'cm1-a1',
            code: 'CM1.A1',
            grade: 1,
            topicId: 'g1-tA',
            title: 'Count & represent numbers to 20',
            cambridgeCode: '1Nc.01',
            videoTitle: 'Counting Apples & Ten Frames to 20',
            duration: 28,
            scene: 'tenFrame',
            subtitleSteps: [
              { time: 0, text: 'Hello explorer! Let us count bright objects up to 20 together.', keywords: [{ word: 'count', hint: 'يعد', def: 'Say numbers in order to find how many' }] },
              { time: 10, text: 'A ten-frame holds 10 counters neatly in two rows of 5.', keywords: [{ word: 'ten-frame', hint: 'إطار العشرة', def: 'A grid with 10 boxes for fast counting' }] },
              { time: 18, text: '10 counters plus 4 more counters makes 14 in total!', keywords: [{ word: 'total', hint: 'المجموع', def: 'The whole amount altogether' }] }
            ],
            checkpoint: {
              question: 'One full ten-frame has 10 stars. If we add 3 more stars, how many stars do we have?',
              choices: ['12', '13', '15'],
              answer: '13',
              explanation: '10 + 3 = 13 stars!'
            },
            keywords: [
              { word: 'Ten-Frame', arabic: 'إطار العشرة', def: 'A 2×5 grid that makes counting to 10 super fast!' },
              { word: 'Count On', arabic: 'العد التصاعدي', def: 'Start at the bigger number and count forward.' },
              { word: 'Compare', arabic: 'يقارن', def: 'Check which group has more or fewer objects.' }
            ],
            example: {
              prompt: 'How many stars are shown in the picture?',
              visual: { kind: 'dotGrid', count: 7, emoji: '⭐' },
              solutionSteps: [
                'Touch and count each star from left to right: 1, 2, 3, 4, 5, 6, 7.',
                'The last number we say is 7, so there are 7 stars!'
              ],
              answer: '7'
            },
            generatorKey: 'count_to_20',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Pick every box that shows the number 8.',
                visual: { kind: 'dotGrid', count: 8, emoji: '🍎' },
                choices: ['6', '8', '9', '10'],
                answer: '8',
                explanation: 'Counting the apples gives 5 in the top row and 3 in the next: 5 + 3 = 8.'
              },
              {
                type: 'choice',
                prompt: 'Which number comes right AFTER 14?',
                visual: { kind: 'numberLineJump', start: 14, jump: 1, min: 10, max: 20 },
                choices: ['13', '15', '16', '12'],
                answer: '15',
                explanation: 'Counting forward by 1 from 14 lands on 15.'
              },
              {
                type: 'choice',
                prompt: 'How many stars fill one complete ten-frame plus 2 extra?',
                visual: { kind: 'dotGrid', count: 12, emoji: '⭐' },
                choices: ['10', '11', '12', '14'],
                answer: '12',
                explanation: '10 in the full frame + 2 extra = 12.'
              }
            ]
          }),
          makeSkill({
            id: 'cm1-a2',
            code: 'CM1.A2',
            grade: 1,
            topicId: 'g1-tA',
            title: 'Compare groups: more, fewer, or equal',
            cambridgeCode: '1Np.02',
            videoTitle: 'Comparing Groups with Crocodile Mouths',
            duration: 26,
            scene: 'compareGroups',
            subtitleSteps: [
              { time: 0, text: 'Let us compare two groups of marbles side by side.', keywords: [{ word: 'compare', hint: 'يقارن', def: 'See which number is bigger or smaller' }] },
              { time: 13, text: 'The hungry alligator mouth always opens toward the larger number!', keywords: [{ word: 'greater', hint: 'أكبر', def: 'Bigger in value or amount' }] }
            ],
            checkpoint: {
              question: 'Which number is greater: 14 or 9?',
              choices: ['9', '14', 'They are equal'],
              answer: '14',
              explanation: '14 has 1 ten and 4 ones, while 9 has no tens — so 14 > 9.'
            },
            keywords: [
              { word: 'Greater Than (>)', arabic: 'أكبر من', def: 'Shows the number on the left is larger.' },
              { word: 'Fewer', arabic: 'أقل', def: 'A smaller count of objects.' }
            ],
            example: {
              prompt: 'Compare 11 and 8 using >, <, or =.',
              visual: { kind: 'additionBlocks', a: 11, b: 8 },
              solutionSteps: [
                '11 is further right on the number line than 8.',
                'So 11 is greater than 8: 11 > 8.'
              ],
              answer: '>'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which symbol makes this true?  12  ___  7',
                visual: { kind: 'numberLineJump', start: 7, jump: 5, min: 0, max: 20 },
                choices: ['>', '<', '='],
                answer: '>',
                explanation: '12 is larger than 7, so 12 > 7.'
              },
              {
                type: 'choice',
                prompt: 'Which group has FEWER stars: 6 stars or 11 stars?',
                visual: { kind: 'dotGrid', count: 6, emoji: '⭐' },
                choices: ['6 stars', '11 stars', 'Equal'],
                answer: '6 stars',
                explanation: '6 is less than 11, so 6 stars is fewer.'
              },
              {
                type: 'choice',
                prompt: 'Which symbol fits?  9  ___  15',
                visual: { kind: 'numberLineJump', start: 9, jump: 6, min: 0, max: 20 },
                choices: ['<', '>', '='],
                answer: '<',
                explanation: '9 is smaller than 15, so 9 < 15.'
              }
            ]
          })
        ]
      },
      {
        id: 'g1-tB',
        letter: 'B',
        title: 'Addition & Subtraction to 20',
        cambridgeStrand: 'Calculation (1Ni)',
        skills: [
          makeSkill({
            id: 'cm1-b1',
            code: 'CM1.B1',
            grade: 1,
            topicId: 'g1-tB',
            title: 'Add numbers with cubes & number lines',
            cambridgeCode: '1Ni.01',
            videoTitle: 'Adding Cubes Together up to 20',
            duration: 30,
            scene: 'additionBlocks',
            subtitleSteps: [
              { time: 0, text: 'Addition means putting two groups together to find the sum!', keywords: [{ word: 'sum', hint: 'المجموع', def: 'The result when we add numbers' }] },
              { time: 15, text: 'Put 6 blue cubes and 5 gold cubes together: 6 + 5 = 11.', keywords: [{ word: 'plus', hint: 'زائد', def: 'The + symbol for adding' }] }
            ],
            checkpoint: {
              question: 'If you have 7 red cubes and add 4 green cubes, how many cubes altogether?',
              choices: ['10', '11', '12'],
              answer: '11',
              explanation: '7 + 4 = 11 cubes!'
            },
            keywords: [
              { word: 'Add (+)', arabic: 'جمع', def: 'Combine amounts to make a bigger total.' },
              { word: 'Number Bond', arabic: 'أزواج الأعداد', def: 'Two parts that add up to a whole.' }
            ],
            example: {
              prompt: 'Find 5 + 4.',
              visual: { kind: 'additionBlocks', a: 5, b: 4 },
              solutionSteps: [
                'Count 5 blue blocks, then count on 4 gold blocks: 6, 7, 8, 9.',
                'So 5 + 4 = 9.'
              ],
              answer: '9'
            },
            generatorKey: 'add_within_20',
            questionBank: [
              {
                type: 'choice',
                prompt: 'What is 6 + 4?',
                visual: { kind: 'additionBlocks', a: 6, b: 4 },
                choices: ['9', '10', '11', '12'],
                answer: '10',
                explanation: '6 and 4 make a friendly number bond to 10!'
              },
              {
                type: 'choice',
                prompt: 'Sara has 8 stickers and gets 5 more. How many stickers now?',
                visual: { kind: 'additionBlocks', a: 8, b: 5 },
                choices: ['12', '13', '14', '15'],
                answer: '13',
                explanation: '8 + 2 = 10, plus 3 more = 13.'
              }
            ]
          }),
          makeSkill({
            id: 'cm1-b2',
            code: 'CM1.B2',
            grade: 1,
            topicId: 'g1-tB',
            title: 'Subtract within 20 by counting back',
            cambridgeCode: '1Ni.02',
            videoTitle: 'Frog Jumps Back on the Number Line',
            duration: 28,
            scene: 'numberLine',
            subtitleSteps: [
              { time: 0, text: 'Subtraction means taking away or hopping backward on a number line.', keywords: [{ word: 'subtract', hint: 'طرح', def: 'Take away part of a group' }] },
              { time: 14, text: 'Start at 12 and hop back 4 times: 11, 10, 9, 8!', keywords: [{ word: 'difference', hint: 'الفرق', def: 'What is left after subtracting' }] }
            ],
            checkpoint: {
              question: 'Start at 10 and jump back 3 spaces. Where do you land?',
              choices: ['6', '7', '8'],
              answer: '7',
              explanation: '10 − 3 = 7!'
            },
            keywords: [
              { word: 'Minus (−)', arabic: 'ناقص', def: 'Symbol meaning take away.' },
              { word: 'Count Back', arabic: 'العد التنازلي', def: 'Hop left on a number line.' }
            ],
            example: {
              prompt: 'Calculate 11 − 3.',
              visual: { kind: 'numberLineJump', start: 11, jump: -3, min: 0, max: 15 },
              solutionSteps: [
                'Start at 11 on the number line.',
                'Jump left 3 steps: 10, 9, 8. The answer is 8!'
              ],
              answer: '8'
            },
            generatorKey: 'sub_within_20',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Solve: 14 − 5 = ?',
                visual: { kind: 'numberLineJump', start: 14, jump: -5, min: 0, max: 20 },
                choices: ['8', '9', '10', '11'],
                answer: '9',
                explanation: 'Start at 14 and count back 5 steps to reach 9.'
              }
            ]
          })
        ]
      },
      {
        id: 'g1-tC',
        letter: 'C',
        title: '2D & 3D Shapes',
        cambridgeStrand: 'Geometry (1Gg)',
        skills: [
          makeSkill({
            id: 'cm1-c1',
            code: 'CM1.C1',
            grade: 1,
            topicId: 'g1-tC',
            title: 'Identify triangles, squares, circles & cubes',
            cambridgeCode: '1Gg.01',
            videoTitle: 'Shape Safari: Sides & Corners',
            duration: 28,
            scene: 'geometryShapes',
            subtitleSteps: [
              { time: 0, text: 'Shapes are all around us! A triangle has 3 straight sides and 3 corners.', keywords: [{ word: 'triangle', hint: 'مثلث', def: 'Flat shape with 3 straight sides' }] },
              { time: 14, text: 'A circle has 1 smooth curved edge and zero corners.', keywords: [{ word: 'circle', hint: 'دائرة', def: 'Round 2D shape with no corners' }] }
            ],
            checkpoint: {
              question: 'How many sides does a square have?',
              choices: ['3 sides', '4 equal sides', '5 sides'],
              answer: '4 equal sides',
              explanation: 'A square has 4 straight sides of the exact same length!'
            },
            keywords: [
              { word: 'Vertex / Corner', arabic: 'رأس / زاوية', def: 'The pointy place where two sides meet.' },
              { word: '2D Shape', arabic: 'شكل ثنائي الأبعاد', def: 'A flat shape you can draw on paper.' }
            ],
            example: {
              prompt: 'Name the shape with 3 sides and 3 corners.',
              visual: { kind: 'shapeCard', shape: 'triangle', sides: 3 },
              solutionSteps: [
                'Count the straight sides: 1, 2, 3.',
                'A 3-sided polygon is a Triangle!'
              ],
              answer: 'Triangle'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which shape has 4 equal sides and 4 square corners?',
                visual: { kind: 'shapeCard', shape: 'square', sides: 4 },
                choices: ['Circle', 'Triangle', 'Square', 'Pentagon'],
                answer: 'Square',
                explanation: 'A square has 4 equal sides and 4 right-angle corners.'
              },
              {
                type: 'choice',
                prompt: 'How many corners does a circle have?',
                visual: { kind: 'shapeCard', shape: 'circle', sides: 0 },
                choices: ['0', '1', '3', '4'],
                answer: '0',
                explanation: 'A circle is completely round and curved with 0 corners.'
              },
              {
                type: 'choice',
                prompt: 'Which 3D object rolls smoothly and looks like a ball?',
                visual: { kind: 'shapeCard', shape: 'circle', sides: 0 },
                choices: ['Cube', 'Sphere', 'Pyramid', 'Cuboid'],
                answer: 'Sphere',
                explanation: 'A sphere is a round 3D shape like a football.'
              }
            ]
          })
        ]
      },
      {
        id: 'g1-tD',
        letter: 'D',
        title: 'Time, Length & Halves',
        cambridgeStrand: 'Measure & Fractions (1Gt, 1Nf)',
        skills: [
          makeSkill({
            id: 'cm1-d1',
            code: 'CM1.D1',
            grade: 1,
            topicId: 'g1-tD',
            title: 'Tell o’clock time & recognize halves',
            cambridgeCode: '1Gt.01',
            videoTitle: 'Reading O’Clock Times & Half Shapes',
            duration: 28,
            scene: 'fractionBar',
            subtitleSteps: [
              { time: 0, text: 'When the long minute hand points straight up to 12, we read the hour!', keywords: [{ word: 'o’clock', hint: 'تماماً', def: 'Exact hour when minute hand is on 12' }] },
              { time: 14, text: 'Sharing a pizza into 2 equal pieces gives two halves: 1/2 each.', keywords: [{ word: 'half', hint: 'نصف', def: 'One of two equal parts' }] }
            ],
            checkpoint: {
              question: 'If the short hour hand points at 4 and the long minute hand points at 12, what time is it?',
              choices: ['12 o’clock', '4 o’clock', '6 o’clock'],
              answer: '4 o’clock',
              explanation: 'Short hand = hour (4), long hand on 12 = o’clock!'
            },
            keywords: [
              { word: 'Half (1/2)', arabic: 'نصف', def: '1 out of 2 equal parts of a whole.' },
              { word: 'Hour Hand', arabic: 'عقرب الساعات', def: 'The shorter hand on an analog clock.' }
            ],
            example: {
              prompt: 'What fraction of this bar is shaded?',
              visual: { kind: 'fractionCompare', num: 1, den: 2 },
              solutionSteps: [
                'There are 2 equal parts in total.',
                '1 part is shaded, which is 1/2 (one half).'
              ],
              answer: '1/2'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'A chocolate bar is cut into 2 EQUAL pieces. What is 1 piece called?',
                visual: { kind: 'fractionCompare', num: 1, den: 2 },
                choices: ['One whole', 'One half (1/2)', 'One quarter (1/4)'],
                answer: 'One half (1/2)',
                explanation: 'Two equal parts make halves; 1 of those 2 equal parts is 1/2.'
              },
              {
                type: 'choice',
                prompt: 'Which is LONGER: a classroom desk or a pencil?',
                visual: { kind: 'rectangleMeasure', width: 12, height: 2 },
                choices: ['A pencil', 'A classroom desk', 'Both are equal'],
                answer: 'A classroom desk',
                explanation: 'A classroom desk has much greater length than a pencil.'
              }
            ]
          })
        ]
      }
    ]
  },

  2: {
    grade: 2,
    label: 'Grade 2',
    stage: 'Cambridge Primary • Stage 2',
    band: 'Little Explorers',
    cefr: 'Stage 2 Explorer',
    emoji: '☀️',
    color: '#b8862b',
    description: 'Place value to 100, mental strategies, 2×/5×/10× multiplication, quarters, and pictograms.',
    topics: [
      {
        id: 'g2-tA',
        letter: 'A',
        title: 'Place Value to 100',
        cambridgeStrand: 'Number (2Np)',
        skills: [
          makeSkill({
            id: 'cm2-a1',
            code: 'CM2.A1',
            grade: 2,
            topicId: 'g2-tA',
            title: 'Tens and ones in 2-digit numbers',
            cambridgeCode: '2Np.01',
            videoTitle: 'Building Numbers with Tens Rods & Ones Cubes',
            duration: 30,
            scene: 'placeValue',
            subtitleSteps: [
              { time: 0, text: 'Every 2-digit number is built from Tens rods and Ones cubes.', keywords: [{ word: 'tens', hint: 'عشرات', def: 'Groups of 10 units' }] },
              { time: 15, text: '4 tens rods and 7 ones cubes make 40 + 7 = 47!', keywords: [{ word: 'place value', hint: 'القيمة المكانية', def: 'How much a digit is worth by its position' }] }
            ],
            checkpoint: {
              question: 'What number is made by 6 tens and 3 ones?',
              choices: ['36', '63', '603'],
              answer: '63',
              explanation: '6 tens = 60, plus 3 ones = 63!'
            },
            keywords: [
              { word: 'Digit', arabic: 'رقم', def: 'A single symbol 0–9 used to write numbers.' },
              { word: 'Partition', arabic: 'تفكيك العدد', def: 'Split a number into tens and ones, e.g. 58 = 50 + 8.' }
            ],
            example: {
              prompt: 'How much is the 7 worth in 74?',
              visual: { kind: 'baseTen', tens: 7, ones: 4 },
              solutionSteps: [
                '7 is in the Tens place.',
                '7 tens = 70!'
              ],
              answer: '70'
            },
            generatorKey: 'place_value_100',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which number has 5 tens and 8 ones?',
                visual: { kind: 'baseTen', tens: 5, ones: 8 },
                choices: ['85', '58', '508', '13'],
                answer: '58',
                explanation: '5 tens = 50, plus 8 ones = 58.'
              },
              {
                type: 'choice',
                prompt: 'What is 83 partitioned into tens and ones?',
                visual: { kind: 'baseTen', tens: 8, ones: 3 },
                choices: ['8 + 3', '80 + 3', '30 + 8'],
                answer: '80 + 3',
                explanation: '8 is in the tens place (80) and 3 is in the ones place (3).'
              }
            ]
          })
        ]
      },
      {
        id: 'g2-tB',
        letter: 'B',
        title: 'Multiplication Arrays (2×, 5×, 10×)',
        cambridgeStrand: 'Calculation (2Ni)',
        skills: [
          makeSkill({
            id: 'cm2-b1',
            code: 'CM2.B1',
            grade: 2,
            topicId: 'g2-tB',
            title: 'Multiply using equal arrays (2×, 5×, 10×)',
            cambridgeCode: '2Ni.04',
            videoTitle: 'Skip Counting & Equal Rows in Arrays',
            duration: 32,
            scene: 'arrayDots',
            subtitleSteps: [
              { time: 0, text: 'Multiplication is super fast repeated addition using neat rows!', keywords: [{ word: 'array', hint: 'مصفوفة', def: 'Objects arranged in equal rows and columns' }] },
              { time: 16, text: '3 rows of 5 dots is 5 + 5 + 5 = 15, or 3 × 5 = 15!', keywords: [{ word: 'multiply', hint: 'ضرب', def: 'Add equal groups together' }] }
            ],
            checkpoint: {
              question: '4 rows of 5 stars equals how many stars?',
              choices: ['9', '15', '20'],
              answer: '20',
              explanation: 'Skip count by 5 four times: 5, 10, 15, 20!'
            },
            keywords: [
              { word: 'Array', arabic: 'مصفوفة', def: 'Equal rows and columns showing multiplication.' },
              { word: 'Product', arabic: 'ناتج الضرب', def: 'The answer when multiplying numbers.' }
            ],
            example: {
              prompt: 'Find 4 × 2 using the array.',
              visual: { kind: 'arrayDots', rows: 4, cols: 2 },
              solutionSteps: [
                'There are 4 rows with 2 dots in each row.',
                'Count by 2s: 2, 4, 6, 8. So 4 × 2 = 8.'
              ],
              answer: '8'
            },
            generatorKey: 'mult_facts',
            questionBank: [
              {
                type: 'input',
                prompt: 'How many dots in 3 rows of 5? (3 × 5 = ?)',
                visual: { kind: 'arrayDots', rows: 3, cols: 5 },
                answer: '15',
                explanation: '5 + 5 + 5 = 15.'
              },
              {
                type: 'choice',
                prompt: 'What is 6 × 10?',
                visual: { kind: 'arrayDots', rows: 6, cols: 10 },
                choices: ['16', '50', '60', '100'],
                answer: '60',
                explanation: '6 groups of 10 equals 60.'
              }
            ]
          })
        ]
      },
      {
        id: 'g2-tC',
        letter: 'C',
        title: 'Fractions: Halves & Quarters',
        cambridgeStrand: 'Fractions (2Nf)',
        skills: [
          makeSkill({
            id: 'cm2-c1',
            code: 'CM2.C1',
            grade: 2,
            topicId: 'g2-tC',
            title: 'Identify 1/2, 1/4 and 3/4 of shapes',
            cambridgeCode: '2Nf.01',
            videoTitle: 'Pizza Quarters & Equal Fractions',
            duration: 30,
            scene: 'fractionBar',
            subtitleSteps: [
              { time: 0, text: 'When we slice a square into 4 equal parts, each piece is one quarter (1/4).', keywords: [{ word: 'quarter', hint: 'ربع', def: '1 out of 4 equal parts' }] },
              { time: 15, text: 'Notice that two quarters (2/4) takes up the exact same space as one half (1/2)!', keywords: [{ word: 'equal', hint: 'متساوي', def: 'Exact same size or value' }] }
            ],
            checkpoint: {
              question: 'If 3 out of 4 equal pieces of pie are shaded, what fraction is shaded?',
              choices: ['1/4', '2/4', '3/4'],
              answer: '3/4',
              explanation: '3 shaded parts out of 4 equal parts is 3/4!'
            },
            keywords: [
              { word: 'Quarter (1/4)', arabic: 'ربع', def: 'One of four equal parts.' },
              { word: 'Three Quarters (3/4)', arabic: 'ثلاثة أرباع', def: 'Three out of four equal parts.' }
            ],
            example: {
              prompt: 'What is 1/4 of 12?',
              visual: { kind: 'fractionCompare', num: 1, den: 4 },
              solutionSteps: [
                'Share 12 into 4 equal groups: 12 ÷ 4 = 3.',
                'So 1/4 of 12 is 3!'
              ],
              answer: '3'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which fraction shows 3 out of 4 equal parts shaded?',
                visual: { kind: 'fractionCompare', num: 3, den: 4 },
                choices: ['1/4', '1/2', '3/4', '4/3'],
                answer: '3/4',
                explanation: '3 shaded parts over 4 total equal parts = 3/4.'
              },
              {
                type: 'input',
                prompt: 'What is 1/2 of 16?',
                visual: { kind: 'fractionCompare', num: 1, den: 2 },
                answer: '8',
                explanation: 'Half of 16 splits 16 into two equal groups of 8.'
              }
            ]
          })
        ]
      },
      {
        id: 'g2-tD',
        letter: 'D',
        title: 'Time & Pictograms',
        cambridgeStrand: 'Measure & Data (2Gt, 2Ss)',
        skills: [
          makeSkill({
            id: 'cm2-d1',
            code: 'CM2.D1',
            grade: 2,
            topicId: 'g2-tD',
            title: 'Read half past, quarter past & pictograms',
            cambridgeCode: '2Gt.02',
            videoTitle: 'Half Past Clocks & Pictogram Graphs',
            duration: 28,
            scene: 'statisticsChart',
            subtitleSteps: [
              { time: 0, text: 'A pictogram uses cute pictures to show how many people chose each favorite!', keywords: [{ word: 'pictogram', hint: 'تمثيل بالصور', def: 'A chart that uses pictures to display data' }] },
              { time: 14, text: 'Always check the Key first to see if 1 picture means 1 or 2 votes.', keywords: [{ word: 'key', hint: 'مفتاح الرسم', def: 'Tells how much each picture represents' }] }
            ],
            checkpoint: {
              question: 'If 1 star picture = 2 books, how many books do 3 stars stand for?',
              choices: ['3 books', '5 books', '6 books'],
              answer: '6 books',
              explanation: '3 × 2 = 6 books!'
            },
            keywords: [
              { word: 'Half Past', arabic: 'ونصف', def: '30 minutes after the hour (minute hand on 6).' },
              { word: 'Pictogram', arabic: 'رسم بياني مصور', def: 'Graph using symbols to count data.' }
            ],
            example: {
              prompt: 'How many minutes are in half an hour?',
              visual: { kind: 'fractionCompare', num: 1, den: 2 },
              solutionSteps: [
                '1 whole hour has 60 minutes.',
                'Half of 60 minutes is 30 minutes!'
              ],
              answer: '30'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'How many minutes are in a quarter of an hour?',
                visual: { kind: 'fractionCompare', num: 1, den: 4 },
                choices: ['10 minutes', '15 minutes', '30 minutes', '45 minutes'],
                answer: '15 minutes',
                explanation: '60 minutes ÷ 4 = 15 minutes.'
              },
              {
                type: 'choice',
                prompt: 'In a tally chart, a group of 4 vertical lines with 1 diagonal cross equals:',
                visual: { kind: 'dotGrid', count: 5, emoji: '📊' },
                choices: ['4', '5', '6', '10'],
                answer: '5',
                explanation: 'Each crossed tally bundle represents 5.'
              }
            ]
          })
        ]
      }
    ]
  },

  3: {
    grade: 3,
    label: 'Grade 3',
    stage: 'Cambridge Primary • Stage 3',
    band: 'Little Explorers',
    cefr: 'Stage 3 Primary',
    emoji: '🏮',
    color: '#1a5e56',
    description: 'Numbers to 1,000, column +/-, 3×/4×/8× tables, unit fractions, perimeter & bar charts.',
    topics: [
      {
        id: 'g3-tA',
        letter: 'A',
        title: 'Numbers to 1,000 & Rounding',
        cambridgeStrand: 'Number (3Np)',
        skills: [
          makeSkill({
            id: 'cm3-a1',
            code: 'CM3.A1',
            grade: 3,
            topicId: 'g3-tA',
            title: 'Hundreds, tens & ones up to 1,000',
            cambridgeCode: '3Np.01 / 3Np.05',
            videoTitle: 'Exploring 3-Digit Numbers & Rounding to 10',
            duration: 32,
            scene: 'placeValue',
            subtitleSteps: [
              { time: 0, text: 'Welcome to 3-digit numbers! Look at Hundreds, Tens, and Ones.', keywords: [{ word: 'hundreds', hint: 'مئات', def: '10 groups of ten = 100' }] },
              { time: 16, text: 'In 462, the 4 means 400, the 6 means 60, and the 2 means 2.', keywords: [{ word: 'expanded form', hint: 'الصيغة التحليلية', def: 'Writing a number as 400 + 60 + 2' }] }
            ],
            checkpoint: {
              question: 'Round 47 to the nearest 10.',
              choices: ['40', '45', '50'],
              answer: '50',
              explanation: 'Look at the ones digit (7). Since 7 is 5 or more, round up to 50!'
            },
            keywords: [
              { word: 'Round', arabic: 'تقريب', def: 'Find the closest friendly 10 or 100.' },
              { word: 'Hundreds', arabic: 'مئات', def: 'Third digit from the right in a 3-digit number.' }
            ],
            example: {
              prompt: 'What is the value of the digit 5 in 529?',
              visual: { kind: 'baseTen', tens: 5, ones: 2 },
              solutionSteps: [
                '5 is in the Hundreds column.',
                'So its value is 500!'
              ],
              answer: '500'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'What is 300 + 40 + 9 in standard form?',
                visual: { kind: 'baseTen', tens: 4, ones: 9 },
                choices: ['394', '349', '439', '3049'],
                answer: '349',
                explanation: '3 hundreds + 4 tens + 9 ones = 349.'
              },
              {
                type: 'choice',
                prompt: 'Round 364 to the nearest 100.',
                visual: { kind: 'numberLineJump', start: 364, jump: 36, min: 300, max: 400 },
                choices: ['300', '360', '400'],
                answer: '400',
                explanation: '364 is closer to 400 than 300 because 64 >= 50.'
              }
            ]
          })
        ]
      },
      {
        id: 'g3-tB',
        letter: 'B',
        title: 'Multiplication & Division (3×, 4×, 8×)',
        cambridgeStrand: 'Calculation (3Ni)',
        skills: [
          makeSkill({
            id: 'cm3-b1',
            code: 'CM3.B1',
            grade: 3,
            topicId: 'g3-tB',
            title: 'Master 3×, 4× & 8× tables and inverse division',
            cambridgeCode: '3Ni.05 / 3Ni.07',
            videoTitle: 'Doubling 2s to 4s & 4s to 8s!',
            duration: 34,
            scene: 'arrayDots',
            subtitleSteps: [
              { time: 0, text: 'Here is a cool Cambridge trick: 4× is just double 2×, and 8× is double 4×!', keywords: [{ word: 'double', hint: 'مضاعفة', def: 'Multiply by 2' }] },
              { time: 17, text: 'Division is the opposite of multiplication: since 4 × 6 = 24, 24 ÷ 4 = 6!', keywords: [{ word: 'inverse', hint: 'عكسي', def: 'Opposite operation that undoes another' }] }
            ],
            checkpoint: {
              question: 'If 8 × 3 = 24, what is 24 ÷ 8?',
              choices: ['3', '4', '16'],
              answer: '3',
              explanation: 'Division is the inverse of multiplication, so 24 ÷ 8 = 3.'
            },
            keywords: [
              { word: 'Inverse', arabic: 'العملية العكسية', def: 'Multiplication and division undo each other.' },
              { word: 'Quotient', arabic: 'ناتج القسمة', def: 'The result of dividing two numbers.' }
            ],
            example: {
              prompt: 'Compute 4 × 7.',
              visual: { kind: 'arrayDots', rows: 4, cols: 7 },
              solutionSteps: [
                'Double 7 is 14 (2 × 7).',
                'Double 14 is 28 (4 × 7 = 28)!'
              ],
              answer: '28'
            },
            generatorKey: 'mult_facts',
            questionBank: [
              {
                type: 'input',
                prompt: 'Solve: 8 × 4 = ?',
                visual: { kind: 'arrayDots', rows: 4, cols: 8 },
                answer: '32',
                explanation: '4 × 4 = 16, and double 16 is 32.'
              },
              {
                type: 'input',
                prompt: 'Solve: 27 ÷ 3 = ?',
                visual: { kind: 'arrayDots', rows: 3, cols: 9 },
                answer: '9',
                explanation: '3 × 9 = 27, so 27 ÷ 3 = 9.'
              }
            ]
          })
        ]
      },
      {
        id: 'g3-tC',
        letter: 'C',
        title: 'Unit Fractions & Adding Fractions',
        cambridgeStrand: 'Fractions (3Nf)',
        skills: [
          makeSkill({
            id: 'cm3-c1',
            code: 'CM3.C1',
            grade: 3,
            topicId: 'g3-tC',
            title: 'Compare & add fractions with same denominator',
            cambridgeCode: '3Nf.07 / 3Nf.08',
            videoTitle: 'Adding Fraction Bars with Matching Denominators',
            duration: 30,
            scene: 'fractionBar',
            subtitleSteps: [
              { time: 0, text: 'The bottom number is the denominator — it tells how many equal pieces in 1 whole.', keywords: [{ word: 'denominator', hint: 'المقام', def: 'Total equal parts in one whole' }] },
              { time: 15, text: 'When denominators match, just add the top numerators: 2/5 + 1/5 = 3/5!', keywords: [{ word: 'numerator', hint: 'البسط', def: 'How many parts are shaded or counted' }] }
            ],
            checkpoint: {
              question: 'What is 2/7 + 3/7?',
              choices: ['5/14', '5/7', '1/7'],
              answer: '5/7',
              explanation: 'Keep the denominator 7 and add numerators: 2 + 3 = 5, giving 5/7.'
            },
            keywords: [
              { word: 'Numerator', arabic: 'البسط', def: 'Top number of a fraction.' },
              { word: 'Denominator', arabic: 'المقام', def: 'Bottom number of a fraction.' }
            ],
            example: {
              prompt: 'Which is larger: 1/3 or 1/6?',
              visual: { kind: 'fractionCompare', num: 1, den: 3 },
              solutionSteps: [
                'Sharing a cake among 3 friends gives bigger slices than sharing among 6 friends.',
                'So 1/3 > 1/6!'
              ],
              answer: '1/3'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Add: 3/8 + 2/8 = ?',
                visual: { kind: 'fractionCompare', num: 5, den: 8 },
                choices: ['5/16', '5/8', '1/8', '6/8'],
                answer: '5/8',
                explanation: '3 eighths + 2 eighths = 5 eighths (5/8).'
              },
              {
                type: 'choice',
                prompt: 'Which unit fraction is BIGGER: 1/4 or 1/8?',
                visual: { kind: 'fractionCompare', num: 1, den: 4 },
                choices: ['1/4', '1/8', 'They are equal'],
                answer: '1/4',
                explanation: 'Smaller denominator means larger equal pieces, so 1/4 > 1/8.'
              }
            ]
          })
        ]
      },
      {
        id: 'g3-tD',
        letter: 'D',
        title: 'Perimeter & Bar Charts',
        cambridgeStrand: 'Geometry & Data (3Gg, 3Ss)',
        skills: [
          makeSkill({
            id: 'cm3-d1',
            code: 'CM3.D1',
            grade: 3,
            topicId: 'g3-tD',
            title: 'Measure perimeter of polygons',
            cambridgeCode: '3Gg.04',
            videoTitle: 'Walking Around the Edge: Finding Perimeter',
            duration: 30,
            scene: 'rectangleMeasure',
            subtitleSteps: [
              { time: 0, text: 'Perimeter is the total distance all the way around the outside edge of a shape!', keywords: [{ word: 'perimeter', hint: 'المحيط', def: 'Total length around the outside boundary' }] },
              { time: 15, text: 'For a rectangle 6 cm long and 3 cm wide: 6 + 3 + 6 + 3 = 18 cm.', keywords: [{ word: 'rectangle', hint: 'مستطيل', def: '4-sided shape with opposite sides equal' }] }
            ],
            checkpoint: {
              question: 'A square has sides of 5 cm each. What is its perimeter?',
              choices: ['10 cm', '20 cm', '25 cm'],
              answer: '20 cm',
              explanation: '4 equal sides of 5 cm: 5 + 5 + 5 + 5 = 20 cm.'
            },
            keywords: [
              { word: 'Perimeter', arabic: 'المحيط', def: 'Sum of all outer side lengths.' },
              { word: 'Centimetre (cm)', arabic: 'سنتيمتر', def: 'Metric unit for measuring short lengths.' }
            ],
            example: {
              prompt: 'Find the perimeter of a 7 cm by 4 cm rectangle.',
              visual: { kind: 'rectangleMeasure', width: 7, height: 4 },
              solutionSteps: [
                'Add all 4 sides: 7 + 4 + 7 + 4.',
                '7 + 4 = 11, and 11 × 2 = 22 cm!'
              ],
              answer: '22'
            },
            generatorKey: 'area_perimeter',
            questionBank: [
              {
                type: 'input',
                prompt: 'A triangle has sides 6 cm, 6 cm, and 4 cm. What is its perimeter (in cm)?',
                visual: { kind: 'shapeCard', shape: 'triangle', sides: 3 },
                answer: '16',
                explanation: '6 + 6 + 4 = 16 cm.'
              }
            ]
          })
        ]
      }
    ]
  }
};
