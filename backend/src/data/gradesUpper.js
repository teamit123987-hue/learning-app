import { makeSkill } from './curriculumHelpers.js';

export const GRADES_UPPER = {
  7: {
    grade: 7,
    label: 'Grade 7',
    stage: 'Cambridge Lower Secondary • Stage 7',
    band: 'Young Scholars',
    cefr: 'Lower Secondary Y7',
    emoji: '📖',
    color: '#132645',
    description: 'Directed integers, primes/HCF/LCM, algebraic expressions & linear equations, parallel angles.',
    topics: [
      {
        id: 'g7-tA',
        letter: 'A',
        title: 'Integers, Factors & Primes',
        cambridgeStrand: 'Number (7Ni)',
        skills: [
          makeSkill({
            id: 'cm7-a1',
            code: 'CM7.A1',
            grade: 7,
            topicId: 'g7-tA',
            title: 'Directed numbers & prime factorisation (HCF / LCM)',
            cambridgeCode: '7Ni.04',
            videoTitle: 'Factor Trees & Multiplying Negative Integers',
            duration: 36,
            scene: 'numberLine',
            subtitleSteps: [
              { time: 0, text: 'Every whole number above 1 breaks down uniquely into Prime building blocks!', keywords: [{ word: 'prime factor', hint: 'عامل أولي', def: 'A prime number that divides a number exactly' }] },
              { time: 18, text: 'With negatives: adding a negative moves LEFT, and (−3) × (−4) = +12!', keywords: [{ word: 'integer', hint: 'عدد صحيح', def: 'Any positive/negative whole number or zero' }] }
            ],
            checkpoint: {
              question: 'What is (−4) × (−5)?',
              choices: ['−20', '20', '−9'],
              answer: '20',
              explanation: 'A negative times a negative gives a positive product: +20!'
            },
            keywords: [
              { word: 'HCF', arabic: 'العامل المشترك الأكبر', def: 'Highest Common Factor shared by two numbers.' },
              { word: 'LCM', arabic: 'المضاعف المشترك الأصغر', def: 'Lowest Common Multiple of two numbers.' }
            ],
            example: {
              prompt: 'Find the HCF of 18 and 24.',
              visual: { kind: 'arrayDots', rows: 3, cols: 6 },
              solutionSteps: [
                'Factors of 18: 1, 2, 3, 6, 9, 18.',
                'Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. Largest shared is 6!'
              ],
              answer: '6'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'What is the prime factorisation of 24?',
                visual: { kind: 'arrayDots', rows: 4, cols: 6 },
                choices: ['2² × 3', '2³ × 3', '2 × 3²', '4 × 6'],
                answer: '2³ × 3',
                explanation: '2 × 2 × 2 × 3 = 8 × 3 = 24.'
              },
              {
                type: 'input',
                prompt: 'Find the LCM of 6 and 8.',
                visual: { kind: 'numberLineJump', start: 0, jump: 24, min: 0, max: 30 },
                answer: '24',
                explanation: 'Multiples of 8: 8, 16, 24 (6 divides 24 cleanly!).'
              }
            ]
          })
        ]
      },
      {
        id: 'g7-tB',
        letter: 'B',
        title: 'Algebraic Expressions & Equations',
        cambridgeStrand: 'Algebra (7Ae)',
        skills: [
          makeSkill({
            id: 'cm7-b1',
            code: 'CM7.B1',
            grade: 7,
            topicId: 'g7-tB',
            title: 'Collect like terms, expand brackets & solve linear equations',
            cambridgeCode: '7Ae.03 / 7Ae.06',
            videoTitle: 'Balancing Equations & Collecting Like Terms',
            duration: 38,
            scene: 'algebraScale',
            subtitleSteps: [
              { time: 0, text: 'Like terms share the exact same letter power: 3x + 5x = 8x, while 2y stays separate.', keywords: [{ word: 'like terms', hint: 'حدود متشابهة', def: 'Terms with identical variable parts' }] },
              { time: 19, text: 'To solve 3x + 4 = 19, keep the balance scale equal: subtract 4, then divide by 3!', keywords: [{ word: 'coefficient', hint: 'المعامل', def: 'Number multiplying a variable (like 3 in 3x)' }] }
            ],
            checkpoint: {
              question: 'Simplify: 5a + 2b − 2a + 4b',
              choices: ['3a + 6b', '7a + 6b', '9ab'],
              answer: '3a + 6b',
              explanation: '(5a − 2a) = 3a and (2b + 4b) = 6b.'
            },
            keywords: [
              { word: 'Expand', arabic: 'فك الأقواس', def: 'Multiply every term inside brackets by the outside term.' },
              { word: 'Like Terms', arabic: 'حدود متشابهة', def: 'Terms that can be combined directly.' }
            ],
            example: {
              prompt: 'Expand 3(2x + 5).',
              visual: { kind: 'balanceScale', left: '3(2x + 5)', right: '6x + 15' },
              solutionSteps: [
                'Multiply 3 by 2x to get 6x.',
                'Multiply 3 by 5 to get 15 → 6x + 15!'
              ],
              answer: '6x + 15'
            },
            generatorKey: 'linear_equation',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Expand and simplify: 4(x + 3) + 2x',
                visual: { kind: 'balanceScale', left: '4(x+3)+2x', right: '?' },
                choices: ['6x + 3', '6x + 12', '4x + 12', '8x + 3'],
                answer: '6x + 12',
                explanation: '4x + 12 + 2x = 6x + 12.'
              }
            ]
          })
        ]
      },
      {
        id: 'g7-tC',
        letter: 'C',
        title: 'Angles & Polygons',
        cambridgeStrand: 'Geometry (7Gg)',
        skills: [
          makeSkill({
            id: 'cm7-c1',
            code: 'CM7.C1',
            grade: 7,
            topicId: 'g7-tC',
            title: 'Angles on a straight line, around a point & quadrilaterals',
            cambridgeCode: '7Gg.11 / 7Gg.12',
            videoTitle: '180° Straight Lines & 360° Full Turns',
            duration: 32,
            scene: 'geometryShapes',
            subtitleSteps: [
              { time: 0, text: 'Angles meeting on a straight line always total 180°, and around a full point total 360°!', keywords: [{ word: 'supplementary', hint: 'متكاملة', def: 'Angles adding up to 180°' }] },
              { time: 16, text: 'All 4 interior angles inside any quadrilateral always sum to 360°!', keywords: [{ word: 'quadrilateral', hint: 'شكل رباعي', def: 'Any 4-sided polygon' }] }
            ],
            checkpoint: {
              question: 'Two angles sit on a straight line. One is 115°. What is the other?',
              choices: ['55°', '65°', '75°'],
              answer: '65°',
              explanation: '180° − 115° = 65°!'
            },
            keywords: [
              { word: 'Vertically Opposite', arabic: 'متقابلة بالرأس', def: 'Opposite angles formed by crossing lines are equal.' },
              { word: 'Quadrilateral', arabic: 'رباعي الأضلاع', def: 'Four-sided shape whose angles sum to 360°.' }
            ],
            example: {
              prompt: 'Three angles around a point are 100°, 120°, and x. Find x.',
              visual: { kind: 'shapeCard', shape: 'circle', sides: 0 },
              solutionSteps: [
                'Full turn = 360°.',
                '360 − (100 + 120) = 360 − 220 = 140°!'
              ],
              answer: '140'
            },
            questionBank: [
              {
                type: 'input',
                prompt: 'A quadrilateral has angles 90°, 95°, 85°, and x. Find x (in degrees).',
                visual: { kind: 'shapeCard', shape: 'square', sides: 4 },
                answer: '90',
                explanation: '360 − (90 + 95 + 85) = 360 − 270 = 90°.'
              }
            ]
          })
        ]
      },
      {
        id: 'g7-tD',
        letter: 'D',
        title: 'Mean, Range & Data Handling',
        cambridgeStrand: 'Statistics (7Ss)',
        skills: [
          makeSkill({
            id: 'cm7-d1',
            code: 'CM7.D1',
            grade: 7,
            topicId: 'g7-tD',
            title: 'Calculate mean & range to compare distributions',
            cambridgeCode: '7Ss.04',
            videoTitle: 'Computing the Mean & Measuring Spread with Range',
            duration: 32,
            scene: 'statisticsChart',
            subtitleSteps: [
              { time: 0, text: 'The Mean is the fair share average: add ALL values and divide by how many values there are!', keywords: [{ word: 'mean', hint: 'المتوسط الحسابي', def: 'Total sum ÷ count of numbers' }] },
              { time: 16, text: 'The Range = Highest − Lowest, showing how spread out the data is.', keywords: [{ word: 'range', hint: 'المدى', def: 'Difference between largest and smallest values' }] }
            ],
            checkpoint: {
              question: 'Find the MEAN of: 4, 6, 8, 10.',
              choices: ['6', '7', '8'],
              answer: '7',
              explanation: '(4 + 6 + 8 + 10) ÷ 4 = 28 ÷ 4 = 7!'
            },
            keywords: [
              { word: 'Mean', arabic: 'المتوسط', def: 'Sum of data divided by number of items.' },
              { word: 'Range', arabic: 'المدى', def: 'Maximum value minus minimum value.' }
            ],
            example: {
              prompt: 'Find the range of: 12, 19, 7, 25, 14.',
              visual: { kind: 'dotGrid', count: 5, emoji: '📊' },
              solutionSteps: [
                'Maximum = 25, Minimum = 7.',
                'Range = 25 − 7 = 18!'
              ],
              answer: '18'
            },
            questionBank: [
              {
                type: 'input',
                prompt: 'Find the MEAN of: 5, 8, 9, 10, 8.',
                visual: { kind: 'dotGrid', count: 5, emoji: '📈' },
                answer: '8',
                explanation: '(5+8+9+10+8) = 40; 40 ÷ 5 = 8.'
              }
            ]
          })
        ]
      }
    ]
  },

  8: {
    grade: 8,
    label: 'Grade 8',
    stage: 'Cambridge Lower Secondary • Stage 8',
    band: 'Young Scholars',
    cefr: 'Lower Secondary Y8',
    emoji: '⚖️',
    color: '#132645',
    description: 'Indices & percentage change, linear functions y = mx + c, Pythagoras & area of circles.',
    topics: [
      {
        id: 'g8-tA',
        letter: 'A',
        title: 'Indices & Percentage Change',
        cambridgeStrand: 'Number (8Ni, 8Nf)',
        skills: [
          makeSkill({
            id: 'cm8-a1',
            code: 'CM8.A1',
            grade: 8,
            topicId: 'g8-tA',
            title: 'Laws of indices & percentage multipliers',
            cambridgeCode: '8Ni.02',
            videoTitle: 'Index Laws & Multiplier Shortcuts',
            duration: 36,
            scene: 'percentBar',
            subtitleSteps: [
              { time: 0, text: 'When multiplying powers with the same base, ADD the exponents: a³ × a⁴ = a⁷!', keywords: [{ word: 'index', hint: 'الأس', def: 'Exponent showing repeated multiplication' }] },
              { time: 18, text: 'To increase by 15%, multiply by 1.15; to decrease by 15%, multiply by 0.85!', keywords: [{ word: 'multiplier', hint: 'المعامل الضربي', def: 'Decimal factor used for fast % changes' }] }
            ],
            checkpoint: {
              question: 'Simplify: x⁵ × x²',
              choices: ['x³', 'x⁷', 'x¹⁰'],
              answer: 'x⁷',
              explanation: 'Add powers when multiplying same bases: 5 + 2 = 7 → x⁷.'
            },
            keywords: [
              { word: 'Index Law (×)', arabic: 'قانون الأسس', def: 'xᵃ × xᵇ = xᵃ⁺ᵇ.' },
              { word: 'Multiplier', arabic: 'معامل النسبة', def: '1 + r for increase, 1 − r for decrease.' }
            ],
            example: {
              prompt: 'Increase 200 by 15%.',
              visual: { kind: 'percentBar', percent: 15, total: 200 },
              solutionSteps: [
                'Multiplier = 1 + 0.15 = 1.15.',
                '200 × 1.15 = 230!'
              ],
              answer: '230'
            },
            generatorKey: 'percent_of_number',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Simplify: (y⁶) ÷ (y²)',
                visual: { kind: 'balanceScale', left: 'y⁶ ÷ y²', right: '?' },
                choices: ['y³', 'y⁴', 'y⁸', 'y¹²'],
                answer: 'y⁴',
                explanation: 'When dividing same bases, subtract indices: 6 − 2 = 4.'
              }
            ]
          })
        ]
      },
      {
        id: 'g8-tB',
        letter: 'B',
        title: 'Linear Functions y = mx + c',
        cambridgeStrand: 'Algebra (8As)',
        skills: [
          makeSkill({
            id: 'cm8-b1',
            code: 'CM8.B1',
            grade: 8,
            topicId: 'g8-tB',
            title: 'Gradient (m) and y-intercept (c) of straight-line graphs',
            cambridgeCode: '8As.05',
            videoTitle: 'Unlocking Gradient & Intercept in y = mx + c',
            duration: 38,
            scene: 'coordinateGrid',
            subtitleSteps: [
              { time: 0, text: 'In y = mx + c, m is the gradient (steepness = rise ÷ run)!', keywords: [{ word: 'gradient', hint: 'الميل', def: 'Steepness of a line (change in y ÷ change in x)' }] },
              { time: 19, text: 'And c is the y-intercept — the exact height where the line crosses the y-axis!', keywords: [{ word: 'y-intercept', hint: 'المقطع الصادي', def: 'Point (0, c) on the y-axis' }] }
            ],
            checkpoint: {
              question: 'What is the gradient and y-intercept of y = 3x − 2?',
              choices: ['m = 3, c = −2', 'm = −2, c = 3', 'm = 3, c = 2'],
              answer: 'm = 3, c = −2',
              explanation: 'Compare directly with y = mx + c: m = 3 and c = −2.'
            },
            keywords: [
              { word: 'Gradient (m)', arabic: 'الميل', def: 'Vertical rise divided by horizontal run.' },
              { word: 'y-intercept (c)', arabic: 'تقاطع المحور الصادي', def: 'Value of y when x = 0.' }
            ],
            example: {
              prompt: 'Find y when x = 4 on the line y = 2x + 3.',
              visual: { kind: 'coordPoint', x: 4, y: 11, m: 2, c: 3 },
              solutionSteps: [
                'Substitute x = 4 into y = 2x + 3.',
                'y = 2(4) + 3 = 8 + 3 = 11!'
              ],
              answer: '11'
            },
            generatorKey: 'gradient_line',
            questionBank: [
              {
                type: 'choice',
                prompt: 'A line passes through (0, 2) and (2, 8). What is its gradient?',
                visual: { kind: 'coordPoint', x: 2, y: 8, m: 3, c: 2 },
                choices: ['2', '3', '4', '6'],
                answer: '3',
                explanation: 'Gradient = (8 − 2) ÷ (2 − 0) = 6 ÷ 2 = 3.'
              }
            ]
          })
        ]
      },
      {
        id: 'g8-tC',
        letter: 'C',
        title: 'Pythagoras & Circles',
        cambridgeStrand: 'Geometry (8Gg)',
        skills: [
          makeSkill({
            id: 'cm8-c1',
            code: 'CM8.C1',
            grade: 8,
            topicId: 'g8-tC',
            title: 'Circumference of circles & right-triangle sides',
            cambridgeCode: '8Gg.02',
            videoTitle: 'Pi (π), Circle Circumference & 3-4-5 Triangles',
            duration: 36,
            scene: 'geometryShapes',
            subtitleSteps: [
              { time: 0, text: 'Circumference of a circle equals π × diameter (or 2πr), where π ≈ 3.14!', keywords: [{ word: 'circumference', hint: 'محيط الدائرة', def: 'Distance around the edge of a circle' }] },
              { time: 18, text: 'In right triangles, Pythagoras says a² + b² = c² for the longest hypotenuse c!', keywords: [{ word: 'hypotenuse', hint: 'الوتر', def: 'Longest side opposite the 90° angle' }] }
            ],
            checkpoint: {
              question: 'A right triangle has legs 3 cm and 4 cm. What is the hypotenuse c?',
              choices: ['5 cm', '6 cm', '7 cm'],
              answer: '5 cm',
              explanation: '3² + 4² = 9 + 16 = 25, and √25 = 5 cm!'
            },
            keywords: [
              { word: 'Circumference', arabic: 'محيط الدائرة', def: 'C = πd = 2πr.' },
              { word: 'Pythagoras', arabic: 'فيثاغورس', def: 'a² + b² = c² in any right-angled triangle.' }
            ],
            example: {
              prompt: 'Find the hypotenuse of a right triangle with legs 6 cm and 8 cm.',
              visual: { kind: 'shapeCard', shape: 'triangle', sides: 3 },
              solutionSteps: [
                'c² = 6² + 8² = 36 + 64 = 100.',
                'c = √100 = 10 cm!'
              ],
              answer: '10'
            },
            questionBank: [
              {
                type: 'input',
                prompt: 'A right triangle has legs 5 cm and 12 cm. Find the hypotenuse (cm).',
                visual: { kind: 'shapeCard', shape: 'triangle', sides: 3 },
                answer: '13',
                explanation: '5² + 12² = 25 + 144 = 169; √169 = 13 cm.'
              },
              {
                type: 'choice',
                prompt: 'Using π ≈ 3.14, what is the circumference of a circle with diameter 10 cm?',
                visual: { kind: 'shapeCard', shape: 'circle', sides: 0 },
                choices: ['15.7 cm', '31.4 cm', '62.8 cm', '314 cm'],
                answer: '31.4 cm',
                explanation: 'C = π × d = 3.14 × 10 = 31.4 cm.'
              }
            ]
          })
        ]
      },
      {
        id: 'g8-tD',
        letter: 'D',
        title: 'Two-Way Tables & Probability',
        cambridgeStrand: 'Probability (8Sp)',
        skills: [
          makeSkill({
            id: 'cm8-d1',
            code: 'CM8.D1',
            grade: 8,
            topicId: 'g8-tD',
            title: 'Mutually exclusive events & complementary probability',
            cambridgeCode: '8Sp.01',
            videoTitle: 'Complementary Probabilities Always Sum to 1',
            duration: 30,
            scene: 'statisticsChart',
            subtitleSteps: [
              { time: 0, text: 'If an event happens OR does not happen, their probabilities always add up to 1!', keywords: [{ word: 'complement', hint: 'المتمم', def: 'P(not A) = 1 − P(A)' }] },
              { time: 15, text: 'So if P(rain) = 0.35, then P(no rain) = 1 − 0.35 = 0.65!', keywords: [{ word: 'mutually exclusive', hint: 'متنافية', def: 'Events that cannot happen at the same time' }] }
            ],
            checkpoint: {
              question: 'If the probability of winning is 0.42, what is the probability of NOT winning?',
              choices: ['0.48', '0.58', '0.68'],
              answer: '0.58',
              explanation: '1 − 0.42 = 0.58!'
            },
            keywords: [
              { word: 'Complement', arabic: 'الحدث المتمم', def: 'Everything outside the event; sums to 1.' }
            ],
            example: {
              prompt: 'A spinner lands on Red (0.3), Blue (0.45), or Green. Find P(Green).',
              visual: { kind: 'percentBar', percent: 25, total: 100 },
              solutionSteps: [
                'All outcomes sum to 1.',
                'P(Green) = 1 − (0.3 + 0.45) = 1 − 0.75 = 0.25!'
              ],
              answer: '0.25'
            },
            questionBank: [
              {
                type: 'input',
                prompt: 'A bag has probabilities: Red = 0.2, Yellow = 0.5, Blue = x. Find x.',
                visual: { kind: 'percentBar', percent: 30, total: 100 },
                answer: '0.3',
                explanation: '1 − (0.2 + 0.5) = 0.3.'
              }
            ]
          })
        ]
      }
    ]
  },

  9: {
    grade: 9,
    label: 'Grade 9',
    stage: 'Cambridge Lower Secondary Checkpoint • Stage 9',
    band: 'Young Scholars',
    cefr: 'Lower Secondary Checkpoint',
    emoji: '🎓',
    color: '#132645',
    description: 'Standard form, simultaneous & quadratic equations, trigonometry basics & compound measures.',
    topics: [
      {
        id: 'g9-tA',
        letter: 'A',
        title: 'Standard Form & Surds',
        cambridgeStrand: 'Number (9Ni)',
        skills: [
          makeSkill({
            id: 'cm9-a1',
            code: 'CM9.A1',
            grade: 9,
            topicId: 'g9-tA',
            title: 'Write & calculate with numbers in Standard Form (A × 10ⁿ)',
            cambridgeCode: '9Ni.01',
            videoTitle: 'Writing Huge & Tiny Science Numbers in Standard Form',
            duration: 36,
            scene: 'placeValue',
            subtitleSteps: [
              { time: 0, text: 'Standard form writes numbers as A × 10ⁿ, where A is strictly between 1 and 10 (1 ≤ A < 10)!', keywords: [{ word: 'standard form', hint: 'الصيغة القياسية العلمية', def: 'Scientific notation A × 10ⁿ' }] },
              { time: 18, text: 'So 45,000 becomes 4.5 × 10⁴, and 0.0032 becomes 3.2 × 10⁻³!', keywords: [{ word: 'power of 10', hint: 'قوى العشرة', def: 'Counts decimal place shifts' }] }
            ],
            checkpoint: {
              question: 'Write 72,000 in standard form.',
              choices: ['72 × 10³', '7.2 × 10⁴', '0.72 × 10⁵'],
              answer: '7.2 × 10⁴',
              explanation: '7.2 is between 1 and 10, shifted 4 places from 72,000 → 7.2 × 10⁴!'
            },
            keywords: [
              { word: 'Standard Form', arabic: 'الصورة العلمية', def: 'A × 10ⁿ where 1 ≤ A < 10.' }
            ],
            example: {
              prompt: 'Convert 0.0049 into standard form.',
              visual: { kind: 'baseTen', tens: 4, ones: 9 },
              solutionSteps: [
                'Move decimal point 3 places right to get 4.9.',
                'Small numbers use negative powers: 4.9 × 10⁻³!'
              ],
              answer: '4.9 × 10^-3'
            },
            questionBank: [
              {
                type: 'choice',
                prompt: 'Which equals 6.3 × 10⁵ as an ordinary number?',
                visual: { kind: 'baseTen', tens: 6, ones: 3 },
                choices: ['63,000', '630,000', '6,300,000'],
                answer: '630,000',
                explanation: 'Move decimal 5 places right: 630,000.'
              },
              {
                type: 'choice',
                prompt: 'Simplify (2 × 10³) × (4 × 10⁴).',
                visual: { kind: 'balanceScale', left: '(2×10³)(4×10⁴)', right: '8×10⁷' },
                choices: ['6 × 10⁷', '8 × 10⁷', '8 × 10¹²'],
                answer: '8 × 10⁷',
                explanation: '2×4 = 8 and 10³ × 10⁴ = 10⁷.'
              }
            ]
          })
        ]
      },
      {
        id: 'g9-tB',
        letter: 'B',
        title: 'Simultaneous Equations & Quadratics',
        cambridgeStrand: 'Algebra (9Ae)',
        skills: [
          makeSkill({
            id: 'cm9-b1',
            code: 'CM9.B1',
            grade: 9,
            topicId: 'g9-tB',
            title: 'Solve simultaneous linear equations & expand double brackets',
            cambridgeCode: '9Ae.07',
            videoTitle: 'Elimination Method & Double Brackets (FOIL)',
            duration: 40,
            scene: 'algebraScale',
            subtitleSteps: [
              { time: 0, text: 'To solve two equations with x and y together, add or subtract them to eliminate one variable!', keywords: [{ word: 'simultaneous', hint: 'معادلات آنية', def: 'Two equations solved together for shared x and y' }] },
              { time: 20, text: 'When expanding (x + 2)(x + 3), multiply every term: x² + 3x + 2x + 6 = x² + 5x + 6!', keywords: [{ word: 'quadratic', hint: 'معادلة تربيعية', def: 'Expression with highest power x²' }] }
            ],
            checkpoint: {
              question: 'If x + y = 10 and x − y = 4, what is x?',
              choices: ['6', '7', '8'],
              answer: '7',
              explanation: 'Add both equations: 2x = 14 → x = 7 (and y = 3)!'
            },
            keywords: [
              { word: 'Elimination', arabic: 'الحذف', def: 'Add/subtract equations to cancel one letter.' },
              { word: 'Quadratic', arabic: 'تربيعي', def: 'ax² + bx + c form.' }
            ],
            example: {
              prompt: 'Expand and simplify (x + 4)(x + 5).',
              visual: { kind: 'balanceScale', left: '(x + 4)(x + 5)', right: 'x² + 9x + 20' },
              solutionSteps: [
                'x·x + 5x + 4x + 4·5',
                '= x² + 9x + 20!'
              ],
              answer: 'x² + 9x + 20'
            },
            generatorKey: 'linear_equation',
            questionBank: [
              {
                type: 'choice',
                prompt: 'Expand (x + 3)(x − 2).',
                visual: { kind: 'balanceScale', left: '(x+3)(x−2)', right: '?' },
                choices: ['x² + x − 6', 'x² − x − 6', 'x² + 5x − 6', 'x² + x + 6'],
                answer: 'x² + x − 6',
                explanation: 'x² − 2x + 3x − 6 = x² + x − 6.'
              },
              {
                type: 'input',
                prompt: 'Solve simultaneous equations: 2x + y = 13 and x − y = 2. Find x.',
                visual: { kind: 'balanceScale', left: '2x+y=13, x−y=2', right: 'x=?' },
                answer: '5',
                explanation: 'Add both equations: 3x = 15, so x = 5.'
              }
            ]
          })
        ]
      },
      {
        id: 'g9-tC',
        letter: 'C',
        title: 'Right-Triangle Trigonometry & Bearings',
        cambridgeStrand: 'Geometry (9Gg)',
        skills: [
          makeSkill({
            id: 'cm9-c1',
            code: 'CM9.C1',
            grade: 9,
            topicId: 'g9-tC',
            title: 'Use SOH-CAH-TOA ratios & interior polygon sums',
            cambridgeCode: '9Gg.04',
            videoTitle: 'SOH-CAH-TOA & Interior Angles of Polygons',
            duration: 38,
            scene: 'geometryShapes',
            subtitleSteps: [
              { time: 0, text: 'In any n-sided polygon, total interior angles = (n − 2) × 180°!', keywords: [{ word: 'polygon', hint: 'مضلع', def: 'Closed flat shape with straight sides' }] },
              { time: 19, text: 'In right triangles, remember SOH-CAH-TOA: Sin = Opp/Hyp, Cos = Adj/Hyp, Tan = Opp/Adj!', keywords: [{ word: 'trigonometry', hint: 'حساب المثلثات', def: 'Connects angles and side ratios in triangles' }] }
            ],
            checkpoint: {
              question: 'What is the sum of interior angles in a regular pentagon (n = 5)?',
              choices: ['360°', '540°', '720°'],
              answer: '540°',
              explanation: '(5 − 2) × 180° = 3 × 180° = 540°!'
            },
            keywords: [
              { word: 'SOH-CAH-TOA', arabic: 'النسب المثلثية', def: 'Sine, Cosine, Tangent triangle ratios.' },
              { word: 'Interior Sum', arabic: 'مجموع الزوايا الداخلية', def: '(n − 2) × 180°.' }
            ],
            example: {
              prompt: 'Find one interior angle of a regular hexagon (6 sides).',
              visual: { kind: 'shapeCard', shape: 'hexagon', sides: 6 },
              solutionSteps: [
                'Total sum = (6 − 2) × 180° = 720°.',
                'Divide by 6 equal angles: 720° ÷ 6 = 120°!'
              ],
              answer: '120'
            },
            questionBank: [
              {
                type: 'input',
                prompt: 'Calculate the sum of interior angles of an octagon (8 sides) in degrees.',
                visual: { kind: 'shapeCard', shape: 'hexagon', sides: 8 },
                answer: '1080',
                explanation: '(8 − 2) × 180 = 6 × 180 = 1080°.'
              },
              {
                type: 'choice',
                prompt: 'In a right triangle, Opposite = 6 and Hypotenuse = 12. What is sin(θ)?',
                visual: { kind: 'shapeCard', shape: 'triangle', sides: 3 },
                choices: ['0.25', '0.5', '0.75', '2'],
                answer: '0.5',
                explanation: 'sin(θ) = Opposite / Hypotenuse = 6 / 12 = 0.5.'
              }
            ]
          })
        ]
      },
      {
        id: 'g9-tD',
        letter: 'D',
        title: 'Compound Measures: Speed, Distance & Time',
        cambridgeStrand: 'Measure & Checkpoint (9Gt)',
        skills: [
          makeSkill({
            id: 'cm9-d1',
            code: 'CM9.D1',
            grade: 9,
            topicId: 'g9-tD',
            title: 'Solve Speed = Distance ÷ Time & density problems',
            cambridgeCode: '9Gt.01',
            videoTitle: 'The SDT Triangle for Speed, Distance & Time',
            duration: 34,
            scene: 'coordinateGrid',
            subtitleSteps: [
              { time: 0, text: 'Use the magic SDT pyramid: Speed = Distance ÷ Time, Distance = Speed × Time!', keywords: [{ word: 'speed', hint: 'السرعة', def: 'Distance travelled per unit of time' }] },
              { time: 17, text: 'Always check matching units! 180 km in 3 hours gives 180 ÷ 3 = 60 km/h!', keywords: [{ word: 'compound measure', hint: 'قياس مركب', def: 'Combines two units like km/h or g/cm³' }] }
            ],
            checkpoint: {
              question: 'A train travels 240 km in 4 hours. What is its average speed?',
              choices: ['50 km/h', '60 km/h', '80 km/h'],
              answer: '60 km/h',
              explanation: 'Speed = Distance ÷ Time = 240 ÷ 4 = 60 km/h!'
            },
            keywords: [
              { word: 'Speed (D ÷ T)', arabic: 'السرعة', def: 'Rate of distance over time.' },
              { word: 'Density (M ÷ V)', arabic: 'الكثافة', def: 'Mass divided by Volume.' }
            ],
            example: {
              prompt: 'How far does a car travel in 2.5 hours at 80 km/h?',
              visual: { kind: 'coordPoint', x: 2.5, y: 200, m: 80, c: 0 },
              solutionSteps: [
                'Distance = Speed × Time.',
                '80 × 2.5 = 200 km!'
              ],
              answer: '200'
            },
            questionBank: [
              {
                type: 'input',
                prompt: 'A cyclist rides 45 km at 15 km/h. How many hours does the trip take?',
                visual: { kind: 'coordPoint', x: 3, y: 45, m: 15, c: 0 },
                answer: '3',
                explanation: 'Time = Distance ÷ Speed = 45 ÷ 15 = 3 hours.'
              }
            ]
          })
        ]
      }
    ]
  }
};
