import { makeSkill } from './curriculumHelpers.js';

export const GRADES_MIDDLE = {
  4: {
    grade: 4,
    label: 'Grade 4',
    stage: 'Cambridge Primary • Stage 4',
    band: 'Junior Adventurers',
    cefr: 'Stage 4 Primary',
    emoji: '⛵',
    color: '#1a5e56',
    description: 'Numbers to 10,000 & negatives, multi-digit operations, equivalent fractions, area & angles.',
    topics: [
      {
        id: 'g4-tA',
        letter: 'A',
        title: 'Place Value to 10,000 & Negative Numbers',
        cambridgeStrand: 'Number (4Np)',
        skills: [
          makeSkill({
            id: 'cm4-a1',
            code: 'CM4.A1',
            grade: 4,
            topicId: 'g4-tA',
            title: 'Count across zero into negative numbers',
            cambridgeCode: '4Nc.03',
            videoTitle: 'Thermometers & Counting Below Zero',
            duration: 32,
            scene: 'numberLine',
            subtitleSteps: [
              { time: 0, text: 'When temperature drops below 0°C, we enter the world of negative numbers!', keywords: [{ word: 'negative', hint: 'سالب', def: 'A number less than zero, written with −' }] },
              { time: 16, text: 'Careful! −2 is WARMER than −7 because −2 sits closer to zero on the number line.', keywords: [{ word: 'temperature', hint: 'درجة الحرارة', def: 'How hot or cold something is' }] }
            ],
            checkpoint: {
              question: 'Which temperature is colder: −3°C or −8°C?',
              choices: ['−3°C', '−8°C', 'Both are equal'],
              answer: '−8°C',
              explanation: '−8 is further left below zero than −3, so −8°C is colder!'
            },
            keywords: [
              { word: 'Negative Number', arabic: 'عدد سالب', def: 'Any number smaller than 0 (e.g. −5).' },
              { word: 'Zero', arabic: 'صفر', def: 'The boundary between positive and negative numbers.' }
            ],
            example: {
              prompt: 'Start at 3°C and drop by 5°C. What is the new temperature?',
              visual: { kind: 'numberLineJump', start: 3, jump: -5, min: -5, max: 6 },
              solutionSteps: [
                'Drop 3°C from 3 to reach 0°C.',
                'Drop 2 more degrees below zero to reach −2°C!'
              ],
              answer: '-2'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'If it is 4°C and drops 7°C overnight, what is the morning temperature?',
                visual: { kind: 'numberLineJump', start: 4, jump: -7, min: -6, max: 6 },
                choices: ['−3°C', '3°C', '−4°C', '−11°C'],
                answer: '−3°C',
                explanation: '4 − 4 = 0, then 3 steps below zero = −3°C.'
              },
              {
                type: 'choice',
                prompt: 'Which list is ordered from SMALLEST to LARGEST?',
                visual: { kind: 'numberLineJump', start: -5, jump: 8, min: -6, max: 5 },
                choices: ['−1, −5, 2, 4', '−5, −1, 2, 4', '4, 2, −1, −5'],
                answer: '−5, −1, 2, 4',
                explanation: '−5 is furthest left, followed by −1, then 2, then 4.'
              }
            ]
          })
        ]
      },
      {
        id: 'g4-tB',
        letter: 'B',
        title: 'Multiplication & Division Fluency',
        cambridgeStrand: 'Calculation (4Ni)',
        skills: [
          makeSkill({
            id: 'cm4-b1',
            code: 'CM4.B1',
            grade: 4,
            topicId: 'g4-tB',
            title: 'Multiply 2-digit & 3-digit numbers using partitioning',
            cambridgeCode: '4Ni.04',
            videoTitle: 'The Grid Method for Speedy Multiplication',
            duration: 34,
            scene: 'arrayDots',
            subtitleSteps: [
              { time: 0, text: 'To multiply 24 × 6 easily, split 24 into 20 and 4!', keywords: [{ word: 'partition', hint: 'تجزئة', def: 'Break a number into tens and ones' }] },
              { time: 17, text: '20 × 6 = 120, and 4 × 6 = 24. Add them: 120 + 24 = 144!', keywords: [{ word: 'product', hint: 'حاصل الضرب', def: 'The answer from multiplying' }] }
            ],
            checkpoint: {
              question: 'Use partitioning to solve 32 × 4: (30 × 4) + (2 × 4) = ?',
              choices: ['120', '128', '132'],
              answer: '128',
              explanation: '120 + 8 = 128!'
            },
            keywords: [
              { word: 'Factor', arabic: 'عامل', def: 'A number multiplied to get a product.' },
              { word: 'Grid Method', arabic: 'طريقة الشبكة', def: 'Split tens and ones before multiplying.' }
            ],
            example: {
              prompt: 'Find 23 × 5.',
              visual: { kind: 'arrayDots', rows: 5, cols: 6 },
              solutionSteps: [
                'Split 23 into 20 + 3.',
                '20 × 5 = 100 and 3 × 5 = 15. Total = 115!'
              ],
              answer: '115'
            },
            generatorKey: 'mult_facts',
            questionBank: [
              {
                type: 'input',
                prompt: 'Calculate 26 × 4 = ?',
                visual: { kind: 'arrayDots', rows: 4, cols: 8 },
                answer: '104',
                explanation: '20 × 4 = 80 and 6 × 4 = 24. 80 + 24 = 104.'
              },
              {
                type: 'choice',
                prompt: 'Which calculation equals 180?',
                visual: { kind: 'arrayDots', rows: 6, cols: 5 },
                choices: ['36 × 4', '45 × 4', '25 × 6'],
                answer: '45 × 4',
                explanation: '40 × 4 = 160 and 5 × 4 = 20; 160 + 20 = 180.'
              }
            ]
          })
        ]
      },
      {
        id: 'g4-tC',
        letter: 'C',
        title: 'Equivalent Fractions & Tenths',
        cambridgeStrand: 'Fractions (4Nf)',
        skills: [
          makeSkill({
            id: 'cm4-c1',
            code: 'CM4.C1',
            grade: 4,
            topicId: 'g4-tC',
            title: 'Find equivalent fractions & match tenths to decimals',
            cambridgeCode: '4Nf.02',
            videoTitle: 'Fraction Families: Same Value, New Numbers!',
            duration: 34,
            scene: 'fractionBar',
            subtitleSteps: [
              { time: 0, text: 'Equivalent fractions look different in numbers but cover the EXACT same amount!', keywords: [{ word: 'equivalent', hint: 'متكافئ', def: 'Equal in size or value' }] },
              { time: 17, text: 'Multiply top and bottom by the same number: 1/2 = 2/4 = 3/6 = 5/10 = 0.5!', keywords: [{ word: 'tenth', hint: 'عُشر', def: 'One out of ten equal parts (0.1)' }] }
            ],
            checkpoint: {
              question: 'Multiply top and bottom of 2/3 by 2. Which equivalent fraction do you get?',
              choices: ['4/3', '4/6', '2/6'],
              answer: '4/6',
              explanation: '2×2 = 4 and 3×2 = 6, so 2/3 = 4/6!'
            },
            keywords: [
              { word: 'Equivalent', arabic: 'متكافئة', def: 'Fractions with equal values like 1/2 and 4/8.' },
              { word: 'Decimal Tenths', arabic: 'أعشار', def: '3/10 written as a decimal is 0.3.' }
            ],
            example: {
              prompt: 'Write 7/10 as a decimal.',
              visual: { kind: 'fractionCompare', num: 7, den: 10 },
              solutionSteps: [
                '7/10 means 7 tenths.',
                'In decimal form, the first place after the point is tenths: 0.7!'
              ],
              answer: '0.7'
            },
            generatorKey: 'equiv_fractions',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which fraction is equivalent to 3/4?',
                visual: { kind: 'fractionCompare', num: 3, den: 4 },
                choices: ['6/8', '5/8', '3/8', '6/4'],
                answer: '6/8',
                explanation: 'Multiply both 3 and 4 by 2 to get 6/8.'
              },
              {
                type: 'choice',
                prompt: 'Which decimal matches 4/10?',
                visual: { kind: 'fractionCompare', num: 4, den: 10 },
                choices: ['0.04', '0.4', '4.1', '1.4'],
                answer: '0.4',
                explanation: '4 tenths is written as 0.4.'
              }
            ]
          })
        ]
      },
      {
        id: 'g4-tD',
        letter: 'D',
        title: 'Area, Perimeter & Angles',
        cambridgeStrand: 'Geometry & Measure (4Gg)',
        skills: [
          makeSkill({
            id: 'cm4-d1',
            code: 'CM4.D1',
            grade: 4,
            topicId: 'g4-tD',
            title: 'Calculate area of rectangles & classify angles',
            cambridgeCode: '4Gg.03',
            videoTitle: 'Area Squares vs Perimeter Fence & Angle Types',
            duration: 32,
            scene: 'rectangleMeasure',
            subtitleSteps: [
              { time: 0, text: 'Area measures the square tiles INSIDE a flat shape: Area = Length × Width.', keywords: [{ word: 'area', hint: 'المساحة', def: 'Space inside a 2D shape in square units' }] },
              { time: 16, text: 'Angles smaller than 90° are Acute, 90° is a Right Angle, and 91°–179° is Obtuse!', keywords: [{ word: 'acute', hint: 'زاوية حادة', def: 'Sharp angle smaller than 90 degrees' }] }
            ],
            checkpoint: {
              question: 'A garden is 8 m long and 5 m wide. What is its AREA?',
              choices: ['13 m²', '26 m²', '40 m²'],
              answer: '40 m²',
              explanation: 'Area = 8 × 5 = 40 m²!'
            },
            keywords: [
              { word: 'Area', arabic: 'المساحة', def: 'Length × Width inside a rectangle.' },
              { word: 'Right Angle (90°)', arabic: 'زاوية قائمة', def: 'Square corner angle measuring exactly 90°.' }
            ],
            example: {
              prompt: 'What is the area of a 6 cm by 4 cm rectangle?',
              visual: { kind: 'rectangleMeasure', width: 6, height: 4 },
              solutionSteps: [
                'Multiply length × width = 6 × 4.',
                '6 × 4 = 24 cm²!'
              ],
              answer: '24'
            },
            generatorKey: 'area_perimeter',
            questionBank: [
              {
                type: 'choice',
                prompt: 'An angle measures 65°. What type of angle is it?',
                visual: { kind: 'shapeCard', shape: 'triangle', sides: 3 },
                choices: ['Acute angle', 'Right angle', 'Obtuse angle'],
                answer: 'Acute angle',
                explanation: 'Any angle less than 90° is an acute angle.'
              }
            ]
          })
        ]
      }
    ]
  },

  5: {
    grade: 5,
    label: 'Grade 5',
    stage: 'Cambridge Primary • Stage 5',
    band: 'Junior Adventurers',
    cefr: 'Stage 5 Primary',
    emoji: '🏰',
    color: '#1a5e56',
    description: 'Decimals to hundredths, fractions/decimals/percentages, coordinates & statistical averages.',
    topics: [
      {
        id: 'g5-tA',
        letter: 'A',
        title: 'Decimals & Place Value to 1,000,000',
        cambridgeStrand: 'Number (5Np)',
        skills: [
          makeSkill({
            id: 'cm5-a1',
            code: 'CM5.A1',
            grade: 5,
            topicId: 'g5-tA',
            title: 'Multiply & divide decimals by 10, 100 and 1,000',
            cambridgeCode: '5Np.02',
            videoTitle: 'Shifting Digits Left & Right on the Place Chart',
            duration: 34,
            scene: 'placeValue',
            subtitleSteps: [
              { time: 0, text: 'When we multiply by 10, every digit shifts 1 column LEFT and gets 10 times bigger!', keywords: [{ word: 'hundredths', hint: 'أجزاء من مئة', def: 'Second decimal place (0.01)' }] },
              { time: 17, text: 'So 3.45 × 10 = 34.5, and 3.45 × 100 = 345!', keywords: [{ word: 'decimal point', hint: 'الفاصلة العشرية', def: 'Separates whole units from tenths/hundredths' }] }
            ],
            checkpoint: {
              question: 'What is 4.72 × 10?',
              choices: ['0.472', '47.2', '472'],
              answer: '47.2',
              explanation: 'Multiply by 10 shifts each digit one place left: 4.72 → 47.2.'
            },
            keywords: [
              { word: 'Shift Left (×10)', arabic: 'إزاحة لليسار', def: 'Makes number 10 times larger per step.' },
              { word: 'Shift Right (÷10)', arabic: 'إزاحة لليمين', def: 'Makes number 10 times smaller per step.' }
            ],
            example: {
              prompt: 'Calculate 25.8 ÷ 10.',
              visual: { kind: 'baseTen', tens: 2, ones: 5 },
              solutionSteps: [
                'Dividing by 10 shifts every digit 1 column right.',
                '25.8 ÷ 10 = 2.58!'
              ],
              answer: '2.58'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Calculate 6.04 × 100.',
                visual: { kind: 'baseTen', tens: 6, ones: 4 },
                choices: ['60.4', '604', '6,040', '0.604'],
                answer: '604',
                explanation: 'Shifting 2 columns left turns 6.04 into 604.'
              },
              {
                type: 'choice',
                prompt: 'What is 430 ÷ 100?',
                visual: { kind: 'baseTen', tens: 4, ones: 3 },
                choices: ['43', '4.3', '0.43', '43,000'],
                answer: '4.3',
                explanation: '430 shifted 2 columns right becomes 4.3.'
              }
            ]
          })
        ]
      },
      {
        id: 'g5-tB',
        letter: 'B',
        title: 'Percentages & Fraction Conversions',
        cambridgeStrand: 'Fractions & Percentages (5Nf)',
        skills: [
          makeSkill({
            id: 'cm5-b1',
            code: 'CM5.B1',
            grade: 5,
            topicId: 'g5-tB',
            title: 'Convert fractions, decimals & percentages (25%, 50%, 75%)',
            cambridgeCode: '5Nf.07',
            videoTitle: 'Percent Means Out of 100!',
            duration: 34,
            scene: 'percentBar',
            subtitleSteps: [
              { time: 0, text: 'Percent (%) literally means out of 100! So 50% = 50/100 = 1/2 = 0.5.', keywords: [{ word: 'percent', hint: 'نسبة مئوية', def: 'Parts per 100 (%)' }] },
              { time: 17, text: 'And 25% is a quarter (1/4 = 0.25), while 75% is three quarters (3/4 = 0.75)!', keywords: [{ word: 'convert', hint: 'تحويل', def: 'Write the same value in a different form' }] }
            ],
            checkpoint: {
              question: 'Which percentage equals the fraction 1/4?',
              choices: ['14%', '25%', '40%'],
              answer: '25%',
              explanation: '100 ÷ 4 = 25, so 1/4 = 25/100 = 25%!'
            },
            keywords: [
              { word: 'Percentage (%)', arabic: 'نسبة مئوية', def: 'Fraction out of 100.' },
              { word: 'Benchmark %', arabic: 'نسب مرجعية', def: '10% = 0.1, 25% = 0.25, 50% = 0.5, 75% = 0.75.' }
            ],
            example: {
              prompt: 'Find 25% of 80.',
              visual: { kind: 'percentBar', percent: 25, total: 80 },
              solutionSteps: [
                '25% is equal to 1/4.',
                'Divide 80 by 4: 80 ÷ 4 = 20!'
              ],
              answer: '20'
            },
            generatorKey: 'percent_of_number',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which fraction is equivalent to 50%?',
                visual: { kind: 'percentBar', percent: 50, total: 100 },
                choices: ['1/5', '1/2', '1/4', '3/4'],
                answer: '1/2',
                explanation: '50/100 simplifies to 1/2.'
              },
              {
                type: 'input',
                prompt: 'What is 10% of 150?',
                visual: { kind: 'percentBar', percent: 10, total: 150 },
                answer: '15',
                explanation: '10% means divide by 10: 150 ÷ 10 = 15.'
              }
            ]
          })
        ]
      },
      {
        id: 'g5-tC',
        letter: 'C',
        title: 'Coordinates & Translations',
        cambridgeStrand: 'Geometry (5Gp)',
        skills: [
          makeSkill({
            id: 'cm5-c1',
            code: 'CM5.C1',
            grade: 5,
            topicId: 'g5-tC',
            title: 'Plot points (x, y) in the first quadrant',
            cambridgeCode: '5Gp.01',
            videoTitle: 'Along the Corridor, Up the Stairs!',
            duration: 30,
            scene: 'coordinateGrid',
            subtitleSteps: [
              { time: 0, text: 'Always read coordinates in alphabetical order: x first (horizontal), then y (vertical)!', keywords: [{ word: 'coordinates', hint: 'إحداثيات', def: 'An ordered pair (x, y) locating a point' }] },
              { time: 15, text: 'Remember: walk along the corridor (x), then climb up the stairs (y)!', keywords: [{ word: 'origin', hint: 'نقطة الأصل', def: 'The point (0, 0) where axes meet' }] }
            ],
            checkpoint: {
              question: 'To plot (4, 2), how many units do you move RIGHT along the x-axis?',
              choices: ['2 units', '4 units', '6 units'],
              answer: '4 units',
              explanation: 'The first number in (4, 2) is x = 4, so move 4 units right first!'
            },
            keywords: [
              { word: 'x-axis', arabic: 'المحور السيني', def: 'The horizontal number line.' },
              { word: 'y-axis', arabic: 'المحور الصادي', def: 'The vertical number line.' }
            ],
            example: {
              prompt: 'Identify the x and y values of point P(3, 5).',
              visual: { kind: 'coordPoint', x: 3, y: 5, m: 1, c: 2 },
              solutionSteps: [
                'First coordinate is x = 3 (right 3).',
                'Second coordinate is y = 5 (up 5).'
              ],
              answer: '(3, 5)'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'A point starts at (2, 3) and moves 3 units RIGHT and 1 unit UP. Where does it land?',
                visual: { kind: 'coordPoint', x: 5, y: 4, m: 1, c: -1 },
                choices: ['(5, 4)', '(3, 6)', '(5, 2)', '(4, 5)'],
                answer: '(5, 4)',
                explanation: 'Right 3 adds to x (2+3=5); Up 1 adds to y (3+1=4).'
              }
            ]
          })
        ]
      },
      {
        id: 'g5-tD',
        letter: 'D',
        title: 'Mean, Mode & Median',
        cambridgeStrand: 'Statistics (5Ss)',
        skills: [
          makeSkill({
            id: 'cm5-d1',
            code: 'CM5.D1',
            grade: 5,
            topicId: 'g5-tD',
            title: 'Find mode and median of data sets',
            cambridgeCode: '5Ss.03',
            videoTitle: 'Most Popular Mode & Middle Median',
            duration: 30,
            scene: 'statisticsChart',
            subtitleSteps: [
              { time: 0, text: 'Mode sounds like MOST — it is the value that appears most often!', keywords: [{ word: 'mode', hint: 'المنوال', def: 'Most frequent value in a data set' }] },
              { time: 15, text: 'Median is the MIDDLE value once you line up all numbers from smallest to largest!', keywords: [{ word: 'median', hint: 'الوسيط', def: 'Middle value when sorted in order' }] }
            ],
            checkpoint: {
              question: 'What is the MODE of: 4, 7, 7, 9, 10?',
              choices: ['4', '7', '9'],
              answer: '7',
              explanation: '7 appears twice while all other numbers appear once!'
            },
            keywords: [
              { word: 'Mode', arabic: 'المنوال', def: 'Most common value.' },
              { word: 'Median', arabic: 'الوسيط', def: 'Middle value of ordered data.' }
            ],
            example: {
              prompt: 'Find the median of: 12, 5, 9, 3, 15.',
              visual: { kind: 'dotGrid', count: 5, emoji: '📊' },
              solutionSteps: [
                'First sort in order: 3, 5, 9, 12, 15.',
                'The middle value is 9!'
              ],
              answer: '9'
            },
            questionBank: [
              {
                type: 'input',
                prompt: 'Find the MEDIAN of: 2, 8, 5, 11, 4.',
                visual: { kind: 'dotGrid', count: 5, emoji: '📈' },
                answer: '5',
                explanation: 'Sorted: 2, 4, 5, 8, 11. The middle value is 5.'
              },
              {
                type: 'choice',
                prompt: 'Find the MODE of: 6, 3, 8, 6, 9, 6, 2.',
                visual: { kind: 'dotGrid', count: 6, emoji: '📊' },
                choices: ['3', '6', '8', '9'],
                answer: '6',
                explanation: '6 occurs 3 times — more than any other number.'
              }
            ]
          })
        ]
      }
    ]
  },

  6: {
    grade: 6,
    label: 'Grade 6',
    stage: 'Cambridge Primary Checkpoint • Stage 6',
    band: 'Junior Adventurers',
    cefr: 'Primary Checkpoint Prep',
    emoji: '🧭',
    color: '#1a5e56',
    description: 'Ratio & proportion, multiplying fractions, algebraic rules, nets/circles & probability.',
    topics: [
      {
        id: 'g6-tA',
        letter: 'A',
        title: 'Ratio & Proportion',
        cambridgeStrand: 'Number & Ratio (6Nf)',
        skills: [
          makeSkill({
            id: 'cm6-a1',
            code: 'CM6.A1',
            grade: 6,
            topicId: 'g6-tA',
            title: 'Simplify ratios & share quantities in a ratio',
            cambridgeCode: '6Nf.12',
            videoTitle: 'Mixing Juice: Simplifying & Sharing Ratios',
            duration: 36,
            scene: 'fractionBar',
            subtitleSteps: [
              { time: 0, text: 'A ratio compares parts to parts! 2 cups of mango to 4 cups of water simplifies to 1 : 2.', keywords: [{ word: 'ratio', hint: 'نسبة', def: 'Compares two or more parts using :' }] },
              { time: 18, text: 'To share 30 stars in the ratio 2 : 3, divide 30 by (2 + 3 = 5) parts = 6 per part: 12 and 18!', keywords: [{ word: 'simplify', hint: 'تبسيط', def: 'Divide both parts by their highest common factor' }] }
            ],
            checkpoint: {
              question: 'Simplify the ratio 6 : 9 to its simplest form.',
              choices: ['3 : 4', '2 : 3', '1 : 3'],
              answer: '2 : 3',
              explanation: 'Divide both 6 and 9 by 3 → 2 : 3!'
            },
            keywords: [
              { word: 'Ratio (a : b)', arabic: 'نسبة', def: 'Shows how much of one thing compared to another.' },
              { word: 'Proportion', arabic: 'تناسب', def: 'Compares one part to the whole.' }
            ],
            example: {
              prompt: 'Share 20 stickers in the ratio 1 : 3.',
              visual: { kind: 'fractionCompare', num: 1, den: 4 },
              solutionSteps: [
                'Total parts = 1 + 3 = 4 parts.',
                '1 part = 20 ÷ 4 = 5. So the shares are 5 and 15!'
              ],
              answer: '5 and 15'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Simplify the ratio 12 : 16.',
                visual: { kind: 'fractionCompare', num: 3, den: 4 },
                choices: ['2 : 3', '3 : 4', '4 : 5', '6 : 8'],
                answer: '3 : 4',
                explanation: 'Divide both 12 and 16 by 4 to get 3 : 4.'
              },
              {
                type: 'input',
                prompt: 'In a class, boys to girls is 2 : 3. If there are 10 boys, how many girls?',
                visual: { kind: 'arrayDots', rows: 3, cols: 5 },
                answer: '15',
                explanation: '2 parts = 10, so 1 part = 5. Girls = 3 × 5 = 15.'
              }
            ]
          })
        ]
      },
      {
        id: 'g6-tB',
        letter: 'B',
        title: 'Fractions & Percentages Checkpoint',
        cambridgeStrand: 'Calculation (6Nf)',
        skills: [
          makeSkill({
            id: 'cm6-b1',
            code: 'CM6.B1',
            grade: 6,
            topicId: 'g6-tB',
            title: 'Multiply fractions & solve multi-step percentages',
            cambridgeCode: '6Nf.06',
            videoTitle: 'Multiplying Fractions & Finding Discounts',
            duration: 34,
            scene: 'percentBar',
            subtitleSteps: [
              { time: 0, text: 'Multiplying fractions is straightforward: top × top over bottom × bottom!', keywords: [{ word: 'simplify', hint: 'اختصار', def: 'Reduce fraction to lowest terms' }] },
              { time: 17, text: 'For 20% off $50, find 10% ($5), double it for 20% ($10), and subtract: $40!', keywords: [{ word: 'discount', hint: 'خصم', def: 'Amount taken off the original price' }] }
            ],
            checkpoint: {
              question: 'Multiply: 2/3 × 3/4 = ?',
              choices: ['5/7', '1/2', '6/7'],
              answer: '1/2',
              explanation: '(2×3)/(3×4) = 6/12, which simplifies to 1/2!'
            },
            keywords: [
              { word: 'Product of Fractions', arabic: 'ضرب الكسور', def: 'Multiply numerators together and denominators together.' },
              { word: 'Percentage Decrease', arabic: 'نسبة النقصان', def: 'Subtract the calculated percentage from the original amount.' }
            ],
            example: {
              prompt: 'Calculate 20% of 150.',
              visual: { kind: 'percentBar', percent: 20, total: 150 },
              solutionSteps: [
                '10% of 150 = 15.',
                '20% is double 10%: 15 × 2 = 30!'
              ],
              answer: '30'
            },
            generatorKey: 'percent_of_number',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Compute 3/5 × 1/2.',
                visual: { kind: 'fractionCompare', num: 3, den: 10 },
                choices: ['3/10', '4/7', '3/7', '6/5'],
                answer: '3/10',
                explanation: '(3 × 1) / (5 × 2) = 3/10.'
              }
            ]
          })
        ]
      },
      {
        id: 'g6-tC',
        letter: 'C',
        title: 'Algebra Rules & Order of Operations',
        cambridgeStrand: 'Algebra (6Ni, 6Nc)',
        skills: [
          makeSkill({
            id: 'cm6-c1',
            code: 'CM6.C1',
            grade: 6,
            topicId: 'g6-tC',
            title: 'Use BIDMAS / order of operations & solve missing letters',
            cambridgeCode: '6Ni.01',
            videoTitle: 'BIDMAS Boss Level & Mystery Letters',
            duration: 32,
            scene: 'algebraScale',
            subtitleSteps: [
              { time: 0, text: 'Always follow BIDMAS: Brackets, Indices, Division & Multiplication, then Addition & Subtraction!', keywords: [{ word: 'brackets', hint: 'أقواس', def: 'Always compute inside ( ) first' }] },
              { time: 16, text: 'In 3 + 4 × 5, multiply FIRST (4×5=20), then add 3 to get 23!', keywords: [{ word: 'variable', hint: 'متغير', def: 'A letter representing an unknown number' }] }
            ],
            checkpoint: {
              question: 'What is 2 + 5 × 3 using BIDMAS?',
              choices: ['21', '17', '10'],
              answer: '17',
              explanation: 'Multiply first: 5 × 3 = 15, then 2 + 15 = 17!'
            },
            keywords: [
              { word: 'BIDMAS', arabic: 'ترتيب العمليات', def: 'Brackets → Indices → Div/Mult → Add/Sub.' },
              { word: 'Equation', arabic: 'معادلة', def: 'Balanced statement with an = sign.' }
            ],
            example: {
              prompt: 'Solve: 2x + 4 = 14.',
              visual: { kind: 'balanceScale', left: '2x + 4', right: '14' },
              solutionSteps: [
                'Subtract 4 from both sides: 2x = 10.',
                'Divide by 2: x = 5!'
              ],
              answer: '5'
            },
            generatorKey: 'linear_equation',
            questionBank: [
              {
                type: 'input',
                prompt: 'Evaluate: (6 + 4) × 3 − 5 = ?',
                visual: { kind: 'balanceScale', left: '(6+4)×3−5', right: '?' },
                answer: '25',
                explanation: 'Brackets first: 10 × 3 − 5 = 30 − 5 = 25.'
              }
            ]
          })
        ]
      },
      {
        id: 'g6-tD',
        letter: 'D',
        title: 'Triangles, Angles & Probability',
        cambridgeStrand: 'Geometry & Probability (6Gg, 6Sp)',
        skills: [
          makeSkill({
            id: 'cm6-d1',
            code: 'CM6.D1',
            grade: 6,
            topicId: 'g6-tD',
            title: 'Angles in a triangle & probability scale (0 to 1)',
            cambridgeCode: '6Gg.09',
            videoTitle: 'The 180° Triangle Secret & Fair Spinners',
            duration: 32,
            scene: 'geometryShapes',
            subtitleSteps: [
              { time: 0, text: 'No matter how you stretch a triangle, its 3 interior angles ALWAYS add up to 180°!', keywords: [{ word: 'interior angle', hint: 'زاوية داخلية', def: 'Angle inside a polygon' }] },
              { time: 16, text: 'Probability ranges from 0 (Impossible) through 0.5 (Even Chance) to 1 (Certain).', keywords: [{ word: 'probability', hint: 'الاحتمال', def: 'Likelihood of an event happening' }] }
            ],
            checkpoint: {
              question: 'A triangle has angles 60° and 70°. What is the missing 3rd angle?',
              choices: ['40°', '50°', '60°'],
              answer: '50°',
              explanation: '180 − (60 + 70) = 180 − 130 = 50°!'
            },
            keywords: [
              { word: '180° Sum', arabic: 'مجموع زوايا المثلث', def: 'Sum of all 3 interior angles in any triangle.' },
              { word: 'Even Chance', arabic: 'فرصة متساوية', def: 'Probability of 1/2 or 50% (like flipping Heads).' }
            ],
            example: {
              prompt: 'Find the missing angle in a right triangle with a 35° angle.',
              visual: { kind: 'shapeCard', shape: 'triangle', sides: 3 },
              solutionSteps: [
                'A right angle is 90°.',
                '180° − 90° − 35° = 55°!'
              ],
              answer: '55'
            },
            questionBank: [
              {
                type: 'input',
                prompt: 'A triangle has angles 45° and 55°. Find the third angle (in degrees).',
                visual: { kind: 'shapeCard', shape: 'triangle', sides: 3 },
                answer: '80',
                explanation: '180 − (45 + 55) = 180 − 100 = 80°.'
              },
              {
                type: 'choice',
                prompt: 'What is the probability of rolling an EVEN number on a fair 6-sided die?',
                visual: { kind: 'fractionCompare', num: 3, den: 6 },
                choices: ['1/6', '1/3', '1/2', '2/3'],
                answer: '1/2',
                explanation: 'Even numbers are 2, 4, 6 → 3 out of 6 = 1/2.'
              }
            ]
          })
        ]
      }
    ]
  }
};
