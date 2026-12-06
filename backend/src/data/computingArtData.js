/**
 * Authentic Cambridge Curriculum Content extracted from uploaded frameworks:
 * 1) Cambridge Primary Computing 0059 (Stages 1-6)
 * 2) Cambridge Lower Secondary Computing 0860 (Stages 7-9)
 * 3) Cambridge Primary Art & Design 0067 (Stages 1-6 + Early Years & Lower Secondary studio bridge)
 */

export function getComputingModuleForGrade(grade) {
  const g = Number(grade);
  const stageNum = g <= 0 ? 1 : g;
  const isLowerSecondary = stageNum >= 7;
  const frameworkCode = isLowerSecondary ? '0860' : '0059';
  const stageLabel =
    g <= 0
      ? `Cambridge Early Years → Primary Computing Readiness (${frameworkCode})`
      : isLowerSecondary
      ? `Cambridge Lower Secondary Computing ${frameworkCode} • Stage ${stageNum}`
      : `Cambridge Primary Computing ${frameworkCode} • Stage ${stageNum}`;

  const strandsByBand = {
    early: [
      {
        id: 'cmp-ct-ey',
        strand: 'Computational Thinking',
        cambridgeCode: '1CT.01 / 1CT.03',
        icon: '🧭',
        title: 'Directional Algorithms & Step Order',
        summary:
          'Give clear forward, backwards, left, and right instructions in exact order so a floor robot or Bee-Bot reaches its target.',
        simulator: {
          mode: 'bot',
          start: [0, 0],
          target: [2, 1],
          defaultSteps: ['FORWARD', 'FORWARD', 'TURN_RIGHT', 'FORWARD'],
          hint: 'Sequence matters! Each step runs one after another.'
        },
        arabicHint: 'الخوارزمية هي خطوات مرتبة لحل المشكلة',
        check: {
          question: 'Which word means a precise set of step-by-step instructions (1CT.05)?',
          choices: ['Algorithm', 'Battery', 'Keyboard'],
          answer: 'Algorithm',
          explanation: 'An algorithm is a clear ordered set of instructions to complete a task.'
        }
      },
      {
        id: 'cmp-prog-ey',
        strand: 'Programming & Debugging',
        cambridgeCode: '1P.07 / 2P.07',
        icon: '🐛',
        title: 'ScratchJr Sequences & Debugging Errors',
        summary:
          'When a computer program does not give the desired result, computer scientists test it and fix the mistake — this is called debugging!',
        simulator: {
          mode: 'code',
          language: 'ScratchJr Visual Blocks',
          snippet: 'ON GREEN FLAG -> Move Right 3 -> Jump 2 -> Say "Hello!"'
        },
        arabicHint: 'إصلاح الأخطاء في البرنامج يُسمّى تصحيح الأخطاء (Debugging)',
        check: {
          question: 'Finding and fixing errors inside a program is called ___ (1P.07):',
          choices: ['Debugging', 'Printing', 'Saving'],
          answer: 'Debugging',
          explanation: 'Debugging is finding and correcting errors in algorithms and programs.'
        }
      },
      {
        id: 'cmp-sys-ey',
        strand: 'Computer Systems & Data',
        cambridgeCode: '1CS.03 / 1CS.06',
        icon: '🤖',
        title: 'Input, Output & Everyday Robots',
        summary:
          'Computers take information IN (keyboard, mic, touch), process it, and send information OUT (screen, speaker, LED).',
        simulator: {
          mode: 'binary',
          sampleNumber: 5,
          label: 'Explore Input -> Process -> Output'
        },
        arabicHint: 'الإدخال ثم المعالجة ثم الإخراج في الحاسوب',
        check: {
          question: 'Which of these is an INPUT device that sends data INTO a computer (1CS.03)?',
          choices: ['Microphone 🎤', 'Speaker 🔊', 'Monitor Screen 🖥️'],
          answer: 'Microphone 🎤',
          explanation: 'A microphone captures sound and sends it into the computer as input.'
        }
      }
    ],
    primary: [
      {
        id: 'cmp-ct-pri',
        strand: 'Computational Thinking',
        cambridgeCode: g >= 5 ? '5CT.06 / 6CT.01' : '3CT.06 / 4CT.06',
        icon: '🔀',
        title: g >= 5 ? 'Selection (IF/THEN/ELSE) & Flowcharts' : 'Decomposition & Repetition Loops',
        summary:
          g >= 5
            ? 'Programs make smart decisions using IF / THEN / ELSE conditions and represent algorithms clearly using flowchart Start, Process, and Decision symbols.'
            : 'Break a big problem into smaller sub-routines (Decomposition) and use repeat loops so algorithms stay concise and efficient.',
        simulator: {
          mode: 'flowchart',
          defaultSteps: ['START', 'INPUT score', 'IF score >= 50 THEN Pass ELSE Try Again', 'STOP'],
          hint: 'Diamonds represent Decisions (True/False) in Cambridge 0059 flowcharts!'
        },
        arabicHint: 'الشرط IF يحدد المسار حسب تحقق الحالة، والتفكيك يقسّم المشكلة لأجزاء أصغر',
        check: {
          question:
            g >= 5
              ? 'Which flowchart shape represents a Decision such as IF temperature > 30°C (6CT.02)?'
              : 'Breaking a complex problem into smaller, manageable parts is called ___ (4CT.06):',
          choices:
            g >= 5
              ? ['Diamond ◇', 'Circle ○', 'Triangle △']
              : ['Decomposition', 'Encryption', 'Compression'],
          answer: g >= 5 ? 'Diamond ◇' : 'Decomposition',
          explanation:
            g >= 5
              ? 'In flowcharts (6CT.02), diamonds show decisions with Yes/No branches.'
              : 'Decomposition divides a big task into smaller sub-routines.'
        }
      },
      {
        id: 'cmp-net-pri',
        strand: 'Networks & Ciphers',
        cambridgeCode: g >= 5 ? '5DC.05 / 6DC.06' : '3DC.05 / 4DC.06',
        icon: '🔐',
        title: g >= 5 ? 'Data Packets, IP Addresses & Auth' : 'Ciphers, Secret Messages & Wi-Fi',
        summary:
          g >= 5
            ? 'Files sent across the internet are broken into small packets routed via switches & routers to an IP address, protected by passwords or biometrics.'
            : 'Networks connect school & home computers. We keep data secret using simple number ciphers (A=1, B=2) or Caesar shift ciphers!',
        simulator: {
          mode: 'cipher',
          sampleWord: 'IPS',
          shift: 3
        },
        arabicHint: 'التشفير يحمي الرسائل والبيانات أثناء إرسالها عبر الشبكة',
        check: {
          question:
            g >= 5
              ? 'How are large files transmitted efficiently across routers on the internet (5DC.05)?'
              : 'Using A=1, B=2, C=3 (3DC.05), what is the word "CAB" in numbers?',
          choices:
            g >= 5
              ? ['Split into small Data Packets', 'Sent on paper envelopes', 'Stored only in keyboard']
              : ['3-1-2', '1-2-3', '2-3-1'],
          answer: g >= 5 ? 'Split into small Data Packets' : '3-1-2',
          explanation:
            g >= 5
              ? 'Data is divided into packets that travel across routes and reassemble at the destination IP address.'
              : 'C=3, A=1, B=2 -> 3-1-2!'
        }
      },
      {
        id: 'cmp-cs-pri',
        strand: 'Computer Systems & Data',
        cambridgeCode: g >= 5 ? '5CS.03 / 6MD.03' : '3MD.04 / 4CS.05',
        icon: '💻',
        title: g >= 5 ? 'Binary (0,1), AI & Spreadsheets' : 'Spreadsheets, Tables & Storage',
        summary:
          g >= 5
            ? 'Computers store ALL numbers, letters, and pictures in binary (0 and 1 bits, grouped into 8-bit bytes). Spreadsheets use formulas like SUM and AVERAGE!'
            : 'Spreadsheets organise data into rows and columns of cells formatted as text, numbers, dates or currency.',
        simulator: {
          mode: 'binary',
          sampleNumber: g >= 5 ? 13 : 6
        },
        arabicHint: 'الحاسوب يمثل كل البيانات بالنظام الثنائي (0 و 1)',
        check: {
          question:
            g >= 5
              ? 'How many bits make 1 Byte in a computer system (5CS.04)?'
              : 'Which spreadsheet function adds up a column of numbers (5MD.06)?',
          choices: g >= 5 ? ['8 bits', '2 bits', '100 bits'] : ['=SUM()', '=PRINT()', '=COLOR()'],
          answer: g >= 5 ? '8 bits' : '=SUM()',
          explanation:
            g >= 5
              ? '1 Byte equals 8 binary bits (0s and 1s)!'
              : 'SUM() calculates the total of selected spreadsheet cells.'
        }
      }
    ],
    secondary: [
      {
        id: 'cmp-ct-sec',
        strand: 'Computational Thinking',
        cambridgeCode: `${stageNum}CT.01 / ${stageNum}CT.05`,
        icon: '⚡',
        title:
          stageNum === 7
            ? 'Flowcharts, Sub-routines & Comparisons'
            : stageNum === 8
            ? 'Pseudocode & Linear Search'
            : 'Binary Search & Count Loops',
        summary:
          stageNum === 9
            ? 'Compare Linear Search vs Binary Search (which halves a sorted array each step!), combining sequence, selection, and count-controlled loops in Python.'
            : 'Follow & debug text algorithms written in Pseudocode and Flowcharts using comparison operators (<, <=, ==, !=) and Boolean rules (AND, OR, NOT).',
        simulator: {
          mode: 'flowchart',
          defaultSteps: ['array = [4, 9, 14, 21, 35]', 'IF target == mid THEN FOUND', 'ELSE split half']
        },
        arabicHint: 'البحث الثنائي ينصّف القائمة المرتبة للوصول بسرعة للهدف',
        check: {
          question:
            stageNum === 9
              ? 'Which condition MUST be true before running a Binary Search (9CT.05)?'
              : 'In Python / Pseudocode comparison operators (7CT.09), what does != mean?',
          choices:
            stageNum === 9
              ? ['The list/array must already be sorted', 'The list must be empty', 'Only strings are allowed']
              : ['Not equal to', 'Add one', 'Multiply'],
          answer: stageNum === 9 ? 'The list/array must already be sorted' : 'Not equal to',
          explanation:
            stageNum === 9
              ? 'Binary search compares the middle value, so data must be in sorted order.'
              : '!= checks whether two values are not equal.'
        }
      },
      {
        id: 'cmp-logic-sec',
        strand: 'Computer Systems & Logic Gates',
        cambridgeCode: `${stageNum}CS.05 / ${stageNum}CS.06`,
        icon: '🔌',
        title: 'Binary Conversion, ASCII & Logic Gates (AND/OR/NOT)',
        summary:
          'Digital circuits inside every CPU use Boolean Logic Gates (AND, OR, NOT) and Fetch-Decode-Execute cycles on binary bytes and ASCII text!',
        simulator: {
          mode: 'logicGate'
        },
        arabicHint: 'البوابات المنطقية AND و OR و NOT أساس عمل المعالج',
        check: {
          question: 'For an AND logic gate, when is the Output equal to 1 (7CS.06 / 8CS.06)?',
          choices: ['Only when BOTH Input A = 1 AND Input B = 1', 'Whenever A = 0', 'When both inputs are 0'],
          answer: 'Only when BOTH Input A = 1 AND Input B = 1',
          explanation: 'An AND gate outputs 1 (True) if and only if both inputs are 1.'
        }
      },
      {
        id: 'cmp-net-sec',
        strand: 'Networks & Cybersecurity',
        cambridgeCode: `${stageNum}DC.01 / ${stageNum}MD.08`,
        icon: '🌐',
        title: 'TCP/IP Protocols, DNS, Firewalls & Topologies',
        summary:
          'DNS translates web URLs to numeric IP addresses. Networks use Star/Bus/Ring topologies, parity bits for error detection, and firewalls to block threats.',
        simulator: {
          mode: 'binary',
          sampleNumber: stageNum === 9 ? 42 : 25
        },
        arabicHint: 'نظام أسماء النطاقات DNS يحول عنوان الموقع إلى عنوان IP رقمي',
        check: {
          question: 'What does DNS (Domain Name System) do when you open a website (7DC.02)?',
          choices: [
            'Translates human domain URLs into IP addresses',
            'Compresses images inside JPEG files',
            'Calculates square roots on paper'
          ],
          answer: 'Translates human domain URLs into IP addresses',
          explanation: 'DNS acts like the internet address book, mapping domain names to server IP addresses.'
        }
      }
    ]
  };

  const key = g <= 0 ? 'early' : g <= 6 ? 'primary' : 'secondary';
  return {
    frameworkCode,
    stage: stageLabel,
    strands: strandsByBand[key]
  };
}

export function getArtModuleForGrade(grade) {
  const g = Number(grade);
  const stageBand = g <= 2 ? 'Stages 1–2 (Creative Play & Formal Elements)' : g <= 6 ? 'Stages 3–6 (Journal, Tone & Independence)' : 'Lower Secondary Visual Arts Bridge';
  return {
    frameworkCode: '0067',
    stage: `Cambridge Primary Art & Design 0067 • ${stageBand}`,
    strands: [
      {
        id: 'art-exp',
        strand: 'Experiencing',
        cambridgeCode: 'E.01 / E.02 / E.03',
        icon: '🎨',
        title: 'Colour Mixing & Formal Elements of Art',
        summary:
          'Primary colours (Red, Yellow, Blue) blend together to make Secondary colours (Orange, Green, Purple)! Artists study line, shape, form, tone, texture & pattern.',
        arabicHint: 'الألوان الأساسية: الأحمر والأصفر والأزرق تمتزج لتكوين ألوان ثانوية',
        check: {
          question: 'When an artist blends Yellow + Blue paint equally, which secondary colour appears?',
          choices: ['Green 💚', 'Orange 🧡', 'Purple 💜'],
          answer: 'Green 💚',
          explanation: 'Yellow + Blue mix smoothly into Green!'
        }
      },
      {
        id: 'art-make',
        strand: 'Making',
        cambridgeCode: 'M.01 / M.02',
        icon: '🖌️',
        title: g <= 2 ? 'Mark Making, Printing & Texture' : 'Pixel Pattern Mosaic, Layering & Relief',
        summary:
          'Use tools and digital tiles to design balanced geometric patterns, architectural tile motifs, and layered tonal compositions in our Pixel Mosaic Canvas.',
        arabicHint: 'تعلّم استخدام الطبقات والمزج والنمط الهندسي في التصميم الفني',
        check: {
          question: 'In Cambridge Art & Design 0067, what does "Layering" paint mean (Glossary)?',
          choices: [
            'Applying coats of paint one on top of another for detail',
            'Washing all brushes before class starts',
            'Folding dry paper only once'
          ],
          answer: 'Applying coats of paint one on top of another for detail',
          explanation: 'Layering builds background tone first, then shapes and fine highlights on top!'
        }
      },
      {
        id: 'art-reflect',
        strand: 'Reflecting & TWA',
        cambridgeCode: 'R.01 / R.02 / TWA.01–03',
        icon: '🖼️',
        title: 'Visual Journals, Critique & Tabletop Galleries',
        summary:
          'Every artist keeps a Visual Journal of experiments, reviews what worked well, celebrates peers’ ideas, and refines work with curiosity and confidence.',
        arabicHint: 'دفتر الفن البصري يحفظ تجاربك وتأملاتك الفنية لتحسين أعمالك',
        check: {
          question: 'What is the main purpose of a Visual Journal in Art & Design 0067 (R.02 / TWA.03)?',
          choices: [
            'Recording experiments, sketches, annotations, and artistic progress',
            'Memorising math multiplication tables only',
            'Checking Wi-Fi router passwords'
          ],
          answer: 'Recording experiments, sketches, annotations, and artistic progress',
          explanation: 'Visual journals collect stimuli, colour tests, reflections, and revisions over time!'
        }
      }
    ]
  };
}
