/**
 * Compact builders providing 10 Listening, 10 Reading, 10 Speaking, and 10 Writing
 * activities per developmental tier plus 11 COMPLETELY UNIQUE Class Games (KG1–G9).
 */

export const LRSW_TIERS = {
  kg1: {
    frameworkCode: 'KG1-EN',
    stage: 'Early Years English • KG 1 (Age 4)',
    listeningItems: [
      { id: 'kg1-l1', title: '1. Yellow Sun', prompt: 'Hello! Look at the big yellow sun!', q: 'What colour is the sun?', choices: ['Yellow ☀️', 'Black ⬛', 'Purple 💜'], answer: 'Yellow ☀️' },
      { id: 'kg1-l2', title: '2. Cute Cat', prompt: 'The cute cat says meow meow!', q: 'What does the cat say?', choices: ['Meow 🐱', 'Quack 🦆', 'Moo 🐄'], answer: 'Meow 🐱' },
      { id: 'kg1-l3', title: '3. Sweet Apple', prompt: 'Yum! Eat a sweet red apple.', q: 'What is red and sweet?', choices: ['Apple 🍎', 'Shoe 👟', 'Hat 🎩'], answer: 'Apple 🍎' },
      { id: 'kg1-l4', title: '4. Blue Ball', prompt: 'Bounce the big blue ball high!', q: 'What bounces high?', choices: ['Ball ⚽', 'Book 📘', 'Bed 🛏️'], answer: 'Ball ⚽' },
      { id: 'kg1-l5', title: '5. Happy Dog', prompt: 'My happy brown dog says woof!', q: 'Who says woof?', choices: ['Dog 🐶', 'Fish 🐟', 'Star ⭐'], answer: 'Dog 🐶' },
      { id: 'kg1-l6', title: '6. Green Frog', prompt: 'Jump, little green frog, jump!', q: 'What colour is the frog?', choices: ['Green 🐸', 'Red 🔴', 'Pink 🌸'], answer: 'Green 🐸' },
      { id: 'kg1-l7', title: '7. Little Fish', prompt: 'Splash! Swim in water, fish.', q: 'Where does the fish swim?', choices: ['Water 💧', 'Bed 🛏️', 'Hat 🎩'], answer: 'Water 💧' },
      { id: 'kg1-l8', title: '8. Bright Star', prompt: 'Look up! One bright star shines.', q: 'Where is the bright star?', choices: ['In the sky 🌌', 'Inside a cup 🥤', 'Under a bed 🛏️'], answer: 'In the sky 🌌' },
      { id: 'kg1-l9', title: '9. School Bus', prompt: 'Beep beep! Ride the yellow bus.', q: 'What goes beep beep?', choices: ['Bus 🚌', 'Apple 🍎', 'Tree 🌳'], answer: 'Bus 🚌' },
      { id: 'kg1-l10', title: '10. Good Morning', prompt: 'Smile and say hello to friends!', q: 'What friendly word do we say?', choices: ['Hello 👋', 'Sleep 😴', 'Stop 🛑'], answer: 'Hello 👋' }
    ],
    readingItems: [
      { id: 'kg1-r1', title: 'Sunny Cat 🐱', sentences: ['Hi! I am a cat.', 'I see a yellow sun.', 'I love my red ball!'], q: 'What does the cat see?', choices: ['A yellow sun ☀️', 'A snow bear 🐻‍❄️', 'A blue train 🚂'], answer: 'A yellow sun ☀️', vocab: [{ word: 'Cat', arabic: 'قطة', def: 'Says meow!' }, { word: 'Sun', arabic: 'شمس', def: 'Bright yellow sky light.' }] },
      { id: 'kg1-r2', title: 'Red Apple 🍎', sentences: ['Look at my apple.', 'It is bright red.', 'Yum, it tastes sweet!'], q: 'How does the apple taste?', choices: ['Sweet 🍎', 'Salty 🧂', 'Cold 🧊'], answer: 'Sweet 🍎', vocab: [{ word: 'Apple', arabic: 'تفاحة', def: 'Crisp sweet fruit.' }, { word: 'Red', arabic: 'أحمر', def: 'Warm bright colour.' }] },
      { id: 'kg1-r3', title: 'Puppy Play 🐶', sentences: ['Dad has a puppy.', 'The puppy runs fast.', 'He wags his happy tail!'], q: 'What does the puppy wag?', choices: ['His tail 🐶', 'A spoon 🥄', 'A hat 🎩'], answer: 'His tail 🐶', vocab: [{ word: 'Dog', arabic: 'كلب', def: 'Friendly puppy.' }, { word: 'Fast', arabic: 'سريع', def: 'Runs quickly.' }] },
      { id: 'kg1-r4', title: 'Blue Sky ☀️', sentences: ['Look up with me.', 'The sky is blue.', 'Two white birds fly!'], q: 'What flies in the sky?', choices: ['Two white birds 🕊️', 'Three buses 🚌', 'Big beds 🛏️'], answer: 'Two white birds 🕊️', vocab: [{ word: 'Sky', arabic: 'سماء', def: 'Blue space above us.' }, { word: 'Bird', arabic: 'طائر', def: 'Flies with wings.' }] },
      { id: 'kg1-r5', title: 'Funny Hat 🎩', sentences: ['Tim found a hat.', 'Put it on his head.', 'Now Tim smiles big!'], q: 'Where does Tim put the hat?', choices: ['On his head 🎩', 'In a cup 🥤', 'In water 💧'], answer: 'On his head 🎩', vocab: [{ word: 'Hat', arabic: 'قبعة', def: 'Wear it on your head.' }, { word: 'Smile', arabic: 'ابتسامة', def: 'Happy face.' }] },
      { id: 'kg1-r6', title: 'Little Frog 🐸', sentences: ['Hop, hop, hop!', 'The green frog sits.', 'He likes tall grass!'], q: 'How does the frog move?', choices: ['Hop 🐸', 'Drive 🚗', 'Sail ⛵'], answer: 'Hop 🐸', vocab: [{ word: 'Frog', arabic: 'ضفدع', def: 'Green jumper.' }, { word: 'Grass', arabic: 'عشب', def: 'Green plants on ground.' }] },
      { id: 'kg1-r7', title: 'Night Stars ⭐', sentences: ['Now night is here.', 'I see the white moon.', 'Ten tiny stars wink!'], q: 'When do stars wink?', choices: ['At night 🌙', 'At lunch 🍽️', 'On a bus 🚌'], answer: 'At night 🌙', vocab: [{ word: 'Moon', arabic: 'قمر', def: 'Shines at night.' }, { word: 'Star', arabic: 'نجمة', def: 'Sparkles high up.' }] },
      { id: 'kg1-r8', title: 'Swim Fish 🐟', sentences: ['One little fish swims.', 'Splash in cool water!', 'Swim, little fish, swim!'], q: 'What does the fish do?', choices: ['Swims 🐟', 'Sings 🎤', 'Drives 🚌'], answer: 'Swims 🐟', vocab: [{ word: 'Fish', arabic: 'سمكة', def: 'Swims in water.' }, { word: 'Water', arabic: 'ماء', def: 'Cool clear liquid.' }] },
      { id: 'kg1-r9', title: 'Big Ball ⚽', sentences: ['Kick the ball softly.', 'Roll the ball to Mum.', 'Playing together is fun!'], q: 'Who plays ball with you?', choices: ['Mum 👩', 'A shoe 👟', 'A rock 🪨'], answer: 'Mum 👩', vocab: [{ word: 'Ball', arabic: 'كرة', def: 'Fun round toy.' }, { word: 'Play', arabic: 'يلعب', def: 'Have fun together.' }] },
      { id: 'kg1-r10', title: 'Hello Friend 👋', sentences: ['Good morning, friend!', 'Let us share a book.', 'Thank you for smiling!'], q: 'What do friends share?', choices: ['A book 📘', 'Raindrops 🌧️', 'Sleep 😴'], answer: 'A book 📘', vocab: [{ word: 'Hello', arabic: 'مرحباً', def: 'Kind greeting.' }, { word: 'Book', arabic: 'كتاب', def: 'Full of pictures.' }] }
    ],
    speakingItems: [
      { id: 'kg1-s1', target: 'Hello red sun.', prompt: 'Say 3 easy words with a smile!', arabic: 'قل هذه الكلمات الثلاث بابتسامة' },
      { id: 'kg1-s2', target: 'See my cat.', prompt: 'Say each little word nicely!', arabic: 'انطق كل كلمة بوضوح ولطف' },
      { id: 'kg1-s3', target: 'Big blue ball.', prompt: 'Say Big blue ball aloud!', arabic: 'قل كرة زرقاء كبيرة بصوت واضح' },
      { id: 'kg1-s4', target: 'Good morning mum.', prompt: 'Say Good morning mum!', arabic: 'قل صباح الخير يا أمي' },
      { id: 'kg1-s5', target: 'Green frog hops.', prompt: 'Say Green frog hops!', arabic: 'قل الضفدع الأخضر يقفز' },
      { id: 'kg1-s6', target: 'Cute brown dog.', prompt: 'Say Cute brown dog!', arabic: 'قل كلب بني لطيف' },
      { id: 'kg1-s7', target: 'Sweet red apple.', prompt: 'Say Sweet red apple!', arabic: 'قل تفاحة حمراء حلوة' },
      { id: 'kg1-s8', target: 'Two bright stars.', prompt: 'Say Two bright stars!', arabic: 'قل نجمتان لامعتان' },
      { id: 'kg1-s9', target: 'Read my book.', prompt: 'Say Read my book!', arabic: 'قل اقرأ كتابي' },
      { id: 'kg1-s10', target: 'Thank you friend.', prompt: 'Say Thank you friend!', arabic: 'قل شكراً يا صديقي' }
    ],
    writingItems: [
      { word: 'CAT', clue: 'Cute pet that says meow', arabic: 'قطة', emoji: '🐱', writingPrompt: 'Tap a word below (or type 1 word!)', writingKeywords: ['cat', 'sun', 'red', 'ball'] },
      { word: 'SUN', clue: 'Bright yellow star in sky', arabic: 'شمس', emoji: '☀️', writingPrompt: 'Tap a sunny word!', writingKeywords: ['sun', 'sky', 'big', 'hot'] },
      { word: 'DOG', clue: 'Puppy that says woof', arabic: 'كلب', emoji: '🐶', writingPrompt: 'Tap an animal word!', writingKeywords: ['dog', 'pet', 'run', 'fun'] },
      { word: 'HAT', clue: 'Wear it on your head', arabic: 'قبعة', emoji: '🎩', writingPrompt: 'Tap a clothing word!', writingKeywords: ['hat', 'cap', 'red', 'top'] },
      { word: 'RED', clue: 'Sweet apple colour', arabic: 'أحمر', emoji: '🍎', writingPrompt: 'Tap a colour word!', writingKeywords: ['red', 'blue', 'pink', 'sun'] },
      { word: 'BUS', clue: 'Yellow ride to school', arabic: 'حافلة', emoji: '🚌', writingPrompt: 'Tap a ride word!', writingKeywords: ['bus', 'car', 'go', 'fast'] },
      { word: 'BED', clue: 'Soft place to sleep', arabic: 'سرير', emoji: '🛏️', writingPrompt: 'Tap a sleepy word!', writingKeywords: ['bed', 'nap', 'moon', 'star'] },
      { word: 'CUP', clue: 'Hold water for drinking', arabic: 'كوب', emoji: '🥤', writingPrompt: 'Tap a kitchen word!', writingKeywords: ['cup', 'mug', 'milk', 'sip'] },
      { word: 'PEN', clue: 'Use it for drawing', arabic: 'قلم', emoji: '🖊️', writingPrompt: 'Tap a school word!', writingKeywords: ['pen', 'book', 'map', 'draw'] },
      { word: 'ANT', clue: 'Tiny brown garden bug', arabic: 'نملة', emoji: '🐜', writingPrompt: 'Tap a garden word!', writingKeywords: ['ant', 'bug', 'tree', 'leaf'] }
    ]
  },

  early: {
    frameworkCode: 'KG2-EN',
    stage: 'Early Years English • KG 2 (Age 5)',
    listeningItems: Array.from({ length: 10 }, (_, i) => {
      const bank = [
        { title: '1. Sunny Garden', prompt: 'Mia the butterfly sat on a bright yellow flower in the garden.', q: 'Where did Mia sit?', choices: ['A yellow flower 🌸', 'A cold stone 🪨', 'A red bus 🚌'], answer: 'A yellow flower 🌸' },
        { title: '2. Red Coat', prompt: 'Amir put on his warm red coat before stepping outside.', q: 'What colour was the coat?', choices: ['Red ❤️', 'Green 💚', 'Gray 🩶'], answer: 'Red ❤️' },
        { title: '3. Big Nest', prompt: 'High in the palm tree sat a neat little bird nest.', q: 'Where was the nest?', choices: ['High in a palm tree 🌴', 'Under a carpet 🧶', 'Inside a backpack 🎒'], answer: 'High in a palm tree 🌴' },
        { title: '4. School Bag', prompt: 'Sara packed two pencils and a picture storybook.', q: 'What did Sara pack?', choices: ['Pencils & a storybook 📖', 'Three umbrellas ☂️', 'Toy trains 🚂'], answer: 'Pencils & a storybook 📖' },
        { title: '5. Blue Sea', prompt: 'White sailboats glide slowly across the calm blue sea.', q: 'Where do sailboats glide?', choices: ['Calm blue sea ⛵', 'Snowy hills 🏔️', 'City roads 🚗'], answer: 'Calm blue sea ⛵' },
        { title: '6. Sweet Dates', prompt: 'Grandma shared fresh sweet dates in a woven basket.', q: 'Where were the dates?', choices: ['Woven basket 🧺', 'Red boot 🥾', 'Paper cup 🥤'], answer: 'Woven basket 🧺' },
        { title: '7. Hopping Bunny', prompt: 'A soft white bunny hopped softly across the green lawn.', q: 'How did the bunny move?', choices: ['Hopped softly 🐰', 'Swam deep 🐟', 'Flew high 🦅'], answer: 'Hopped softly 🐰' },
        { title: '8. Rainy Clouds', prompt: 'Cool raindrops tapped gently on the classroom window.', q: 'Where did raindrops tap?', choices: ['Classroom window 🪟', 'Moon surface 🌙', 'Oven door 🍳'], answer: 'Classroom window 🪟' },
        { title: '9. Kind Helper', prompt: 'Omar picked up fallen crayons to help his friend.', q: 'What did Omar pick up?', choices: ['Crayons 🖍️', 'Rocks 🪨', 'Sandals 👡'], answer: 'Crayons 🖍️' },
        { title: '10. Bedtime Song', prompt: 'After brushing teeth, little Zayd read one short tale.', q: 'When did Zayd read?', choices: ['Before bed after brushing teeth 🌙', 'At breakfast 🍳', 'On a seesaw 🛝'], answer: 'Before bed after brushing teeth 🌙' }
      ][i];
      return { id: `kg2-l${i + 1}`, ...bank };
    }),
    readingItems: Array.from({ length: 10 }, (_, i) => {
      const bank = [
        { title: 'Mia’s Garden 🌱', sentences: ['One sunny morning, Mia and Gemi played in the garden.', 'Rafi spotted sweet red apples under the palm tree.', 'They smiled and read a fun picture book!'], q: 'Where did Mia and Gemi play?', choices: ['In the green garden 🌱', 'Inside an airplane ✈️', 'On an icy mountain 🏔️'], answer: 'In the green garden 🌱', vocab: [{ word: 'Garden', arabic: 'حديقة', def: 'Green place with trees & flowers.' }, { word: 'Book', arabic: 'كتاب', def: 'Fun story pages.' }] },
        { title: 'Sam’s Pet Cat 🐱', sentences: ['Sam has a small fluffy cat.', 'Her name is Lulu and she loves naps.', 'At sunset, Lulu chases a red yarn ball!'], q: 'What does Lulu chase at sunset?', choices: ['A red yarn ball 🧶', 'A giant elephant 🐘', 'An airplane ✈️'], answer: 'A red yarn ball 🧶', vocab: [{ word: 'Fluffy', arabic: 'ناعم الفراء', def: 'Soft fur.' }, { word: 'Nap', arabic: 'قيلولة', def: 'Short cozy rest.' }] },
        { title: 'The Yellow Bus 🚌', sentences: ['Beep! Here comes the bright yellow school bus.', 'Children line up neatly and wave hello.', 'Soon everyone reaches International Pioneers School!'], q: 'How do children wait for the bus?', choices: ['In a neat line 👋', 'Under tall beds 🛏️', 'In rainy mud 🌧️'], answer: 'In a neat line 👋', vocab: [{ word: 'Wave', arabic: 'يلوّح بيده', def: 'Friendly hand hello.' }, { word: 'Neatly', arabic: 'بنظام', def: 'Clean & tidy.' }] },
        { title: 'Ship on the Bay ⛵', sentences: ['Look at the ship with tall white sails.', 'Cool morning breeze pushes it cleanly forward.', 'Pelicans glide cheerfully beside the boat!'], q: 'What pushes the ship smoothly?', choices: ['Morning breeze 🌬️', 'Bike pedals 🚲', 'Heavy stones 🪨'], answer: 'Morning breeze 🌬️', vocab: [{ word: 'Sail', arabic: 'شراع', def: 'Catches wind on boat.' }, { word: 'Breeze', arabic: 'نسيم لطيف', def: 'Gentle cool wind.' }] },
        { title: 'Lina’s Red Hat 🎩', sentences: ['Lina lost her favourite red hat in class.', 'Amir looked beside the bookshelf and cheered.', '"Here is your hat, Lina!" he smiled kindly.'], q: 'Who found Lina’s red hat?', choices: ['Amir 😊', 'A fox 🦊', 'No one'], answer: 'Amir 😊', vocab: [{ word: 'Found', arabic: 'وجد', def: 'Saw what was lost.' }, { word: 'Kind', arabic: 'لطيف', def: 'Helpful and caring.' }] },
        { title: 'Five Little Frogs 🐸', sentences: ['Five green frogs sit upon a cool mossy log.', 'One frog leaps into the pond with a splash!', 'Now four cheerful frogs sing croak croak!'], q: 'How many frogs sit on the log after one jumps?', choices: ['Four frogs 🐸', 'Ten frogs', 'Zero frogs'], answer: 'Four frogs 🐸', vocab: [{ word: 'Pond', arabic: 'بركة ماء', def: 'Small pool for frogs.' }, { word: 'Splash', arabic: 'طرطشة ماء', def: 'Sound jumping in water.' }] },
        { title: 'Tea With Grandma ☕', sentences: ['Noor visited Grandma’s cozy courtyard house.', 'Warm mint tea smelled sweet beside fresh bread.', 'Grandma told a tale about smiling stars!'], q: 'What smelled sweet beside fresh bread?', choices: ['Mint tea 🍵', 'Wet paint 🎨', 'Sea salt 🌊'], answer: 'Mint tea 🍵', vocab: [{ word: 'Cozy', arabic: 'دافئ ومريح', def: 'Warm and welcoming.' }, { word: 'Tale', arabic: 'حكاية', def: 'Nice story.' }] },
        { title: 'Paint a Rainbow 🌈', sentences: ['Zayd dipped his brush in sunny yellow paint.', 'He painted a rainbow above his little paper house.', 'His teacher clapped for his bright artwork!'], q: 'What did Zayd paint above the house?', choices: ['A rainbow 🌈', 'A submarine', 'Snow clouds'], answer: 'A rainbow 🌈', vocab: [{ word: 'Brush', arabic: 'فرشاة رسم', def: 'Tool for painting.' }, { word: 'Bright', arabic: 'مشرق وزاهي', def: 'Cheerful colour.' }] },
        { title: 'Fox & Box 🦊', sentences: ['A sleepy orange fox peeked inside a wooden box.', 'He spotted two juicy red plums tucked inside.', 'He nibbled one and shared one with bird!'], q: 'What was tucked inside the box?', choices: ['Two juicy red plums 🍑', 'Hot soup 🍲', 'Snowshoes 🥾'], answer: 'Two juicy red plums 🍑', vocab: [{ word: 'Peeked', arabic: 'ألقى نظرة', def: 'Looked curiously.' }, { word: 'Share', arabic: 'يشارك', def: 'Give part to others.' }] },
        { title: 'Moonlight Walk 🌙', sentences: ['Night winds cool the golden sand.', 'White lanterns glow softly by the garden gate.', 'Goodnight world, until bright sun returns!'], q: 'What glows by the garden gate?', choices: ['White lanterns 🏮', 'Icebergs 🧊', 'Locomotives 🚂'], answer: 'White lanterns 🏮', vocab: [{ word: 'Glow', arabic: 'يتوهج بنعومة', def: 'Shine gently.' }, { word: 'Gate', arabic: 'بوابة', def: 'Garden entrance.' }] }
      ][i];
      return { id: `kg2-r${i + 1}`, ...bank };
    }),
    speakingItems: [
      'I see a sunny green garden.', 'Look at the white ship sail.', 'Amir found my red hat.', 'Five green frogs hop fast.', 'We share a fun picture book.',
      'Good morning to our kind teacher.', 'Warm mint tea smells sweet.', 'A sleepy fox found red plums.', 'White lanterns shine at dusk.', 'I can blend c a t cleanly.'
    ].map((target, i) => ({ id: `kg2-s${i + 1}`, target, prompt: 'Read the short sentence smoothly!', arabic: 'اقرأ الجملة القصيرة بوضوح' })),
    writingItems: ['SUN', 'CAT', 'HAT', 'DOG', 'BED', 'BUS', 'BOX', 'FOX', 'PEN', 'CUP'].map((w, i) => ({
      word: w,
      clue: ['Warm yellow sky light', 'Fluffy pet saying meow', 'Wear it on your head', 'Happy wagging puppy', 'Rest here at night', 'Ride to school', 'Pack toys inside', 'Clever orange animal', 'Writes tidy notes', 'Drink cool water'][i],
      arabic: ['شمس', 'قطة', 'قبعة', 'كلب', 'سرير', 'حافلة', 'صندوق', 'ثعلب', 'قلم', 'كوب'][i],
      emoji: ['☀️', '🐱', '🎩', '🐶', '🛏️', '🚌', '📦', '🦊', '🖊️', '🥤'][i],
      writingPrompt: 'Tap word chips below or write a 3+ word sentence!',
      writingKeywords: [w.toLowerCase(), 'sun', 'happy', 'see']
    }))
  },

  lower: {
    frameworkCode: 'G1-3-EN',
    stage: 'Primary English • Grades 1–3',
    listeningItems: Array.from({ length: 10 }, (_, i) => {
      const bank = [
        { title: '1. Lantern Market', prompt: 'Amir and Lina visited the morning market and bought two glowing lanterns.', q: 'When did Amir and Lina visit the market?', choices: ['Early in the morning', 'Late at midnight', 'During a storm'], answer: 'Early in the morning' },
        { title: '2. Plural Boxes', prompt: 'Nadia packed three wooden boxes filled with storybooks for school.', q: 'How many wooden boxes did Nadia pack?', choices: ['Three boxes 📦', 'Ten backpacks 🎒', 'One bicycle 🚲'], answer: 'Three boxes 📦' },
        { title: '3. Yesterday Walk', prompt: 'Yesterday morning, Sami walked past the palm garden and saw a blue falcon.', q: 'What bird did Sami see yesterday?', choices: ['A blue falcon 🦅', 'A pink flamingo 🦩', 'A grey owl 🦉'], answer: 'A blue falcon 🦅' },
        { title: '4. Rainy Boots', prompt: 'Because puddles covered the path, Omar wore his yellow rain boots.', q: 'Why did Omar wear rain boots?', choices: ['Puddles covered the path 🌧️', 'His shoes shrunk', 'Snow fell indoors'], answer: 'Puddles covered the path 🌧️' },
        { title: '5. Library Silence', prompt: 'Inside the sunlit school library, students whispered politely while reading.', q: 'How did students speak in the library?', choices: ['Whispered politely 🤫', 'Shouted drums 🥁', 'Sang loudly 🎤'], answer: 'Whispered politely 🤫' },
        { title: '6. Compound Sunflower', prompt: 'Sara planted tall golden sunflowers right along the sunny courtyard fence.', q: 'Where did Sara plant sunflowers?', choices: ['Along the courtyard fence 🌻', 'Under a sofa 🛋️', 'On a boat deck ⛵'], answer: 'Along the courtyard fence 🌻' },
        { title: '7. Amir’s Toy Boat', prompt: 'Look! Amir’s small painted boat sailed cleanly across the shallow pool.', q: 'Whose painted boat sailed on the pool?', choices: ['Amir’s boat ⛵', 'Grandpa’s train 🚂', 'A farmer’s truck 🚜'], answer: 'Amir’s boat ⛵' },
        { title: '8. Quietly Entering', prompt: 'Lina opened the door quietly so she would not wake her sleeping baby brother.', q: 'How did Lina open the door?', choices: ['Quietly 🚪', 'With a loud crash 💥', 'Running backward'], answer: 'Quietly 🚪' },
        { title: '9. After Lunch Game', prompt: 'After lunch, Grade 2 wrote three funny rhyming verses together.', q: 'What did Grade 2 write after lunch?', choices: ['Three rhyming verses ✍️', 'Grocery receipts', 'Traffic signs'], answer: 'Three rhyming verses ✍️' },
        { title: '10. Kind Greeting', prompt: 'Every Monday, our class greets visitors with warm smiles and clear English.', q: 'How does the class welcome visitors?', choices: ['With warm smiles and English 👋', 'Hiding under tables', 'Turning off lights'], answer: 'With warm smiles and English 👋' }
      ][i];
      return { id: `low-l${i + 1}`, ...bank };
    }),
    readingItems: Array.from({ length: 10 }, (_, i) => {
      const bank = [
        { title: 'The Lantern Market Walk', sentences: ['Early in the morning, Amir and Lina walked to the lively market with their notebook.', 'They saw glowing lanterns and greeted every friendly shopkeeper.', 'Before going home, Lina wrote three cheerful sentences!'], q: 'What did Lina write in her notebook?', choices: ['Three cheerful sentences', 'A train schedule', 'A shopping bill'], answer: 'Three cheerful sentences', vocab: [{ word: 'Lively', arabic: 'نشيط ومبهج', def: 'Full of cheerful energy.' }, { word: 'Notebook', arabic: 'دفتر', def: 'Book for notes and stories.' }] },
        { title: 'The Clocktower Postcard', sentences: ['Sami sent a bright postcard from an old stone tower.', 'He drew palm trees beside the shimmering sea bay.', '"I saw five white boats!" he wrote neatly in blue ink.'], q: 'How many boats did Sami count?', choices: ['Five white boats ⛵', 'Two red trucks', 'Nine camels'], answer: 'Five white boats ⛵', vocab: [{ word: 'Postcard', arabic: 'بطاقة بريدية', def: 'Picture card mailed home.' }, { word: 'Tower', arabic: 'برج', def: 'Tall building lookout.' }] },
        { title: 'Two Clever Boxes', sentences: ['Wait, where did our chalk boxes disappear to?', 'Maya searched behind the green easel and found them stacked neatly!', 'Now art club can sketch colourful birds again.'], q: 'Where were the chalk boxes hidden?', choices: ['Behind the green easel 🎨', 'At home', 'Inside a lunchbox'], answer: 'Behind the green easel 🎨', vocab: [{ word: 'Searched', arabic: 'بحث', def: 'Looked carefully for something.' }, { word: 'Stacked', arabic: 'مرتب فوق بعض', def: 'Placed neatly in piles.' }] },
        { title: 'Lost & Found Key', sentences: ['Mr. Tariq dropped his shiny brass key by the garden gate.', 'Keen-eyed Zayd spotted it sparkling beneath a hibiscus bush!', 'Mr. Tariq thanked Zayd with a golden star sticker.'], q: 'Where did Zayd spot the brass key?', choices: ['Beneath a hibiscus bush 🌺', 'In an ocean wave', 'On top of a palm'], answer: 'Beneath a hibiscus bush 🌺', vocab: [{ word: 'Sparkling', arabic: 'لامع', def: 'Shining in sunlight.' }, { word: 'Beneath', arabic: 'تحت', def: 'Underneath something.' }] },
        { title: 'Amir’s Contraction Chart', sentences: ['Yesterday Amir learned how apostrophes make short words like can’t and won’t.', 'He coloured bright arrows pointing to the missing letters.', 'His neat poster now hangs beside the whiteboard!'], q: 'What do apostrophes stand for in contractions?', choices: ['Missing letters ✂️', 'Page numbers', 'Picture borders'], answer: 'Missing letters ✂️', vocab: [{ word: 'Poster', arabic: 'ملصق تعليمي', def: 'Large wall chart.' }, { word: 'Missing', arabic: 'مفقود', def: 'Left out when shortened.' }] },
        { title: 'Rainy Day Reading', sentences: ['When desert rain cooled the courtyard, Class 3 opened their story corner.', 'Each learner read aloud a favourite dialogue with funny voices!', 'Everyone clapped warmly when Omar voiced the tiny turtle.'], q: 'How did Omar make his reading fun?', choices: ['Used a funny turtle voice 🐢', 'Whispered silently', 'Skipped half the page'], answer: 'Used a funny turtle voice 🐢', vocab: [{ word: 'Corner', arabic: 'ركن القراءة', def: 'Cozy reading nook.' }, { word: 'Clapped', arabic: 'صفّق', def: 'Applauded happily.' }] },
        { title: 'Time Openers Rescue', sentences: ['First, Sara forgot where she parked her red scooter.', 'Next, she retraced her walk past the bakery.', 'Finally, there it waited cleanly beside the maple bench!'], q: 'Which word marked Sara’s last step?', choices: ['Finally', 'First', 'Meanwhile'], answer: 'Finally', vocab: [{ word: 'Retraced', arabic: 'تتبع خطواته', def: 'Walked back carefully.' }, { word: 'Finally', arabic: 'وأخيراً', def: 'Closing time cue.' }] },
        { title: 'Plural Foxes', sentences: ['Notice how "one fox" turns into "two foxes" at dusk!', 'Whenever nouns end in x, s, ch, or sh, add -es!', 'That spelling clue makes plural words effortless!'], q: 'Why does "fox" become "foxes"?', choices: ['It ends in x so add -es', 'Drop the f', 'Add only z'], answer: 'It ends in x so add -es', vocab: [{ word: 'Rule', arabic: 'قاعدة', def: 'Helpful spelling pattern.' }, { word: 'Pattern', arabic: 'نمط', def: 'Repeating rule.' }] },
        { title: 'The Shy Seedling', sentences: ['Lina watered her tiny palm seed gently every sunrise.', 'Three weeks later, two bright emerald leaves poked upward!', 'Patience and daily care made the seedling flourish.'], q: 'What helped the tiny seed grow?', choices: ['Daily water and patience 🌱', 'Loud shouting', 'Salt water'], answer: 'Daily water and patience 🌱', vocab: [{ word: 'Seedling', arabic: 'شتلة صغيرة', def: 'Young sprouting plant.' }, { word: 'Flourish', arabic: 'ينمو ويزدهر', def: 'Grow strong and healthy.' }] },
        { title: 'Paragraph Builders', sentences: ['Start a fresh paragraph whenever your story hops to a new afternoon.', 'Keep each paragraph focused cleanly on one scene.', 'Readers love orderly stories easy to picture!'], q: 'When should you begin a new paragraph?', choices: ['When scene or time shifts cleanly', 'Every three words', 'Never at all'], answer: 'When scene or time shifts cleanly', vocab: [{ word: 'Orderly', arabic: 'منظم', def: 'Clear and structured.' }, { word: 'Scene', arabic: 'مشهد', def: 'Moment in a story.' }] }
      ][i];
      return { id: `low-r${i + 1}`, ...bank };
    }),
    speakingItems: [
      'Early in the morning Amir walked to class.', 'Yesterday we saw five white sailboats.', 'Please pack apples, dates, and water.', 'Maya whispered quietly in the library.', 'Sara planted golden sunflowers outside.',
      'Amir’s painted boat glided smoothly.', 'I do not forget capital letters.', 'First we read then we write neatly.', 'A compound word joins two short nouns.', 'Every sentence ends with clear punctuation.'
    ].map((target, i) => ({ id: `low-s${i + 1}`, target, prompt: 'Speak clearly and pause smoothly at full stops!', arabic: 'اقرأ الجملة بنطق سليم وتوقف هادئ عند النقطة' })),
    writingItems: ['STAR', 'BOOK', 'PAST', 'GAME', 'SHIP', 'HOPE', 'TREE', 'CARE', 'RAIN', 'SMILE'].map((w, i) => ({
      word: w,
      clue: ['Shines brightly at night', 'Full of stories to read', 'Already happened yesterday', 'Playful team challenge', 'Sails smoothly at sea', 'Warm wish for good things', 'Tall green trunk and leaves', 'Gentle kindness for others', 'Cool drops from grey clouds', 'Happy curved grin'][i],
      arabic: ['نجمة', 'كتاب', 'ماضٍ', 'لعبة', 'سفينة', 'أمل', 'شجرة', 'اهتمام', 'مطر', 'ابتسامة'][i],
      emoji: ['⭐', '📘', '🕒', '🎮', '⛵', '🌟', '🌳', '💚', '🌧️', '😊'][i],
      writingPrompt: 'Write 2 clear sentences using capital letters, full stops, and a word below!',
      writingKeywords: [w.toLowerCase(), 'morning', 'happy', 'and']
    }))
  },

  middle: {
    frameworkCode: 'G4-6-EN',
    stage: 'Upper Primary English • Grades 4–6',
    listeningItems: Array.from({ length: 10 }, (_, i) => {
      const bank = [
        { title: '1. Stone Arch', prompt: 'On Tuesday, Maya sketched the grand stone arch beside the library courtyard.', q: 'What did Maya sketch?', choices: ['A grand stone arch', 'A red racing car', 'A snow mountain'], answer: 'A grand stone arch' },
        { title: '2. Harbour Wind', prompt: 'Although dark clouds gathered quickly, experienced captains guided every dhow safely ashore.', q: 'Who guided the dhows safely?', choices: ['Experienced captains', 'Young cyclists', 'Mountain hikers'], answer: 'Experienced captains' },
        { title: '3. Passive Mural', prompt: 'The colourful harbour mural was painted by Grade 6 students before the spring festival.', q: 'Who painted the mural?', choices: ['Grade 6 students', 'Waiters', 'Astronauts'], answer: 'Grade 6 students' },
        { title: '4. Modal Advice', prompt: 'Remember, hikers should carry extra water because desert afternoons turn very warm.', q: 'What should hikers carry?', choices: ['Extra water', 'Heavy hammers', 'Winter skis'], answer: 'Extra water' },
        { title: '5. Vivid Simile', prompt: 'Seagulls soared overhead like silver ribbons dancing across amber evening light.', q: 'To what were seagulls compared?', choices: ['Silver ribbons', 'Brass bells', 'Wooden crates'], answer: 'Silver ribbons' },
        { title: '6. Colon Supplies', prompt: 'Pack four essentials: a pocket compass, a fresh notebook, drinking water, and a wide hat.', q: 'How many essentials were listed?', choices: ['Four essentials', 'Only one book', 'Twelve shoes'], answer: 'Four essentials' },
        { title: '7. Fact vs Taste', prompt: 'The museum displays journals written in 1840, and visitors say it is their favourite gallery.', q: 'Which detail can be proved as fact?', choices: ['Journals written in 1840', 'Best colour forever', 'Happiest lunch'], answer: 'Journals written in 1840' },
        { title: '8. Prefix Clue', prompt: 'Because the map looked incomplete, sailors redrew every reef line accurately.', q: 'What does "redrew" mean?', choices: ['Drew again', 'Threw away', 'Hid indoors'], answer: 'Drew again' },
        { title: '9. Balanced Letter', prompt: 'Although shaded benches cost time to install, students gain healthy outdoor reading spaces.', q: 'What benefit do benches bring?', choices: ['Outdoor reading spaces', 'Loud bell chimes', 'Dark hallways'], answer: 'Outdoor reading spaces' },
        { title: '10. Fronted Dawn', prompt: 'At early dawn, fishermen untied hemp ropes and sailed steadily past coral reefs.', q: 'When did fishermen set sail?', choices: ['At early dawn', 'After sunset', 'In heavy snow'], answer: 'At early dawn' }
      ][i];
      return { id: `mid-l${i + 1}`, ...bank };
    }),
    readingItems: Array.from({ length: 10 }, (_, i) => {
      const bank = [
        { title: 'The Watchtower & Harbour', sentences: ['Last Friday, our class visited an ancient stone fortress overlooking a calm bay.', 'From the round tower, we spotted wooden sailboats gliding smoothly over blue water.', 'Our guide explained how clever builders shaped thick stone walls centuries ago.'], q: 'What did the class see from the round tower?', choices: ['Wooden sailboats gliding', 'Snow trains', 'Skyscrapers'], answer: 'Wooden sailboats gliding', vocab: [{ word: 'Ancient', arabic: 'قديم جداً', def: 'Very old history.' }, { word: 'Harbour', arabic: 'ميناء', def: 'Safe bay for boats.' }] },
        { title: 'The Coral Reef Diary', sentences: ['Every afternoon, Noura recorded neon fish gliding beneath clear turquoise waves.', 'Because plastic harms reefs, her school organized a Saturday coastal cleanup.', 'Consequently, dozens of families joined happily with reusable baskets!'], q: 'Why did Noura’s school clean the coast?', choices: ['Plastic harms delicate reefs', 'They looked for lost watches', 'Boats stopped running'], answer: 'Plastic harms delicate reefs', vocab: [{ word: 'Clean-up', arabic: 'تنظيف', def: 'Organised tidying effort.' }, { word: 'Delicate', arabic: 'هش ورقيق', def: 'Needs gentle protection.' }] },
        { title: 'Active vs Passive Posters', sentences: ['Active: "Zayd designed the science garden map." focuses cleanly on Zayd.', 'Passive: "The map was designed carefully last Tuesday." highlights the map itself!', 'Skilled writers pick whichever focus suits news reports best.'], q: 'When is passive voice especially helpful?', choices: ['When focusing on the event or object first', 'Only in bedtime lullabies', 'When hiding verbs completely'], answer: 'When focusing on the event or object first', vocab: [{ word: 'Focus', arabic: 'التركيز', def: 'Main center of attention.' }, { word: 'Active', arabic: 'مبني للمعلوم', def: 'Subject acts first.' }] },
        { title: 'The Falcon Metaphor', sentences: ['Sunlight poured liquid gold across rocky canyons at five in the morning.', 'A lone falcon was an arrow tearing swiftly through crisp sky.', 'Even the bushes seemed to hold quiet breath waiting for dawn!'], q: 'Which phrase is a metaphor in the text?', choices: ['A lone falcon was an arrow', 'Five in the morning', 'Rocky canyons'], answer: 'A lone falcon was an arrow', vocab: [{ word: 'Metaphor', arabic: 'استعارة', def: 'Direct comparison.' }, { word: 'Swiftly', arabic: 'بسرعة ورشاقة', def: 'Moving very fast.' }] },
        { title: 'Punctuating Dialogue Crisp', sentences: ['"Check the tide table first," advised Captain Rashid warmly.', 'Lina nodded and tapped her pen against the cedar map.', '"Everything aligns neatly for sailing east!" she cheered.'], q: 'Who advised checking the tide table?', choices: ['Captain Rashid', 'No speaker', 'The cedar table'], answer: 'Captain Rashid', vocab: [{ word: 'Advised', arabic: 'نصح', def: 'Gave wise guidance.' }, { word: 'Aligns', arabic: 'يتطابق بدقة', def: 'Matches up smoothly.' }] },
        { title: 'Subordinate Links', sentences: ['Although morning fog hid the pier, lantern lights guided our step.', 'Unless winds shift northward, boats arrive before three.', 'Subordinate clauses add time, condition, and reason gracefully!'], q: 'Which word starts a conditional clause above?', choices: ['Unless', 'Pier', 'Boats'], answer: 'Unless', vocab: [{ word: 'Clause', arabic: 'جملة جزئية', def: 'Subject-verb unit.' }, { word: 'Condition', arabic: 'شرط', def: 'Requirement like unless/if.' }] },
        { title: 'Hyphens Prevent Confusion', sentences: ['Spot the difference between "five-year-old oak saplings" and "well known".', 'Joining compound adjectives with hyphens right before nouns prevents confusion.', 'Compare "a fast-moving cloud" with "moving fast across skies"!'], q: 'Why use a hyphen in "fast-moving dhow"?', choices: ['Links compound modifiers smoothly before the noun', 'Substitutes for question marks', 'Replaces capital letters'], answer: 'Links compound modifiers smoothly before the noun', vocab: [{ word: 'Hyphen', arabic: 'شرطة وصل', def: 'Connects modifier words.' }, { word: 'Clarify', arabic: 'يوضّح', def: 'Remove confusion.' }] },
        { title: 'Balanced Courtyard Debate', sentences: ['Some argue shaded pergolas occupy space needed for running games.', 'On the other hand, shaded tables help readers study outdoors comfortably.', 'Ultimately, corner placement lets play and quiet reading thrive together!'], q: 'What middle solution solved the courtyard debate?', choices: ['Placing shaded benches in the corner', 'Removing all trees', 'Canceling break'], answer: 'Placing shaded benches in the corner', vocab: [{ word: 'Thrive', arabic: 'يزدهر', def: 'Succeed happily together.' }, { word: 'Debate', arabic: 'مناقشة', def: 'Weighing two viewpoints.' }] },
        { title: 'Power of Brackets', sentences: ['Stone towers (some dating back 400 years) stand upright over fertile wadis.', 'Notice brackets slip extra history inside without interrupting flow.', 'Remove what sits inside brackets and grammar stays rock-solid!'], q: 'What should remain true if bracket text is hidden?', choices: ['Outer sentence still reads completely', 'Punctuation vanishes completely', 'Every verb turns plural'], answer: 'Outer sentence still reads completely', vocab: [{ word: 'Parenthesis', arabic: 'عبارة اعتراضية', def: 'Helpful side note.' }, { word: 'Fertile', arabic: 'خصب', def: 'Rich greenery soil.' }] },
        { title: 'Strong Topic Statements', sentences: ['Begin non-fiction sections with an unmistakable topic sentence.', 'Readers shouldn’t have to guess what your facts explain!', 'Pair with concrete numbers or short named examples right below.'], q: 'Where should a topic sentence usually appear?', choices: ['Opening the paragraph clearly', 'Buried in the appendix', 'After the title page only'], answer: 'Opening the paragraph clearly', vocab: [{ word: 'Concrete', arabic: 'محدد وملموس', def: 'Specific example or detail.' }, { word: 'Section', arabic: 'قسم', def: 'Grouped passage block.' }] }
      ][i];
      return { id: `mid-r${i + 1}`, ...bank };
    }),
    speakingItems: [
      'From the tall tower we spotted sailboats gliding smoothly.', 'Although morning fog rolled in, we reached harbour safely.', 'Pack three items: a map, notebook, and water.', 'The palm trees were planted by Grade 5 students.', 'Clouds drifted slowly like spun golden cotton.',
      'After sunset, lanterns lit the ancient stone courtyard.', 'Remember to read the question before picking evidence.', 'Moreover, shaded gardens encourage calm outdoor reading.', 'Sara sketched the arch (built in 1650) with pride.', 'Speak steadily with clear word endings and confidence!'
    ].map((target, i) => ({ id: `mid-s${i + 1}`, target, prompt: 'Read aloud smoothly with strong clarity and phrasing!', arabic: 'اقرأ بتعبير واضح ونطق متقن لنهايات الكلمات' })),
    writingItems: ['FORT', 'SAIL', 'FAIR', 'ECHO', 'LINK', 'TONE', 'CLUE', 'PORT', 'HERO', 'POEM'].map((w, i) => ({
      word: w,
      clue: ['Historic protective castle', 'Canvas catching boat breeze', 'Balanced and just', 'Bounced returning sound', 'Join ideas seamlessly', 'Mood of a sentence', 'Helpful hint inside stories', 'Coastal town bay', 'Brave main character', 'Rhythmic verses in stanzas'][i],
      arabic: ['حصن', 'شراع', 'عادل', 'صدى', 'رابط', 'نبرة', 'دليل', 'ميناء', 'بطل', 'قصيدة'][i],
      emoji: ['🏰', '⛵', '⚖️', '🔊', '🔗', '🎭', '🔍', '⚓', '🦸', '🪶'][i],
      writingPrompt: 'Write 2–3 fluent English sentences using a connective ("because", "although") and vivid adjectives.',
      writingKeywords: [w.toLowerCase(), 'although', 'because', 'ancient']
    }))
  },

  upper: {
    frameworkCode: 'G7-9-EN',
    stage: 'Secondary English • Grades 7–9',
    listeningItems: Array.from({ length: 10 }, (_, i) => {
      const bank = [
        { title: '1. Fragile Archives', prompt: 'Although historic diaries survived centuries at sea, skilled archivists still protect their fragile pages.', q: 'Why do archivists protect historic diaries?', choices: ['Their pages are fragile', 'To hide travel maps', 'Ink glows bright purple'], answer: 'Their pages are fragile' },
        { title: '2. Logos Appeal', prompt: 'Verified ocean surveys reveal seagrass meadows capture carbon remarkably quickly alongside sunlit coasts.', q: 'Which persuasive appeal relies on survey data?', choices: ['Logos (Logic & Data)', 'Puns & Riddles', 'Fantasy rhyme'], answer: 'Logos (Logic & Data)' },
        { title: '3. Semicolon Balance', prompt: 'Storms rattled shuttered doors outside; inside the library, candles lit calm pages.', q: 'How are both clauses joined?', choices: ['Via a balanced semicolon', 'Only comma splice', 'Missing verbs'], answer: 'Via a balanced semicolon' },
        { title: '4. Tone Contrast', prompt: 'While early brochures touted hasty expansion, later reports adopted a cautious, measured register.', q: 'How did the tone shift?', choices: ['From hasty praise to measured caution', 'To angry shouting', 'To baby talk'], answer: 'From hasty praise to measured caution' },
        { title: '5. Literary Irony', prompt: 'After boasting he never misread a compass, the captain moored precisely twenty miles north of harbour.', q: 'What literary effect appears here?', choices: ['Situational irony', 'Pure rhyme', 'Prefix change'], answer: 'Situational irony' },
        { title: '6. Academic Summary', prompt: 'Effective summaries condense main arguments concisely in original phrasing without echoing long copied lines.', q: 'What must summaries avoid?', choices: ['Word-for-word copying of long lines', 'Paraphrasing concisely', 'Connecting central points'], answer: 'Word-for-word copying of long lines' },
        { title: '7. Concede Counter-Views', prompt: 'While upfront solar hardware carries initial expense, long-term utility savings comfortably offset early budgets.', q: 'Why mention initial expense first?', choices: ['Fairly concedes a valid objection before refuting it', 'To argue against reading', 'By random typo'], answer: 'Fairly concedes a valid objection before refuting it' },
        { title: '8. Foreshadowing Motif', prompt: 'Notice the cracked wooden compass introduced on page two returns during the misty crossing later.', q: 'What role did the compass play on page two?', choices: ['Foreshadowing future uncertainty', 'Dictionary heading', 'Sports scoreboard'], answer: 'Foreshadowing future uncertainty' },
        { title: '9. Loaded Word Choice', prompt: 'Calling quiet park paths "neglected trails" steers emotion differently from calling them "wild footpaths".', q: 'What creates that difference in attitude?', choices: ['Evaluative connotation in adjectives', 'Font colour size', 'Syllable count only'], answer: 'Evaluative connotation in adjectives' },
        { title: '10. Circular Closure', prompt: 'Returning cleanly to the lantern image at the essay’s final sentence grants satisfying artistic symmetry.', q: 'What technique connects opening and conclusion?', choices: ['Circular framing structure', 'Comma splice', 'Fragmented bullet'], answer: 'Circular framing structure' }
      ][i];
      return { id: `upp-l${i + 1}`, ...bank };
    }),
    readingItems: Array.from({ length: 10 }, (_, i) => {
      const bank = [
        { title: 'Navigators Across Time', sentences: ['For centuries, navigators read monsoon winds and star maps to steer cleanly between distant harbours.', 'Although modern satellites guide vessels today, maritime archives preserve journals of ingenuity.', 'Consequently, reading historic travelogues shows how shared language linked diverse societies.'], q: 'How does the author contrast past and modern navigation?', choices: ['Winds/stars vs modern satellites', 'Librarians steered yachts', 'Journals sank outdoors'], answer: 'Winds/stars vs modern satellites', vocab: [{ word: 'Ingenuity', arabic: 'براعة', def: 'Inventive skill.' }, { word: 'Consequently', arabic: 'نتيجة لذلك', def: 'Causal formal link.' }] },
        { title: 'Anatomy of Persuasion', sentences: ['Master speakers weave credible ethos, heartfelt pathos, and airtight logos smoothly together.', 'Notice how a short rhetorical question stops listeners just long enough to reflect personally.', 'Yet lasting persuasion always respects audience intelligence rather than shouting empty slogans.'], q: 'Why avoid hollow empty slogans in essays?', choices: ['Lasting persuasion respects critical reasoning', 'Slogans use commas', 'Short lines look messy'], answer: 'Lasting persuasion respects critical reasoning', vocab: [{ word: 'Credible', arabic: 'موثوق', def: 'Earns rational trust.' }, { word: 'Reflect', arabic: 'يتأمل', def: 'Think thoughtfully.' }] },
        { title: 'Personified Monsoons', sentences: ['July monsoons marched bravely across limestone ridges, drumming impatiently against courtyard walls.', 'Every dry wadi awakened instantly to silver rushing currents.', 'Even hardened builders leaned through arched windows admiring nature’s sudden symphony.'], q: 'Which phrase exemplifies personification?', choices: ['Monsoons marched impatiently drumming walls', 'Dry limestone ridges', 'Courtyard walls'], answer: 'Monsoons marched impatiently drumming walls', vocab: [{ word: 'Personify', arabic: 'يشخّص', def: 'Lend human intent to nature.' }, { word: 'Symphony', arabic: 'سيمفونية صوتية', def: 'Harmonious blend of sounds.' }] },
        { title: 'Unpacking Implicit Bias', sentences: ['Compare two news accounts covering the identical city square tree-planting initiative.', 'Report A celebrates "resilient civic canopy growth"; Report B warns of "costly footpath disruption".', 'Critical readers verify primary statistics before embracing either emotional slant!'], q: 'What separates critical readers from passive ones?', choices: ['Checking underlying evidence behind framing adjectives', 'Reading headlines only', 'Skipping dates'], answer: 'Checking underlying evidence behind framing adjectives', vocab: [{ word: 'Slant', arabic: 'ميل وتوجه', def: 'Implicit viewpoint lean.' }, { word: 'Initiative', arabic: 'مبادرة', def: 'Planned community action.' }] },
        { title: 'Semicolons vs Splices', sentences: ['Joining "The sea rose gently" and "Boats rocked in rhythm" with a mere comma makes a comma splice.', 'Replace that weak comma with a dignified semicolon or strong subordinator.', 'Clean syntax builds clear authoritative prose effortlessly!'], q: 'What fixes a comma splice between two complete clauses?', choices: ['A semicolon or full stop or conjunction', 'Removing all vowels', 'Three exclamation marks'], answer: 'A semicolon or full stop or conjunction', vocab: [{ word: 'Syntax', arabic: 'بناء الجملة', def: 'Grammar order & clauses.' }, { word: 'Authority', arabic: 'رصانة الأسلوب', def: 'Confident clarity.' }] },
        { title: 'Embedded Quotations', sentences: ['Instead of pasting isolated sentences ("Line 5 says: Winds fell."), weave crisp phrases naturally!', 'The author paints sails "shimmering like carved ivory," evoking peaceful endurance.', 'Compact embedded quotes keep analytical flow unbroken and sharp!'], q: 'How long should embedded analytical quotations typically be?', choices: ['Short precise 2–5 word phrases woven smoothly', 'Three full copied pages', 'Empty blank lines'], answer: 'Short precise 2–5 word phrases woven smoothly', vocab: [{ word: 'Embed', arabic: 'يدمج بمرونة', def: 'Integrate fluently.' }, { word: 'Evoke', arabic: 'يستحضر شعوراً', def: 'Draw out emotion/image.' }] },
        { title: 'Evaluating Nuance', sentences: ['Look closely when a character declares, "Naturally, I am thrilled to leave—eventually."', 'That tiny final dash and "eventually" betray genuine reluctance beneath polite acceptance!', 'High-level reading catches subtext hidden between word choices!'], q: 'What does the trailing dash reveal about the speaker?', choices: ['Polite surface words hiding quiet reluctance', 'Boundless joy to depart immediately', 'Confusion about spelling'], answer: 'Polite surface words hiding quiet reluctance', vocab: [{ word: 'Reluctance', arabic: 'تردد وتحفّظ', def: 'Quiet hesitation.' }, { word: 'Subtext', arabic: 'معنى ضمني خفي', def: 'Unspoken real feeling.' }] },
        { title: 'Directed Persona Writing', sentences: ['When writing a formal speech as an island mayor, pull factual figures straight from source notes.', 'Then infuse dignified local pride, rhetorical rhythm, and clear audience address.', 'Blending factual fidelity with vivid persona earns full marks cleanly!'], q: 'What makes directed role-play essays convincing?', choices: ['Factual accuracy paired with authentic speaker voice', 'Abandoning all source notes', 'Listing bullet notes'], answer: 'Foreshadowing? No—Factual accuracy paired with authentic speaker voice!', vocab: [{ word: 'Persona', arabic: 'شخصية أدبية', def: 'Adopted role voice.' }, { word: 'Fidelity', arabic: 'دقة الالتزام', def: 'Loyalty to source facts.' }] },
        { title: 'Structural Foreshadowing', sentences: ['An early loose cobblestone and hurried glance create low suspense long before thunder breaks.', 'Notice writers plant echoes early so dramatic climaxes feel inevitable rather than random!', 'Compare opening mood calmly against final closing silence.'], q: 'Why do skilled writers place subtle clues early?', choices: ['To make turning points feel earned and suspenseful', 'To fill page space randomly', 'By forgetting endings'], answer: 'To make turning points feel earned and suspenseful', vocab: [{ word: 'Suspense', arabic: 'تشويق', def: 'Engaged tension awaiting outcome.' }, { word: 'Earned', arabic: 'منطقي ومُمهَّد له', def: 'Naturally prepared.' }] },
        { title: 'Precision & Concision', sentences: ['Edit "in spite of the fact that clouds appeared" cleanly down to "although clouds appeared".', 'Tight prose carries greater punch, respects reader focus, and strengthens arguments.', 'Every single word should earn its place on the page!'], q: 'Best concise edit for "at this point in time":', choices: ['currently / now', 'during all modern centuries', 'in order to check time'], answer: 'currently / now', vocab: [{ word: 'Concise', arabic: 'موجز ودقيق', def: 'Clean and impactful.' }, { word: 'Redundant', arabic: 'حشو زائد', def: 'Unneeded extra words.' }] }
      ][i];
      // Ensure clean exact answer string on item 8
      if (i === 7) bank.answer = 'Factual accuracy paired with authentic speaker voice';
      if (i === 7) bank.choices = ['Factual accuracy paired with authentic speaker voice', 'Abandoning all source notes', 'Listing dry bullets only'];
      return { id: `upp-r${i + 1}`, ...bank };
    }),
    speakingItems: [
      'Reading historical travelogues reveals how language connected diverse cultures.',
      'The ocean voyage was risky; nevertheless, experienced crews navigated safely.',
      'While critics highlight short-term costs, evidence confirms enduring long-term value.',
      'Whereas the first report praises speed, the second prioritizes patient precision.',
      'Concise summaries combine core ideas thoughtfully using entirely original phrasing.',
      'Notice how brief four-word sentences heighten suspense after long descriptive clauses.',
      'The writer depicts twilight lanterns "glowing gently against limestone battlements."',
      'Who among us can neglect preserving vibrant regional storytelling for future scholars?',
      'Ultimately, balanced judgement weighs evidence carefully before delivering final conclusions.',
      'Speaking with deliberate pauses grants clarity, authority, and polished emphasis.'
    ].map((target, i) => ({ id: `upp-s${i + 1}`, target, prompt: 'Deliver clearly with measured pace and rhetorical authority!', arabic: 'تحدث بثقة مع تنويع النبرة ووضوح المخارج' })),
    writingItems: ['VOICE', 'CLAIM', 'IRONY', 'CRAFT', 'THESIS', 'PROSE', 'MOTIF', 'PROOF', 'CIVIC', 'ESSAY'].map((w, i) => ({
      word: w,
      clue: ['Distinct writer tone', 'Stated analytical position', 'Contrast between seeming & real', 'Intentional writing choices', 'Core guiding essay argument', 'Graceful natural sentences', 'Recurring symbolic thread', 'Evidence supporting points', 'Community duty & citizen care', 'Structured formal composition'][i],
      arabic: ['نبرة وأسلوب', 'ادعاء وحجة', 'مفارقة', 'حرفية الكتابة', 'أطروحة', 'نثر فصيح', 'رمز متكرر', 'برهان', 'مدني', 'مقال'][i],
      emoji: ['📖', '⚖️', '🎭', '✍️', '🏛️', '🖋️', '🌊', '🔍', '🧭', '📝'][i],
      writingPrompt: 'Write a concise formal paragraph using "Although", "Consequently", or a semicolon (;).',
      writingKeywords: [w.toLowerCase(), 'although', 'consequently', 'moreover']
    }))
  }
};

/**
 * Unique, age-calibrated Games tailored individually to ALL 11 CLASSES (-1..9).
 */
export const CLASS_GAMES = {
  [-1]: {
    badge: 'KG 1 • AGE 4',
    easyNoTimer: true,
    mode1Title: 'Picture & Sound Match',
    mode1Desc: 'Match cute pictures to A, B, C letters!',
    mode2Title: 'Happy Picture Train',
    mode2Desc: 'Tap 3 easy cards in order!',
    mode3Title: 'Animal & Colour Pop',
    mode3Desc: 'No rush! Tap friendly picture words!',
    bubblePairs: [
      { id: 'kg1-g1', left: '☀️ Sun', right: 'Letter S', hint: 'S says sss', emoji: '☀️' },
      { id: 'kg1-g2', left: '🍎 Apple', right: 'Letter A', hint: 'A says apple', emoji: '🍎' },
      { id: 'kg1-g3', left: '🐱 Cat', right: 'Letter C', hint: 'Meow cat', emoji: '🐱' },
      { id: 'kg1-g4', left: '🐶 Dog', right: 'Letter D', hint: 'Woof puppy', emoji: '🐶' },
      { id: 'kg1-g5', left: '⚽ Ball', right: 'Letter B', hint: 'Bounce ball', emoji: '⚽' },
      { id: 'kg1-g6', left: '🐟 Fish', right: 'Letter F', hint: 'Swim fish', emoji: '🐟' }
    ],
    builderSequences: [
      { title: 'Put ABC in order!', items: ['A 🍎', 'B ⚽', 'C 🐱'] },
      { title: 'Build: I see sun!', items: ['I', 'see', 'sun ☀️'] },
      { title: 'Spell C-A-T', items: ['C', 'A', 'T'] }
    ],
    sprintPool: [
      { prompt: '☀️ sun starts with?', answer: 'S', options: ['S', 'A', 'M', 'P'] },
      { prompt: '🍎 apple starts with?', answer: 'A', options: ['A', 'C', 'D', 'T'] },
      { prompt: '🐱 cat starts with?', answer: 'C', options: ['C', 'B', 'S', 'F'] },
      { prompt: '🐶 dog starts with?', answer: 'D', options: ['D', 'A', 'H', 'P'] },
      { prompt: 'Who says MEOW?', answer: 'Cat 🐱', options: ['Cat 🐱', 'Fish 🐟', 'Bus 🚌', 'Hat 🎩'] },
      { prompt: 'Which is RED?', answer: 'Apple 🍎', options: ['Apple 🍎', 'Frog 🐸', 'Sun ☀️', 'Sea 🌊'] },
      { prompt: 'Rhymes with CAT?', answer: 'Hat 🎩', options: ['Hat 🎩', 'Sun ☀️', 'Dog 🐶', 'Bus 🚌'] },
      { prompt: 'Who swims in water?', answer: 'Fish 🐟', options: ['Fish 🐟', 'Cat 🐱', 'Bus 🚌', 'Bed 🛏️'] }
    ]
  },
  [0]: {
    badge: 'KG 2 • AGE 5',
    easyNoTimer: false,
    mode1Title: '3-Letter Blender Bubbles',
    mode1Desc: 'Blend c-a-t and s-u-n cleanly!',
    mode2Title: 'Alphabet Bridge Boat',
    mode2Desc: 'Order 4 crates to build simple words!',
    mode3Title: 'CVC Word & Rhyme Pop',
    mode3Desc: '30-second gentle phonics pop!',
    bubblePairs: [
      { id: 'kg2-g1', left: 'c - a - t', right: 'cat 🐱', emoji: '🐱' },
      { id: 'kg2-g2', left: 's - u - n', right: 'sun ☀️', emoji: '☀️' },
      { id: 'kg2-g3', left: 'f - o - x', right: 'fox 🦊', emoji: '🦊' },
      { id: 'kg2-g4', left: 'sh', right: 'ship 🚢', emoji: '🚢' },
      { id: 'kg2-g5', left: 'ch', right: 'chair 🪑', emoji: '🪑' },
      { id: 'kg2-g6', left: 'b - u - s', right: 'bus 🚌', emoji: '🚌' }
    ],
    builderSequences: [
      { title: 'Order: I see a cat.', items: ['I', 'see', 'a', 'cat.'] },
      { title: 'Order: The sun shines.', items: ['The', 'sun', 'shines.'] },
      { title: 'Spell S-H-I-P', items: ['S', 'H', 'I', 'P'] }
    ],
    sprintPool: [
      { prompt: 'Blend C - A - T:', answer: 'cat 🐱', options: ['cat 🐱', 'dog 🐶', 'bus 🚌', 'cup 🥤'] },
      { prompt: 'Blend S - U - N:', answer: 'sun ☀️', options: ['sun ☀️', 'hat 🎩', 'bed 🛏️', 'pen 🖊️'] },
      { prompt: 'Starts with SH?', answer: 'ship 🚢', options: ['ship 🚢', 'cat 🐱', 'fox 🦊', 'bus 🚌'] },
      { prompt: 'Rhymes with SUN?', answer: 'run 🏃', options: ['run 🏃', 'hat 🎩', 'bed 🛏️', 'fish 🐟'] },
      { prompt: 'Fill in: "___ cat sleeps."', answer: 'The', options: ['The', 'Hop', 'Pen', 'Two'] },
      { prompt: 'Action a frog does?', answer: 'hop 🐸', options: ['hop 🐸', 'hat 🎩', 'cup 🥤', 'bed 🛏️'] }
    ]
  },
  [1]: {
    badge: 'GRADE 1 • VOWELS',
    easyNoTimer: false,
    mode1Title: 'Short Vowel Reef Bubbles',
    mode1Desc: 'Match vowel sounds, opposites & nouns!',
    mode2Title: 'Lantern Sentence Builder',
    mode2Desc: 'Arrange words into Grade 1 sentences!',
    mode3Title: 'Vowels & Nouns Sprint',
    mode3Desc: 'Fast Grade 1 English check!',
    bubblePairs: [
      { id: 'g1-p1', left: 'Short /i/', right: 'fish 🐟', emoji: '🐟' },
      { id: 'g1-p2', left: 'Long /ee/', right: 'bee 🐝', emoji: '🐝' },
      { id: 'g1-p3', left: 'Opposite: Hot', right: 'Cold 🧊', emoji: '🧊' },
      { id: 'g1-p4', left: 'Naming Word', right: 'Table (Noun)', emoji: '🪑' },
      { id: 'g1-p5', left: 'Ends Question', right: '? Question Mark', emoji: '❓' },
      { id: 'g1-p6', left: 'Rhymes w/ Star', right: 'Car 🚗', emoji: '⭐' }
    ],
    builderSequences: [
      { title: 'Build Question: Where is my hat?', items: ['Where', 'is', 'my', 'hat?'] },
      { title: 'Build Sentence: Amir reads fun books.', items: ['Amir', 'reads', 'fun', 'books.'] }
    ],
    sprintPool: [
      { prompt: 'Short /i/ word?', answer: 'fish', options: ['fish', 'cake', 'boat', 'moon'] },
      { prompt: 'Opposite of happy?', answer: 'sad', options: ['sad', 'tall', 'red', 'fast'] },
      { prompt: 'Which is a NOUN?', answer: 'book', options: ['book', 'jump', 'blue', 'fast'] },
      { prompt: 'Question mark goes at?', answer: 'Where is Ali?', options: ['Where is Ali?', 'Ali is here.', 'My hat.', 'Big sun.'] },
      { prompt: 'Long /ee/ sound?', answer: 'bee', options: ['bee', 'cat', 'dog', 'sun'] },
      { prompt: 'Starts a sentence cleanly?', answer: 'We play.', options: ['We play.', 'we play', 'play We.', 'we. play'] }
    ]
  },
  [2]: {
    badge: 'GRADE 2 • PLURALS',
    easyNoTimer: false,
    mode1Title: 'Plural & Compound Oasis',
    mode1Desc: 'Match -s/-es plurals, adjectives & joins!',
    mode2Title: 'Comma & Story Dhow',
    mode2Desc: 'Build Grade 2 sentences cleanly!',
    mode3Title: 'Adjectives & Plurals Sprint',
    mode3Desc: 'Beat 30s Grade 2 challenges!',
    bubblePairs: [
      { id: 'g2-p1', left: 'Plural: Box', right: 'Boxes 📦', emoji: '📦' },
      { id: 'g2-p2', left: 'Plural: Story', right: 'Stories 📚', emoji: '📚' },
      { id: 'g2-p3', left: 'Rain + Bow', right: 'Rainbow 🌈', emoji: '🌈' },
      { id: 'g2-p4', left: 'Adjective', right: 'Golden ✨', emoji: '✨' },
      { id: 'g2-p5', left: 'Action Verb', right: 'Glide ⛵', emoji: '⛵' },
      { id: 'g2-p6', left: 'Shows Excitement', right: '! Exclamation', emoji: '🎉' }
    ],
    builderSequences: [
      { title: 'Order List: We packed dates, figs, and tea.', items: ['We', 'packed', 'dates,', 'figs,', 'and tea.'] },
      { title: 'Build Contrast Sentence', items: ['I', 'ran', 'fast,', 'but', 'Tim won.'] }
    ],
    sprintPool: [
      { prompt: 'Plural of "box"?', answer: 'boxes', options: ['boxes', 'boxs', 'boxies', 'boxen'] },
      { prompt: 'Plural of "city"?', answer: 'cities', options: ['cities', 'citys', 'cityes', 'citis'] },
      { prompt: 'Which is an ADJECTIVE?', answer: 'golden', options: ['golden', 'glide', 'school', 'book'] },
      { prompt: 'Sun + flower = ?', answer: 'sunflower', options: ['sunflower', 'flowersun', 'suns', 'sunnys'] },
      { prompt: 'Joining contrast word?', answer: 'but', options: ['but', 'yes', 'red', 'ten'] },
      { prompt: 'Finds facts quickly in books?', answer: 'Headings', options: ['Headings', 'Blank pages', 'Scribbles', 'Dots'] }
    ]
  },
  [3]: {
    badge: 'GRADE 3 • PAST TENSE',
    easyNoTimer: false,
    mode1Title: 'Past Tense & Apostrophe Bay',
    mode1Desc: 'Pair irregular past verbs & contractions!',
    mode2Title: 'Dialogue Speech Ship',
    mode2Desc: 'Arrange spoken dialogue cleanly!',
    mode3Title: 'Tenses & Adverbs Sprint',
    mode3Desc: '30-second Grade 3 mastery!',
    bubblePairs: [
      { id: 'g3-p1', left: 'Go (Past)', right: 'Went', emoji: '🚶' },
      { id: 'g3-p2', left: 'Write (Past)', right: 'Wrote', emoji: '✍️' },
      { id: 'g3-p3', left: 'Do not', right: "Don't", emoji: '✂️' },
      { id: 'g3-p4', left: 'Amir owns bag', right: "Amir's bag", emoji: '🎒' },
      { id: 'g3-p5', left: 'Adverb (-ly)', right: 'Quietly', emoji: '🤫' },
      { id: 'g3-p6', left: 'Speech Marks', right: '"Hello!"', emoji: '💬' }
    ],
    builderSequences: [
      { title: 'Order Dialogue Sentence', items: ['Lina', 'asked,', '"Are we', 'ready', 'to sail?"'] },
      { title: 'Order Past Event', items: ['After lunch,', 'we', 'went', 'to', 'school.'] }
    ],
    sprintPool: [
      { prompt: 'Past tense of "go"?', answer: 'went', options: ['went', 'goed', 'goes', 'going'] },
      { prompt: 'Past tense of "write"?', answer: 'wrote', options: ['wrote', 'writed', 'writes', 'writing'] },
      { prompt: 'Contraction for "cannot"?', answer: "can't", options: ["can't", 'cann', 'canty', 'notcan'] },
      { prompt: 'Which is an ADVERB?', answer: 'quietly', options: ['quietly', 'quiet', 'lantern', 'apple'] },
      { prompt: 'Pronoun for "Maya & Ali"?', answer: 'They', options: ['They', 'He', 'It', 'Me'] },
      { prompt: 'Time opener example?', answer: 'Suddenly,', options: ['Suddenly,', 'Banana,', 'Blue,', 'Pencil,'] }
    ]
  },
  [4]: {
    badge: 'GRADE 4 • CLAUSES',
    easyNoTimer: false,
    mode1Title: 'Prefixes & Clauses Harbour',
    mode1Desc: 'Connect prefixes, synonyms & reasons!',
    mode2Title: 'Fronted Adverbial Vessel',
    mode2Desc: 'Order fronted clauses step by step!',
    mode3Title: 'Clauses & Prefixes Sprint',
    mode3Desc: 'Rapid Grade 4 English workout!',
    bubblePairs: [
      { id: 'g4-p1', left: 'Prefix re-', right: 'Again (reread)', emoji: '🧩' },
      { id: 'g4-p2', left: 'Suffix -less', right: 'Without hope', emoji: '✨' },
      { id: 'g4-p3', left: 'Enormous', right: 'Synonym of Big', emoji: '🐘' },
      { id: 'g4-p4', left: 'Because', right: 'Explains reason', emoji: '🔗' },
      { id: 'g4-p5', left: 'At dawn,', right: 'Fronted adverbial', emoji: '📍' },
      { id: 'g4-p6', left: 'Many girls’ hats', right: 'Plural possessive', emoji: '🎒' }
    ],
    builderSequences: [
      { title: 'Build Complex Reason', items: ['Maya', 'wore', 'her coat', 'because', 'it rained.'] },
      { title: 'Build Expanded Phrase', items: ['The', 'carved', 'wooden door', 'beside the', 'bay.'] }
    ],
    sprintPool: [
      { prompt: 'Prefix "re-" means?', answer: 'again', options: ['again', 'never', 'wrong', 'not'] },
      { prompt: 'Word meaning "without fear"?', answer: 'fearless', options: ['fearless', 'fearful', 'feared', 'refear'] },
      { prompt: 'Synonym for "big"?', answer: 'enormous', options: ['enormous', 'tiny', 'weak', 'flat'] },
      { prompt: 'Gives a reason?', answer: 'because', options: ['because', 'unless', 'purple', 'box'] },
      { prompt: 'Provable FACT?', answer: 'Water boils at 100°C', options: ['Water boils at 100°C', 'Blue is prettiest', 'Summer rules', 'Cats beat dogs'] },
      { prompt: 'Plural possessive "girls"?', answer: "the girls' hall", options: ["the girls' hall", "the girl's hall", 'the girlss hall', 'girl hall'] }
    ]
  },
  [5]: {
    badge: 'GRADE 5 • IMAGERY',
    easyNoTimer: false,
    mode1Title: 'Imagery & Modals Lagoon',
    mode1Desc: 'Pair similes, metaphors & modal verbs!',
    mode2Title: 'Persuasive Dhow Deck',
    mode2Desc: 'Assemble figurative & relative lines!',
    mode3Title: 'Figurative & Modals Sprint',
    mode3Desc: 'Grade 5 style & grammar rush!',
    bubblePairs: [
      { id: 'g5-p1', left: 'Like spun cotton', right: 'Simile', emoji: '☁️' },
      { id: 'g5-p2', left: 'Classroom = Beehive', right: 'Metaphor', emoji: '🐝' },
      { id: 'g5-p3', left: 'Silver sails swept', right: 'Alliteration', emoji: '🎵' },
      { id: 'g5-p4', left: 'Should (Modal)', right: 'Gives friendly advice', emoji: '🎯' },
      { id: 'g5-p5', left: 'Might (Modal)', right: 'Possibility', emoji: '🎲' },
      { id: 'g5-p6', left: 'Who', right: 'Pronoun for people', emoji: '👤' }
    ],
    builderSequences: [
      { title: 'Order Simile Clause', items: ['White clouds', 'floated', 'like', 'soft', 'cotton.'] },
      { title: 'Order Relative Clause', items: ['The poet', 'who won', 'first prize', 'smiled', 'proudly.'] }
    ],
    sprintPool: [
      { prompt: 'Uses "like" or "as"?', answer: 'Simile', options: ['Simile', 'Metaphor', 'Adverb', 'Bracket'] },
      { prompt: 'Direct "A is B" comparison?', answer: 'Metaphor', options: ['Metaphor', 'Simile', 'Comma', 'Heading'] },
      { prompt: '"Silent silver sails" shows?', answer: 'Alliteration', options: ['Alliteration', 'Contrast', 'Spelling error', 'Dialogue'] },
      { prompt: 'Modal verb of certainty?', answer: 'will', options: ['will', 'might', 'maybe', 'perhaps'] },
      { prompt: 'Vivid verb for "walked slowly"?', answer: 'strolled', options: ['strolled', 'sat', 'wrote', 'cried'] },
      { prompt: 'Poem line grouping is a?', answer: 'stanza', options: ['stanza', 'colon', 'prefix', 'glossary'] }
    ]
  },
  [6]: {
    badge: 'GRADE 6 • PASSIVE & CLAUSES',
    easyNoTimer: false,
    mode1Title: 'Active, Passive & Punctuation Quay',
    mode1Desc: 'Match passive transformations, colons & formal register!',
    mode2Title: 'Clause Architect Ship',
    mode2Desc: 'Order passive & complex sentences cleanly!',
    mode3Title: 'Formal Register Sprint',
    mode3Desc: 'Sharp Grade 6 grammar speed check!',
    bubblePairs: [
      { id: 'g6-p1', left: 'Was painted by', right: 'Passive Voice', emoji: '🔄' },
      { id: 'g6-p2', left: 'Although winds blew', right: 'Subordinate Clause', emoji: '🧱' },
      { id: 'g6-p3', left: 'Items: map, hat', right: 'Colon (:)', emoji: '📋' },
      { id: 'g6-p4', left: 'Formal for "help"', right: 'Assist', emoji: '🎩' },
      { id: 'g6-p5', left: 'Fast-moving boat', right: 'Compound Hyphen', emoji: '⛵' },
      { id: 'g6-p6', left: 'Moreover,', right: 'Adds formal point', emoji: '🌉' }
    ],
    builderSequences: [
      { title: 'Build Passive Sentence', items: ['The harbour', 'murals', 'were painted', 'by', 'students.'] },
      { title: 'Build Balanced Contrast', items: ['Although', 'clouds gathered,', 'the dhow', 'arrived', 'safely.'] }
    ],
    sprintPool: [
      { prompt: '"The letter was written": voice?', answer: 'Passive', options: ['Passive', 'Active', 'Imperative', 'Exclamation'] },
      { prompt: 'Formal word for "help"?', answer: 'assist', options: ['assist', 'bug', 'chill', 'yap'] },
      { prompt: 'Introduces a list after clause?', answer: 'Colon (:)', options: ['Colon (:)', 'Apostrophe', 'Hyphen', 'Question'] },
      { prompt: 'Depends on a main clause?', answer: 'Subordinate clause', options: ['Subordinate clause', 'Full stop', 'Compound noun', 'Direct speech'] },
      { prompt: 'Hyphenated before noun cleanly?', answer: 'fast-moving boat', options: ['fast-moving boat', 'boat fast moving-', 'fast- boat', 'boat-fastly'] },
      { prompt: 'Adds a supporting argument?', answer: 'Furthermore', options: ['Furthermore', 'Meanwhile', 'Opposite', 'Never'] }
    ]
  },
  [7]: {
    badge: 'GRADE 7 • RHETORIC & STRUCTURE',
    easyNoTimer: false,
    mode1Title: 'Semicolon & Device Citadel',
    mode1Desc: 'Match linking adverbs, imagery & narrative turns!',
    mode2Title: 'Analytical Sentence Builder',
    mode2Desc: 'Assemble crisp Grade 7 formal sentences!',
    mode3Title: 'Grade 7 Precision Sprint',
    mode3Desc: 'Test punctuation & device mastery!',
    bubblePairs: [
      { id: 'g7-p1', left: 'Consequently', right: 'Result connective', emoji: '📝' },
      { id: 'g7-p2', left: 'Nevertheless', right: 'Formal contrast', emoji: '⚖️' },
      { id: 'g7-p3', left: 'Wind whispered', right: 'Personification', emoji: '🍃' },
      { id: 'g7-p4', left: 'Semicolon (;)', right: 'Links main clauses', emoji: '✍️' },
      { id: 'g7-p5', left: 'Implicit clue', right: 'Hinted subtext', emoji: '🔍' },
      { id: 'g7-p6', left: 'Demonstrates', right: 'Analytical verb', emoji: '🏛️' }
    ],
    builderSequences: [
      { title: 'Order Balanced Semicolon Clause', items: ['Storms hit hard;', 'nevertheless,', 'captains', 'steered', 'calmly.'] },
      { title: 'Order Participle Opener', items: ['Guided by', 'starlight,', 'explorers', 'mapped', 'harbours.'] }
    ],
    sprintPool: [
      { prompt: 'Meaning "as a result"?', answer: 'Consequently', options: ['Consequently', 'Nevertheless', 'Meanwhile', 'Ostensibly'] },
      { prompt: 'Wind whispering to trees?', answer: 'Personification', options: ['Personification', 'Simile', 'Synonym', 'Semicolon'] },
      { prompt: 'Links two equal main clauses?', answer: 'Semicolon (;)', options: ['Semicolon (;)', 'Comma', 'Hyphen', 'Exclamation'] },
      { prompt: 'Suggested indirectly by wording?', answer: 'Implicit', options: ['Implicit', 'Explicit', 'Alphabetical', 'Literal'] },
      { prompt: 'Crisp analytical verb for "shows"?', answer: 'demonstrates', options: ['demonstrates', 'chatters', 'guesses', 'puts'] },
      { prompt: 'Formal noun form of "preserve"?', answer: 'preservation', options: ['preservation', 'preservingly', 'preservers', 'preserven'] }
    ]
  },
  [8]: {
    badge: 'GRADE 8 • ARGUMENTS & TONE',
    easyNoTimer: false,
    mode1Title: 'Rhetoric, Bias & Irony Arena',
    mode1Desc: 'Match appeals, counter-arguments & devices!',
    mode2Title: 'PEEL Paragraph Architect',
    mode2Desc: 'Assemble persuasive essay steps in order!',
    mode3Title: 'Grade 8 Rhetoric Blitz',
    mode3Desc: 'Analyze bias, irony & ethos fast!',
    bubblePairs: [
      { id: 'g8-p1', left: 'Verified stats', right: 'Logos (Logic)', emoji: '📊' },
      { id: 'g8-p2', left: 'Credible expert', right: 'Ethos (Trust)', emoji: '🏛️' },
      { id: 'g8-p3', left: 'Rule of Three', right: 'Triplet cadence', emoji: '⚖️' },
      { id: 'g8-p4', left: 'Expectation ≠ Real', right: 'Irony', emoji: '🎭' },
      { id: 'g8-p5', left: 'Concede + Refute', right: 'Counter-argument', emoji: '🛡️' },
      { id: 'g8-p6', left: 'Whereas', right: 'Text comparison link', emoji: '📖' }
    ],
    builderSequences: [
      { title: 'Order PEEL Analysis Paragraph', items: ['Clear Point', 'Embedded Quote', 'Word-Level Analysis', 'Link to Purpose'] },
      { title: 'Order Fair Counter-Argument', items: ['While critics', 'cite early costs,', 'long-term gains', 'prove decisive.'] }
    ],
    sprintPool: [
      { prompt: 'Appeal based on logic & data?', answer: 'Logos', options: ['Logos', 'Pathos', 'Irony', 'Motif'] },
      { prompt: 'Contrast of seeming & reality?', answer: 'Irony', options: ['Irony', 'Alliteration', 'Syllable', 'Hyphen'] },
      { prompt: '"Clean, green, lasting" uses?', answer: 'Rule of Three', options: ['Rule of Three', 'Semicolon', 'Passive voice', 'Acronym'] },
      { prompt: 'Weaving short 3-word quotes?', answer: 'Embedded proof', options: ['Embedded proof', 'Copying paragraphs', 'Comma splice', 'Bias'] },
      { prompt: 'Connects contrasting texts?', answer: 'Whereas', options: ['Whereas', 'Also too', 'Maybe', 'Pencil'] },
      { prompt: 'Ending echoing opening image?', answer: 'Circular conclusion', options: ['Circular conclusion', 'Hanging comma', 'Dangling verb', 'Typo'] }
    ]
  },
  [9]: {
    badge: 'GRADE 9 • EXAM MASTERY',
    easyNoTimer: false,
    mode1Title: 'Scholar Synthesis Vault',
    mode1Desc: 'Match nuance, syntax craft & critical devices!',
    mode2Title: 'Discursive Thesis Builder',
    mode2Desc: 'Construct high-tier Grade 9 structures!',
    mode3Title: 'Grade 9 Distinction Blitz',
    mode3Desc: 'Master nuance, concision & synthesis!',
    bubblePairs: [
      { id: 'g9-p1', left: 'Paraphrase concise', right: 'Synthesis summary', emoji: '📄' },
      { id: 'g9-p2', left: 'Mixed feelings', right: 'Ambivalent', emoji: '🔬' },
      { id: 'g9-p3', left: 'Ostensibly', right: 'On the surface', emoji: '💎' },
      { id: 'g9-p4', left: 'Recurring symbol', right: 'Motif', emoji: '🌊' },
      { id: 'g9-p5', left: 'Early danger hint', right: 'Foreshadowing', emoji: '⏳' },
      { id: 'g9-p6', left: 'Cut padding', right: 'Concision', emoji: '✨' }
    ],
    builderSequences: [
      { title: 'Order Grade 9 Discursive Essay', items: ['Nuanced Thesis', 'Primary Evidence', 'Counter-Perspective', 'Synthesised Verdict'] },
      { title: 'Order Formal Semicolon Period', items: ['Critics doubted', 'early success;', 'however,', 'evidence proved durable.'] }
    ],
    sprintPool: [
      { prompt: 'Simultaneous mixed feelings?', answer: 'ambivalent', options: ['ambivalent', 'delighted', 'certain', 'plain'] },
      { prompt: '"Apparently on surface"?', answer: 'ostensibly', options: ['ostensibly', 'loudly', 'happily', 'wrongly'] },
      { prompt: 'Early warning motif for conflict?', answer: 'Foreshadowing', options: ['Foreshadowing', 'Alphabetizing', 'Acronym', 'Allusion only'] },
      { prompt: 'Recurring thematic image?', answer: 'Motif', options: ['Motif', 'Fragment', 'Typo', 'Semicolon'] },
      { prompt: 'Concise for "at this point in time"?', answer: 'now', options: ['now', 'inside current centuries', 'although', 'however'] },
      { prompt: 'Core principle of directed writing?', answer: 'Source facts + persona voice', options: ['Source facts + persona voice', 'Invent superpowers', 'Random poems', 'Copy lines verbatim'] }
    ]
  }
};
