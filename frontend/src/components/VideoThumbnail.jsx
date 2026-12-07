import React, { useId, useState } from 'react';
import { Play } from 'lucide-react';
import { animated, useSpring } from '@react-spring/web';

// 110 unique visual specifications — one bespoke composition per built-in video ID
// matching its exact videoTitle, core concept pill, scenic SVG backdrop, and colour world.
const VIDEO_THUMB_SPECS = {
  // KG 1
  'kg1-a1': { scene: 'sky_sun', colors: ['#f59e0b', '#dc2626'], icons: ['☀️', '🍎', '🐯'], chip: 'S • A • T', label: 'Sun & Apple' },
  'kg1-a2': { scene: 'pets_window', colors: ['#ec4899', '#7c3aed'], icons: ['🐱', '🐶'], chip: 'C & D', label: 'Cat & Dog' },
  'kg1-a3': { scene: 'play_arc', colors: ['#0284c7', '#db2777'], icons: ['⚽', '🖊️'], chip: 'B & P', label: 'Ball & Pen' },
  'kg1-a4': { scene: 'ocean_waves', colors: ['#0e7490', '#1e1b4b'], icons: ['🐟', '🌙'], chip: 'F & M', label: 'Fish & Moon' },
  'kg1-a5': { scene: 'stage_spotlight', colors: ['#be123c', '#1e293b'], icons: ['🎩', '✨'], chip: 'H • Hat', label: 'Top Hat' },
  'kg1-b1': { scene: 'paint_palette', colors: ['#ef4444', '#2563eb'], icons: ['🔴', '🔵', '🟡'], chip: 'Red · Blue', label: 'Colours' },
  'kg1-b2': { scene: 'meadow_hills', colors: ['#16a34a', '#0f766e'], icons: ['🐮', '🦆', '🐶'], chip: 'Moo • Woof', label: 'Farm' },
  'kg1-b3': { scene: 'sound_waves', colors: ['#7c3aed', '#312e81'], icons: ['🐱', '🎩'], chip: 'Cat 🎵 Hat', label: '-AT Rhyme' },
  'kg1-b4': { scene: 'speech_bubbles', colors: ['#0d9488', '#0369a1'], icons: ['👋', '😊'], chip: 'Hello!', label: 'Greetings' },
  'kg1-b5': { scene: 'starry_constellation', colors: ['#1d4ed8', '#0f172a'], icons: ['⭐', '🌳', '🐦'], chip: '1 • 2 • 3', label: 'Count' },

  // KG 2
  'kg2-a1': { scene: 'blocks_grid', colors: ['#ea580c', '#9a3412'], icons: ['☀️', '🐱'], chip: 'C-A-T', label: '3 Letters' },
  'kg2-a2': { scene: 'meadow_hills', colors: ['#db2777', '#831843'], icons: ['🎩', '🗺️'], chip: '-at / -ap', label: 'Short /a/' },
  'kg2-a3': { scene: 'pets_window', colors: ['#d97706', '#451a03'], icons: ['🦊', '🐶'], chip: '-og / -ox', label: 'Short /o/' },
  'kg2-a4': { scene: 'play_arc', colors: ['#0891b2', '#164e63'], icons: ['🛏️', '🖊️'], chip: '-ed / -en', label: 'Short /e/' },
  'kg2-a5': { scene: 'sky_sun', colors: ['#ca8a04', '#713f12'], icons: ['🚌', '🥤'], chip: '-up / -us', label: 'Short /u/' },
  'kg2-b1': { scene: 'book_pages', colors: ['#059669', '#064e3b'], icons: ['📖', '💡'], chip: 'The • Is • My', label: 'Sight Words' },
  'kg2-b2': { scene: 'play_arc', colors: ['#15803d', '#14532d'], icons: ['🐸', '🏃'], chip: 'Jump & Run', label: 'Actions' },
  'kg2-b3': { scene: 'grammar_board', colors: ['#2563eb', '#1e3a8a'], icons: ['✍️', '🔤'], chip: 'Abc .', label: 'Capitals' },
  'kg2-b4': { scene: 'ocean_waves', colors: ['#0369a1', '#0c4a6e'], icons: ['🚢', '🧀'], chip: 'SH • CH', label: 'Digraphs' },
  'kg2-b5': { scene: 'starry_constellation', colors: ['#9333ea', '#3b0764'], icons: ['🌟', '🧩'], chip: '4 Words', label: 'Sentences' },

  // Grade 1
  'en1-a1': { scene: 'sound_waves', colors: ['#0d9488', '#134e4a'], icons: ['🐟', '🔤'], chip: 'A E I O U', label: '5 Vowels' },
  'en1-a2': { scene: 'ocean_waves', colors: ['#eab308', '#0284c7'], icons: ['🐝', '⛵'], chip: '/ee/ • /oa/', label: 'Bee Boat' },
  'en1-a3': { scene: 'starry_constellation', colors: ['#4f46e5', '#1e1b4b'], icons: ['⭐', '🚗'], chip: 'Star ↔ Car', label: 'Rhymes' },
  'en1-a4': { scene: 'meadow_hills', colors: ['#10b981', '#065f46'], icons: ['🐸', '🌳'], chip: 'st · fr · tr', label: 'Blends' },
  'en1-a5': { scene: 'paint_palette', colors: ['#dc2626', '#0284c7'], icons: ['🔥', '🧊'], chip: 'Hot ⇄ Cold', label: 'Opposites' },
  'en1-b1': { scene: 'grammar_board', colors: ['#1d4ed8', '#0f172a'], icons: ['✏️', '🛑'], chip: 'Big A ... .', label: 'Full Stops' },
  'en1-b2': { scene: 'speech_bubbles', colors: ['#7c3aed', '#4c1d95'], icons: ['❓', '🗣️'], chip: 'Who • What?', label: 'Questions' },
  'en1-b3': { scene: 'blocks_grid', colors: ['#d97706', '#78350f'], icons: ['👩‍🏫', '🏫', '🎒'], chip: 'Noun World', label: 'Naming' },
  'en1-b4': { scene: 'compass_voyage', colors: ['#0f766e', '#115e59'], icons: ['🔗', '➕'], chip: 'Idea + AND', label: 'Joining' },
  'en1-b5': { scene: 'clock_spiral', colors: ['#be185d', '#500724'], icons: ['📖', '1️⃣', '2️⃣'], chip: 'First → Next', label: 'Story Order' },

  // Grade 2
  'en2-a1': { scene: 'blocks_grid', colors: ['#b45309', '#451a03'], icons: ['📘', '📦'], chip: 'Book ➔ Boxes', label: 'Plurals' },
  'en2-a2': { scene: 'book_pages', colors: ['#0284c7', '#1e3a8a'], icons: ['📚', '✨'], chip: '-y ➔ -ies', label: 'Stories' },
  'en2-a3': { scene: 'sky_sun', colors: ['#f59e0b', '#15803d'], icons: ['☀️', '🌻', '🌈'], chip: 'Sun + Flower', label: 'Compound' },
  'en2-a4': { scene: 'paint_palette', colors: ['#ec4899', '#6d28d9'], icons: ['🎨', '🖌️'], chip: 'Vivid Adj', label: 'Adjectives' },
  'en2-a5': { scene: 'play_arc', colors: ['#ea580c', '#991b1b'], icons: ['🏃', '⚡'], chip: 'Walk ➔ Walked', label: 'Verbs' },
  'en2-b1': { scene: 'compass_voyage', colors: ['#0d9488', '#1e293b'], icons: ['🔗', '🌉'], chip: 'And · But · So', label: 'Linkers' },
  'en2-b2': { scene: 'grammar_board', colors: ['#4338ca', '#1e1b4b'], icons: ['📝', '📋'], chip: 'A, B, and C', label: 'Commas' },
  'en2-b3': { scene: 'stage_spotlight', colors: ['#e11d48', '#881337'], icons: ['🎉', '❗'], chip: 'What fun!', label: 'Exclaim' },
  'en2-b4': { scene: 'compass_voyage', colors: ['#0369a1', '#0f172a'], icons: ['🧭', '📑'], chip: 'Subheadings', label: 'Facts' },
  'en2-b5': { scene: 'book_pages', colors: ['#16a34a', '#134e4a'], icons: ['📘', '🏁'], chip: 'Story Arc', label: 'Endings' },

  // Grade 3
  'en3-a1': { scene: 'clock_spiral', colors: ['#0f766e', '#132645'], icons: ['🕒', '⏮️'], chip: 'Go ➔ Went', label: 'Past Tense' },
  'en3-a2': { scene: 'ink_quill', colors: ['#9333ea', '#312e81'], icons: ['✍️', '📜'], chip: 'Ate • Wrote', label: 'Irregulars' },
  'en3-a3': { scene: 'blocks_grid', colors: ['#e11d48', '#4c0519'], icons: ['✂️', '🔤'], chip: "Don't / It's", label: 'Apostrophe' },
  'en3-a4': { scene: 'book_pages', colors: ['#b45309', '#451a03'], icons: ['📒', '👑'], chip: "Ali's Book", label: 'Ownership' },
  'en3-a5': { scene: 'speech_bubbles', colors: ['#2563eb', '#1e293b'], icons: ['👥', '💬'], chip: 'He • She • They', label: 'Pronouns' },
  'en3-b1': { scene: 'speech_bubbles', colors: ['#059669', '#064e3b'], icons: ['💬', '❝❞'], chip: '"Hi!" she said', label: 'Dialogue' },
  'en3-b2': { scene: 'sound_waves', colors: ['#7c3aed', '#1e1b4b'], icons: ['✨', '🦋'], chip: '-ly Adverbs', label: 'Manner' },
  'en3-b3': { scene: 'ocean_waves', colors: ['#0284c7', '#132645'], icons: ['⛵', '⏳'], chip: 'Then • Soon', label: 'Openers' },
  'en3-b4': { scene: 'blocks_grid', colors: ['#ea580c', '#431407'], icons: ['🧱', '📝'], chip: '1 Idea / Para', label: 'Paragraphs' },
  'en3-b5': { scene: 'mountain_dawn', colors: ['#0f766e', '#0f172a'], icons: ['🔍', '💭'], chip: 'Read Clues', label: 'Inference' },

  // Grade 4
  'en4-a1': { scene: 'clock_spiral', colors: ['#b45309', '#132645'], icons: ['🔗', '⏳'], chip: 'Because • While', label: 'Clauses' },
  'en4-a2': { scene: 'blocks_grid', colors: ['#0d9488', '#134e4a'], icons: ['🧩', '🔑'], chip: 'un- / re- / dis-', label: 'Prefixes' },
  'en4-a3': { scene: 'mountain_dawn', colors: ['#be123c', '#1e1b4b'], icons: ['🐘', '✨'], chip: 'Big ➔ Enormous', label: 'Synonyms' },
  'en4-a4': { scene: 'mountain_dawn', colors: ['#0284c7', '#132645'], icons: ['🏰', '✨'], chip: 'Pre- & Post-Mod', label: 'Noun Phrase' },
  'en4-a5': { scene: 'paint_palette', colors: ['#7c3aed', '#3b0764'], icons: ['✨', '🔧'], chip: '-ful • -less', label: 'Suffixes' },
  'en4-b1': { scene: 'compass_voyage', colors: ['#0369a1', '#0c4a6e'], icons: ['📍', '⏱️'], chip: 'At dawn, ...', label: 'Fronted' },
  'en4-b2': { scene: 'speech_bubbles', colors: ['#059669', '#065f46'], icons: ['💬', '✏️'], chip: '"Stop," he called', label: 'Quotes' },
  'en4-b3': { scene: 'pets_window', colors: ['#c2410c', '#431407'], icons: ['🎒', '👯'], chip: "Girls' vs Girl's", label: 'Possessives' },
  'en4-b4': { scene: 'grammar_board', colors: ['#1d4ed8', '#1e1b4b'], icons: ['📋', '🎯'], chip: 'Topic Sentence', label: 'Lead Line' },
  'en4-b5': { scene: 'courthouse_pillars', colors: ['#0f766e', '#132645'], icons: ['⚖️', '📊'], chip: 'Fact vs Opinion', label: 'Evidence' },

  // Grade 5
  'en5-a1': { scene: 'sky_sun', colors: ['#0284c7', '#312e81'], icons: ['☁️', '🌟'], chip: 'Like • As ... As', label: 'Simile' },
  'en5-a2': { scene: 'stage_spotlight', colors: ['#dc2626', '#450a0a'], icons: ['🔥', '🦁'], chip: 'X IS Y', label: 'Metaphor' },
  'en5-a3': { scene: 'sound_waves', colors: ['#7c3aed', '#1e1b4b'], icons: ['🎵', '🎻'], chip: 'Silent Silver Sea', label: 'Music Prose' },
  'en5-a4': { scene: 'starry_constellation', colors: ['#1e3a8a', '#0f172a'], icons: ['🌙', '👁️'], chip: '5 Senses', label: 'Atmosphere' },
  'en5-a5': { scene: 'ink_quill', colors: ['#b45309', '#451a03'], icons: ['🪶', '📜'], chip: 'ABAB • Stanza', label: 'Poetry' },
  'en5-b1': { scene: 'courthouse_pillars', colors: ['#0d9488', '#042f2e'], icons: ['🎯', '🛡️'], chip: 'Must • Might • Can', label: 'Modals' },
  'en5-b2': { scene: 'blocks_grid', colors: ['#4338ca', '#1e1b4b'], icons: ['📌', '🔗'], chip: 'who / which / that', label: 'Relatives' },
  'en5-b3': { scene: 'grammar_board', colors: ['#be185d', '#500724'], icons: ['➖', '📝'], chip: '(note) —dash—', label: 'Parenthesis' },
  'en5-b4': { scene: 'compass_voyage', colors: ['#0284c7', '#132645'], icons: ['🌉', '🧵'], chip: 'Smooth Flow', label: 'Cohesion' },
  'en5-b5': { scene: 'ink_quill', colors: ['#15803d', '#064e3b'], icons: ['✉️', '🤝'], chip: 'Formal Letter', label: 'Persuasion' },

  // Grade 6
  'en6-a1': { scene: 'clock_spiral', colors: ['#0f766e', '#1e293b'], icons: ['🔄', '⚙️'], chip: 'Was Built By', label: 'Passive Voice' },
  'en6-a2': { scene: 'blocks_grid', colors: ['#1d4ed8', '#0f172a'], icons: ['🧱', '🌿'], chip: 'Main + Dependent', label: 'Subordinate' },
  'en6-a3': { scene: 'grammar_board', colors: ['#b45309', '#132645'], icons: ['📋', '💡'], chip: 'Intro [ : ] List', label: 'Colon' },
  'en6-a4': { scene: 'stage_spotlight', colors: ['#6d28d9', '#1e1b4b'], icons: ['🎩', '👕'], chip: 'Formal ⇄ Chatty', label: 'Register' },
  'en6-a5': { scene: 'starry_constellation', colors: ['#0284c7', '#312e81'], icons: ['🌟', '💭'], chip: 'If I Were...', label: 'Subjunctive' },
  'en6-b1': { scene: 'compass_voyage', colors: ['#059669', '#064e3b'], icons: ['🌉', '🧩'], chip: 'Moreover · Hence', label: 'Connectives' },
  'en6-b2': { scene: 'play_arc', colors: ['#dc2626', '#450a0a'], icons: ['➖', '🔤'], chip: 'Five-Year-Old', label: 'Hyphens' },
  'en6-b3': { scene: 'newsroom_columns', colors: ['#0369a1', '#0f172a'], icons: ['🗂️', '📊'], chip: 'Report Columns', label: 'Objective' },
  'en6-b4': { scene: 'sound_waves', colors: ['#ea580c', '#431407'], icons: ['⚡', '🥁'], chip: 'Short! Rapid.', label: 'Pacing' },
  'en6-b5': { scene: 'courthouse_pillars', colors: ['#0d9488', '#132645'], icons: ['⚖️', '🤝'], chip: 'For & Against', label: 'Balanced' },

  // Grade 7
  'en7-a1': { scene: 'ink_quill', colors: ['#1e3a8a', '#0f172a'], icons: ['📝', ';'], chip: '; nevertheless,', label: 'Connectors' },
  'en7-a2': { scene: 'ocean_waves', colors: ['#0284c7', '#134e4a'], icons: ['🌬️', '⛵'], chip: 'Gliding silently,', label: 'Participle' },
  'en7-a3': { scene: 'grammar_board', colors: ['#7c3aed', '#1e1b4b'], icons: ['✍️', '⏱️'], chip: '[:]  [;]  [—]', label: '3 Separators' },
  'en7-a4': { scene: 'book_pages', colors: ['#b45309', '#451a03'], icons: ['📚', '🔎'], chip: 'Conveys · Signals', label: 'Analysis' },
  'en7-a5': { scene: 'mountain_dawn', colors: ['#0f766e', '#132645'], icons: ['🏛️', '📖'], chip: 'Preserve → -ation', label: 'Academic' },
  'en7-b1': { scene: 'meadow_hills', colors: ['#16a34a', '#1e293b'], icons: ['🍃', '🗣️'], chip: 'The wind whispered', label: 'Personify' },
  'en7-b2': { scene: 'book_pages', colors: ['#be185d', '#3b0764'], icons: ['🔍', '❝❞'], chip: 'Quote + Subtext', label: 'Implicit' },
  'en7-b3': { scene: 'compass_voyage', colors: ['#2563eb', '#0f172a'], icons: ['👁️', '🔭'], chip: '1st vs 3rd View', label: 'Perspective' },
  'en7-b4': { scene: 'sky_sun', colors: ['#ea580c', '#7c2d12'], icons: ['🌅', '🔀'], chip: 'Turning Point', label: 'Structure' },
  'en7-b5': { scene: 'ocean_waves', colors: ['#0891b2', '#132645'], icons: ['⛵', '🧳'], chip: 'Vivid Travelogue', label: 'Sensory' },

  // Grade 8
  'en8-a1': { scene: 'courthouse_pillars', colors: ['#132645', '#0d7377'], icons: ['⚖️', '💡'], chip: 'Ethos·Pathos·Logos', label: 'Rhetoric' },
  'en8-a2': { scene: 'sound_waves', colors: ['#be123c', '#3b0764'], icons: ['🎤', '🔥'], chip: 'Rule of 3 · cadence', label: 'Persuade' },
  'en8-a3': { scene: 'compass_voyage', colors: ['#7c3aed', '#0f172a'], icons: ['🧭', '🎭'], chip: 'Cynical vs Hopeful', label: 'Tone' },
  'en8-a4': { scene: 'courthouse_pillars', colors: ['#0f766e', '#1e293b'], icons: ['🛡️', '⚔️'], chip: 'Counter · Rebut', label: 'Rebuttal' },
  'en8-a5': { scene: 'newsroom_columns', colors: ['#b45309', '#451a03'], icons: ['📰', '🔎'], chip: 'Bias vs Neutral', label: 'Media' },
  'en8-b1': { scene: 'theatre_curtain', colors: ['#9333ea', '#3b0764'], icons: ['🎭', '🪞'], chip: 'Seeming vs Truth', label: 'Irony' },
  'en8-b2': { scene: 'ink_quill', colors: ['#0369a1', '#0f172a'], icons: ['🕸️', '🌿'], chip: 'Extended Image', label: 'Poetry' },
  'en8-b3': { scene: 'newsroom_columns', colors: ['#059669', '#064e3b'], icons: ['📊', '⚖️'], chip: 'Text A vs Text B', label: 'Compare' },
  'en8-b4': { scene: 'book_pages', colors: ['#1d4ed8', '#132645'], icons: ['📖', '❝❞'], chip: 'Point • Quote • Expl', label: 'PEE Embed' },
  'en8-b5': { scene: 'newsroom_columns', colors: ['#dc2626', '#1e293b'], icons: ['🗞️', '🔄'], chip: 'Hook → Full Circle', label: 'Journalism' },

  // Grade 9
  'en9-a1': { scene: 'book_pages', colors: ['#0f766e', '#132645'], icons: ['📄', '💎'], chip: 'Core Ideas Distil', label: 'Synthesis' },
  'en9-a2': { scene: 'mountain_dawn', colors: ['#6d28d9', '#0f172a'], icons: ['🔬', '🌫️'], chip: 'Nuance & Subtext', label: 'Ambivalent' },
  'en9-a3': { scene: 'courthouse_pillars', colors: ['#b8862b', '#132645'], icons: ['⚖️', '✍️'], chip: 'Evaluate Effect', label: 'Critique' },
  'en9-a4': { scene: 'clock_spiral', colors: ['#8f1d21', '#1e1b4b'], icons: ['⏳', '⚠️'], chip: 'Clue → Crises', label: 'Foreshadow' },
  'en9-a5': { scene: 'ink_quill', colors: ['#0284c7', '#1e293b'], icons: ['💎', '🎓'], chip: 'Ostensibly · Albeit', label: 'Precision' },
  'en9-b1': { scene: 'courthouse_pillars', colors: ['#132645', '#1a5e56'], icons: ['🏛️', '⚖️'], chip: 'Thesis ➔ Verdict', label: 'Discursive' },
  'en9-b2': { scene: 'grammar_board', colors: ['#4338ca', '#0f172a'], icons: ['🖋️', '📐'], chip: 'Periodic • Cleft', label: 'Syntax' },
  'en9-b3': { scene: 'ocean_waves', colors: ['#0e7490', '#1e1b4b'], icons: ['🌊', '🏮'], chip: 'Recurring Motif', label: 'Narrative' },
  'en9-b4': { scene: 'theatre_curtain', colors: ['#be123c', '#450a0a'], icons: ['🎭', '✉️'], chip: 'Role · Persona', label: 'Directed' },
  'en9-b5': { scene: 'starry_constellation', colors: ['#059669', '#0f172a'], icons: ['✨', '✂️'], chip: 'Concision & Polish', label: 'Editing' }
};

function buildCustomSpec(skill, index = 0) {
  const palettes = [
    ['#0d9488', '#132645'],
    ['#b8862b', '#451a03'],
    ['#7c3aed', '#1e1b4b'],
    ['#0284c7', '#0f172a'],
    ['#e11d48', '#4c0519']
  ];
  const scenes = ['book_pages', 'sky_sun', 'sound_waves', 'starry_constellation', 'compass_voyage'];
  const emoji = skill?.example?.visual?.emoji || '🎬';
  const titleWords = String(skill?.videoTitle || skill?.title || 'Lesson')
    .replace(/[^\w\s&]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .join(' · ');

  return {
    scene: scenes[index % scenes.length],
    colors: palettes[index % palettes.length],
    icons: [emoji],
    chip: skill?.keywords?.[0]?.word || skill?.code || 'Lesson',
    label: titleWords || 'English'
  };
}

function renderSceneSvgLayers(scene, gradId) {
  switch (scene) {
    case 'sky_sun':
      return (
        <>
          <circle cx="136" cy="24" r="24" fill="#fde047" opacity="0.28" />
          <circle cx="136" cy="24" r="14" fill="#fef08a" opacity="0.48" />
          <path d="M0 78 Q45 58 95 74 T160 66 L160 96 L0 96 Z" fill="#000000" opacity="0.16" />
          <ellipse cx="42" cy="22" rx="22" ry="7" fill="#ffffff" opacity="0.22" />
        </>
      );
    case 'pets_window':
      return (
        <>
          <rect x="96" y="12" width="52" height="58" rx="8" fill="#ffffff" opacity="0.14" stroke="#ffffff" strokeOpacity="0.24" strokeWidth="1.5" />
          <line x1="122" y1="12" x2="122" y2="70" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
          <line x1="96" y1="41" x2="148" y2="41" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
          <circle cx="32" cy="70" r="18" fill="#ffffff" opacity="0.1" />
        </>
      );
    case 'play_arc':
      return (
        <>
          <path d="M18 76 Q75 18 144 52" fill="none" stroke="#ffffff" strokeOpacity="0.34" strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx="144" cy="52" r="11" fill="#ffffff" opacity="0.18" />
          <polygon points="18,16 28,22 20,30" fill="#fde047" opacity="0.3" />
        </>
      );
    case 'ocean_waves':
      return (
        <>
          <circle cx="132" cy="22" r="11" fill="#e0f2fe" opacity="0.35" />
          <circle cx="137" cy="19" r="9" fill={`url(#${gradId})`} />
          <path d="M0 64 Q30 52 60 64 T120 64 T160 64 L160 96 L0 96 Z" fill="#ffffff" opacity="0.12" />
          <path d="M0 76 Q35 66 70 76 T140 76 T160 76 L160 96 L0 96 Z" fill="#ffffff" opacity="0.16" />
          <circle cx="38" cy="36" r="3" fill="#ffffff" opacity="0.35" />
          <circle cx="48" cy="26" r="2" fill="#ffffff" opacity="0.3" />
        </>
      );
    case 'stage_spotlight':
      return (
        <>
          <polygon points="80,0 24,96 136,96" fill="#fef08a" opacity="0.14" />
          <path d="M0 0 Q18 45 8 96 L0 96 Z" fill="#000000" opacity="0.26" />
          <path d="M160 0 Q142 45 152 96 L160 96 Z" fill="#000000" opacity="0.26" />
        </>
      );
    case 'paint_palette':
      return (
        <>
          <circle cx="28" cy="26" r="18" fill="#fef08a" opacity="0.24" />
          <circle cx="128" cy="24" r="20" fill="#f472b6" opacity="0.22" />
          <circle cx="110" cy="74" r="22" fill="#38bdf8" opacity="0.2" />
        </>
      );
    case 'meadow_hills':
      return (
        <>
          <path d="M-10 74 Q45 44 100 66 T170 60 L170 96 L-10 96 Z" fill="#ffffff" opacity="0.15" />
          <path d="M0 84 Q60 64 115 80 T160 74 L160 96 L0 96 Z" fill="#000000" opacity="0.15" />
          <circle cx="134" cy="22" r="12" fill="#fde047" opacity="0.32" />
        </>
      );
    case 'sound_waves':
      return (
        <>
          <circle cx="80" cy="48" r="22" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" />
          <circle cx="80" cy="48" r="36" fill="none" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1.5" />
          <circle cx="80" cy="48" r="50" fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1.5" />
        </>
      );
    case 'speech_bubbles':
      return (
        <>
          <rect x="14" y="16" width="54" height="28" rx="10" fill="#ffffff" opacity="0.16" />
          <polygon points="28,44 36,44 26,53" fill="#ffffff" opacity="0.16" />
          <rect x="92" y="34" width="54" height="26" rx="10" fill="#ffffff" opacity="0.12" />
        </>
      );
    case 'starry_constellation':
      return (
        <>
          <polyline points="20,26 52,18 96,34 134,16" fill="none" stroke="#fde047" strokeOpacity="0.35" strokeWidth="1.5" />
          {[
            [20, 26],
            [52, 18],
            [96, 34],
            [134, 16],
            [122, 68],
            [36, 72]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.5" fill="#fef08a" opacity="0.7" />
          ))}
        </>
      );
    case 'blocks_grid':
      return (
        <>
          {[0, 1, 2].map((c) => (
            <rect
              key={c}
              x={16 + c * 46}
              y={18 + (c % 2) * 14}
              width="34"
              height="34"
              rx="8"
              fill="#ffffff"
              opacity={0.14 - c * 0.02}
              stroke="#ffffff"
              strokeOpacity="0.2"
            />
          ))}
        </>
      );
    case 'book_pages':
      return (
        <>
          <path d="M22 22 Q50 15 78 24 L78 76 Q50 68 22 76 Z" fill="#ffffff" opacity="0.14" />
          <path d="M82 24 Q110 15 138 22 L138 76 Q110 68 82 76 Z" fill="#ffffff" opacity="0.19" />
        </>
      );
    case 'grammar_board':
      return (
        <>
          {[22, 38, 54, 70].map((y) => (
            <line key={y} x1="16" y1={y} x2="144" y2={y} stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray={y === 54 ? '4 4' : undefined} />
          ))}
        </>
      );
    case 'compass_voyage':
      return (
        <>
          <circle cx="126" cy="36" r="24" fill="none" stroke="#fde047" strokeOpacity="0.28" strokeWidth="1.5" />
          <polygon points="126,16 131,36 126,56 121,36" fill="#fde047" opacity="0.24" />
          <path d="M12 72 Q52 40 94 64" fill="none" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 4" />
        </>
      );
    case 'courthouse_pillars':
      return (
        <>
          {[22, 54, 86, 118].map((x) => (
            <rect key={x} x={x} y="24" width="12" height="58" rx="2" fill="#ffffff" opacity="0.12" />
          ))}
          <polygon points="12,24 80,6 148,24" fill="#fde047" opacity="0.18" />
        </>
      );
    case 'newsroom_columns':
      return (
        <>
          <rect x="14" y="14" width="132" height="12" rx="3" fill="#ffffff" opacity="0.22" />
          <rect x="14" y="34" width="60" height="44" rx="4" fill="#ffffff" opacity="0.12" />
          <rect x="82" y="34" width="64" height="18" rx="3" fill="#fde047" opacity="0.18" />
          <rect x="82" y="58" width="64" height="20" rx="3" fill="#ffffff" opacity="0.1" />
        </>
      );
    case 'theatre_curtain':
      return (
        <>
          <path d="M0 0 Q35 28 80 12 Q125 28 160 0 L160 22 Q120 42 80 26 Q40 42 0 22 Z" fill="#fde047" opacity="0.22" />
          <circle cx="80" cy="54" r="28" fill="#ffffff" opacity="0.09" />
        </>
      );
    case 'clock_spiral':
      return (
        <>
          <circle cx="122" cy="44" r="26" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" />
          <polyline points="122,26 122,44 134,50" fill="none" stroke="#fde047" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    case 'mountain_dawn':
      return (
        <>
          <circle cx="80" cy="36" r="18" fill="#fde047" opacity="0.26" />
          <polygon points="0,96 48,38 96,96" fill="#000000" opacity="0.2" />
          <polygon points="56,96 112,30 160,96" fill="#ffffff" opacity="0.14" />
        </>
      );
    case 'ink_quill':
    default:
      return (
        <>
          <path d="M24 72 C52 64 96 42 136 16 C126 38 94 56 44 74 Z" fill="#fde047" opacity="0.22" />
          <line x1="20" y1="80" x2="140" y2="80" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.5" />
        </>
      );
  }
}

export function getVideoThumbnailSpec(skill, index = 0) {
  return VIDEO_THUMB_SPECS[skill?.id] || buildCustomSpec(skill, index);
}

export function buildUploadedVideoPoster(title = 'English Video Lesson', index = 0) {
  const palettes = [
    ['#0d9488', '#132645'],
    ['#b8862b', '#132645'],
    ['#7c3aed', '#1e1b4b'],
    ['#0284c7', '#0f172a']
  ];
  const [c1, c2] = palettes[index % palettes.length];
  const safeTitle = String(title || 'IPS Lesson')
    .replace(/[<>&"']/g, '')
    .slice(0, 32);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="320" height="180" fill="url(#g)"/><circle cx="270" cy="40" r="36" fill="#fde047" opacity="0.22"/><path d="M0 140 Q90 105 180 132 T320 120 L320 180 L0 180 Z" fill="#ffffff" opacity="0.12"/><rect x="18" y="18" width="84" height="22" rx="11" fill="#000000" opacity="0.45"/><text x="60" y="33" font-family="sans-serif" font-size="10" font-weight="bold" fill="#fde68a" text-anchor="middle">IPS VIDEO</text><text x="160" y="96" font-family="sans-serif" font-size="15" font-weight="bold" fill="#ffffff" text-anchor="middle">${safeTitle}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function VideoThumbnail({ skill, index = 0, watched = false, onClick }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `thumb-grad-${uid}`;
  const spec = getVideoThumbnailSpec(skill, index);
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const spring = useSpring({
    transform: pressed
      ? 'scale(0.94)'
      : hovered
      ? 'scale(1.035)'
      : 'scale(1)',
    config: { tension: 420, friction: 18 }
  });

  const playSpring = useSpring({
    transform: pressed
      ? 'scale(0.88)'
      : hovered
      ? 'scale(1.14)'
      : 'scale(1)',
    config: { tension: 380, friction: 16 }
  });

  return (
    <animated.button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      style={spring}
      aria-label={`Play ${skill.videoTitle}`}
      className="touch-manipulation group relative flex h-28 w-full sm:h-24 sm:w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-900 text-white shadow-md select-none"
    >
      {/* Unique SVG Scene Illustration Matched to Exact Video Title */}
      <svg
        viewBox="0 0 160 96"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={spec.colors[0]} />
            <stop offset="100%" stopColor={spec.colors[1]} />
          </linearGradient>
        </defs>
        <rect width="160" height="96" fill={`url(#${gradId})`} />
        {renderSceneSvgLayers(spec.scene, gradId)}
        {/* Subtle bottom contrast vignette */}
        <rect width="160" height="96" fill="#000000" opacity="0.16" />
      </svg>

      {/* Top Left Concept Pill */}
      <span className="absolute top-1.5 left-1.5 z-10 max-w-[104px] truncate rounded-md bg-black/50 px-1.5 py-0.5 text-[9.5px] font-extrabold tracking-tight text-amber-200 backdrop-blur-xs border border-white/15">
        {spec.chip}
      </span>

      {/* Top Right Watched Star / Code */}
      {watched && (
        <span className="absolute top-1.5 right-1.5 z-10 rounded-full bg-emerald-500/90 px-1.5 py-0.5 text-[9px] font-extrabold text-white shadow">
          ✓
        </span>
      )}

      {/* Title-Matched Icon Cluster (Bottom Left) */}
      <div className="absolute bottom-1.5 left-1.5 z-10 flex items-center gap-0.5 rounded-lg bg-black/35 px-1.5 py-0.5 backdrop-blur-xs">
        {spec.icons.slice(0, 3).map((ic, i) => (
          <span key={i} className="text-base leading-none drop-shadow">
            {ic}
          </span>
        ))}
      </div>

      {/* Play Circle with Spring Scale */}
      <animated.span
        style={playSpring}
        className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#132645] shadow-lg ring-2 ring-white/40"
      >
        <Play className="h-4 w-4 fill-current ml-0.5" />
      </animated.span>

      {/* Duration Pill */}
      <span className="absolute bottom-1.5 right-1.5 z-10 rounded bg-black/65 px-1.5 py-0.5 text-[10px] font-bold text-white">
        0:{skill.videoDurationSec}
      </span>
    </animated.button>
  );
}
