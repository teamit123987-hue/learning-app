import { buildGradeEntry } from './curriculumHelpers.js';

/**
 * Pure IPS English Lower Primary (Grades 1 to 3)
 * 10 Video & Practice Lessons per class — phonics, plurals, tenses & stories.
 */
export const GRADES_LOWER = {
  [1]: buildGradeEntry({
    grade: 1,
    code: 'G1',
    shortLabel: 'G1',
    label: 'Grade 1',
    stage: 'Lower Primary English • Grade 1',
    band: 'Little Explorers',
    cefr: 'Level 1',
    emoji: '🐪',
    color: '#b8862b',
    description: 'Short vowel patterns, naming words, sentence beginnings, and happy reading stories.',
    topicA: {
      title: 'Vowels, Rhymes & Phonics',
      strand: 'Word Reading & Phonics',
      skills: [
        { id: 'en1-a1', title: 'Short Vowels: a, e, i, o, u', videoTitle: 'Five Friendly Vowels', badge: 'G1.EN.1', emoji: '🐟', steps: ['Spot short /a/ in map and cat!', 'Hear short /i/ in fish and sit!', 'Every word needs a vowel heart!'], q: 'Which word has the SHORT /i/ sound?', choices: ['fish 🐟', 'cake 🎂', 'moon 🌙'], answer: 'fish 🐟', explain: '"fish" has short vowel /i/.', kw: [{ word: 'Vowel', arabic: 'حرف علة', def: 'a, e, i, o, or u.' }], gen: 'g1_sight_vowel' },
        { id: 'en1-a2', title: 'Long /ee/ & /oa/ Sounds', videoTitle: 'Bee in a Boat', badge: 'G1.EN.2', emoji: '🐝', steps: ['Two e’s say long /ee/ like bee!', 'O + A say long /oa/ like boat!', 'Vowel teams walk together cleanly!'], q: 'Which word uses vowel team EE?', choices: ['bee 🐝', 'dog 🐶', 'cat 🐱'], answer: 'bee 🐝', explain: 'Double e gives long /ee/ in bee!', kw: [{ word: 'Bee', arabic: 'نحلة', def: 'Makes golden honey.' }], gen: 'g1_sight_vowel' },
        { id: 'en1-a3', title: 'Rhyme Families (-at, -an, -ar)', videoTitle: 'Star & Car Rhymes', badge: 'G1.EN.3', emoji: '⭐', steps: ['Words that end the same rhyme!', 'Star rhymes with car!', 'Fan rhymes with man!'], q: 'Which word rhymes with STAR?', choices: ['car', 'tree', 'pen'], answer: 'car', explain: 'star and car end with -ar.', kw: [{ word: 'Star', arabic: 'نجمة', def: 'Bright light at night.' }], gen: 'g1_sight_vowel' },
        { id: 'en1-a4', title: 'Consonant Blends: st, fr, tr', videoTitle: 'Star, Frog & Tree', badge: 'G1.EN.4', emoji: '🐸', steps: ['F + R blend fast in frog!', 'T + R make tree!', 'S + T open star!'], q: 'Which animal starts with blend FR?', choices: ['frog 🐸', 'cat 🐱', 'bee 🐝'], answer: 'frog 🐸', explain: 'Frog opens with f-r!', kw: [{ word: 'Frog', arabic: 'ضفدع', def: 'Jumps near water.' }], gen: 'g1_sight_vowel' },
        { id: 'en1-a5', title: 'Opposite Picture Words', videoTitle: 'Hot & Cold, Big & Small', badge: 'G1.EN.5', emoji: '🧊', steps: ['Opposites sit far apart in meaning!', 'Hot is the opposite of cold!', 'Happy is the opposite of sad!'], q: 'Pick the opposite of HAPPY:', choices: ['sad', 'fast', 'tall'], answer: 'sad', explain: 'Sad means the opposite of happy!', kw: [{ word: 'Opposite', arabic: 'عكس المعنى', def: 'Two different meanings.' }], gen: 'g1_sight_vowel' }
      ]
    },
    topicB: {
      title: 'Simple Sentences & Stories',
      strand: 'Sentence Building & Comprehension',
      skills: [
        { id: 'en1-b1', title: 'Capital Letters & Full Stops', videoTitle: 'Start Big, End with Dot', badge: 'G1.EN.6', emoji: '✏️', steps: ['Names like Amir start BIG!', 'First words also start BIG!', 'Place a full stop (.) at the end.'], q: 'Pick the neat sentence:', choices: ['Amir likes stories.', 'amir likes stories', 'Amir likes,'], answer: 'Amir likes stories.', explain: 'Capital A and ending dot make it right!', kw: [{ word: 'Capital', arabic: 'حرف كبير', def: 'Uppercase opening letter.' }], gen: 'g1_sight_vowel' },
        { id: 'en1-b2', title: 'Ask Clear Questions (?)', videoTitle: 'Who, What & Where', badge: 'G1.EN.7', emoji: '❓', steps: ['Questions start with Who, What, Where!', 'Always end questions with ?', 'Wait politely to listen to answers!'], q: 'Which sentence needs a question mark?', choices: ['Where is my hat?', 'My hat is red.', 'Look at my book.'], answer: 'Where is my hat?', explain: 'Where asks something, so use ?.', kw: [{ word: 'Question', arabic: 'سؤال', def: 'Asks for an answer.' }], gen: 'g1_sight_vowel' },
        { id: 'en1-b3', title: 'Naming Words (Nouns)', videoTitle: 'People, Places & Things', badge: 'G1.EN.8', emoji: '🎒', steps: ['A noun names something you can picture!', 'School, book, bird, and friend are nouns!', 'Spot nouns in every sentence!'], q: 'Choose the naming word (noun):', choices: ['table', 'jump', 'quickly'], answer: 'table', explain: 'A table is a named thing!', kw: [{ word: 'Noun', arabic: 'اسم', def: 'Names a person, place, or thing.' }], gen: 'g1_sight_vowel' },
        { id: 'en1-b4', title: 'Joining Words with AND', videoTitle: 'Two Ideas Together', badge: 'G1.EN.9', emoji: '🔗', steps: ['We had bread AND apples.', 'Use "and" to connect two ideas!', 'Read the joined line smoothly!'], q: 'Pick the joining word: "Ali has a pen ___ a book."', choices: ['and', 'blue', 'sit'], answer: 'and', explain: '"and" connects two nouns cleanly.', kw: [{ word: 'And', arabic: 'و', def: 'Joins words or ideas.' }], gen: 'g1_sight_vowel' },
        { id: 'en1-b5', title: 'Story Order: First & Next', videoTitle: 'What Happened First?', badge: 'G1.EN.10', emoji: '📖', steps: ['Stories have a clear beginning!', 'Then a middle event happens next!', 'Look for sequence clues!'], q: 'In story sequence, which word shows the start?', choices: ['First', 'Finally', 'Goodbye'], answer: 'First', explain: '"First" tells us what began the story.', kw: [{ word: 'First', arabic: 'أولاً', def: 'Beginning step.' }], gen: 'g1_sight_vowel' }
      ]
    }
  }),

  [2]: buildGradeEntry({
    grade: 2,
    code: 'G2',
    shortLabel: 'G2',
    label: 'Grade 2',
    stage: 'Lower Primary English • Grade 2',
    band: 'Little Explorers',
    cefr: 'Level 2',
    emoji: '🌴',
    color: '#b8862b',
    description: 'Plural rules, describing words, conjunctions, and clear story writing.',
    topicA: {
      title: 'Plurals & Word Builders',
      strand: 'Word Structure & Spelling',
      skills: [
        { id: 'en2-a1', title: 'Plurals with -s and -es', videoTitle: 'One Book, Two Boxes', badge: 'G2.EN.1', emoji: '📦', steps: ['Most nouns simply add -s!', 'Words ending in x, s, ch, sh add -es!', 'One box turns into two boxes!'], q: 'What is the plural of "box"?', choices: ['boxes', 'boxs', 'boxies'], answer: 'boxes', explain: 'Words ending in x take -es!', kw: [{ word: 'Plural', arabic: 'الجمع', def: 'More than one.' }], gen: 'g2_plurals_verbs' },
        { id: 'en2-a2', title: 'Plurals Ending in -y → -ies', videoTitle: 'One Story, Two Stories', badge: 'G2.EN.2', emoji: '📚', steps: ['If consonant + y ends a noun...', 'Drop y and add -ies!', 'City becomes cities!'], q: 'What is the plural of "city"?', choices: ['cities', 'citys', 'citis'], answer: 'cities', explain: 'Swap final y for -ies cleanly!', kw: [{ word: 'Stories', arabic: 'قصص', def: 'Plural of story.' }], gen: 'g2_plurals_verbs' },
        { id: 'en2-a3', title: 'Compound Word Pairs', videoTitle: 'Sun + Flower = Sunflower', badge: 'G2.EN.3', emoji: '🌻', steps: ['Join two short words cleanly!', 'Rain + bow makes rainbow!', 'Note + book makes notebook!'], q: 'Combine "rain" + "bow":', choices: ['rainbow 🌈', 'bowrain', 'rains'], answer: 'rainbow 🌈', explain: 'Two words unite to form rainbow!', kw: [{ word: 'Rainbow', arabic: 'قوس قزح', def: 'Compound sky arch.' }], gen: 'g2_plurals_verbs' },
        { id: 'en2-a4', title: 'Colourful Adjectives', videoTitle: 'Paint Pictures With Words', badge: 'G2.EN.4', emoji: '🎨', steps: ['Adjectives describe nouns vividly!', 'Try "tall palm", "golden lantern"!', 'They make writing bright and clear!'], q: 'Pick the describing word (adjective):', choices: ['golden', 'walk', 'school'], answer: 'golden', explain: '"golden" describes how something looks.', kw: [{ word: 'Adjective', arabic: 'صفة', def: 'Describes a noun.' }], gen: 'g2_plurals_verbs' },
        { id: 'en2-a5', title: 'Action Verbs in Action', videoTitle: 'Present & Past Verbs', badge: 'G2.EN.5', emoji: '🏃', steps: ['Verbs show actions or being!', 'Glide, sparkle, and cheer are verbs!', 'Pick vivid verbs in stories!'], q: 'Which word is an action verb?', choices: ['glide', 'blue', 'garden'], answer: 'glide', explain: '"glide" tells what someone does!', kw: [{ word: 'Verb', arabic: 'فعل', def: 'Shows action.' }], gen: 'g2_plurals_verbs' }
      ]
    },
    topicB: {
      title: 'Sentences & Reading Details',
      strand: 'Grammar & Comprehension',
      skills: [
        { id: 'en2-b1', title: 'Join Ideas: And, But, So', videoTitle: 'Smooth Linking Words', badge: 'G2.EN.6', emoji: '🔗', steps: ['Use "and" to add!', 'Use "but" for difference!', 'Use "so" for a result!'], q: 'Pick the contrast word: "I ran fast, ___ Tim won."', choices: ['but', 'yes', 'big'], answer: 'but', explain: '"but" links two contrasting facts.', kw: [{ word: 'But', arabic: 'لكن', def: 'Shows difference.' }], gen: 'g2_plurals_verbs' },
        { id: 'en2-b2', title: 'List Commas (A, B, and C)', videoTitle: 'Neat Commas in Lists', badge: 'G2.EN.7', emoji: '📝', steps: ['Separate listed items with commas!', '"We packed figs, dates, and water."', 'Never forget the final full stop!'], q: 'Which list uses commas cleanly?', choices: ['apples, dates, and figs', 'apples dates and figs', 'apples; dates'], answer: 'apples, dates, and figs', explain: 'Commas neatly separate listed items.', kw: [{ word: 'Comma', arabic: 'فاصلة', def: 'Separates list items.' }], gen: 'g2_plurals_verbs' },
        { id: 'en2-b3', title: 'Exclamation Sentences (!)', videoTitle: 'Show Big Joy & Surprise', badge: 'G2.EN.8', emoji: '🎉', steps: ['Say exciting things with !', '"What a sunny day!"', 'Save ! for true excitement!'], q: 'Which ending fits: "Look at the huge whale___"', choices: ['!', '?', ','], answer: '!', explain: 'An exclamation mark (!) shows excitement.', kw: [{ word: 'Exclaim', arabic: 'يتعجب', def: 'Speak with excitement.' }], gen: 'g2_plurals_verbs' },
        { id: 'en2-b4', title: 'Read Fact Headings', videoTitle: 'Subheadings Help Find Facts', badge: 'G2.EN.9', emoji: '🧭', steps: ['Fact books use clear headings!', 'Headings tell what each paragraph covers!', 'Scan headings to locate answers fast!'], q: 'What helps you find facts quickly in an information book?', choices: ['Headings', 'Blank pages', 'Tiny scribbles'], answer: 'Headings', explain: 'Headings organize facts cleanly by topic.', kw: [{ word: 'Heading', arabic: 'عنوان فرعي', def: 'Labels a section.' }], gen: 'g2_plurals_verbs' },
        { id: 'en2-b5', title: 'Write Beginning, Middle & End', videoTitle: 'Shape a Mini Story', badge: 'G2.EN.10', emoji: '📘', steps: ['Introduce your hero first.', 'Share an exciting middle problem.', 'Close with a happy ending!'], q: 'Which part wraps up a story cleanly?', choices: ['The ending', 'Just adjectives', 'Only spelling lists'], answer: 'The ending', explain: 'A satisfying ending closes the story!', kw: [{ word: 'Ending', arabic: 'نهاية القصة', def: 'Resolves the story.' }], gen: 'g2_plurals_verbs' }
      ]
    }
  }),

  [3]: buildGradeEntry({
    grade: 3,
    code: 'G3',
    shortLabel: 'G3',
    label: 'Grade 3',
    stage: 'Lower Primary English • Grade 3',
    band: 'Junior Adventurers',
    cefr: 'Level 3',
    emoji: '🏮',
    color: '#1a5e56',
    description: 'Regular and irregular past verbs, apostrophes, speech marks, and story paragraphs.',
    topicA: {
      title: 'Past Tense & Apostrophes',
      strand: 'Verb Tense & Punctuation',
      skills: [
        { id: 'en3-a1', title: 'Regular & Irregular Past Verbs', videoTitle: 'Go → Went, Walk → Walked', badge: 'G3.EN.1', emoji: '🕒', steps: ['Regular verbs take -ed like walked.', 'Irregular verbs change inside like went & saw!', 'Watch spelling patterns cleanly!'], q: 'Choose PAST TENSE of "go": "Yesterday, we ___ home."', choices: ['went', 'goed', 'going'], answer: 'went', explain: '"went" is the past tense of "go".', kw: [{ word: 'Past Tense', arabic: 'الماضي', def: 'Already happened.' }], gen: 'g3_past_punct' },
        { id: 'en3-a2', title: 'Irregular Past: Eat, Write, See', videoTitle: 'Ate, Wrote & Saw', badge: 'G3.EN.2', emoji: '✍️', steps: ['Today I eat → Yesterday I ate!', 'Today I write → Yesterday I wrote!', 'Always match tense across a paragraph!'], q: 'Choose PAST TENSE of "write":', choices: ['wrote', 'writed', 'writes'], answer: 'wrote', explain: '"wrote" is the irregular past of "write".', kw: [{ word: 'Wrote', arabic: 'كتب', def: 'Past tense of write.' }], gen: 'g3_past_punct' },
        { id: 'en3-a3', title: 'Contractions (don’t, can’t, we’re)', videoTitle: 'Shorten Words with Apostrophes', badge: 'G3.EN.3', emoji: '✂️', steps: ['An apostrophe fills missing letters!', 'can + not turns into can’t!', 'do + not turns into don’t!'], q: 'Pick the contraction for "do not":', choices: ["don't", 'dont', 'do’n'], answer: "don't", explain: 'The apostrophe replaces missing "o" in don’t.', kw: [{ word: 'Contraction', arabic: 'اختصار', def: 'Shortened word pair.' }], gen: 'g3_past_punct' },
        { id: 'en3-a4', title: 'Possessive ’s (Lina’s Book)', videoTitle: 'Show Ownership Simply', badge: 'G3.EN.4', emoji: '📒', steps: ['Add ’s to show who owns something!', 'Lina’s lantern means the lantern of Lina!', 'Do not confuse ’s with regular plurals!'], q: 'Which shows the bag belongs to Amir?', choices: ["Amir's bag", 'Amirs bags', 'Amir bag'], answer: "Amir's bag", explain: 'Add ’s for singular ownership.', kw: [{ word: 'Ownership', arabic: 'ملكية', def: 'Shows belonging.' }], gen: 'g3_past_punct' },
        { id: 'en3-a5', title: 'Spot Pronouns (He, She, They)', videoTitle: 'Avoid Repeating Names', badge: 'G3.EN.5', emoji: '👥', steps: ['Replace repeated nouns with he, she, it, or they!', 'Makes reading smooth and clear!', 'Check singular vs plural pronouns!'], q: 'Replace "Sara and Maya": "___ played well."', choices: ['They', 'He', 'It'], answer: 'They', explain: '"They" stands cleanly for plural people.', kw: [{ word: 'Pronoun', arabic: 'ضمير', def: 'Replaces a noun.' }], gen: 'g3_past_punct' }
      ]
    },
    topicB: {
      title: 'Dialogue & Paragraph Craft',
      strand: 'Punctuation & Story Writing',
      skills: [
        { id: 'en3-b1', title: 'Direct Speech Marks ("...")', videoTitle: 'Put Spoken Words in Quotes', badge: 'G3.EN.6', emoji: '💬', steps: ['Wrap exact spoken words in speech marks!', 'Put ? or ! or , inside closing quotes!', 'Start a new line for each new speaker!'], q: 'Which uses speech marks accurately?', choices: ['Ali asked, "Ready to sail?"', '"Ali asked" Ready to sail?', 'Ali asked Ready "to sail?"'], answer: 'Ali asked, "Ready to sail?"', explain: 'Quotes wrap only exact words spoken.', kw: [{ word: 'Dialogue', arabic: 'حوار', def: 'Spoken words in stories.' }], gen: 'g3_past_punct' },
        { id: 'en3-b2', title: 'Adverbs of Manner (-ly)', videoTitle: 'Quickly, Quietly & Carefully', badge: 'G3.EN.7', emoji: '✨', steps: ['Adverbs tell HOW an action happens!', 'He walked quietly into class.', 'Many adverbs add -ly cleanly!'], q: 'Which word is an adverb describing HOW?', choices: ['quietly', 'quiet', 'lantern'], answer: 'quietly', explain: '"quietly" modifies how someone moves.', kw: [{ word: 'Adverb', arabic: 'ظرف', def: 'Describes how/when.' }], gen: 'g3_past_punct' },
        { id: 'en3-b3', title: 'Time Openers (Next, Suddenly)', videoTitle: 'Start Sentences with Variety', badge: 'G3.EN.8', emoji: '⛵', steps: ['Open with "Next,", "Soon,", or "Finally,"!', 'Add a comma right after time openers!', 'Guides readers across scenes!'], q: 'Pick the sentence using a time opener:', choices: ['After lunch, we sailed east.', 'Lantern yellow small.', 'The boat blue.'], answer: 'After lunch, we sailed east.', explain: '"After lunch," shows when it happened.', kw: [{ word: 'Time Opener', arabic: 'رابط زمني', def: 'Signals sequence.' }], gen: 'g3_past_punct' },
        { id: 'en3-b4', title: 'Group Ideas Into Paragraphs', videoTitle: 'One Main Idea Per Paragraph', badge: 'G3.EN.9', emoji: '🧱', steps: ['Each paragraph focuses on one main idea!', 'Start a fresh paragraph when time or place changes!', 'Clean spacing helps every reader!'], q: 'When should you begin a new paragraph?', choices: ['When time, place, or topic changes', 'After every two words', 'Only once per year'], answer: 'When time, place, or topic changes', explain: 'New events or settings start fresh paragraphs.', kw: [{ word: 'Paragraph', arabic: 'فقرة', def: 'Grouped sentences on one idea.' }], gen: 'g3_past_punct' },
        { id: 'en3-b5', title: 'Infer Feelings From Clues', videoTitle: 'Read Between the Lines', badge: 'G3.EN.10', emoji: '🔍', steps: ['Writers show feelings with actions!', '"Maya grinned and hopped up" shows joy!', 'Look for clue words in character behaviour!'], q: 'If "Tim hid under his cap softly", how did he feel?', choices: ['Shy or nervous', 'Loud and angry', 'Sound asleep'], answer: 'Shy or nervous', explain: 'Actions give strong emotional clues!', kw: [{ word: 'Inference', arabic: 'استنتاج', def: 'Clue-based understanding.' }], gen: 'g3_past_punct' }
      ]
    }
  })
};
