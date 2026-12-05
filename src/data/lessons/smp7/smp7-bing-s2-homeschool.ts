import type { Lesson } from '../../../types/lesson';

export const smp7BingS2HomeSchoolLesson: Lesson = {
  id: 'smp7-bing-s2-homeschool',
  slug: 'smp7-bing-s2-homeschool',
  title: 'Home Sweet Home & My School Activities',
  subtitle: 'Mengenal ruangan rumah & preposisi tempat, membaca jadwal pelajaran & jam, hingga menceritakan ekstrakurikuler!',
  subject: 'Bahasa Inggris',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Rooms in a House & Prepositions', 'Class Schedule & Time', 'Extracurricular Activities'],
  estimatedMinutes: 35,
  coverTheme: 'cyan',
  coverIllustration: 'go-to-school',
  summary:
    'Ayo tur keliling rumah dan sekolah dalam Bahasa Inggris bersama Bubu! Kamu akan belajar kosakata ruangan rumah, There is/There are, preposisi tempat, membaca jam dan jadwal pelajaran, serta menceritakan kegiatan ekstrakurikuler favoritmu.',
  learningObjectives: [
    'Menyebutkan ruangan dan benda-benda di rumah menggunakan "There is / There are" dan preposisi tempat (in, on, under, next to, behind).',
    'Membaca waktu (o’clock, half past, a quarter past/to) dan jadwal pelajaran (days & school subjects) dalam Bahasa Inggris.',
    'Menanyakan dan menjelaskan jadwal kegiatan sekolah serta ekstrakurikuler dengan preposisi waktu (on, at, in) yang tepat.',
    'Menyusun deskripsi singkat tentang ruangan favorit di rumah dan rutinitas ekstrakurikuler di sekolah.',
  ],
  tags: ['Home Sweet Home', 'Prepositions', 'Class Schedule', 'Telling Time', 'Extracurricular', 'Bahasa Inggris SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'hs-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Home Sweet Home (Rooms & Objects)',
      title: 'Welcome to My Home & School!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      speechLang: 'id-ID',
      dialogueText:
        'Halo sobat Kelas 7! Di semester 2 ini, Bubu ajak kamu jalan-jalan ke dua tempat paling akrab dalam hidup kita: Rumah (Home Sweet Home) dan Sekolah (My School Activities) dalam Bahasa Inggris!',
      teacherPrompt:
        'Tanyakan ke siswa: "What is your favorite room at home, and what is your favorite subject at school?"',
      mainContent: {
        heading: 'Home Sweet Home & My School Activities',
        subheading: 'Bahasa Inggris SMP Kelas 7 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Kita akan belajar mendeskripsikan ruangan rumah, posisi benda (prepositions), membaca jam & jadwal pelajaran, sampai menceritakan ekskul seru di sekolah!',
        highlightFact: 'Tip: Dengarkan audio berbahasa Inggris di tiap halaman untuk melatih pelafalan dan intonasimu!',
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'hs-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Home Sweet Home (Rooms & Objects)',
      title: 'Galang’s Cozy House Tour!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      speechLang: 'en-US',
      dialogueText:
        'Welcome to my house! In the living room, there is a big sofa and a television. Next to the dining room, there is a clean kitchen. Upstairs, there are two cozy bedrooms!',
      teacherPrompt:
        'Minta siswa menyebutkan kembali 4 nama ruangan yang disebutkan dalam tur rumah Galang.',
      keyTakeaway:
        'Gunakan "There is" untuk 1 benda (singular) dan "There are" untuk lebih dari 1 benda (plural).',
      mainContent: {
        heading: 'Rooms in a House & There is / There are',
        bulletPoints: [
          '🛋️ Living room (ruang tamu) · 🍽️ Dining room (ruang makan)',
          '🍳 Kitchen (dapur) · 🛏️ Bedroom (kamar tidur) · 🚿 Bathroom (kamar mandi)',
          '1️⃣ There is + singular: "There is a sofa in the living room."',
          '2️⃣ There are + plural: "There are two pillows on the bed."',
        ],
      },
      visualIllustration: 'sd2-animals-home',
    },
    {
      id: 'hs-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Home Sweet Home (Rooms & Objects)',
      title: 'Where Is It? Prepositions of Place!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Want to tell someone exactly where an object is? Use Prepositions of Place! In means inside, on means on top of, under means below, next to means beside, and between means in the middle of two things.',
      teacherPrompt:
        'Peragakan langsung di kelas menggunakan buku dan meja: taruh buku di atas meja ("on"), di dalam tas ("in"), di bawah meja ("under"), dan di samping pensil ("next to").',
      keyTakeaway:
        'Prepositions of place: in (di dalam), on (di atas menempel), under (di bawah), next to/beside (di samping), behind (di belakang), in front of (di depan), between (di antara dua benda).',
      mainContent: {
        heading: 'Preposisi Tempat (Prepositions of Place)',
        bulletPoints: [
          '📦 in (di dalam): "The books are in the backpack."',
          '🪑 on (di atas): "The lamp is on the study desk."',
          '🐱 under (di bawah): "The cat is sleeping under the chair."',
          '🛋️ next to (di samping) · behind (di belakang) · between (di antara).',
        ],
      },
      visualIllustration: 'night-sleep',
    },
    {
      id: 'hs-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Home Sweet Home (Rooms & Objects)',
      title: 'Spot the Right Preposition!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Bubu is looking for the study lamp! It sits right on top of the wooden desk, right beside the alarm clock. Complete the sentence accurately!',
      teacherPrompt:
        'Minta siswa membayangkan posisi lampu terhadap permukaan meja sebelum memilih jawaban.',
      mainContent: {
        heading: 'Prepositions of Place Quiz',
        subheading: 'Pilih preposisi tempat yang tepat!',
      },
      visualIllustration: 'night-sleep',
      interaction: {
        type: 'multiple-choice',
        prompt: '"There is a bright study lamp ___ the desk, right next to the alarm clock."',
        options: [
          { id: 'a', label: 'on', emoji: '💡' },
          { id: 'b', label: 'under', emoji: '⬇️' },
          { id: 'c', label: 'between', emoji: '↔️' },
          { id: 'd', label: 'inside', emoji: '📦' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Great! The lamp sits on top of the desk surface, so "on" is the exact preposition.',
        feedbackIncorrect: 'Ingat: benda yang diletakkan di atas permukaan meja menggunakan preposisi "on"!',
        hint: 'Lampu meja diletakkan di atas permukaan meja = ...',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'hs-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: House Chores & Tidy Rooms',
      title: 'Keeping Our Home Clean & Tidy',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'A cozy home needs teamwork! Let us learn common household chores in English: sweep the floor, mop the floor, wash the dishes, make the bed, and water the plants!',
      teacherPrompt:
        'Tanyakan ke siswa: "Which house chore do you usually do on Sunday morning?"',
      keyTakeaway:
        'Kosakata tugas rumah (chores): make the bed (merapikan kasur), sweep/mop the floor (menyapu/mengepel), wash the dishes (mencuci piring), take out the trash (membuang sampah).',
      mainContent: {
        heading: 'Household Chores Vocabulary',
        bulletPoints: [
          '🛏️ Make the bed (merapikan tempat tidur)',
          '🧹 Sweep the floor (menyapu lantai) · 🧽 Mop the floor (mengepel lantai)',
          '🍽️ Wash the dishes (mencuci piring) · 🪴 Water the plants (menyiram tanaman)',
          '🗑️ Take out the trash (membuang sampah) · 👕 Fold the clothes (melipat pakaian)',
        ],
      },
      visualIllustration: 'morning-wakeup',
    },
    {
      id: 'hs-s6',
      order: 6,
      type: 'activity',
      chapterTitle: 'Babak 2: House Chores & Tidy Rooms',
      title: 'Match the Chores to the Right Room!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Help Bubu organize our Sunday clean-up plan! Drag each household chore to the room where we usually do it.',
      teacherPrompt:
        'Ajak siswa membaca setiap kegiatan dengan pelafalan Bahasa Inggris yang jelas sambil mengelompokkannya.',
      mainContent: {
        heading: 'Home Clean-Up Sorting',
        subheading: 'Seret setiap kegiatan bersih-bersih ke ruangan yang sesuai!',
      },
      visualIllustration: 'sd2-animals-home',
      interaction: {
        type: 'drag-drop',
        prompt: 'Drag each chore into the room where it normally happens:',
        zones: [
          { id: 'bedroom', title: 'Bedroom', hint: 'Where you sleep' },
          { id: 'kitchen', title: 'Kitchen', hint: 'Where food is cooked & dishes washed' },
          { id: 'garden', title: 'Garden / Yard', hint: 'Outdoor area with plants' },
        ],
        items: [
          { id: 'c1', label: 'Make the bed & fold blankets', emoji: '🛏️', targetZoneId: 'bedroom' },
          { id: 'c2', label: 'Wash the dishes & wipe the stove', emoji: '🍽️', targetZoneId: 'kitchen' },
          { id: 'c3', label: 'Water the flowers & trim grass', emoji: '🪴', targetZoneId: 'garden' },
        ],
        feedbackCorrect: 'Awesome teamwork! Every room is now clean, neat, and well-organized.',
        feedbackIncorrect: 'Check again! Beds are in the bedroom, dishes are in the kitchen, and flowers are in the garden.',
        hint: 'Cocokkan benda (bed, dishes, flowers) dengan ruangannya!',
      },
    },
    {
      id: 'hs-s7',
      order: 7,
      type: 'question',
      chapterTitle: 'Babak 2: House Chores & Tidy Rooms',
      title: 'Fill in: There is vs There are!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Look at the noun carefully: "three wooden chairs". Is it singular (one) or plural (more than one)? Complete the sentence!',
      teacherPrompt:
        'Tekankan akhiran "-s" pada "chairs" dan angka "three" sebagai petunjuk bentuk jamak (plural).',
      mainContent: {
        heading: 'There is / There are Practice',
        subheading: 'Lengkapi kalimat deskripsi ruang makan berikut!',
      },
      visualIllustration: 'sd2-animals-home',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'In the dining room, ',
        sentenceAfter: ' three wooden chairs around the table.',
        acceptedAnswers: ['there are'],
        wordBank: ['there are', 'there is', 'it is', 'they is'],
        placeholder: 'type there is / there are...',
        feedbackCorrect: 'Spot on! "Three wooden chairs" is plural (more than one), so we use "there are".',
        feedbackIncorrect: 'Perhatikan jumlahnya: "three wooden chairs" (tiga kursi = jamak/plural), jadi pakai "there are"!',
        hint: 'Lebih dari satu benda (plural) → gunakan "there are"!',
      },
    },
    {
      id: 'hs-s8',
      order: 8,
      type: 'content',
      chapterTitle: 'Babak 2: House Chores & Tidy Rooms',
      title: 'Now Heading to School: Days & Subjects!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Time to grab our backpack and head to school! Let us review the school days and subjects in English: English, Math, Natural Sciences, Social Sciences, Arts, and Physical Education (PE)!',
      teacherPrompt:
        'Minta siswa menyebutkan hari ini dalam Bahasa Inggris dan 2 mata pelajaran yang mereka pelajari hari ini.',
      keyTakeaway:
        'Preposisi waktu: "on" untuk hari (on Monday), "at" untuk jam (at 7:30 a.m.), "in" untuk bagian hari/bulan (in the morning).',
      mainContent: {
        heading: 'School Subjects & Time Prepositions',
        bulletPoints: [
          '📚 Subjects: Math, Natural Sciences (IPA), Social Sciences (IPS), Indonesian, English, Civic Education (PKn), Arts, PE (PJOK).',
          '📅 Use ON for days: "We have English on Monday and Thursday."',
          '⏰ Use AT for exact time: "The flag ceremony starts at seven o’clock."',
        ],
      },
      visualIllustration: 'sd3-school-days',
    },
    {
      id: 'hs-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: House Chores & Tidy Rooms',
      title: 'True or False: Prepositions of Time!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      speechLang: 'en-US',
      dialogueText:
        'Check this sentence about a class schedule: "I have Natural Sciences in Tuesday at 8 o’clock." Is the preposition before "Tuesday" correct?',
      teacherPrompt:
        'Ingatkan aturan emas: ON + Day (on Tuesday), AT + Clock Time (at 8 o’clock).',
      mainContent: {
        heading: 'Schedule Grammar Check',
        subheading: 'Benar atau Salah penggunaan preposisi waktu berikut?',
      },
      visualIllustration: 'sd3-school-days',
      interaction: {
        type: 'true-false',
        statement: 'The sentence "I have Natural Sciences in Tuesday at 8 o’clock." uses the correct preposition before "Tuesday".',
        correctAnswer: false,
        feedbackCorrect: 'Correct! The statement is FALSE. For days of the week, we always use "on" ("on Tuesday"), not "in".',
        feedbackIncorrect: 'Watch out! Before days of the week (Monday, Tuesday, Friday), we must use "on", never "in"!',
        hint: 'Nama hari selalu memakai preposisi "on" atau "in"?',
      },
    },

    // ==================== BABAK 3 (Halaman 10–13) ====================
    {
      id: 'hs-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Telling Time & Reading Class Schedules',
      title: 'How to Tell Time in English!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Let us read the clock like a pro! 07:00 is seven o’clock. 07:30 is half past seven. 07:15 is a quarter past seven. And 07:45 is a quarter to eight!',
      teacherPrompt:
        'Tulis 4 jam di papan tulis (08:00, 08:15, 08:30, 08:45) dan minta siswa membacakannya bersama-sama.',
      keyTakeaway:
        'Telling time: :00 = o’clock · :15 = a quarter past ... · :30 = half past ... · :45 = a quarter to (jam berikutnya).',
      mainContent: {
        heading: 'Cara Membaca Jam (Telling Time)',
        bulletPoints: [
          '🕖 07:00 → Seven o’clock (pukul 7 tepat).',
          '🕢 07:30 → Half past seven (pukul 7 lewat 30 menit).',
          '🕖 07:15 → A quarter past seven (pukul 7 lewat 15 menit).',
          '🕖 07:45 → A quarter to eight (pukul 8 kurang 15 menit).',
        ],
      },
      visualIllustration: 'sd1-clock-chart',
    },
    {
      id: 'hs-s11',
      order: 11,
      type: 'case-study',
      chapterTitle: 'Babak 3: Telling Time & Reading Class Schedules',
      title: 'Reading Monita’s Class Schedule',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      speechLang: 'en-US',
      dialogueText:
        'Look at Monita’s Monday schedule! From 07:00 to 07:45, she has the Flag Ceremony. At a quarter to eight, Math starts. After break time at 09:45, she studies English!',
      teacherPrompt:
        'Tanyakan ke siswa: "What time does Monita have Math? What time is break time?"',
      keyTakeaway:
        'Ungkapan menanyakan jadwal: "What do you have on Monday?" · "What time does English start?" · "It starts at..."',
      mainContent: {
        heading: 'Monita’s Monday Schedule',
        bulletPoints: [
          '🇮🇩 07:00 – 07:45: Flag Ceremony (Upacara Bendera)',
          '📐 07:45 – 09:45: Mathematics',
          '🥪 09:45 – 10:15: Break Time (Istirahat)',
          '📖 10:15 – 11:45: English Class',
        ],
      },
      visualIllustration: 'sd4-time-transport',
    },
    {
      id: 'hs-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Telling Time & Reading Class Schedules',
      title: 'Read the Clock Accurately!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Monita’s English class starts at 10:15 a.m. How do we say 10:15 in British/standard English telling time?',
      teacherPrompt:
        'Ingatkan bahwa "a quarter" berarti seperempat jam (15 menit), dan "past" berarti lewat.',
      mainContent: {
        heading: 'Telling Time Quiz',
        subheading: 'Pilih cara membaca pukul 10:15 yang paling tepat!',
      },
      visualIllustration: 'sd1-clock-chart',
      interaction: {
        type: 'multiple-choice',
        prompt: 'English class starts at 10:15. How do you say 10:15 in English?',
        options: [
          { id: 'a', label: 'A quarter past ten', emoji: '🕙' },
          { id: 'b', label: 'Half past ten', emoji: '🕥' },
          { id: 'c', label: 'A quarter to ten', emoji: '🕤' },
          { id: 'd', label: 'Ten o’clock', emoji: '⏰' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Spot on! 15 minutes past 10 is "a quarter past ten".',
        feedbackIncorrect: 'Ingat: 15 menit = a quarter, lewat = past. Jadi 10:15 adalah "a quarter past ten"!',
        hint: '15 menit = a quarter, lewat = past!',
      },
    },
    {
      id: 'hs-s13',
      order: 13,
      type: 'activity',
      chapterTitle: 'Babak 3: Telling Time & Reading Class Schedules',
      title: 'Match Each Clock to Its Expression!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Let us lock in your clock-reading skills! Drag each digital time to the right English expression.',
      teacherPrompt:
        'Beri siswa waktu 30 detik untuk menyocokkan :00, :30, dan :45.',
      mainContent: {
        heading: 'Clock Expression Matching',
        subheading: 'Pasangkan jam digital dengan penyebutan Bahasa Inggrisnya!',
      },
      visualIllustration: 'sd1-clock-chart',
      interaction: {
        type: 'drag-drop',
        prompt: 'Drag each digital clock time to its matching English phrase:',
        zones: [
          { id: 'z1', title: 'Half past eight', hint: '8 lewat 30 menit' },
          { id: 'z2', title: 'A quarter to nine', hint: '9 kurang 15 menit' },
          { id: 'z3', title: 'Nine o’clock', hint: '9 tepat' },
        ],
        items: [
          { id: 'tm1', label: '08:30', emoji: '🕣', targetZoneId: 'z1' },
          { id: 'tm2', label: '08:45', emoji: '🕘', targetZoneId: 'z2' },
          { id: 'tm3', label: '09:00', emoji: '⏰', targetZoneId: 'z3' },
        ],
        feedbackCorrect: 'Perfect score! You can read any school schedule clock in English now.',
        feedbackIncorrect: 'Remember: 08:30 = half past eight, 08:45 = a quarter to nine (15 minutes before 9), 09:00 = nine o’clock.',
        hint: '08:45 berarti 15 menit lagi menuju jam 9 (a quarter to nine)!',
      },
    },

    // ==================== BABAK 4 (Halaman 14–18) ====================
    {
      id: 'hs-s14',
      order: 14,
      type: 'story',
      chapterTitle: 'Babak 4: Extracurricular Activities & HOTS Challenge',
      title: 'After-School Clubs at SMP Merdeka!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'School is even more fun after class! Galang joins the Basketball Club every Wednesday at 3:30 p.m. in the school yard. Monita joins the English Club in the library, and Andre joins Scout (Pramuka) on Friday afternoon!',
      teacherPrompt:
        'Tanyakan ke siswa: "What extracurricular activity do you join at school? Where and when do you practice?"',
      keyTakeaway:
        'Menceritakan ekskul lengkap mencakup: nama klub (Basketball Club, Scout, Pencak Silat, Choir, Science Club), hari ("on..."), jam ("at..."), dan lokasi ("in/at...").',
      mainContent: {
        heading: 'Popular Extracurricular Activities',
        bulletPoints: [
          '🏕️ Scout (Pramuka) · 🥋 Pencak Silat · 🏀 Basketball Club',
          '🎤 Choir (Paduan Suara) · 🗣️ English Club · 🤖 Robotics / Science Club',
          '💬 Pattern: "I join the Science Club. We practice on Thursday at 3:00 p.m. in the science lab."',
        ],
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'hs-s15',
      order: 15,
      type: 'question',
      chapterTitle: 'Babak 4: Extracurricular Activities & HOTS Challenge',
      title: 'Complete the Extracurricular Announcement!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Look at this school bulletin board announcement for the Choir Club! Fill in the missing preposition before the day.',
      teacherPrompt:
        'Ajak siswa mengecek kata setelah titik-titik ("Saturday") untuk menentukan preposisi yang benar.',
      mainContent: {
        heading: 'Extracurricular Preposition Practice',
        subheading: 'Lengkapi pengumuman latihan Paduan Suara berikut!',
      },
      visualIllustration: 'go-to-school',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'The School Choir practices ',
        sentenceAfter: ' Saturday at 2:00 p.m. in the music room.',
        acceptedAnswers: ['on'],
        wordBank: ['on', 'at', 'in', 'under'],
        placeholder: 'type on / at / in...',
        feedbackCorrect: 'Spot on! Days of the week always use "on" ("on Saturday").',
        feedbackIncorrect: 'Look at the word "Saturday" (a day of the week). Which preposition pairs with days?',
        hint: 'Untuk nama hari (Monday, Saturday, dll.) kita pakai preposisi...',
      },
    },
    {
      id: 'hs-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Extracurricular Activities & HOTS Challenge',
      title: 'Bonus HOTS Challenge: Plan & Describe!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Time for the Bonus HOTS Challenge! Read this timetable clue carefully: English Club is on Tuesday at 15:15 in the library (next to the teachers’ room). Which announcement sentence is 100% accurate in grammar, time, and location?',
      teacherPrompt:
        'Minta siswa memeriksa 3 detail sekaligus: preposisi hari ("on Tuesday"), cara baca 15:15 ("a quarter past three"), dan preposisi tempat ("next to").',
      mainContent: {
        heading: 'Bonus HOTS Challenge ⭐',
        subheading: 'Gabungkan keahlian Prepositions of Place, Telling Time, dan Schedule!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Clue: English Club · Tuesday · 15:15 (3:15 p.m.) · Library (beside the teachers’ room). Which sentence is 100% accurate?',
        options: [
          {
            id: 'a',
            label: 'The English Club meets on Tuesday at a quarter past three in the library, next to the teachers’ room.',
            emoji: '🏆',
          },
          {
            id: 'b',
            label: 'The English Club meets in Tuesday at half past three under the library, next to the teachers’ room.',
            emoji: '❌',
          },
          {
            id: 'c',
            label: 'The English Club meets on Tuesday at a quarter to three in the library, behind the teachers’ room.',
            emoji: '⚠️',
          },
          {
            id: 'd',
            label: 'The English Club meet at Tuesday on a quarter past three on the library.',
            emoji: '📝',
          },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Incredible work! "meets" (singular), "on Tuesday", "at a quarter past three" (3:15), "in the library", and "next to" are all 100% spot on!',
        feedbackIncorrect: 'Check all 4 clues: "on Tuesday" (day), "at a quarter past three" (3:15), "in the library" (room), and "next to" (beside).',
        hint: '3:15 = a quarter past three, hari = on, samping = next to!',
      },
    },
    {
      id: 'hs-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Extracurricular Activities & HOTS Challenge',
      title: 'Rangkuman: Home Sweet Home & School Activities',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      speechLang: 'id-ID',
      dialogueText:
        'Luar biasa! Kamu sudah menguasai kosakata rumah, preposisi tempat, cara membaca jam, jadwal pelajaran, hingga bercerita soal ekstrakurikuler!',
      teacherPrompt:
        'Ajak siswa mengulang cepat perbedaan "There is vs There are" dan "on (day) vs at (time)".',
      keyTakeaway:
        'Home (Rooms + There is/are + Prepositions of Place) & School (Subjects + Telling Time + Prepositions of Time + Extracurriculars).',
      mainContent: {
        heading: 'Peta Ingatan Home & School',
        bulletPoints: [
          '🏠 Rooms & Objects: Gunakan "There is" (tunggal) & "There are" (jamak) + preposisi tempat (in, on, under, next to, between).',
          '🧹 Chores: make the bed, sweep/mop the floor, wash the dishes, water the plants.',
          '⏰ Telling Time: o’clock (:00), a quarter past (:15), half past (:30), a quarter to (:45).',
          '🎒 Schedule & Clubs: Gunakan "on" untuk hari (on Friday) dan "at" untuk jam (at 3:00 p.m.).',
        ],
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'hs-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Extracurricular Activities & HOTS Challenge',
      title: 'Mission Complete: Home & School Explorer!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      speechLang: 'id-ID',
      dialogueText:
        'Congratulations! Kamu menuntaskan seluruh 18 halaman Home Sweet Home & My School Activities bersama Bubu! Sekarang kamu siap mendeskripsikan kamarmu dan jadwal ekskulmu dengan penuh percaya diri!',
      teacherPrompt:
        'Tugas kreatif: siswa menggambar denah kamar impian atau jadwal pelajaran hari favorit lalu menulis 4 kalimat deskripsi dalam Bahasa Inggris.',
      mainContent: {
        heading: 'Selamat! Kamu Menguasai Home & School Activities! 🎉',
        subheading: '18 Halaman • 4 Babak Tuntas • Bahasa Inggris Kelas 7',
        body: 'Kamu telah menyelesaikan seluruh tantangan dari ruangan rumah, preposisi tempat, membaca jam, hingga jadwal ekstrakurikuler sekolah.',
        highlightFact: 'Badge Unlocked: Bilingual Home & School Explorer 🏆',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
