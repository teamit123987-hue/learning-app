/**
 * Grade-calibrated Cambridge Science (0097/0893), Cambridge English (0058/0861 + Early Years),
 * Games, Checkpoint Quizzes, Journey Atlas & Mascot Awards for KG 1 – Grade 9.
 */

export const SCIENCE_MODULES = {
  early: {
    frameworkCode: 'EY-UTW',
    stage: 'Cambridge Early Years • Understanding the World (KG 1 – KG 2)',
    strands: [
      {
        id: 'sci-ey-plants',
        strand: 'Understanding the World',
        cambridgeCode: 'EY.UTW.01',
        icon: '🌱',
        title: 'Senses, Seeds & Living Things',
        summary:
          'We use our 5 senses (eyes, ears, nose, tongue, hands) to explore the garden! Plants are living things that drink water and love warm sunlight.',
        experimentTitle: 'Seed Sprouting Helper',
        experimentControls: ['Sunlight ☀️', 'Water Drops 💧', 'Warm Soil 🌱'],
        factHint: 'البذور تحتاج للماء وضوء الشمس لتنمو',
        check: {
          question: 'Which sense organ helps us hear birds singing outside?',
          choices: ['Ears 👂', 'Knees 🦵', 'Shoes 👟'],
          answer: 'Ears 👂',
          explanation: 'Our ears listen to sounds around us!'
        }
      },
      {
        id: 'sci-ey-float',
        strand: 'Materials & Float',
        cambridgeCode: 'EY.UTW.02',
        icon: '⛵',
        title: 'Sink or Float Water Play',
        summary:
          'A wooden toy boat floats lightly on top of the water, while a heavy metal key or smooth stone sinks straight down to the bottom.',
        experimentTitle: 'Water Tub Tester',
        experimentControls: ['Wooden Duck 🦆 (Floats)', 'Rubber Ball ⚽ (Floats)', 'Metal Spoon 🥄 (Sinks)'],
        factHint: 'الخشب الخفيف يطفو فوق الماء والحجر الثقيل يغوص',
        check: {
          question: 'Which item floats gently on top of a water tub?',
          choices: ['A light wooden duck 🦆', 'A heavy iron stone 🪨', 'A steel padlock 🔒'],
          answer: 'A light wooden duck 🦆',
          explanation: 'Light wooden objects trap air and float on water.'
        }
      },
      {
        id: 'sci-ey-weather',
        strand: 'Weather & Seasons',
        cambridgeCode: 'EY.UTW.03',
        icon: '🌤️',
        title: 'Sunny, Rainy & Windy Days',
        summary:
          'When thick grey clouds gather, cool raindrops water plants and animals. When the Sun shines, we feel warm light and see shadows!',
        experimentTitle: 'Weather Dress-Up',
        experimentControls: ['Sunny Hat 🧢', 'Rain Umbrella ☂️', 'Warm Coat 🧥'],
        factHint: 'المطر يسقي النباتات والشمس تمنحنا الدفء والضوء',
        check: {
          question: 'What gives Earth warm heat and bright light during the day (1ESs.02)?',
          choices: ['The Sun ☀️', 'A street lamp 💡', 'A snowman ⛄'],
          answer: 'The Sun ☀️',
          explanation: 'The Sun is our closest star providing light and warmth!'
        }
      }
    ]
  },
  lower: {
    frameworkCode: '0097',
    stage: 'Cambridge Primary Science 0097 • Stages 1–3',
    strands: [
      {
        id: 'sci-bio-1',
        strand: 'Biology',
        cambridgeCode: '1Bs.01 / 1Bp.03',
        icon: '🌿',
        title: 'Living Things & Plant Parts',
        summary: 'Roots drink water from soil, stems carry nutrients, leaves use sunlight to make food, and flowers produce seeds!',
        experimentTitle: 'Plant Growth Explorer',
        experimentControls: ['Sunlight ☀️', 'Water 💧', 'Rich Soil 🌱'],
        factHint: 'النباتات تصنع غذاءها بعملية البناء الضوئي',
        check: {
          question: 'Which part of a plant anchors it in soil and absorbs water (1Bs.01)?',
          choices: ['Leaves', 'Roots', 'Petals'],
          answer: 'Roots',
          explanation: 'Roots grow underground to hold the plant steady and soak up water & minerals.'
        }
      },
      {
        id: 'sci-phy-1',
        strand: 'Physics',
        cambridgeCode: '1Pf.02 / 1Pe.02',
        icon: '🧲',
        title: 'Forces, Magnets & Materials',
        summary: 'A push or pull changes how objects move. Magnets attract iron and steel, while wood and plastic are non-magnetic.',
        experimentTitle: 'Magnet Tester',
        experimentControls: ['Iron Nail 🔩', 'Wooden Spoon 🪵', 'Steel Key 🔑'],
        factHint: 'المغناطيس يجذب الحديد والفولاذ',
        check: {
          question: 'Which material will be attracted to a magnet (1Pe.02)?',
          choices: ['Plastic ruler', 'Iron paperclip', 'Rubber eraser'],
          answer: 'Iron paperclip',
          explanation: 'Iron is a magnetic metal!'
        }
      },
      {
        id: 'sci-che-1',
        strand: 'Chemistry',
        cambridgeCode: '1Cm.01 / 1Cp.02',
        icon: '🧱',
        title: 'Common Materials & Properties (0097)',
        summary: 'Wood, plastic, metal, glass, rock, paper, and fabric all have different properties: shiny or dull, flexible or rigid, waterproof or absorbent!',
        experimentTitle: 'Material Property Sorter',
        experimentControls: ['Metal Key (Strong)', 'Glass Cup (Transparent)', 'Fabric Scarf (Soft)'],
        factHint: 'المواد تختلف في خصائصها: صلبة أو مرنة أو شفافة',
        check: {
          question: 'Which material is best for a window pane because light passes through it cleanly (1Cp.02)?',
          choices: ['Clear Glass', 'Thick Wood', 'Heavy Rock'],
          answer: 'Clear Glass',
          explanation: 'Glass is transparent and waterproof, making it ideal for windows.'
        }
      },
      {
        id: 'sci-earth-1',
        strand: 'Earth & Space',
        cambridgeCode: '1ESp.01 / 1ESs.02',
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
    frameworkCode: '0097',
    stage: 'Cambridge Primary Science 0097 • Stages 4–6',
    strands: [
      {
        id: 'sci-che-2',
        strand: 'Chemistry',
        cambridgeCode: '4Cm / 5Cc',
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
        cambridgeCode: '4Pe / 6Pe',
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
        cambridgeCode: '4Bs / 6Be',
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
    frameworkCode: '0893',
    stage: 'Cambridge Lower Secondary Science 0893 • Stages 7–9',
    strands: [
      {
        id: 'sci-bio-3',
        strand: 'Biology',
        cambridgeCode: '7Bs / 9Bp.07',
        icon: '🔬',
        title: 'Photosynthesis, Xylem & Cell Structure',
        summary: 'Root hair cells absorb water transported via xylem (9Bs.01). In green chloroplasts, CO₂ + Water + Sunlight → Glucose + Oxygen (9Bp.07)!',
        experimentTitle: 'Microscope Cell Inspector',
        experimentControls: ['Nucleus (DNA Genes 9Bs.03)', 'Chloroplast (Photosynthesis)', 'Root Xylem Path'],
        factHint: 'البناء الضوئي في البلاستيدات الخضراء ينتج الجلوكوز والأكسجين',
        check: {
          question: 'What are the products in the word equation for photosynthesis (9Bp.07)?',
          choices: ['Glucose + Oxygen', 'Carbon dioxide + Water', 'Hydrochloric acid + Salt'],
          answer: 'Glucose + Oxygen',
          explanation: 'Carbon dioxide + Water → Glucose + Oxygen (in the presence of light and chlorophyll).'
        }
      },
      {
        id: 'sci-che-3',
        strand: 'Chemistry',
        cambridgeCode: '9Cm.01 / 9Cc.04',
        icon: '⚗️',
        title: 'Periodic Table, Ions & Rate of Reaction',
        summary: 'Atomic structure determines Periodic Table groups (9Cm.01). Ionic bonds link opposite ions; higher temperature, surface area & concentration speed up reactions (9Cc.04).',
        experimentTitle: 'Reaction Rate & pH Explorer',
        experimentControls: ['Acid (pH 2) 🔴', 'Neutral Water (pH 7) 🟢', 'Alkali (pH 12) 🟣'],
        factHint: 'زيادة التركيز أو الحرارة تسرّع التفاعل الكيميائي',
        check: {
          question: 'What happens to a covalent bond between atoms (9Cm.03)?',
          choices: ['A pair of electrons is shared by two atoms', 'Protons fly out of the nucleus', 'Atoms freeze into ice'],
          answer: 'A pair of electrons is shared by two atoms',
          explanation: 'Covalent bonds share a pair of electrons between non-metal atoms.'
        }
      },
      {
        id: 'sci-phy-3',
        strand: 'Physics',
        cambridgeCode: '9Pe.03 / 9Pf.05',
        icon: '🚀',
        title: 'Ohm Resistance, Thermal Transfer & Waves',
        summary: 'Resistance = Voltage ÷ Current (9Pe.03). Heat transfers by conduction, convection, and radiation (9Pf.05). Amplitude controls loudness; frequency controls pitch (9Ps.01)!',
        experimentTitle: 'Circuit & Wave Lab',
        experimentControls: ['Series vs Parallel (9Pe.01)', 'Conduction & Convection', 'Wave Amplitude & Pitch'],
        factHint: 'المقاومة = الجهد ÷ التيار، والتردد يحدد درجة الصوت',
        check: {
          question: 'If Voltage = 12 V and Current = 3 A, calculate Resistance using 9Pe.03 (R = V / I):',
          choices: ['4 Ω', '36 Ω', '9 Ω'],
          answer: '4 Ω',
          explanation: 'Resistance = 12 ÷ 3 = 4 ohms!'
        }
      },
      {
        id: 'sci-earth-3',
        strand: 'Earth & Space',
        cambridgeCode: '9ESp.01 / 9ESc.01',
        icon: '🌋',
        title: 'Tectonic Plates, Carbon Cycle & Space (0893)',
        summary: 'Convection currents move Earth’s tectonic plates (9ESp.01). The Carbon Cycle moves carbon via photosynthesis, respiration & combustion (9ESc.01), while nebulae act as stellar nurseries (9ESs.03)!',
        experimentTitle: 'Carbon & Plate Simulator',
        experimentControls: ['Plate Convection', 'Carbon Photosynthesis', 'Stellar Nebula'],
        factHint: 'تيارات الحمل تحرك الصفائح التكتونية ودورة الكربون تربط الحياة بالغلاف الجوي',
        check: {
          question: 'What drives the slow movement of Earth’s tectonic plates (9ESp.01)?',
          choices: ['Convection currents in the mantle', 'Ocean rain clouds', 'Lunar tidal waves'],
          answer: 'Convection currents in the mantle',
          explanation: 'Heat from Earth’s core creates convection currents in the mantle that move tectonic plates.'
        }
      }
    ]
  }
};

export const ENGLISH_MODULES = {
  early: {
    frameworkCode: 'EY-CLL',
    stage: 'Cambridge Early Years Communication & Phonics (KG 1 – KG 2)',
    passageTitle: 'Gemi & Mia’s Sunny Garden',
    sentences: [
      'One sunny morning, Mia the butterfly and Gemi the orangutan played in the green school garden.',
      'Rafi the leopard counted five red apples under the tall shady palm tree.',
      'Kiho the chameleon smiled cheerfully and said, "Let us share the fruit and read a fun book!"'
    ],
    readingQuestion: 'Who counted five red apples under the palm tree?',
    readingChoices: ['Rafi the leopard 🐆', 'Gemi the orangutan 🦧', 'Kiho the chameleon 🦎'],
    readingAnswer: 'Rafi the leopard 🐆',
    vocab: [
      { word: 'Sunny', arabic: 'مشمس', def: 'Bright and warm with shining sunbeams.' },
      { word: 'Share', arabic: 'يشارك', def: 'Give part of what you have kindly to friends.' },
      { word: 'Garden', arabic: 'حديقة', def: 'An outdoor space where flowers and trees grow.' }
    ],
    listeningPrompt: 'Mia the butterfly fluttered onto a bright yellow flower and counted three little ladybugs.',
    listeningQuestion: 'What did Mia the butterfly sit on?',
    listeningChoices: ['A bright yellow flower 🌸', 'A grey rock 🪨', 'A wooden sailboat ⛵'],
    listeningAnswer: 'A bright yellow flower 🌸',
    speakingTarget: 'I can read cleanly and share my smile at school.',
    speakingPrompt: 'Tap the microphone and read aloud clearly with Mia & Gemi!',
    speakingArabic: 'أستطيع القراءة بوضوح ومشاركة ابتسامتي في المدرسة',
    spellingWord: { word: 'SUN', clue: 'Yellow bright light shining in the morning sky', arabic: 'شمس', emoji: '☀️' },
    writingPrompt: 'Pick 3 happy words or trace a short sentence about your school friends!',
    writingKeywords: ['sun', 'happy', 'friend', 'school']
  },
  lower: {
    frameworkCode: '0058',
    stage: 'Cambridge Primary English 0058 • Stages 1–3 (1Rw / 1Wg / 1SLp)',
    passageTitle: 'The Lantern Market Adventure',
    sentences: [
      'Early in the morning, Amir and Lina walked to the lively market with their notebook.',
      'They counted shiny lanterns, tasted sweet dates, and greeted every friendly shopkeeper.',
      'Before going home, Lina wrote three colorful sentences about what she saw.'
    ],
    readingQuestion: 'What did Lina write in her notebook before going home (1Ri.05)?',
    readingChoices: ['Three colorful sentences', 'A math geometry test', 'A shopping list for shoes'],
    readingAnswer: 'Three colorful sentences',
    vocab: [
      { word: 'Lively', arabic: 'حيوي ونشيط', def: 'Full of cheerful energy and bright movement.' },
      { word: 'Greeted', arabic: 'حيّا / رحّب', def: 'Said hello politely to someone.' },
      { word: 'Notebook', arabic: 'دفتر ملاحظات', def: 'A small book used for writing ideas.' }
    ],
    listeningPrompt: 'Amir and Lina visited the morning market and bought two glowing lanterns.',
    listeningQuestion: 'When did Amir and Lina visit the market (1SLs.01)?',
    listeningChoices: ['Early in the morning', 'Late at midnight', 'During a snowstorm'],
    listeningAnswer: 'Early in the morning',
    speakingTarget: 'Early in the morning Amir and Lina walked to the lively market.',
    speakingPrompt: 'Speak clearly with pauses at full stops (Cambridge 1SLp.01 / 1SLp.03)!',
    speakingArabic: 'اقرأ الجملة بصوت واضح مع التوقف عند النقطة',
    spellingWord: { word: 'STAR', clue: 'Shines brightly in the night sky', arabic: 'نجمة', emoji: '⭐' },
    writingPrompt: 'Write 2 short sentences using capital letters, full stops, and "and" (1Wg.01 / 1Wg.05).',
    writingKeywords: ['morning', 'happy', 'saw', 'and']
  },
  middle: {
    frameworkCode: '0058',
    stage: 'Cambridge Primary English 0058 • Stages 4–6',
    passageTitle: 'The Great Watchtower & Harbour',
    sentences: [
      'Last Friday, our Cambridge class visited an ancient stone fortress overlooking a peaceful harbour.',
      'From the tall round tower, we spotted wooden sailboats gliding smoothly across the turquoise sea.',
      'Our guide explained how clever engineers built thick walls hundreds of years ago to protect the town.'
    ],
    readingQuestion: 'Why did ancient engineers build thick walls at the watchtower?',
    readingChoices: ['To protect the harbour town', 'To store cold winter snow', 'To block sunlight from plants'],
    readingAnswer: 'To protect the harbour town',
    vocab: [
      { word: 'Ancient', arabic: 'قديم جداً', def: 'Belonging to the very distant past.' },
      { word: 'Harbour', arabic: 'ميناء', def: 'A sheltered coast area where boats dock safely.' },
      { word: 'Engineers', arabic: 'مهندسون', def: 'People who design and build strong structures.' }
    ],
    listeningPrompt: 'On Tuesday, Maya measured the height of the school library tower and sketched its stone arch.',
    listeningQuestion: 'What did Maya sketch at the school?',
    listeningChoices: ['A wooden boat', 'A stone arch', 'A mountain bridge'],
    listeningAnswer: 'A stone arch',
    speakingTarget: 'From the tall round tower we spotted wooden sailboats gliding smoothly across the harbour.',
    speakingPrompt: 'Read aloud with smooth expression and strong consonant endings!',
    speakingArabic: 'تدرّب على نطق الكلمات بدقة وانطلاق أثناء القراءة الجهرية',
    spellingWord: { word: 'FORT', clue: 'Historic stone castle protecting a town', arabic: 'حصن', emoji: '🏰' },
    writingPrompt: 'Write 2–3 sentences describing a historic landmark using two descriptive adjectives.',
    writingKeywords: ['historic', 'tall', 'explored', 'ancient']
  },
  upper: {
    frameworkCode: '0861',
    stage: 'Cambridge Lower Secondary English 0861 • Stages 7–9 (7Rv / 7Wc / 7SLp)',
    passageTitle: 'Navigators of the Indian Ocean',
    sentences: [
      'For centuries, skilled navigators charted monsoon winds and star constellations to sail safely between distant ports.',
      'Although modern GPS satellites now guide ocean vessels, maritime museums preserve these compasses as symbols of ingenuity.',
      'Consequently, studying historical trade routes reveals how science, mathematics, and language connected diverse cultures.'
    ],
    readingQuestion: 'How does the author contrast ancient navigators with modern ships (7Ri.04 / 7Rs.03)?',
    readingChoices: [
      'Stars and monsoon winds guided early ships, while GPS guides vessels today',
      'Ancient sailors refused to leave coastal cities',
      'Museums threw away old compasses completely'
    ],
    readingAnswer: 'Stars and monsoon winds guided early ships, while GPS guides vessels today',
    vocab: [
      { word: 'Ingenuity', arabic: 'براعة وإبداع', def: 'Clever, inventive skill in solving hard problems.' },
      { word: 'Consequently', arabic: 'ونتيجةً لذلك', def: 'Formal linking adverb showing cause and result.' },
      { word: 'Preserve', arabic: 'يحافظ على', def: 'Protect heritage or evidence for future generations.' }
    ],
    listeningPrompt: 'Although renewable solar ships cost more initially, they significantly reduce ocean fuel emissions over time.',
    listeningQuestion: 'What key benefit of solar ships does the speaker emphasize (7SLs.01)?',
    listeningChoices: ['They reduce fuel emissions over time', 'They never need sunlight', 'They sail only on rivers'],
    listeningAnswer: 'They reduce fuel emissions over time',
    speakingTarget: 'Studying historical trade routes reveals how science and mathematics connected diverse cultures.',
    speakingPrompt: 'Deliver your statement with confident pace and emphasis (7SLm.01 / 7SLp.01)!',
    speakingArabic: 'تحدث بثقة مع تنويع النبرة والسرعة لإقناع المستمعين',
    spellingWord: { word: 'PRISM', clue: 'Glass shape that splits light into a rainbow', arabic: 'منشور', emoji: '🔺' },
    writingPrompt: 'Write a formal paragraph using connectives like "Although" or "Consequently" with varied punctuation (7Wg.01 / 7Ws.03).',
    writingKeywords: ['although', 'consequently', 'preserve', 'moreover']
  }
};

export function getGradeBandKey(grade) {
  const g = Number(grade);
  if (g <= 0) return 'early';
  if (g <= 3) return 'lower';
  if (g <= 6) return 'middle';
  return 'upper';
}

export function getGamesForGrade(grade) {
  const band = getGradeBandKey(grade);
  const bubblePairs =
    band === 'early'
      ? [
          { id: 'p1', left: '2 + 3', right: '5', hint: 'Count 2 then 3 more!', emoji: '🍎' },
          { id: 'p2', left: '1 + 1', right: '2', hint: 'One and one equals two', emoji: '🦋' },
          { id: 'p3', left: 'Sun ☀️', right: 'Starts with /s/', hint: 'Listen: sss-un', emoji: '⭐' },
          { id: 'p4', left: 'Circle ⚪', right: '0 Corners', hint: 'Smooth round curve', emoji: '🎈' },
          { id: 'p5', left: '5 − 1', right: '4', hint: 'Take 1 away from 5', emoji: '🧸' }
        ]
      : band === 'lower'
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
    band === 'early'
      ? [
          { title: 'Order Numbers 1 → 5', items: ['1', '2', '3', '4', '5'] },
          { title: 'Build a Little Addition', items: ['3', '+', '2', '=', '5'] },
          { title: 'Pattern Rule: Sun, Star', items: ['☀️', '⭐', '☀️', '⭐', '☀️'] }
        ]
      : band === 'lower'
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
