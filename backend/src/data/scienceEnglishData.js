/**
 * Grade-calibrated Cambridge Science, Cambridge English, Games, Checkpoint Quizzes,
 * Journey Atlas & Mascot Awards for Grades 1–9.
 */

export const SCIENCE_MODULES = {
  lower: {
    stage: 'Cambridge Primary Science • Stages 1–3',
    strands: [
      {
        id: 'sci-bio-1',
        strand: 'Biology',
        icon: '🌿',
        title: 'Living Things & Plant Parts',
        summary: 'Roots drink water from soil, stems carry nutrients, leaves use sunlight to make food, and flowers produce seeds!',
        experimentTitle: 'Plant Growth Explorer',
        experimentControls: ['Sunlight ☀️', 'Water 💧', 'Rich Soil 🌱'],
        factHint: 'النباتات تصنع غذاءها بعملية البناء الضوئي',
        check: {
          question: 'Which part of a plant anchors it in soil and absorbs water?',
          choices: ['Leaves', 'Roots', 'Petals'],
          answer: 'Roots',
          explanation: 'Roots grow underground to hold the plant steady and soak up water & minerals.'
        }
      },
      {
        id: 'sci-phy-1',
        strand: 'Physics',
        icon: '🧲',
        title: 'Forces, Magnets & Materials',
        summary: 'A push or pull changes how objects move. Magnets attract iron and steel, while wood and plastic are non-magnetic.',
        experimentTitle: 'Magnet Tester',
        experimentControls: ['Iron Nail 🔩', 'Wooden Spoon 🪵', 'Steel Key 🔑'],
        factHint: 'المغناطيس يجذب الحديد والفولاذ',
        check: {
          question: 'Which material will be attracted to a magnet?',
          choices: ['Plastic ruler', 'Iron paperclip', 'Rubber eraser'],
          answer: 'Iron paperclip',
          explanation: 'Iron is a magnetic metal!'
        }
      },
      {
        id: 'sci-earth-1',
        strand: 'Earth & Space',
        icon: '🌍',
        title: 'Day, Night & Earth’s Spin',
        summary: 'Earth spins once every 24 hours. The side facing the Sun experiences Day, while the side facing away has Night.',
        experimentTitle: 'Earth Rotation Viewer',
        experimentControls: ['Sunrise 🌅', 'Noon ☀️', 'Midnight 🌙'],
        factHint: 'تدور الأرض حول محورها كل ٢٤ ساعة',
        check: {
          question: 'What causes day and night on Earth?',
          choices: ['The Moon glowing', 'Earth spinning on its axis', 'Clouds blocking stars'],
          answer: 'Earth spinning on its axis',
          explanation: 'As Earth rotates, different halves face the Sun every 24 hours.'
        }
      }
    ]
  },
  middle: {
    stage: 'Cambridge Primary Science • Stages 4–6',
    strands: [
      {
        id: 'sci-che-2',
        strand: 'Chemistry',
        icon: '🧪',
        title: 'States of Matter & Reversible Changes',
        summary: 'Solids keep fixed shape, liquids flow to fit containers, and gases spread everywhere! Heating ice melts it; cooling water freezes it.',
        experimentTitle: 'Temperature State Changer',
        experimentControls: ['Solid Ice (-5°C) 🧊', 'Liquid Water (25°C) 💧', 'Steam Gas (105°C) 💨'],
        factHint: 'حالات المادة الثلاث: صلبة، سائلة، غازية',
        check: {
          question: 'What is the process called when liquid water turns into water vapor upon heating?',
          choices: ['Freezing', 'Evaporation', 'Condensation'],
          answer: 'Evaporation',
          explanation: 'Heating gives liquid particles energy to escape into gas (evaporation).'
        }
      },
      {
        id: 'sci-phy-2',
        strand: 'Physics',
        icon: '💡',
        title: 'Electrical Circuits & Conductors',
        summary: 'A complete closed loop with a cell (battery) and wires allows electric current to light a bulb. Metals conduct; plastics insulate.',
        experimentTitle: 'Simple Circuit Builder',
        experimentControls: ['Close Switch 🔌', 'Copper Wire 🟠', 'Plastic Gap 🚫'],
        factHint: 'الدائرة المغلقة تسمح بمرور التيار الكهربائي',
        check: {
          question: 'Why does a bulb NOT light when a switch in a series circuit is open?',
          choices: ['The battery is too strong', 'There is a gap breaking the circuit loop', 'Copper stops electricity'],
          answer: 'There is a gap breaking the circuit loop',
          explanation: 'Electricity can only flow around a complete, unbroken loop.'
        }
      },
      {
        id: 'sci-bio-2',
        strand: 'Biology',
        icon: '🦴',
        title: 'Skeletons, Muscles & Food Chains',
        summary: 'Our skeleton supports and protects organs while pairs of muscles contract and relax to move bones. Food chains begin with green producers!',
        experimentTitle: 'Food Chain Linker',
        experimentControls: ['Sun ☀️ → Grass 🌱', 'Grasshopper 🦗', 'Falcon 🦅'],
        factHint: 'السلسلة الغذائية تبدأ بالمنتجات النباتية',
        check: {
          question: 'In a food chain (Sun → Plant → Rabbit → Fox), what is the PRODUCER?',
          choices: ['Rabbit', 'Plant', 'Fox'],
          answer: 'Plant',
          explanation: 'Plants produce their own food using sunlight!'
        }
      }
    ]
  },
  upper: {
    stage: 'Cambridge Lower Secondary Science • Stages 7–9',
    strands: [
      {
        id: 'sci-bio-3',
        strand: 'Biology',
        icon: '🔬',
        title: 'Plant & Animal Cells + Photosynthesis',
        summary: 'Both plant and animal cells have a nucleus, cytoplasm, and cell membrane. Plant cells also have a rigid cell wall, vacuole, and chloroplasts!',
        experimentTitle: 'Microscope Cell Inspector',
        experimentControls: ['Nucleus (DNA Control)', 'Chloroplast (Photosynthesis)', 'Cell Membrane'],
        factHint: 'الخلية النباتية تحتوي على جدار خلوي وبلاستيدات خضراء',
        check: {
          question: 'Which organelle is found ONLY in plant cells (not animal cells) to absorb light energy?',
          choices: ['Nucleus', 'Cytoplasm', 'Chloroplast'],
          answer: 'Chloroplast',
          explanation: 'Chloroplasts contain green chlorophyll for photosynthesis.'
        }
      },
      {
        id: 'sci-che-3',
        strand: 'Chemistry',
        icon: '⚗️',
        title: 'Atoms, Elements & Neutralisation',
        summary: 'Elements contain one type of atom arranged on the Periodic Table. Acids (pH < 7) and Alkalis (pH > 7) react to form neutral Salt + Water (pH 7).',
        experimentTitle: 'pH Indicator Scale',
        experimentControls: ['Acid (pH 2) 🔴', 'Neutral Water (pH 7) 🟢', 'Alkali (pH 12) 🟣'],
        factHint: 'الحمض + القاعدة ينتج ملحاً وماءً (تعادل)',
        check: {
          question: 'What pH value represents a completely NEUTRAL solution like pure water?',
          choices: ['pH 1', 'pH 7', 'pH 14'],
          answer: 'pH 7',
          explanation: 'pH 7 sits right in the middle of the 0–14 pH scale.'
        }
      },
      {
        id: 'sci-phy-3',
        strand: 'Physics',
        icon: '🚀',
        title: 'Balanced Forces, Energy & Light',
        summary: 'Speed = Distance ÷ Time. Balanced forces cause zero acceleration. Energy is never created or destroyed — it transfers between stores!',
        experimentTitle: 'Force Balance Simulator',
        experimentControls: ['Balanced (10N ◀ ▶ 10N)', 'Net Right (25N ▶)', 'Gravity (9.8 N/kg)'],
        factHint: 'القوى المتوازنة تُبقي الجسم ساكناً أو بسرعة ثابتة',
        check: {
          question: 'A box is pushed right with 30 N and friction pulls left with 12 N. What is the resultant force?',
          choices: ['42 N left', '18 N right', '12 N right'],
          answer: '18 N right',
          explanation: '30 N − 12 N = 18 N to the right.'
        }
      }
    ]
  }
};

export const ENGLISH_MODULES = {
  lower: {
    stage: 'Cambridge Primary English • Stages 1–3',
    passageTitle: 'The Lantern Market Adventure',
    sentences: [
      'Early in the morning, Amir and Lina walked to the lively market with their notebook.',
      'They counted shiny lanterns, tasted sweet dates, and greeted every friendly shopkeeper.',
      'Before going home, Lina wrote three colorful sentences about what she saw.'
    ],
    vocab: [
      { word: 'Lively', arabic: 'حيوي ونشيط', def: 'Full of cheerful energy and bright movement.' },
      { word: 'Greeted', arabic: 'حيّا / رحّب', def: 'Said hello politely to someone.' },
      { word: 'Notebook', arabic: 'دفتر ملاحظات', def: 'A small book used for writing ideas.' }
    ],
    listeningPrompt: 'Amir and Lina visited the morning market and bought two glowing lanterns.',
    listeningQuestion: 'When did Amir and Lina visit the market?',
    listeningChoices: ['Early in the morning', 'Late at midnight', 'During a snowstorm'],
    listeningAnswer: 'Early in the morning',
    spellingWord: { word: 'STAR', clue: 'Shines brightly in the night sky', arabic: 'نجمة', emoji: '⭐' },
    writingPrompt: 'Write 2 short sentences about your favorite place to visit with family.',
    writingKeywords: ['morning', 'happy', 'saw']
  },
  middle: {
    stage: 'Cambridge Primary English • Stages 4–6',
    passageTitle: 'The Great Watchtower & Harbour',
    sentences: [
      'Last Friday, our Cambridge class visited an ancient stone fortress overlooking a peaceful harbour.',
      'From the tall round tower, we spotted wooden sailboats gliding smoothly across the turquoise sea.',
      'Our guide explained how clever engineers built thick walls hundreds of years ago to protect the town.'
    ],
    vocab: [
      { word: 'Ancient', arabic: 'قديم جداً', def: 'Belonging to the very distant past.' },
      { word: 'Harbour', arabic: 'ميناء', def: 'A sheltered coast area where boats dock safely.' },
      { word: 'Engineers', arabic: 'مهندسون', def: 'People who design and build strong structures.' }
    ],
    listeningPrompt: 'On Tuesday, Maya measured the height of the school library tower and sketched its stone arch.',
    listeningQuestion: 'What did Maya sketch at the school?',
    listeningChoices: ['A wooden boat', 'A stone arch', 'A mountain bridge'],
    listeningAnswer: 'A stone arch',
    spellingWord: { word: 'FORT', clue: 'Historic stone castle protecting a town', arabic: 'حصن', emoji: '🏰' },
    writingPrompt: 'Write 2–3 sentences describing a historic landmark using two descriptive adjectives.',
    writingKeywords: ['historic', 'tall', 'explored']
  },
  upper: {
    stage: 'Cambridge Lower Secondary English • Stages 7–9',
    passageTitle: 'Navigators of the Indian Ocean',
    sentences: [
      'For centuries, skilled navigators charted monsoon winds and star constellations to sail safely between distant ports.',
      'Although modern GPS satellites now guide ocean vessels, maritime museums preserve these compasses as symbols of ingenuity.',
      'Consequently, studying historical trade routes reveals how science, mathematics, and language connected diverse cultures.'
    ],
    vocab: [
      { word: 'Ingenuity', arabic: 'براعة وإبداع', def: 'Clever, inventive skill in solving hard problems.' },
      { word: 'Consequently', arabic: 'ونتيجةً لذلك', def: 'Formal linking adverb showing cause and result.' },
      { word: 'Preserve', arabic: 'يحافظ على', def: 'Protect heritage or evidence for future generations.' }
    ],
    listeningPrompt: 'Although renewable solar ships cost more initially, they significantly reduce ocean fuel emissions over time.',
    listeningQuestion: 'What key benefit of solar ships does the speaker emphasize?',
    listeningChoices: ['They reduce fuel emissions over time', 'They never need sunlight', 'They sail only on rivers'],
    listeningAnswer: 'They reduce fuel emissions over time',
    spellingWord: { word: 'PRISM', clue: 'Glass shape that splits light into a rainbow', arabic: 'منشور', emoji: '🔺' },
    writingPrompt: 'Write a structured persuasive paragraph using "Although" or "Consequently" about protecting our oceans.',
    writingKeywords: ['although', 'consequently', 'preserve']
  }
};

export function getGradeBandKey(grade) {
  if (grade <= 3) return 'lower';
  if (grade <= 6) return 'middle';
  return 'upper';
}

export function getGamesForGrade(grade) {
  const band = getGradeBandKey(grade);
  const bubblePairs =
    band === 'lower'
      ? [
          { id: 'p1', left: '5 + 4', right: '9', hint: '5 plus 4 equals 9', emoji: '🍎' },
          { id: 'p2', left: '1/2 of 10', right: '5', hint: 'Half of 10 is 5', emoji: '🍕' },
          { id: 'p3', left: '3 × 2', right: '6', hint: '3 groups of 2', emoji: '⭐' },
          { id: 'p4', left: '12 − 4', right: '8', hint: 'Count back 4 from 12', emoji: '🐪' },
          { id: 'p5', left: 'Triangle', right: '3 Sides', hint: 'Tri means 3', emoji: '🔺' }
        ]
      : band === 'middle'
      ? [
          { id: 'p1', left: '25%', right: '1/4', hint: '25 out of 100 = one quarter', emoji: '📊' },
          { id: 'p2', left: 'Area 6×4', right: '24 cm²', hint: 'Length × Width', emoji: '📐' },
          { id: 'p3', left: '0.7', right: '7/10', hint: 'Seven tenths', emoji: '💧' },
          { id: 'p4', left: '12 × 5', right: '60', hint: '10×5 + 2×5', emoji: '⛵' },
          { id: 'p5', left: 'Ratio 6:9', right: '2 : 3', hint: 'Divide both by 3', emoji: '⚖️' }
        ]
      : [
          { id: 'p1', left: '2x + 4 = 10', right: 'x = 3', hint: '2x = 6 → x = 3', emoji: '⚖️' },
          { id: 'p2', left: 'a³ × a⁴', right: 'a⁷', hint: 'Add indices when multiplying', emoji: '🚀' },
          { id: 'p3', left: '√144', right: '12', hint: '12 × 12 = 144', emoji: '🔢' },
          { id: 'p4', left: '180° − 65°', right: '115°', hint: 'Angles on a straight line', emoji: '📐' },
          { id: 'p5', left: '4.5 × 10³', right: '4,500', hint: 'Shift 3 places right', emoji: '🔬' }
        ];

  const builderSequences =
    band === 'lower'
      ? [
          { title: 'Order Numbers Smallest → Largest', items: ['7', '12', '18', '24', '31'] },
          { title: 'Build the Addition Fact', items: ['6', '+', '8', '=', '14'] },
          { title: 'Order Lengths Shortest → Longest', items: ['5 cm', '15 cm', '1 m', '5 m'] }
        ]
      : band === 'middle'
      ? [
          { title: 'Order Fractions & Decimals Smallest → Largest', items: ['0.2', '1/4', '0.5', '3/4', '0.9'] },
          { title: 'Order Temperatures Coldest → Warmest', items: ['−8°C', '−2°C', '0°C', '5°C', '14°C'] },
          { title: 'Order Metric Masses Lightest → Heaviest', items: ['50 g', '0.5 kg', '1.2 kg', '2,500 g'] }
        ]
      : [
          { title: 'Order Algebraic Solving Steps for 3x + 5 = 20', items: ['3x + 5 = 20', '3x = 20 − 5', '3x = 15', 'x = 15 ÷ 3', 'x = 5'] },
          { title: 'Order Standard Form Smallest → Largest', items: ['3.2 × 10⁻²', '4.1 × 10⁻¹', '2.5 × 10²', '1.9 × 10⁴'] },
          { title: 'Order Polygon Interior Angle Sums', items: ['Triangle 180°', 'Square 360°', 'Pentagon 540°', 'Hexagon 720°'] }
        ];

  return { bubblePairs, builderSequences };
}

export function getCheckpointQuizForGrade(grade, mathTopics) {
  const questions = [];
  for (const topic of mathTopics) {
    for (const skill of topic.skills) {
      if (skill.questionBank && skill.questionBank[0]) {
        const q = skill.questionBank[0];
        if (q.choices && q.choices.length >= 2) {
          questions.push({
            id: `quiz-g${grade}-${skill.id}`,
            strand: topic.title,
            prompt: q.prompt,
            choices: q.choices,
            answer: q.answer,
            hint: skill.keywords?.[0]?.def || `Review ${topic.title} step by step.`,
            explanation: q.explanation,
            visual: q.visual
          });
        }
      }
    }
  }
  const band = getGradeBandKey(grade);
  const sciStrands = SCIENCE_MODULES[band].strands;
  for (const strand of sciStrands) {
    if (questions.length >= 5) break;
    const sci = strand.check;
    questions.push({
      id: `quiz-g${grade}-${strand.id}`,
      strand: `Cambridge Science • ${strand.strand}`,
      prompt: sci.question,
      choices: sci.choices,
      answer: sci.answer,
      hint: `Key idea: ${strand.summary.split('.')[0]}.`,
      explanation: sci.explanation
    });
  }
  return questions.slice(0, 5);
}

export const ATLAS_STOPS = [
  { id: 'stop-1', name: 'Cambridge Hall', subtitle: 'Foundation Gate', starsNeeded: 0, badge: '🏛️', fact: 'Every Cambridge scholar starts with curiosity and strong number sense.' },
  { id: 'stop-2', name: 'Observatory Dome', subtitle: 'Discovery Stage', starsNeeded: 6, badge: '🔭', fact: 'Earn 6 Golden Stars to explore patterns, graphs, and Science labs.' },
  { id: 'stop-3', name: 'Harbour Bridge', subtitle: 'Fluency Crossing', starsNeeded: 14, badge: '⛵', fact: 'At 14 Golden Stars, you master fractions, geometry, and checkpoint challenges!' },
  { id: 'stop-4', name: 'Summit Academy', subtitle: 'Checkpoint Mastery', starsNeeded: 24, badge: '🎓', fact: 'Reach 24 Golden Stars to unlock top Cambridge Scholar honours!' }
];

export const MASCOT_OUTFITS = [
  { id: 'classic_kuma', name: 'Classic Explorer Hat', icon: '🧢', starsNeeded: 0 },
  { id: 'desert_explorer', name: 'Adventure Goggles', icon: '🥽', starsNeeded: 6 },
  { id: 'science_lab', name: 'Cambridge Lab Coat', icon: '🥼', starsNeeded: 12 },
  { id: 'golden_cape', name: 'Checkpoint Gold Cape', icon: '🦸', starsNeeded: 18 },
  { id: 'scholar_specs', name: 'Master Scholar Specs', icon: '👓', starsNeeded: 25 }
];
