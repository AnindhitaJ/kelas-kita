import type { Lesson } from '../../../types/lesson';

export const sd2InggrisS2DailyLesson: Lesson = {
  id: 'sd2-inggris-s2-daily',
  slug: 'my-fun-daily-activities-sd2',
  title: 'My Fun Daily Activities',
  subtitle: 'Belajar aktivitas pagi, siang, sore, dan malam dalam Bahasa Inggris dwibahasa bersama Bubu!',
  subject: 'Bahasa Inggris',
  level: 'SD',
  grade: 2,
  semester: 2,
  phase: 'Fase A',
  topics: ['Morning Routine', 'Afternoon & Time of Day', 'Simple Sentences & Bedtime'],
  estimatedMinutes: 30,
  coverTheme: 'cyan',
  coverIllustration: 'morning-wakeup',
  summary:
    'Good morning, friends! Ayo ikuti kegiatan seru Bubu dari bangun pagi (wake up), berangkat sekolah (go to school), sampai tidur malam (go to sleep) dalam 18 scene dwibahasa Indonesia–Inggris!',
  learningObjectives: [
    'Mengenal kosakata aktivitas pagi: wake up, brush teeth, take a bath, have breakfast.',
    'Mengenal aktivitas siang & sore serta keterangan waktu: in the morning, in the afternoon, at night.',
    'Menyusun kalimat sederhana dengan pola "I [activity] every morning".',
    'Mengenal rutinitas malam: have dinner, wash face, go to sleep.',
  ],
  tags: ['Daily Activities', 'Vocabulary', 'Time of Day', 'Bahasa Inggris SD Kelas 2'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'sd2-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Morning Routine (Pagi Hari)',
      title: 'Good Morning! Yuk Ikuti Pagi Bubu!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      speechLang: 'id-ID',
      dialogueText:
        'Halo teman-teman Kelas 2! Good morning! Hari ini kita belajar Bahasa Inggris tentang kegiatan kita dari pagi sampai malam!',
      teacherPrompt:
        'Sapa kelas dengan "Good morning, kids!" dan ajak mereka menjawab serempak "Good morning!"',
      mainContent: {
        heading: 'My Fun Daily Activities!',
        subheading: 'Bahasa Inggris Kelas 2 SD • 18 Halaman Dwibahasa',
        body: 'Yuk kenali nama-nama kegiatan sehari-hari dalam Bahasa Inggris sambil memperagakan gerakannya!',
      },
      visualIllustration: 'english-greetings',
    },
    {
      id: 'sd2-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Morning Routine (Pagi Hari)',
      title: 'Kring! Wake Up & Brush Teeth!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Ring! It is six o’clock! I wake up, then I brush my teeth so they are clean and shiny!',
      teacherPrompt:
        'Ajak siswa memperagakan gerakan menggeliat ("Wake up!") dan menggosok gigi ("Brush teeth!").',
      mainContent: {
        heading: 'Wake Up & Brush Teeth',
        bulletPoints: [
          '⏰ Wake up = Bangun tidur.',
          '🪥 Brush teeth = Menggosok gigi.',
        ],
      },
      visualIllustration: 'morning-wakeup',
    },
    {
      id: 'sd2-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Morning Routine (Pagi Hari)',
      title: 'Take a Bath & Have Breakfast!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Next, I take a bath with fresh water, and then I have breakfast with my family!',
      teacherPrompt:
        'Ucapkan bersama kelas: "Take a bath = Mandi! Have breakfast = Sarapan!"',
      keyTakeaway:
        '4 Kegiatan Pagi: Wake up (bangun) · Brush teeth (sikat gigi) · Take a bath (mandi) · Have breakfast (sarapan).',
      mainContent: {
        heading: 'Mandi & Sarapan Pagi',
        bulletPoints: [
          '🚿 Take a bath = Mandi.',
          '🍳 Have breakfast = Sarapan pagi.',
        ],
      },
      visualIllustration: 'brush-teeth',
    },
    {
      id: 'sd2-s4',
      order: 4,
      type: 'activity',
      chapterTitle: 'Babak 1: Morning Routine (Pagi Hari)',
      title: 'Match It! Cocokkan Aktivitas Pagi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'curious',
      speechLang: 'id-ID',
      dialogueText:
        'Yuk main cocokkan! Pasangkan kata Bahasa Inggris berikut ke kotak Bangun/Mandi atau Sikat Gigi/Sarapan!',
      teacherPrompt:
        'Bacakan tiap kartu dan minta siswa menyebut artinya dalam Bahasa Indonesia.',
      mainContent: {
        heading: 'Cocokkan Kosakata Pagi Hari',
        subheading: 'Ketuk atau seret ke kotak yang cocok!',
      },
      visualIllustration: 'morning-wakeup',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 4 kosakata pagi ke kelompok Kamar Mandi atau Kamar Tidur & Meja Makan:',
        zones: [
          { id: 'kamar-mandi', title: '🚿 Di Kamar Mandi', hint: 'Mandi & sikat gigi' },
          { id: 'kamar-makan', title: '🍳 Kamar Tidur & Meja Makan', hint: 'Bangun & sarapan' },
        ],
        items: [
          { id: 'wake', label: 'Wake up (Bangun)', emoji: '⏰', targetZoneId: 'kamar-makan' },
          { id: 'brush', label: 'Brush teeth (Sikat gigi)', emoji: '🪥', targetZoneId: 'kamar-mandi' },
          { id: 'bath', label: 'Take a bath (Mandi)', emoji: '🚿', targetZoneId: 'kamar-mandi' },
          { id: 'bfast', label: 'Have breakfast (Sarapan)', emoji: '🍳', targetZoneId: 'kamar-makan' },
        ],
        feedbackCorrect: 'Awesome! Kamu sudah hafal 4 kegiatan pagi dalam Bahasa Inggris!',
        feedbackIncorrect: 'Cek lagi ya: Brush teeth & Take a bath di kamar mandi; Wake up & Have breakfast di kamar/meja makan!',
        hint: 'Brush teeth & Take a bath → Kamar Mandi; Wake up & Have breakfast → Kamar Tidur & Meja Makan!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'sd2-s5',
      order: 5,
      type: 'content',
      chapterTitle: 'Babak 2: Siang, Sore & Waktu (Time of Day)',
      title: 'Go to School & Study!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Now I put on my backpack! I go to school and study happily with my friends!',
      teacherPrompt:
        'Ajak siswa melambai sambil berkata "I go to school!"',
      mainContent: {
        heading: 'Kegiatan di Sekolah',
        bulletPoints: [
          '🏫 Go to school = Pergi ke sekolah.',
          '📖 Study = Belajar.',
        ],
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'sd2-s6',
      order: 6,
      type: 'content',
      chapterTitle: 'Babak 2: Siang, Sore & Waktu (Time of Day)',
      title: 'Play Football & Read a Book!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'In the afternoon, I play football at the field and read a fun storybook at home!',
      teacherPrompt:
        'Tanyakan ke siswa: "Siapa yang suka play football? Siapa yang suka read a book?"',
      mainContent: {
        heading: 'Kegiatan Sore Hari',
        bulletPoints: [
          '⚽ Play football = Bermain sepak bola.',
          '📚 Read a book = Membaca buku.',
        ],
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'sd2-s7',
      order: 7,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Siang, Sore & Waktu (Time of Day)',
      title: 'Menyebutkan Waktu: Morning, Afternoon, Night!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      speechLang: 'id-ID',
      dialogueText:
        'Yuk kenali 3 kata waktu dalam Bahasa Inggris! Perhatikan kata depannya: IN the morning, IN the afternoon, tapi AT night!',
      teacherPrompt:
        'Ulangi berirama bersama kelas: "In the morning (pagi), In the afternoon (siang/sore), At night (malam)!"',
      keyTakeaway:
        '☀️ In the morning (pagi) · 🌤️ In the afternoon (siang/sore) · 🌙 At night (malam).',
      mainContent: {
        heading: '3 Keterangan Waktu Penting',
        bulletPoints: [
          '☀️ In the morning = di pagi hari.',
          '🌤️ In the afternoon = di siang/sore hari.',
          '🌙 At night = di malam hari.',
        ],
      },
      visualIllustration: 'english-greetings',
    },
    {
      id: 'sd2-s8',
      order: 8,
      type: 'explanation',
      chapterTitle: 'Babak 2: Siang, Sore & Waktu (Time of Day)',
      title: 'Cocokkan Waktu & Kegiatannya',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'We have breakfast in the morning, play football in the afternoon, and sleep at night!',
      teacherPrompt:
        'Minta siswa menyebutkan 1 aktivitas yang dilakukan "in the morning".',
      mainContent: {
        heading: 'Contoh Pasangan Waktu',
        bulletPoints: [
          'Have breakfast → in the morning.',
          'Play football → in the afternoon.',
          'Sleep → at night.',
        ],
      },
      visualIllustration: 'morning-wakeup',
    },
    {
      id: 'sd2-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Siang, Sore & Waktu (Time of Day)',
      title: 'True or False: Cocokkah Waktunya?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      speechLang: 'id-ID',
      dialogueText:
        'Coba cek kalimat ini! Apakah kita biasanya sarapan pagi (have breakfast) di malam hari (at night)? Benar atau Salah?',
      teacherPrompt:
        'Minta siswa menjawab tegas BENAR atau SALAH!',
      mainContent: {
        heading: 'Cek Kecocokan Aktivitas & Waktu',
        subheading: 'Pilih BENAR atau SALAH ya!',
      },
      visualIllustration: 'morning-wakeup',
      interaction: {
        type: 'true-false',
        statement: 'We usually have breakfast (sarapan pagi) at night.',
        correctAnswer: false,
        feedbackCorrect: 'Pintar! Have breakfast (sarapan) dilakukan di pagi hari (in the morning), bukan at night!',
        feedbackIncorrect: 'Eits, breakfast artinya sarapan pagi! Jadi dilakukan in the morning, bukan at night ya!',
        hint: 'Breakfast = sarapan pagi (in the morning), bukan malam hari (at night)!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'sd2-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Menyusun Kalimat Harian',
      title: 'Pola Kalimat: "I [activity] every morning"',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      speechLang: 'id-ID',
      dialogueText:
        'Masuk Babak 3! Gampang banget bikin kalimat Bahasa Inggris tentang dirimu: mulai dengan "I" (Aku), lalu kegiatannya!',
      teacherPrompt:
        'Ajak siswa mengucapkan bersama: "I wake up every morning! I brush my teeth every morning!"',
      keyTakeaway: 'Pola Kalimat Mudah: I + [Aktivitas] + every morning. Contoh: "I go to school every morning."',
      mainContent: {
        heading: 'Cara Membuat Kalimat Sederhana',
        bulletPoints: [
          'I wake up every morning. (Aku bangun setiap pagi.)',
          'I take a bath every morning. (Aku mandi setiap pagi.)',
          'I go to school every morning. (Aku pergi ke sekolah setiap pagi.)',
        ],
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'sd2-s11',
      order: 11,
      type: 'story',
      chapterTitle: 'Babak 3: Menyusun Kalimat Harian',
      title: 'Jadwal Pagi Bubu',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'I wake up at six. I brush my teeth and take a bath. Then I have breakfast and go to school!',
      teacherPrompt:
        'Minta 2 siswa membacakan 1 kalimat jadwal pagi Bubu dengan lantang!',
      mainContent: {
        heading: 'My Morning Story',
        body: 'Dengan pola "I + aktivitas", kamu sudah bisa bercerita tentang harimu dalam Bahasa Inggris!',
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'sd2-s12',
      order: 12,
      type: 'activity',
      chapterTitle: 'Babak 3: Menyusun Kalimat Harian',
      title: 'Lengkapi Kalimat Harian Bubu!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Help Bubu complete this sentence! Choose the right morning activity!',
      teacherPrompt:
        'Bacakan kalimat rumpang bersama kelas lalu pilih kata yang tepat.',
      mainContent: {
        heading: 'Lengkapi Kalimat Bahasa Inggris',
        subheading: 'Pilih kegiatan yang dilakukan setelah sarapan pagi!',
      },
      visualIllustration: 'go-to-school',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'After breakfast, I ',
        sentenceAfter: ' every morning with my backpack.',
        acceptedAnswers: ['go to school'],
        wordBank: ['go to school', 'go to sleep', 'have dinner', 'dream'],
        placeholder: 'Pilih kata...',
        feedbackCorrect: 'Great job! "I go to school every morning with my backpack!"',
        feedbackIncorrect: 'Lihat petunjuknya: memakai tas ransel (backpack) di pagi hari → pergi ke sekolah!',
        hint: 'Pakai tas ransel di pagi hari = go to school!',
      },
    },
    {
      id: 'sd2-s13',
      order: 13,
      type: 'content',
      chapterTitle: 'Babak 3: Menyusun Kalimat Harian',
      title: 'Kata "Every Day" = Setiap Hari',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'I read a book every day! I study every day! Reading makes us smart and happy!',
      teacherPrompt:
        'Ajak siswa mengulang kalimat "I read a book every day!" bersama-sama.',
      mainContent: {
        heading: 'Every Day = Setiap Hari',
        bulletPoints: [
          'I study every day. (Aku belajar setiap hari.)',
          'I read a book every day. (Aku membaca buku setiap hari.)',
        ],
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'sd2-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Menyusun Kalimat Harian',
      title: 'Quiz: Arti "Read a Book"',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      speechLang: 'id-ID',
      dialogueText:
        'Coba tebak! Apa arti kalimat "I read a book in the afternoon"?',
      teacherPrompt:
        'Minta siswa memilih jawaban yang tepat.',
      mainContent: {
        heading: 'Tebak Arti Kalimat!',
        subheading: 'Read a book + in the afternoon!',
      },
      visualIllustration: 'story-book',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Arti kalimat "I read a book in the afternoon" adalah...',
        options: [
          { id: 'a', label: 'Aku membaca buku di sore hari', emoji: '📚' },
          { id: 'b', label: 'Aku tidur di pagi hari', emoji: '😴' },
          { id: 'c', label: 'Aku bermain bola di malam hari', emoji: '⚽' },
          { id: 'd', label: 'Aku sarapan di sekolah', emoji: '🍳' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Fantastic! Read a book = membaca buku, in the afternoon = di sore hari!',
        feedbackIncorrect: 'Ingat: book = buku, read = membaca, afternoon = siang/sore!',
        hint: 'Read a book = membaca buku!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'sd2-s15',
      order: 15,
      type: 'content',
      chapterTitle: 'Babak 4: Bedtime Routine (Malam Hari)',
      title: 'Have Dinner, Wash Face & Go to Sleep!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'At night, I have dinner with my family, wash my face, and go to sleep. Good night!',
      teacherPrompt:
        'Ajak siswa memperagakan cuci muka ("Wash face!") dan tidur ("Go to sleep!").',
      keyTakeaway:
        '3 Kegiatan Malam: Have dinner (makan malam) · Wash face (cuci muka) · Go to sleep (tidur).',
      mainContent: {
        heading: 'Rutinitas Sebelum Tidur',
        bulletPoints: [
          '🍽️ Have dinner = Makan malam.',
          '🫧 Wash face = Cuci muka.',
          '🌙 Go to sleep = Pergi tidur.',
        ],
      },
      visualIllustration: 'night-sleep',
    },
    {
      id: 'sd2-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Bedtime Routine (Malam Hari)',
      title: 'Bonus Quiz (+15 XP): Rutinitas Malam!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Bonus time! What do you say in English for "Makan malam"?',
      teacherPrompt:
        'Bantu siswa membedakan have breakfast (sarapan) dan have dinner (makan malam)!',
      mainContent: {
        heading: 'Bonus Quiz (+15 XP!)',
        subheading: 'Pilih Bahasa Inggris dari "Makan malam"!',
      },
      visualIllustration: 'night-sleep',
      interaction: {
        type: 'multiple-choice',
        prompt: 'What is "Makan malam" in English?',
        options: [
          { id: 'a', label: 'Have dinner', emoji: '🍽️' },
          { id: 'b', label: 'Have breakfast', emoji: '🍳' },
          { id: 'c', label: 'Wake up', emoji: '⏰' },
          { id: 'd', label: 'Play football', emoji: '⚽' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Superstar! "Have dinner" artinya makan malam!',
        feedbackIncorrect: 'Breakfast itu sarapan pagi; kalau makan malam adalah "Have dinner"!',
        hint: 'Makan malam = Have dinner!',
        isBonus: true,
      },
    },
    {
      id: 'sd2-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Bedtime Routine (Malam Hari)',
      title: 'Let’s Review! Semua Kosakata Hari Ini!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      speechLang: 'id-ID',
      dialogueText:
        'Wah, banyak sekali kata Bahasa Inggris baru yang sudah kamu hafal hari ini! Yuk ulangi bersama Bubu!',
      teacherPrompt:
        'Pimpin kelas membaca cepat 3 kelompok kosakata pagi, siang, dan malam!',
      mainContent: {
        heading: 'Ringkasan Daily Activities',
        bulletPoints: [
          'Morning: wake up, brush teeth, take a bath, have breakfast.',
          'Afternoon: go to school, study, play football, read a book.',
          'Night: have dinner, wash face, go to sleep.',
        ],
      },
      visualIllustration: 'english-greetings',
    },
    {
      id: 'sd2-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Bedtime Routine (Malam Hari)',
      title: 'Good Job! English Star Kelas 2!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      speechLang: 'en-US',
      dialogueText:
        'Hooray! Good job, superstar! You finished all 18 scenes of My Fun Daily Activities! See you next time!',
      teacherPrompt:
        'Ajak seluruh kelas berseru "Good job! We did it!"',
      mainContent: {
        heading: 'Congratulations! Misi Selesai!',
        subheading: 'Kamu berhasil menguasai:',
        bulletPoints: [
          'Kosakata pagi, siang/sore, dan malam hari.',
          'Keterangan waktu: in the morning, in the afternoon, at night.',
          'Menyusun kalimat "I [activity] every morning".',
        ],
        highlightFact: 'Lencana "English Daily Star Kelas 2" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
