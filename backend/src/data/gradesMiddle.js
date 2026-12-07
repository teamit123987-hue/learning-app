import { buildGradeEntry } from './curriculumHelpers.js';

/**
 * Pure IPS English Middle Primary (Grades 4 to 6)
 * 10 Video & Practice Lessons per class — clauses, style, voice & structure.
 */
export const GRADES_MIDDLE = {
  [4]: buildGradeEntry({
    grade: 4,
    code: 'G4',
    shortLabel: 'G4',
    label: 'Grade 4',
    stage: 'Upper Primary English • Grade 4',
    band: 'Junior Adventurers',
    cefr: 'Level 4',
    emoji: '⛵',
    color: '#1a5e56',
    description: 'Joining clauses, prefixes & suffixes, vivid synonyms, and expressive writing.',
    topicA: {
      title: 'Clauses & Word Families',
      strand: 'Grammar & Vocabulary',
      skills: [
        { id: 'en4-a1', title: 'Join Clauses: Because, Although, While', videoTitle: 'Reason, Time & Contrast', badge: 'G4.EN.1', emoji: '🔗', steps: ['"because" explains WHY.', '"although" shows unexpected contrast.', 'Connect ideas cleanly without run-on commas!'], q: 'Maya wore her coat ___ it rained.', choices: ['because', 'until', 'without'], answer: 'because', explain: '"because" links cause and effect.', kw: [{ word: 'Because', arabic: 'لأن', def: 'Explains a reason.' }], gen: 'g4_conjunctions' },
        { id: 'en4-a2', title: 'Prefixes (un-, dis-, re-, mis-)', videoTitle: 'Unlock Word Meanings Fast', badge: 'G4.EN.2', emoji: '🧩', steps: ['un- means not (unfair).', 're- means again (rewrite).', 'dis- reverses meaning (disagree).'], q: 'Which word means "read again"?', choices: ['reread', 'unread', 'misread'], answer: 'reread', explain: 'Prefix re- always means again!', kw: [{ word: 'Prefix', arabic: 'بادئة', def: 'Added before a root word.' }], gen: 'g4_conjunctions' },
        { id: 'en4-a3', title: 'Vivid Synonyms Over Tired Words', videoTitle: 'Trade "Big" for "Enormous"', badge: 'G4.EN.3', emoji: '🐘', steps: ['Swap plain words like nice or big!', 'Use enormous, towering, radiant!', 'Precise words sharpen every story!'], q: 'Pick the vivid synonym for "big":', choices: ['enormous', 'narrow', 'dim'], answer: 'enormous', explain: '"enormous" creates a grand image.', kw: [{ word: 'Synonym', arabic: 'مرادف', def: 'Word with similar meaning.' }], gen: 'g4_conjunctions' },
        { id: 'en4-a4', title: 'Expanded Noun Phrases', videoTitle: 'Rich Detail Around Nouns', badge: 'G4.EN.4', emoji: '🏰', steps: ['Start with a plain noun: tower.', 'Add adjectives + prepositional phrase:', 'An ancient stone tower beside the bay.'], q: 'Which is an expanded noun phrase?', choices: ['The carved wooden door under the arch', 'Door opened.', 'Quickly ran.'], answer: 'The carved wooden door under the arch', explain: 'Modifies the noun with visual detail.', kw: [{ word: 'Phrase', arabic: 'عبارة اسمية', def: 'Descriptive word group.' }], gen: 'g4_conjunctions' },
        { id: 'en4-a5', title: 'Suffixes (-ful, -less, -ly)', videoTitle: 'Build Adjectives & Adverbs', badge: 'G4.EN.5', emoji: '✨', steps: ['care + ful = careful (full of care).', 'fear + less = fearless (without fear).', 'Notice spelling stays intact!'], q: 'Pick the word meaning "without hope":', choices: ['hopeless', 'hopeful', 'hoped'], answer: 'hopeless', explain: '-less means without.', kw: [{ word: 'Suffix', arabic: 'لاحقة', def: 'Ending added to root word.' }], gen: 'g4_conjunctions' }
      ]
    },
    topicB: {
      title: 'Punctuation & Story Craft',
      strand: 'Dialogue, Adverbials & Reading',
      skills: [
        { id: 'en4-b1', title: 'Fronted Adverbials With Commas', videoTitle: 'Set Time, Place & Manner First', badge: 'G4.EN.6', emoji: '📍', steps: ['Open with where/when/how.', 'Put a comma right after: "At dawn,"', 'Follow cleanly with your main clause!'], q: 'Pick correct fronted adverbial punctuation:', choices: ['At sunrise, sails rose high.', 'At sunrise sails rose, high.', 'At, sunrise sails rose.'], answer: 'At sunrise, sails rose high.', explain: 'Always pause with a comma after a fronted opener.', kw: [{ word: 'Comma Pause', arabic: 'توقف الفاصلة', def: 'Separates opening phrase.' }], gen: 'g4_conjunctions' },
        { id: 'en4-b2', title: 'Full Direct Speech Formatting', videoTitle: 'Comma Before Closing Quotes', badge: 'G4.EN.7', emoji: '💬', steps: ['Punctuate clearly inside quotation marks!', 'Indent or break line for new speaker.', 'Mix dialogue with action beats!'], q: 'Pick properly punctuated speech:', choices: ['Lina whispered, "Follow the lantern!"', 'Lina whispered "Follow the lantern"!.', 'Lina "whispered, Follow" the lantern.'], answer: 'Lina whispered, "Follow the lantern!"', explain: 'Exclamation mark sits cleanly inside closing quotes.', kw: [{ word: 'Speech Marks', arabic: 'علامات التنصيص', def: 'Enclose exact dialogue.' }], gen: 'g4_conjunctions' },
        { id: 'en4-b3', title: 'Plural Possessive Apostrophes (s’)', videoTitle: 'Girls’ Club vs Girl’s Bag', badge: 'G4.EN.8', emoji: '🎒', steps: ['One boy’s hat = ’s.', 'Many boys’ hats = apostrophe AFTER s!', 'Look whether owner is singular or plural!'], q: 'Owned by several girls together:', choices: ["the girls' library", "the girl's' library", 'the girls’s library'], answer: "the girls' library", explain: 'Regular plurals ending in s take apostrophe after the s.', kw: [{ word: 'Plural Possessive', arabic: 'ملكية الجمع', def: 'Belonging to a group.' }], gen: 'g4_conjunctions' },
        { id: 'en4-b4', title: 'Topic Sentences & Details', videoTitle: 'Lead Every Paragraph Clearly', badge: 'G4.EN.9', emoji: '📋', steps: ['Open informative paragraphs with a clear topic sentence!', 'Support with facts or examples!', 'Close smoothly before next heading!'], q: 'What does a strong topic sentence do?', choices: ['Introduces the paragraph main idea', 'Lists random unrelated words', 'Ends the entire story abruptly'], answer: 'Introduces the paragraph main idea', explain: 'Readers instantly grasp the focus.', kw: [{ word: 'Topic Sentence', arabic: 'الجملة الرئيسية', def: 'States main paragraph idea.' }], gen: 'g4_conjunctions' },
        { id: 'en4-b5', title: 'Distinguish Fact vs Opinion', videoTitle: 'Check Evidence vs Feelings', badge: 'G4.EN.10', emoji: '⚖️', steps: ['Facts can be proved or checked.', 'Opinions express beliefs or taste (best, prettiest).', 'Notice clue words like "I believe" or "finest"!'], q: 'Which statement is a provable FACT?', choices: ['Water boils at 100°C.', 'Summer is the prettiest season.', 'Harbour boats look best at noon.'], answer: 'Water boils at 100°C.', explain: 'Scientific measurements are provable facts.', kw: [{ word: 'Fact', arabic: 'حقيقة', def: 'Provable statement.' }], gen: 'g4_conjunctions' }
      ]
    }
  }),

  [5]: buildGradeEntry({
    grade: 5,
    code: 'G5',
    shortLabel: 'G5',
    label: 'Grade 5',
    stage: 'Upper Primary English • Grade 5',
    band: 'Junior Adventurers',
    cefr: 'Level 5',
    emoji: '🏰',
    color: '#1a5e56',
    description: 'Figurative imagery, modal verbs, relative clauses, and persuasive paragraphs.',
    topicA: {
      title: 'Imagery & Poetic Craft',
      strand: 'Figurative Language & Style',
      skills: [
        { id: 'en5-a1', title: 'Similes Using Like or As', videoTitle: 'Paint Comparisons Vividly', badge: 'G5.EN.1', emoji: '☁️', steps: ['Compare unlike images using "like" or "as".', '"Clouds drifted like spun cotton."', 'Avoid tired clichés; invent fresh pictures!'], q: 'Which sentence contains a SIMILE?', choices: ['The clouds floated like soft cotton.', 'Clouds filled the morning sky.', 'Blue waves washed the bay.'], answer: 'The clouds floated like soft cotton.', explain: '"like" connects clouds to soft cotton.', kw: [{ word: 'Simile', arabic: 'تشبيه', def: 'Uses like or as.' }], gen: 'g5_modals_figurative' },
        { id: 'en5-a2', title: 'Metaphors: Direct Comparisons', videoTitle: 'Saying One Thing IS Another', badge: 'G5.EN.2', emoji: '🔥', steps: ['Metaphors drop "like" and "as"!', '"The classroom was a buzzing beehive."', 'Powerful shorthand imagery!'], q: 'Spot the METAPHOR:', choices: ['His courage was an unbreakable shield.', 'He fought bravely like a lion.', 'The shield had brass rivets.'], answer: 'His courage was an unbreakable shield.', explain: 'Directly calls courage a shield.', kw: [{ word: 'Metaphor', arabic: 'استعارة', def: 'Direct comparison.' }], gen: 'g5_modals_figurative' },
        { id: 'en5-a3', title: 'Alliteration & Sound Rhythm', videoTitle: 'Music Inside Poetry & Prose', badge: 'G5.EN.3', emoji: '🎵', steps: ['Repeat crisp opening consonant sounds.', '"Silent silver sails swept slowly."', 'Creates memorable musical pace!'], q: 'Which uses ALLITERATION?', choices: ['Golden gulls glided gracefully', 'Birds flew over blue waves', 'Sailing felt calm and peaceful'], answer: 'Golden gulls glided gracefully', explain: 'Repeated /g/ sound builds rhythm.', kw: [{ word: 'Alliteration', arabic: 'جناس استهلالي', def: 'Repeated opening sound.' }], gen: 'g5_modals_figurative' },
        { id: 'en5-a4', title: 'Show, Don’t Tell Atmosphere', videoTitle: 'Sensory Clues in Scenes', badge: 'G5.EN.4', emoji: '🌙', steps: ['Instead of "it was scary", show footsteps & shadows!', 'Appeal to sight, sound, touch, scent.', 'Engage reader imagination deeply!'], q: 'Which "shows" excitement better?', choices: ['Maya cheered loudly and leaped twice!', 'Maya felt happy.', 'She was glad.'], answer: 'Maya cheered loudly and leaped twice!', explain: 'Action verbs reveal emotion vividly.', kw: [{ word: 'Atmosphere', arabic: 'جو القصة', def: 'Mood created by details.' }], gen: 'g5_modals_figurative' },
        { id: 'en5-a5', title: 'Poetic Meter & Rhyming Stanzas', videoTitle: 'ABAB & Couplet Structure', badge: 'G5.EN.5', emoji: '🪶', steps: ['Poems group lines into stanzas.', 'Track end-word rhyme schemes neatly.', 'Notice stressed rhythm beats aloud!'], q: 'What is a group of lines in a poem called?', choices: ['A stanza', 'A comma', 'A dictionary'], answer: 'A stanza', explain: 'Stanzas act like verses/paragraphs in poetry.', kw: [{ word: 'Stanza', arabic: 'مقطع شعري', def: 'Grouped lines in a poem.' }], gen: 'g5_modals_figurative' }
      ]
    },
    topicB: {
      title: 'Modals, Relative Clauses & Persuasion',
      strand: 'Precision Grammar & Persuasive Writing',
      skills: [
        { id: 'en5-b1', title: 'Modal Verbs (Might, Should, Must)', videoTitle: 'Express Certainty & Advice', badge: 'G5.EN.6', emoji: '🎯', steps: ['"might" expresses gentle possibility.', '"should" gives wise advice.', '"must" signals strong certainty or rule!'], q: 'Pick modal verb giving polite advice: "You ___ pack water."', choices: ['should', 'mightly', 'musted'], answer: 'should', explain: '"should" advises cleanly.', kw: [{ word: 'Modal Verb', arabic: 'فعل ناقص', def: 'Shows duty or chance.' }], gen: 'g5_modals_figurative' },
        { id: 'en5-b2', title: 'Relative Clauses (Who, Which, That)', videoTitle: 'Add Essential Detail Mid-Sentence', badge: 'G5.EN.7', emoji: '📌', steps: ['Use "who" for people!', 'Use "which" with commas for extra info!', 'Keep clauses attached smoothly!'], q: 'Pick the pronoun for people: "The girl ___ painted won."', choices: ['who', 'which', 'where'], answer: 'who', explain: '"who" links to a person.', kw: [{ word: 'Relative Clause', arabic: 'جملة موصولة', def: 'Begins with who/which.' }], gen: 'g5_modals_figurative' },
        { id: 'en5-b3', title: 'Parentheses: Brackets & Dashes', videoTitle: 'Tuck Extra Notes Inside Sentences', badge: 'G5.EN.8', emoji: '➖', steps: ['Brackets (or dashes) slip in helpful asides!', 'Read cleanly even if removed!', 'Choose matching pairs cleanly!'], q: 'Which uses brackets accurately?', choices: ['The fort (built in 1650) stands proud.', 'The fort (built stands) proud.', 'The (fort built) in 1650.'], answer: 'The fort (built in 1650) stands proud.', explain: 'Outer sentence remains complete without brackets.', kw: [{ word: 'Parenthesis', arabic: 'جملة اعتراضية', def: 'Added inside brackets/dashes.' }], gen: 'g5_modals_figurative' },
        { id: 'en5-b4', title: 'Link Paragraphs Across Time', videoTitle: 'Cohesion Across Whole Texts', badge: 'G5.EN.9', emoji: '🌉', steps: ['Bridge paragraphs with "Later that afternoon," or "Meanwhile,"!', 'Link back to earlier pronouns cleanly!', 'Writing flows from start to finish!'], q: 'Best link jumping ahead in time cleanly:', choices: ['Hours later,', 'Book red,', 'Very happy,'], answer: 'Hours later,', explain: 'Time connectives guide transitions cleanly.', kw: [{ word: 'Cohesion', arabic: 'ترابط النص', def: 'Smooth connection of ideas.' }], gen: 'g5_modals_figurative' },
        { id: 'en5-b5', title: 'Write Persuasive Letters', videoTitle: 'Strong Reasons & Polite Tone', badge: 'G5.EN.10', emoji: '✉️', steps: ['State your goal clearly upfront!', 'Back up points with 2 solid reasons!', 'Close politely with clear action step!'], q: 'Which opening fits a persuasive school letter?', choices: ['Every student deserves a shaded courtyard garden.', 'Maybe dirt is fine sometimes.', 'Gardens have green leaves.'], answer: 'Every student deserves a shaded courtyard garden.', explain: 'Opens persuasively with shared benefit.', kw: [{ word: 'Persuade', arabic: 'يقنع', def: 'Convince using clear reasons.' }], gen: 'g5_modals_figurative' }
      ]
    }
  }),

  [6]: buildGradeEntry({
    grade: 6,
    code: 'G6',
    shortLabel: 'G6',
    label: 'Grade 6',
    stage: 'Upper Primary English • Grade 6',
    band: 'Junior Adventurers',
    cefr: 'Level 6',
    emoji: '🧭',
    color: '#1a5e56',
    description: 'Active and passive voice, formal register, complex clauses, and balanced reports.',
    topicA: {
      title: 'Voice, Clauses & Punctuation',
      strand: 'Advanced Sentence Control',
      skills: [
        { id: 'en6-a1', title: 'Convert Active & Passive Voice', videoTitle: 'Shift Subject Focus Intentionally', badge: 'G6.EN.1', emoji: '🔄', steps: ['Active: "Students painted murals."', 'Passive: "Murals were painted by students."', 'Use passive for formal news or science style!'], q: 'Convert to PASSIVE: "Students planted palm trees."', choices: ['Palm trees were planted by students.', 'Students were planting trees.', 'Trees planted students.'], answer: 'Palm trees were planted by students.', explain: 'Object moves front + be + past participle.', kw: [{ word: 'Passive Voice', arabic: 'المبني للمجهول', def: 'Receiver takes subject slot.' }], gen: 'g6_clauses_passive' },
        { id: 'en6-a2', title: 'Main vs Subordinate Clauses', videoTitle: 'Complete Sense vs Dependent Add-ons', badge: 'G6.EN.2', emoji: '🧱', steps: ['A main clause stands proudly alone.', 'Subordinate clauses need the main clause to finish sense!', 'Start with Although, While, Because, Unless!'], q: 'Spot the SUBORDINATE clause: "While wind howled, sailors held steady."', choices: ['While wind howled', 'sailors held steady', 'the wind'], answer: 'While wind howled', explain: 'Cannot stand alone without the main clause.', kw: [{ word: 'Subordinate', arabic: 'جملة تابعة', def: 'Depends on main clause.' }], gen: 'g6_clauses_passive' },
        { id: 'en6-a3', title: 'Colons to Introduce Lists & Ideas', videoTitle: 'Master the Colon (:)', badge: 'G6.EN.3', emoji: '📋', steps: ['Put a full clause BEFORE the colon!', 'Follow with list items or explanation!', '"Pack three items: map, water, hat."'], q: 'Pick proper colon placement:', choices: ['We need three supplies: paper, ink, and clay.', 'We need: three supplies paper ink clay.', 'Three supplies: we need paper.'], answer: 'We need three supplies: paper, ink, and clay.', explain: 'Clause before the colon is complete.', kw: [{ word: 'Colon', arabic: 'نقطتان رأسيتان', def: 'Introduces list or explanation.' }], gen: 'g6_clauses_passive' },
        { id: 'en6-a4', title: 'Formal vs Informal Register', videoTitle: 'Tune Word Choice for Audience', badge: 'G6.EN.4', emoji: '🎩', steps: ['Formal essays pick "assist", "investigate", "maintain".', 'Skip texting slang in formal writing!', 'Match tone to your audience!'], q: 'Formal replacement for "help out":', choices: ['assist', 'chill with', 'hang around'], answer: 'assist', explain: '"assist" fits formal writing register cleanly.', kw: [{ word: 'Register', arabic: 'مستوى الأسلوب', def: 'Formal vs casual word tone.' }], gen: 'g6_clauses_passive' },
        { id: 'en6-a5', title: 'Subjunctive & Conditional Tone', videoTitle: '"If I Were" Formal Phrasing', badge: 'G6.EN.5', emoji: '🌟', steps: ['Formal wish clauses say "If I were principal,"!', 'Also use formal "that she remain silent" in rules!', 'Elevates formal persuasive style!'], q: 'Formal wish structure:', choices: ['If I were captain, I would chart south.', 'If I was captain, gonna sail.', 'Me being captain sails south.'], answer: 'If I were captain, I would chart south.', explain: '"If I were..." marks formal hypothetical style.', kw: [{ word: 'Hypothetical', arabic: 'افتراضي', def: 'Imagined scenario.' }], gen: 'g6_clauses_passive' }
      ]
    },
    topicB: {
      title: 'Balanced Reports & Biographies',
      strand: 'Cohesion & Structured Writing',
      skills: [
        { id: 'en6-b1', title: 'Cohesive Adverbs (Moreover, Conversely)', videoTitle: 'Build Bridges Between Arguments', badge: 'G6.EN.6', emoji: '🌉', steps: ['Add points: Furthermore, Moreover.', 'Contrast points: Conversely, However.', 'Wrap up cleanly: Ultimately!'], q: 'Which cohesive adverb adds a supporting point?', choices: ['Furthermore', 'However', 'Meanwhile'], answer: 'Furthermore', explain: '"Furthermore" introduces an added reason.', kw: [{ word: 'Moreover', arabic: 'علاوة على ذلك', def: 'Adds formal point.' }], gen: 'g6_clauses_passive' },
        { id: 'en6-b2', title: 'Hyphens to Clarify Compound Words', videoTitle: 'Five-Year-Old vs Man-Eating', badge: 'G6.EN.7', emoji: '➖', steps: ['Link compound modifiers before nouns!', '"a well-known poet", "sun-warmed stone".', 'Prevent funny double meanings!'], q: 'Which uses hyphen accurately before noun?', choices: ['a fast-moving dhow', 'the dhow was fast-moving always.', 'a fast moving-dhow'], answer: 'a fast-moving dhow', explain: 'Hyphen links two describing words before the noun.', kw: [{ word: 'Hyphen', arabic: 'شرطة وصل', def: 'Joins compound words.' }], gen: 'g6_clauses_passive' },
        { id: 'en6-b3', title: 'Non-Chronological Reports', videoTitle: 'Fact Columns & Technical Glossaries', badge: 'G6.EN.8', emoji: '🗂️', steps: ['Present facts logically by category!', 'Keep third-person objective tone!', 'Include subheadings and clear examples!'], q: 'What tense & person fit fact reports best?', choices: ['Third person, present tense', 'First person diary whispers', 'Future comic rhymes'], answer: 'Third person, present tense', explain: 'Objective third-person reports sound reliable.', kw: [{ word: 'Objective', arabic: 'موضوعي', def: 'Fair and fact-based.' }], gen: 'g6_clauses_passive' },
        { id: 'en6-b4', title: 'Short Dramatic Sentence Control', videoTitle: 'Vary Rhythm for Tension', badge: 'G6.EN.9', emoji: '⚡', steps: ['Follow descriptive long sentences with a sharp 3-word beat!', '"Silence fell.", "Everything changed."', 'Control reader pacing effortlessly!'], q: 'Why place a 3-word sentence after two long ones?', choices: ['To heighten suspense and focus', 'To forget punctuation', 'By accidental typing'], answer: 'To heighten suspense and focus', explain: 'Contrast in length makes impact sharp.', kw: [{ word: 'Pacing', arabic: 'إيقاع السرد', def: 'Speed & rhythm of prose.' }], gen: 'g6_clauses_passive' },
        { id: 'en6-b5', title: 'Synthesize Two Viewpoints Fairly', videoTitle: 'Balanced Discussion Writing', badge: 'G6.EN.10', emoji: '⚖️', steps: ['Present arguments FOR calmly first.', 'Shift with "On the other hand," for counter-views!', 'Finish with reasoned conclusion!'], q: 'Balanced phrase introducing opposing side:', choices: ['On the other hand,', 'Because I shouted,', 'Clearly everyone hates books,'], answer: 'On the other hand,', explain: 'Maintains balanced fair discussion tone.', kw: [{ word: 'Balanced', arabic: 'متوازن', def: 'Weighs both sides fairly.' }], gen: 'g6_clauses_passive' }
      ]
    }
  })
};
