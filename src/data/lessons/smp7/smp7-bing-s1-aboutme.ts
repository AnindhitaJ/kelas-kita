import type { Lesson } from '../../../types/lesson';

export const smp7BingS1AboutMeLesson: Lesson = {
  id: 'smp7-bing-s1-aboutme',
  slug: 'smp7-bing-s1-aboutme',
  title: 'About Me: Introducing Yourself & Hobbies',
  subtitle: 'Perkenalan diri percaya diri, bercerita tentang hobi, serta menguasai Pronouns & Simple Present Tense!',
  subject: 'Bahasa Inggris',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Self Introduction', 'Talking About Hobbies', 'Pronouns & Simple Present'],
  estimatedMinutes: 35,
  coverTheme: 'cyan',
  coverIllustration: 'english-greetings',
  summary:
    'Hari pertama di SMP dan ingin kenalan dalam Bahasa Inggris dengan percaya diri? Yuk belajar bareng Bubu! Kamu akan menguasai ungkapan self-introduction, menceritakan hobi dan frekuensi kegiatan, hingga memakai Pronouns & Simple Present Tense dengan akurat.',
  learningObjectives: [
    'Memperkenalkan diri (name, origin, address, age, school) dan merespons perkenalan teman secara sopan dalam Bahasa Inggris.',
    'Menyebutkan dan menceritakan hobi beserta alat serta frekuensi kegiatannya menggunakan kosakata yang tepat.',
    'Menggunakan Subject Pronouns, Possessive Adjectives, dan Verb "to be" (am/is/are) secara akurat.',
    'Menyusun kalimat Simple Present Tense (Verb 1 / Verb-s/es) untuk mendeskripsikan diri sendiri maupun teman.',
  ],
  tags: ['About Me', 'Self Introduction', 'Hobbies', 'Pronouns', 'Simple Present', 'Bahasa Inggris SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'abt-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Nice to Meet You! (Self Introduction)',
      title: 'Welcome to Junior High School!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      speechLang: 'id-ID',
      dialogueText:
        'Halo sobat Kelas 7! Selamat datang di bab pembuka Bahasa Inggris: About Me! Bersama Bubu, kamu akan berlatih memperkenalkan diri, ngobrol soal hobi, dan menguasai Pronouns serta Simple Present Tense!',
      teacherPrompt:
        'Sapa kelas dalam Bahasa Inggris: "Good morning, everyone! Are you ready to introduce yourself today?" lalu minta siswa menjawab serempak.',
      mainContent: {
        heading: 'About Me: Introducing Yourself & Hobbies',
        subheading: 'Bahasa Inggris SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Di bab ini, kita akan belajar cara berkenalan dengan teman baru, menceritakan hobi favorit, dan menyusun kalimat Bahasa Inggris yang rapi!',
        highlightFact: 'Tip: Klik tombol audio di halaman berbahasa Inggris untuk melatih pelafalan (pronunciation) bersama Bubu!',
      },
      visualIllustration: 'english-greetings',
    },
    {
      id: 'abt-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Nice to Meet You! (Self Introduction)',
      title: 'First Day at SMP Merdeka!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      speechLang: 'en-US',
      dialogueText:
        'Hi, everyone! Let me introduce myself. My name is Galang. I am twelve years old. I am from Kalimantan, and I live on Jalan Pelajar. Nice to meet you!',
      teacherPrompt:
        'Minta dua siswa membaca ulang perkenalan Galang dengan lantang, lalu ganti nama, usia, dan kota asal dengan data mereka sendiri.',
      keyTakeaway:
        'Rumus perkenalan dasar: Greeting + Name + Age + Origin ("I am from...") + Address ("I live in/on...") + Closing ("Nice to meet you!").',
      mainContent: {
        heading: 'Galang Introduces Himself',
        body: 'Perhatikan 5 informasi utama yang disampaikan Galang saat berkenalan:',
        bulletPoints: [
          '👋 Greeting: "Hi, everyone! Let me introduce myself."',
          '🏷️ Name & Age: "My name is Galang. I am twelve years old."',
          '📍 Origin: "I am from Kalimantan." (asal daerah)',
          '🏠 Address: "I live on Jalan Pelajar." (alamat tempat tinggal)',
          '🤝 Closing: "Nice to meet you!" → Dijawab: "Nice to meet you, too!"',
        ],
      },
      visualIllustration: 'sd1-en-greetings',
    },
    {
      id: 'abt-s3',
      order: 3,
      type: 'explanation',
      chapterTitle: 'Babak 1: Nice to Meet You! (Self Introduction)',
      title: 'Asking & Answering Personal Questions',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'When you meet a new friend, you can ask polite questions! Listen carefully: "What is your name?", "Where are you from?", and "Where do you live?"',
      teacherPrompt:
        'Latih dialog berpasangan (pair work): siswa A menanyakan 3 pertanyaan perkenalan, siswa B menjawab, lalu bergantian.',
      keyTakeaway:
        'Gunakan "in" untuk kota/negara (in Bandung), "on" untuk nama jalan (on Jalan Melati), dan "at" untuk alamat lengkap bernomor (at 10 Jalan Melati).',
      mainContent: {
        heading: 'Pertanyaan Populer Saat Berkenalan',
        bulletPoints: [
          '❓ "What is your name?" → "My name is Monita."',
          '❓ "Where are you from?" → "I am from Surabaya."',
          '❓ "Where do you live?" → "I live in Bandung / on Jalan Mawar."',
          '❓ "How old are you?" → "I am thirteen years old."',
        ],
      },
      visualIllustration: 'english-greetings',
    },
    {
      id: 'abt-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Nice to Meet You! (Self Introduction)',
      title: 'Respond Politely to a New Friend!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Andre smiles and says, "Hello! I am Andre. I am from Medan. Nice to meet you!" What is the best and most polite response?',
      teacherPrompt:
        'Tanyakan ke siswa mengapa respon "Nice to meet you, too!" sangat penting dalam percakapan sopan Bahasa Inggris.',
      mainContent: {
        heading: 'Self-Introduction Dialogue Quiz',
        subheading: 'Pilih respons percakapan yang paling tepat dan sopan!',
      },
      visualIllustration: 'sd1-en-greetings',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Andre: "Hi, I am Andre. Nice to meet you!" — What should you reply?',
        options: [
          { id: 'a', label: 'Hi, Andre! Nice to meet you, too.', emoji: '🤝' },
          { id: 'b', label: 'Good night, see you next year!', emoji: '🌙' },
          { id: 'c', label: 'I am twelve years old, thank you.', emoji: '🎂' },
          { id: 'd', label: 'Yes, I like swimming very much.', emoji: '🏊' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Awesome! "Nice to meet you, too." adalah balasan paling ramah dan natural saat berkenalan.',
        feedbackIncorrect: 'Ingat pasangan ungkapan sapaan! Jika teman berkata "Nice to meet you!", kita membalas dengan "Nice to meet you, too!"',
        hint: 'Cari kalimat yang juga memuat "Nice to meet you"!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'abt-s5',
      order: 5,
      type: 'content',
      chapterTitle: 'Babak 2: Talking About Hobbies & Free Time',
      title: 'What Do You Like Doing?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Now let us talk about hobbies! I love reading comics and cycling in the park. Monita loves playing badminton, and Galang enjoys fishing with his father!',
      teacherPrompt:
        'Tanyakan ke 3 siswa secara acak: "What is your hobby?" dan bantu mereka menyebutkannya dalam bentuk Verb-ing (reading, drawing, gaming, cycling).',
      keyTakeaway:
        'Setelah kata "like / love / enjoy", kita sering memakai bentuk Verb-ing (gerund): "I like drawing", "She loves cycling".',
      mainContent: {
        heading: 'Kosakata Hobi Populer (Hobbies)',
        bulletPoints: [
          '📚 Reading books / comics (membaca buku/komik)',
          '🚴 Cycling (bersepeda) · 🎣 Fishing (memancing)',
          '🏸 Playing badminton / mobile games (bermain bulu tangkis / gim)',
          '🎨 Drawing / Painting (menggambar / melukis) · 🍳 Cooking (memasak)',
        ],
      },
      visualIllustration: 'sd3-food-hobbies',
    },
    {
      id: 'abt-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Talking About Hobbies & Free Time',
      title: 'How Often? Frequency & Tools!',
      backgroundTheme: 'space-purple',
      characterExpression: 'curious',
      speechLang: 'en-US',
      dialogueText:
        'To make your hobby story more interesting, tell people HOW OFTEN you do it and WHAT TOOLS you use! For example: "I play badminton twice a week. I use a racket and a shuttlecock."',
      teacherPrompt:
        'Minta siswa menyebutkan 1 hobi beserta 1 alat yang dibutuhkan dalam Bahasa Inggris (misal: drawing → sketchbook & colored pencils).',
      keyTakeaway:
        'Ungkapan frekuensi: every day (setiap hari), once a week (1x seminggu), twice a week (2x seminggu), on weekends (akhir pekan).',
      mainContent: {
        heading: 'Memperkaya Cerita Hobi',
        bulletPoints: [
          '⏱️ Frequency: every afternoon, once a week, twice a week, on Sundays.',
          '🎒 Tools: fishing rod (pancing), bicycle & helmet (sepeda & helm), racket & shuttlecock, paintbrush.',
          '💬 Example: "My hobby is cycling. I ride my bicycle every Sunday morning with my friends."',
        ],
      },
      visualIllustration: 'sd3-food-hobbies',
    },
    {
      id: 'abt-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Talking About Hobbies & Free Time',
      title: 'Match Each Hobby to Its Tool!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Let us play a quick matching game! Drag each hobby tool into the right hobby zone.',
      teacherPrompt:
        'Ajak siswa melafalkan nama alat (fishing rod, racket, helmet, sketchbook) sambil menyocokkannya.',
      mainContent: {
        heading: 'Hobby & Equipment Challenge',
        subheading: 'Pasangkan peralatan dengan hobinya dalam Bahasa Inggris!',
      },
      visualIllustration: 'sd3-food-hobbies',
      interaction: {
        type: 'drag-drop',
        prompt: 'Drag each equipment item to the matching hobby:',
        zones: [
          { id: 'badminton', title: 'Playing Badminton', hint: 'Indoor court sport' },
          { id: 'cycling', title: 'Cycling', hint: 'Two-wheel outdoor activity' },
          { id: 'drawing', title: 'Drawing', hint: 'Visual art hobby' },
        ],
        items: [
          { id: 't1', label: 'Racket & shuttlecock', emoji: '🏸', targetZoneId: 'badminton' },
          { id: 't2', label: 'Bicycle & safety helmet', emoji: '🚴', targetZoneId: 'cycling' },
          { id: 't3', label: 'Sketchbook & colored pencils', emoji: '🎨', targetZoneId: 'drawing' },
        ],
        feedbackCorrect: 'Spot on! Every single tool matches its hobby perfectly.',
        feedbackIncorrect: 'Check again! Racket is for badminton, helmet is for cycling, and sketchbook is for drawing.',
        hint: 'Perhatikan emoji dan nama alat di setiap kartu!',
      },
    },
    {
      id: 'abt-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Talking About Hobbies & Free Time',
      title: 'Complete the Hobby Sentence!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Complete Monita’s sentence about her favorite free-time activity! Remember the Verb-ing form after "love".',
      teacherPrompt:
        'Ingatkan siswa: setelah "like / love / enjoy", kata kerja ditambah akhiran -ing.',
      mainContent: {
        heading: 'Fill in the Blank: Talking About Hobbies',
        subheading: 'Lengkapi kalimat hobi Monita dengan kata yang tepat!',
      },
      visualIllustration: 'story-book',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Monita loves ',
        sentenceAfter: ' mystery novels in the school library every Friday.',
        acceptedAnswers: ['reading'],
        wordBank: ['reading', 'read', 'cooking', 'fishing'],
        placeholder: 'type the Verb-ing...',
        feedbackCorrect: 'Great job! "Monita loves reading mystery novels" menggunakan bentuk Verb-ing (reading) dengan tepat.',
        feedbackIncorrect: 'Perhatikan kata "mystery novels" (novel misteri) dan kata kerja setelah "loves" yang memakai bentuk -ing!',
        hint: 'Aktivitas apa yang kita lakukan dengan novel? Jangan lupa akhiran -ing!',
      },
    },
    {
      id: 'abt-s9',
      order: 9,
      type: 'case-study',
      chapterTitle: 'Babak 2: Talking About Hobbies & Free Time',
      title: 'Introducing Your Best Friend!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Besides introducing yourself, you can also introduce a friend! Listen: "This is my friend, Sinta. She is from Yogyakarta. Her hobby is dancing."',
      teacherPrompt:
        'Soroti perubahan kata ganti saat memperkenalkan teman: "I / My" berubah menjadi "She / Her" atau "He / His".',
      keyTakeaway:
        'Saat memperkenalkan teman: gunakan "This is...", lalu ganti "I/My" menjadi "He/His" (laki-laki) atau "She/Her" (perempuan).',
      mainContent: {
        heading: 'Memperkenalkan Orang Lain (Introducing Others)',
        bulletPoints: [
          '👦 Untuk teman laki-laki: "This is Galang. He is 12 years old. His hobby is fishing."',
          '👧 Untuk teman perempuan: "This is Monita. She is friendly. Her hobby is reading."',
          '👥 Untuk lebih dari satu orang: "These are Galang and Andre. They are my classmates. Their hobby is cycling."',
        ],
      },
      visualIllustration: 'sd1-en-colors-family',
    },

    // ==================== BABAK 3 (Halaman 10–13) ====================
    {
      id: 'abt-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Pronouns & Simple Present Tense',
      title: 'Subject Pronouns vs Possessive Adjectives',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Let us master Pronouns! Subject pronouns do the action (I, You, He, She, They, We), while Possessive Adjectives show ownership before a noun (My, Your, His, Her, Their, Our).',
      teacherPrompt:
        'Tulis pasangan di papan tulis: I → My, He → His, She → Her, They → Their, We → Our. Minta siswa membuat 1 contoh cepat.',
      keyTakeaway:
        'Subject Pronouns (I, You, He, She, It, We, They) di posisi subjek; Possessive Adjectives (My, Your, His, Her, Its, Our, Their) selalu diikuti kata benda.',
      mainContent: {
        heading: 'Tabel Pasangan Pronouns Penting',
        bulletPoints: [
          'I → My ("I am Bubu. My bag is blue.")',
          'You → Your ("You are smart. Your hobby is cool.")',
          'He → His ("He is Andre. His favorite sport is futsal.")',
          'She → Her ("She is Monita. Her hair is long.")',
          'We → Our · They → Their ("They are 7A students. Their class is clean.")',
        ],
      },
      visualIllustration: 'sd1-en-colors-family',
    },
    {
      id: 'abt-s11',
      order: 11,
      type: 'explanation',
      chapterTitle: 'Babak 3: Pronouns & Simple Present Tense',
      title: 'Simple Present Tense: Verb 1 vs Verb-s/es',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      speechLang: 'en-US',
      dialogueText:
        'Here is the golden rule of Simple Present Tense for habits and facts! With I, You, We, They, use base Verb 1 (play, like, live). With He, She, It, add -s or -es (plays, likes, lives)!',
      teacherPrompt:
        'Ajarkan jembatan keledai mudah: "I, You, We, They → NO S! He, She, It → ADD S/ES!" lalu uji secara lisan.',
      keyTakeaway:
        'Simple Present Tense: (I/You/We/They + Verb 1) vs (He/She/It + Verb 1 + s/es). Untuk "to be": I am, You/We/They are, He/She/It is.',
      mainContent: {
        heading: 'Rumus Emas Simple Present Tense',
        bulletPoints: [
          '✅ I / You / We / They + Verb 1: "I live in Solo." · "They play basketball."',
          '✅ He / She / It + Verb-s/es: "He lives in Solo." · "She plays basketball." · "He goes to SMP 1."',
          '❌ Kalimat Negatif: I/You/We/They + don’t + V1 · He/She/It + doesn’t + V1 ("She doesn’t like spicy food.").',
          '🔹 Verb "to be": I am · He/She/It is · You/We/They are.',
        ],
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'abt-s12',
      order: 12,
      type: 'activity',
      chapterTitle: 'Babak 3: Pronouns & Simple Present Tense',
      title: 'Sort the Subjects: Verb 1 or Verb-s/es?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Time to test your Simple Present radar! Drag each subject into the correct verb rule zone.',
      teacherPrompt:
        'Ingatkan siswa bahwa nama satu orang (seperti "Galang") setara dengan "He", sedangkan dua orang ("Galang and Andre") setara dengan "They".',
      mainContent: {
        heading: 'Simple Present Sorting Game',
        subheading: 'Kelompokkan subjek ke aturan Verb 1 atau Verb-s/es!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'drag-drop',
        prompt: 'Drag each subject to the matching Simple Present verb rule:',
        zones: [
          { id: 'v1', title: 'Uses Verb 1 (like / play / live)', hint: 'I, You, We, They, or plural subjects' },
          { id: 'vs', title: 'Uses Verb-s/es (likes / plays / lives)', hint: 'He, She, It, or singular subject' },
        ],
        items: [
          { id: 'p1', label: 'Galang (one boy)', emoji: '👦', targetZoneId: 'vs' },
          { id: 'p2', label: 'My friends and I (We)', emoji: '👥', targetZoneId: 'v1' },
          { id: 'p3', label: 'She', emoji: '👧', targetZoneId: 'vs' },
          { id: 'p4', label: 'They', emoji: '🧑‍🤝‍🧑', targetZoneId: 'v1' },
        ],
        feedbackCorrect: 'Brilliant! Singular subjects (He/She/Galang) take Verb-s/es, while plural subjects (We/They) take base Verb 1.',
        feedbackIncorrect: 'Check again! "Galang" = He (singular → Verb-s), while "My friends and I" = We (plural → Verb 1).',
        hint: 'Satu orang = He/She (pakai -s/es); lebih dari satu orang = We/They (tanpa -s)!',
      },
    },
    {
      id: 'abt-s13',
      order: 13,
      type: 'question',
      chapterTitle: 'Babak 3: Pronouns & Simple Present Tense',
      title: 'True or False: Grammar Check!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      speechLang: 'en-US',
      dialogueText:
        'Look closely at this sentence: "She live in Bandung and her hobby are swimming." Is this sentence grammatically correct?',
      teacherPrompt:
        'Minta siswa menemukan 2 kesalahan tata bahasa pada kalimat tersebut dan memperbaikinya di papan tulis.',
      mainContent: {
        heading: 'Grammar Detective: True or False?',
        subheading: 'Periksa Subject-Verb Agreement pada kalimat berikut!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'true-false',
        statement: 'The sentence "She live in Bandung and her hobby are swimming." is grammatically correct.',
        correctAnswer: false,
        feedbackCorrect: 'Sharp eyes! The statement is FALSE. It should be "She lives in Bandung and her hobby is swimming."',
        feedbackIncorrect: 'Look closely! "She" needs "lives" (with -s), and "her hobby" (singular) needs "is", not "are"!',
        hint: 'Cek kata "live" setelah "She" dan kata "are" setelah "her hobby" (tunggal)!',
      },
    },

    // ==================== BABAK 4 (Halaman 14–18) ====================
    {
      id: 'abt-s14',
      order: 14,
      type: 'case-study',
      chapterTitle: 'Babak 4: Describing Friends & HOTS Challenge',
      title: 'Reading a Student Profile Card',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Read Andre’s student profile card carefully! Notice how he combines self-introduction, physical traits, personality, and hobbies in one smooth paragraph.',
      teacherPrompt:
        'Minta siswa mengidentifikasi 2 kata sifat (adjectives) yang menggambarkan penampilan atau karakter Andre.',
      keyTakeaway:
        'Untuk mendeskripsikan teman: gabungkan nama, ciri fisik (tall, curly hair, wears glasses), sifat (friendly, cheerful), dan hobi.',
      mainContent: {
        heading: 'Profile Card: Andre Pratama',
        body: '"Hello! My name is Andre. I am a seventh-grade student at SMP Merdeka. I am tall and I have short wavy hair. People say I am friendly and cheerful. In my free time, I love playing futsal with my brother every Saturday."',
        bulletPoints: [
          '👀 Appearance (fisik): tall, short wavy hair.',
          '😊 Personality (sifat): friendly, cheerful.',
          '⚽ Hobby & Routine: playing futsal every Saturday.',
        ],
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'abt-s15',
      order: 15,
      type: 'question',
      chapterTitle: 'Babak 4: Describing Friends & HOTS Challenge',
      title: 'Choose the Best Possessive Adjective!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Let us practice using the right pronoun and verb in a friend’s description!',
      teacherPrompt:
        'Tanyakan ke siswa: siapa yang dibicarakan di kalimat ini (Nadia = She), sehingga possessive adjective-nya apa?',
      mainContent: {
        heading: 'Pronoun & Verb Accuracy Quiz',
        subheading: 'Pilih pasangan kata yang paling tepat untuk melengkapi paragraf!',
      },
      visualIllustration: 'english-greetings',
      interaction: {
        type: 'multiple-choice',
        prompt: '"This is my classmate, Nadia. ___ is very kind, and ___ favorite hobby is baking cupcakes."',
        options: [
          { id: 'a', label: 'She / her', emoji: '🧁' },
          { id: 'b', label: 'Her / she', emoji: '🔄' },
          { id: 'c', label: 'He / his', emoji: '👦' },
          { id: 'd', label: 'They / their', emoji: '👥' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Spot on! "She" is the subject pronoun ("She is very kind"), and "her" is the possessive adjective ("her favorite hobby").',
        feedbackIncorrect: 'Ingat posisinya: sebelum kata kerja "is" pakai Subject Pronoun (She), sebelum kata benda "favorite hobby" pakai Possessive Adjective (her).',
        hint: 'Nadia adalah perempuan: Subject = She, Kepemilikan = her!',
      },
    },
    {
      id: 'abt-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Describing Friends & HOTS Challenge',
      title: 'Bonus HOTS Challenge: Spot the Best Profile!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Here is your Bonus HOTS Challenge! Four students wrote short paragraphs to introduce their best friend for the English Club wall magazine. Only ONE paragraph has 100% accurate pronouns, prepositions, and Simple Present verbs!',
      teacherPrompt:
        'Ajak siswa memeriksa setiap opsi layaknya editor Bahasa Inggris: cek "from/in", "He/His", dan "Verb-s/es".',
      mainContent: {
        heading: 'Bonus HOTS Challenge ⭐',
        subheading: 'Analisis tata bahasa lengkap (Pronouns + Preposition + Simple Present)!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Which paragraph introduces a friend with 100% correct grammar (pronouns, to be, and Simple Present Tense)?',
        options: [
          {
            id: 'a',
            label: 'This is my friend, Raka. He is from Semarang and lives on Jalan Pemuda. His hobby is cycling, and he rides his bike every Sunday.',
            emoji: '🏆',
          },
          {
            id: 'b',
            label: 'This is my friend, Raka. His is from Semarang and live on Jalan Pemuda. He hobby are cycling every Sunday.',
            emoji: '❌',
          },
          {
            id: 'c',
            label: 'This is my friend, Raka. She is from Semarang and lives in Jalan Pemuda. His hobbies is cycling and ride his bike.',
            emoji: '⚠️',
          },
          {
            id: 'd',
            label: 'This are my friend, Raka. He am from Semarang and riding his bike every Sunday.',
            emoji: '📝',
          },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Outstanding! Option A gets everything right: "He is", "lives" (Verb-s), "on Jalan Pemuda", "His hobby is", and "he rides" (Verb-s)!',
        feedbackIncorrect: 'Check carefully: "He" pairs with "is", "lives", and "rides"; "His" goes before "hobby"; and street names use "on".',
        hint: 'Cari paragraf yang memakai "He is", "lives", "His hobby is", dan "he rides"!',
      },
    },
    {
      id: 'abt-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Describing Friends & HOTS Challenge',
      title: 'Rangkuman Bab: About Me',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      speechLang: 'id-ID',
      dialogueText:
        'Hebat banget! Kamu sudah lancar memperkenalkan diri, bercerita tentang hobi, dan menguasai rumus dasar Pronouns serta Simple Present Tense!',
      teacherPrompt:
        'Ajak 1–2 siswa maju ke depan untuk mempraktikkan perkenalan diri 4 kalimat secara spontan tanpa teks.',
      keyTakeaway:
        'About Me = Self-Introduction + Hobbies (Verb-ing & Frequency) + Pronouns (I/My, He/His, She/Her) + Simple Present (V1 vs V-s/es).',
      mainContent: {
        heading: 'Peta Ingatan About Me',
        bulletPoints: [
          '👋 Self Introduction: Name, age, origin ("from"), address ("in/on/at"), and polite closing ("Nice to meet you!").',
          '🎨 Hobbies: Gunakan "like/love/enjoy + Verb-ing" beserta alat dan frekuensi kegiatannya.',
          '👤 Pronouns: Bedakan Subject Pronouns (I, He, She, They) vs Possessive Adjectives (My, His, Her, Their).',
          '⚙️ Simple Present: I/You/We/They + Verb 1 · He/She/It + Verb-s/es.',
        ],
      },
      visualIllustration: 'english-greetings',
    },
    {
      id: 'abt-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Describing Friends & HOTS Challenge',
      title: 'Mission Complete: Friendly English Speaker!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      speechLang: 'id-ID',
      dialogueText:
        'Congratulations! Kamu resmi menyelesaikan seluruh 18 halaman About Me bersama Bubu! Jangan malu mempraktikkan perkenalan dirimu bersama teman sebangku hari ini, ya!',
      teacherPrompt:
        'Tugas mini: siswa membuat kartu profil "All About Me" (5 kalimat Bahasa Inggris lengkap dengan nama, asal, hobi, dan frekuensi).',
      mainContent: {
        heading: 'Selamat! Kamu Menguasai Bab About Me! 🎉',
        subheading: '18 Halaman • 4 Babak Tuntas • Bahasa Inggris Kelas 7',
        body: 'Kamu telah menyelesaikan seluruh tantangan dari self-introduction, kosakata hobi, pronouns, hingga Simple Present Tense.',
        highlightFact: 'Badge Unlocked: Confident English Introducer 🏆',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
