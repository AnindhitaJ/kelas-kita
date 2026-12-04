import type { Lesson } from '../../types/lesson';

export const dailyActivitiesLesson: Lesson = {
  id: 'bing-2-daily-activities',
  slug: 'my-fun-daily-activities',
  title: 'My Fun Daily Activities',
  subtitle: 'Belajar kosakata aktivitas sehari-hari dalam Bahasa Inggris bersama Bubu!',
  subject: 'Bahasa Inggris',
  level: 'SD',
  grade: 2,
  semester: 2,
  phase: 'Fase A',
  topics: ['Morning Routine', 'School Vocabulary', 'Night Routine'],
  estimatedMinutes: 12,
  coverTheme: 'cyan',
  coverIllustration: 'morning-wakeup',
  summary:
    'Good morning, friends! Yuk ikuti kegiatan seru Bubu dari bangun tidur sampai tidur malam sambil belajar 4 kosakata Bahasa Inggris: wake up, brush teeth, go to school, dan sleep!',
  learningObjectives: [
    'Mengenal dan melafalkan kosakata aktivitas harian: wake up, brush teeth, go to school, dan sleep.',
    'Menghubungkan gambar aktivitas sehari-hari dengan kata Bahasa Inggris yang tepat.',
    'Membedakan kegiatan pagi hari (morning) dan malam hari (night).',
    'Berani mengucapkan kalimat sederhana seperti "I wake up" dan "I go to school".',
  ],
  tags: ['Daily Activities', 'Vocabulary', 'English', 'Bahasa Inggris Kelas 2'],
  isFeatured: false,
  scenes: [
    {
      id: 'da-scene-1',
      order: 1,
      type: 'intro',
      title: 'Hello, Friends! Yuk Ikuti Hari Bubu!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Hello, friends! Halo teman-teman! Hari ini kita akan belajar Bahasa Inggris tentang kegiatan sehari-hari (Daily Activities). Ready? Siap!',
      teacherPrompt:
        'Sapa kelas dengan "Good morning, everyone!" dan ajak siswa menjawab serempak "Good morning, Teacher!" sambil melambai.',
      mainContent: {
        heading: 'My Fun Daily Activities!',
        subheading: 'Bahasa Inggris Kelas 2 • Dwibahasa Indonesia–Inggris',
        body: 'Setiap hari dari pagi sampai malam, kita melakukan banyak kegiatan seru. Yuk pelajari nama-namanya dalam Bahasa Inggris!',
        highlightFact: 'Belajar Bahasa Inggris makin gampang kalau sambil diperagakan gerakannya!',
      },
      visualIllustration: 'english-greetings',
    },
    {
      id: 'da-scene-2',
      order: 2,
      type: 'story',
      title: 'Kring! Waktunya Bangun Pagi!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Kringgg! Jam weker berbunyi pukul 6 pagi. Matahari bersinar cerah! Bubu merentangkan tangan dan berkata: "I wake up!" (Aku bangun tidur!).',
      teacherPrompt:
        'Ajak seluruh kelas memperagakan gerakan menggeliat bangun tidur sambil mengucapkan "Wake up!" bersama-sama.',
      mainContent: {
        heading: 'Wake Up = Bangun Tidur',
        body: 'Saat matahari terbit di pagi hari (in the morning), aktivitas pertama kita adalah bangun tidur.',
        bulletPoints: [
          'Wake up (baca: weik ap) = Bangun tidur.',
          'Contoh kalimat: "I wake up in the morning." (Aku bangun di pagi hari).',
        ],
      },
      visualIllustration: 'morning-wakeup',
    },
    {
      id: 'da-scene-3',
      order: 3,
      type: 'content',
      title: 'Segar & Siap Berangkat Sekolah!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Setelah bangun tidur, Bubu menggosok gigi supaya bersih dan wangi (Brush teeth!), lalu memakai tas dan pergi ke sekolah (Go to school!).',
      teacherPrompt:
        'Minta siswa memperagakan gerakan menggosok gigi saat menyebut "Brush teeth!" dan berjalan ceria saat menyebut "Go to school!"',
      mainContent: {
        heading: 'Brush Teeth & Go to School',
        bulletPoints: [
          '🪥 Brush teeth (baca: brasy tith) = Menggosok gigi.',
          '🏫 Go to school (baca: go tu skul) = Pergi ke sekolah.',
          'Contoh: "I brush my teeth, then I go to school!"',
        ],
        highlightFact: 'Jangan lupa sikat gigi 2 kali sehari: pagi setelah sarapan dan malam sebelum tidur!',
      },
      visualIllustration: 'brush-teeth',
    },
    {
      id: 'da-scene-4',
      order: 4,
      type: 'question',
      title: 'Quiz Time: Tebak Artinya!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Time for a quick quiz! Lihat gambar sekolah di samping. Apa Bahasa Inggris dari "Pergi ke sekolah"?',
      teacherPrompt:
        'Bacakan 4 pilihan kata dalam Bahasa Inggris dengan intonasi jelas, lalu minta siswa mengangkat tangan untuk menjawab.',
      mainContent: {
        heading: 'Pilih Kata Bahasa Inggris yang Tepat!',
        subheading: 'Lihat gambarnya baik-baik ya!',
      },
      visualIllustration: 'go-to-school',
      interaction: {
        type: 'multiple-choice',
        prompt: 'What is "Pergi ke sekolah" in English? (Apa Bahasa Inggris dari "Pergi ke sekolah"?)',
        options: [
          { id: 'a', label: 'Wake up', emoji: '⏰' },
          { id: 'b', label: 'Brush teeth', emoji: '🪥' },
          { id: 'c', label: 'Go to school', emoji: '🏫' },
          { id: 'd', label: 'Sleep', emoji: '🌙' },
        ],
        correctOptionId: 'c',
        feedbackCorrect:
          'Awesome! Hebat sekali! "Go to school" artinya pergi ke sekolah!',
        feedbackIncorrect:
          'Oops, not yet! Coba lihat kata yang mengandung "school" (sekolah).',
        hint: 'Kata "sekolah" dalam Bahasa Inggris adalah "school"!',
      },
    },
    {
      id: 'da-scene-5',
      order: 5,
      type: 'content',
      title: 'Good Night! Waktunya Tidur',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Wah, bulan dan bintang sudah muncul di langit malam! Bubu menguap dan berkata: "Good night! Time to sleep!" (Selamat malam! Waktunya tidur!).',
      teacherPrompt:
        'Ajak siswa menempelkan kedua telapak tangan di pipi (pose tidur) sambil berbisik lembut "Good night, sleep!"',
      mainContent: {
        heading: 'Sleep = Tidur',
        body: 'Di malam hari (at night), tubuh kita perlu beristirahat agar besok kembali bersemangat!',
        bulletPoints: [
          '🌙 Sleep (baca: slip) = Tidur.',
          'Contoh kalimat: "I sleep at night." (Aku tidur di malam hari).',
          'Ucapan sebelum tidur: "Good night!" (Selamat malam!).',
        ],
      },
      visualIllustration: 'night-sleep',
    },
    {
      id: 'da-scene-6',
      order: 6,
      type: 'activity',
      title: 'Match It! Cocokkan Gambar & Kata!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Let’s play! Yuk cocokkan kartu aktivitas ini ke waktu yang tepat: Pagi Hari (Morning) atau Malam Hari (Night)!',
      teacherPrompt:
        'Tanyakan satu per satu ke kelas: "Wake up itu Morning atau Night? Sleep itu Morning atau Night?"',
      mainContent: {
        heading: 'Kelompokkan Aktivitas Pagi & Malam',
        subheading: 'Ketuk atau seret setiap kartu Bahasa Inggris ke kotak yang cocok!',
      },
      visualIllustration: 'morning-wakeup',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan kosakata Bahasa Inggris ini ke kelompok Morning (Pagi) atau Night (Malam):',
        zones: [
          { id: 'morning', title: '☀️ Morning (Pagi Hari)', hint: 'Saat matahari terbit' },
          { id: 'night', title: '🌙 Night (Malam Hari)', hint: 'Saat bulan & bintang muncul' },
        ],
        items: [
          { id: 'wakeup', label: '⏰ Wake up (Bangun)', targetZoneId: 'morning' },
          { id: 'school', label: '🏫 Go to school (Ke Sekolah)', targetZoneId: 'morning' },
          { id: 'sleep', label: '😴 Sleep (Tidur Malam)', targetZoneId: 'night' },
          { id: 'goodnight', label: '⭐ Say Good Night', targetZoneId: 'night' },
        ],
        feedbackCorrect:
          'Fantastic! Keren banget! Kamu sudah hafal aktivitas Morning dan Night dalam Bahasa Inggris!',
        feedbackIncorrect:
          'Yuk cek lagi! Wake up & Go to school dilakukan di pagi hari (Morning), sedangkan Sleep dilakukan di malam hari (Night).',
        hint: 'Ingat: Matahari terbit = Morning (Wake up, Go to school). Bulan muncul = Night (Sleep)!',
      },
    },
    {
      id: 'da-scene-7',
      order: 7,
      type: 'recap',
      title: 'Let’s Review! Ulangi 4 Kata Baru!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'You did great! Kamu hebat! Sebelum selesai, yuk kita ucapkan keempat kosakata baru kita dengan suara ceria!',
      teacherPrompt:
        'Pimpin kelas membaca 4 kata berikut secara berirama sambil memperagakan gerakannya!',
      mainContent: {
        heading: '4 Kosakata Daily Activities Hari Ini',
        bulletPoints: [
          '⏰ Wake up — Bangun tidur',
          '🪥 Brush teeth — Menggosok gigi',
          '🏫 Go to school — Pergi ke sekolah',
          '🌙 Sleep — Tidur',
        ],
        highlightFact: 'Coba praktikkan kata-kata ini di rumah bersama ayah dan ibu ya!',
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'da-scene-8',
      order: 8,
      type: 'completion',
      title: 'Good Job! You Are an English Star!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Hooray!! Good job, superstar! Kamu sudah berhasil menyelesaikan petualangan My Fun Daily Activities! See you next time!',
      teacherPrompt:
        'Ajak siswa bertepuk tangan sambil berseru "Good job! We did it!" bersama-sama.',
      mainContent: {
        heading: 'Congratulations! Petualangan Selesai!',
        subheading: 'Kosakata Bahasa Inggris yang sudah kamu kuasai:',
        bulletPoints: [
          'Mengucapkan Wake up, Brush teeth, Go to school, dan Sleep.',
          'Membedakan aktivitas Morning (pagi) dan Night (malam).',
          'Berani berbicara Bahasa Inggris dengan percaya diri!',
        ],
        highlightFact: 'Lencana "English Daily Star" resmi kamu dapatkan!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
