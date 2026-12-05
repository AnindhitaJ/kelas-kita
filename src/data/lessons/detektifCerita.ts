import type { Lesson } from '../../types/lesson';

export const detektifCeritaLesson: Lesson = {
  id: 'bindo-3-detektif-cerita',
  slug: 'detektif-cerita-seru',
  title: 'Detektif Cerita Seru',
  subtitle: 'Mengenal tokoh, latar tempat, dan pesan moral dalam dongeng fabel singkat!',
  subject: 'Bahasa Indonesia',
  level: 'SD',
  grade: 3,
  semester: 1,
  phase: 'Fase B',
  topics: ['Tokoh & Watak', 'Latar Tempat & Waktu', 'Amanat Fabel'],
  estimatedMinutes: 12,
  coverTheme: 'coral',
  coverIllustration: 'detective-kiki',
  summary:
    'Pasang kaca pembesarmu! Bersama Detektif Bubu, kita akan membaca dongeng fabel Kancil dan Kura-kura lalu menemukan siapa tokohnya, di mana latarnya, dan apa pesan moralnya.',
  learningObjectives: [
    'Mengidentifikasi tokoh dan watak dalam sebuah dongeng fabel singkat.',
    'Menentukan latar tempat dan waktu terjadinya peristiwa dalam cerita.',
    'Menemukan pesan moral (amanat) yang dapat diteladani dari cerita.',
    'Menjawab pertanyaan pemahaman bacaan secara tepat.',
  ],
  tags: ['Fabel', 'Tokoh', 'Latar', 'Amanat', 'Bahasa Indonesia Kelas 3'],
  isFeatured: true,
  scenes: [
    {
      id: 'dc-scene-1',
      order: 1,
      type: 'intro',
      title: 'Selamat Datang, Detektif Cerita!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Halo detektif cilik! Bubu punya kaca pembesar ajaib untuk menyelidiki isi sebuah dongeng. Siap memecahkan misteri cerita?',
      teacherPrompt:
        'Tanyakan ke siswa: "Siapa yang suka mendengar dongeng binatang sebelum tidur? Dongeng apa favorit kalian?"',
      mainContent: {
        heading: 'Misi Detektif Cerita Seru',
        subheading: 'Bahasa Indonesia Kelas 3 • 8 Halaman Petualangan',
        body: 'Setiap dongeng menyimpan tiga petunjuk rahasia: siapa yang berperan, di mana kejadiannya, dan kebaikan apa yang bisa kita tiru!',
        highlightFact:
          'Dongeng yang tokohnya adalah binatang yang bisa berbicara disebut Fabel!',
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'dc-scene-2',
      order: 2,
      type: 'story',
      title: 'Dongeng: Lomba Lari di Hutan Hijau',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Dengarkan baik-baik ya! Di suatu pagi cerah di Hutan Hijau, Kancil yang sombong menantang Kura-kura berlomba lari!',
      teacherPrompt:
        'Bacakan cerita dengan ekspresi suara berbeda untuk Kancil (sombong) dan Kura-kura (tenang dan sabar).',
      mainContent: {
        heading: 'Kancil dan Kura-kura di Hutan Hijau',
        body: 'Kancil berlari sangat cepat hingga jauh di depan. Merasa pasti menang, ia tertidur di bawah pohon rindang. Sementara itu, Kura-kura terus melangkah pelan tapi tak pernah menyerah. Akhirnya, Kura-kura mencapai garis finis lebih dulu!',
        highlightFact: 'Perhatikan siapa pelakunya, di mana tempatnya, dan bagaimana sikap mereka!',
      },
      visualIllustration: 'fable-forest',
    },
    {
      id: 'dc-scene-3',
      order: 3,
      type: 'content',
      title: 'Tiga Petunjuk Utama Detektif Cerita',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Aha! Dengan kaca pembesar, kita bisa melihat 3 unsur penting dalam setiap cerita. Yuk kita kenali satu per satu!',
      teacherPrompt:
        'Ajak siswa menyebutkan ketiga unsur dengan jari tangan: 1. Tokoh, 2. Latar, 3. Amanat.',
      mainContent: {
        heading: '3 Unsur Penting dalam Dongeng',
        bulletPoints: [
          'Tokoh → Pelaku atau karakter dalam cerita (contoh: Kancil dan Kura-kura).',
          'Latar → Tempat dan waktu cerita berlangsung (contoh: di Hutan Hijau pada pagi cerah).',
          'Amanat (Pesan Moral) → Pelajaran baik yang ingin disampaikan penulis kepada pembaca.',
        ],
      },
      visualIllustration: 'story-elements',
    },
    {
      id: 'dc-scene-4',
      order: 4,
      type: 'question',
      title: 'Cek Petunjuk: Benar atau Salah?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Waktunya uji ketelitian detektif! Baca pernyataan ini baik-baik, apakah BENAR atau SALAH?',
      teacherPrompt:
        'Minta siswa mengacungkan jempol ke atas jika BENAR, atau menyilangkan tangan jika SALAH!',
      mainContent: {
        heading: 'Kuis Detektif Benar / Salah',
        subheading: 'Tentukan apakah pernyataan berikut sesuai dengan dongeng tadi!',
      },
      visualIllustration: 'fable-forest',
      interaction: {
        type: 'true-false',
        statement:
          'Latar tempat dalam dongeng Kancil dan Kura-kura tadi adalah di Hutan Hijau.',
        correctAnswer: true,
        feedbackCorrect:
          'Benar sekali! Latar tempat cerita adalah di Hutan Hijau pada pagi hari yang cerah.',
        feedbackIncorrect:
          'Coba ingat lagi awal dongengnya! Di mana Kancil menantang Kura-kura berlomba lari?',
        hint: 'Ingat judul dongengnya: "Lomba Lari di Hutan Hijau"!',
      },
    },
    {
      id: 'dc-scene-5',
      order: 5,
      type: 'content',
      title: 'Menggali Pesan Moral (Amanat)',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Bagian paling indah dari dongeng adalah pesan baiknya! Mengapa Kura-kura yang lambat bisa mengalahkan Kancil yang cepat?',
      teacherPrompt:
        'Diskusikan bersama kelas: "Sifat mana yang patut kita tiru, sifat Kancil atau sifat Kura-kura? Mengapa?"',
      mainContent: {
        heading: 'Belajar dari Sikap Tokoh',
        body: 'Setiap tokoh dalam fabel memiliki watak (sifat) yang menjadi pelajaran bagi kita:',
        bulletPoints: [
          'Kancil bersikap sombong dan meremehkan orang lain sehingga ia lengah.',
          'Kura-kura bersikap rendah hati, tekun, dan tidak mudah menyerah.',
          'Pesan moralnya: Jangan sombong, dan teruslah berusaha dengan tekun!',
        ],
      },
      visualIllustration: 'fable-moral',
    },
    {
      id: 'dc-scene-6',
      order: 6,
      type: 'activity',
      title: 'Misi Detektif: Temukan Amanatnya!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Satu kasus terakhir untuk Detektif Hebat! Dari keempat pilihan ini, mana pesan moral yang paling tepat dari dongeng tadi?',
      teacherPrompt:
        'Bacakan keempat opsi dengan jelas dan minta siswa memilih jawaban yang paling mencerminkan pesan baik dongeng.',
      mainContent: {
        heading: 'Pilih Pesan Moral yang Tepat',
        subheading: 'Temukan kebaikan utama dari cerita Kancil dan Kura-kura!',
      },
      visualIllustration: 'story-book',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Apa pesan moral (amanat) utama dari dongeng Kancil dan Kura-kura?',
        options: [
          { id: 'a', label: 'Kita boleh tidur di tengah perlombaan', emoji: '😴' },
          { id: 'b', label: 'Jangan sombong dan tetaplah berusaha dengan tekun', emoji: '🌟' },
          { id: 'c', label: 'Hanya hewan yang cepat yang boleh ikut lomba', emoji: '🏃' },
          { id: 'd', label: 'Hutan adalah tempat yang berbahaya', emoji: '🌳' },
        ],
        correctOptionId: 'b',
        feedbackCorrect:
          'Hebat, Detektif! Kesombongan membuat Kancil lengah, sedangkan ketekunan membawa Kura-kura menuju kemenangan.',
        feedbackIncorrect:
          'Hmm, belum tepat nih! Amanat selalu berisi nasihat atau sikap baik yang patut kita tiru.',
        hint: 'Cari kalimat yang mengajarkan kita untuk tidak sombong dan rajin berusaha!',
      },
    },
    {
      id: 'dc-scene-7',
      order: 7,
      type: 'recap',
      title: 'Catatan Buku Saku Detektif',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Semua petunjuk cerita sudah terkumpul rapi di buku saku kita! Yuk ulangi bersama sebelum menutup kasus hari ini.',
      teacherPrompt:
        'Ajak siswa menyebutkan kembali 1 tokoh, 1 latar, dan 1 amanat dari cerita favorit mereka sendiri.',
      mainContent: {
        heading: 'Rangkuman Detektif Cerita',
        bulletPoints: [
          'Fabel adalah cerita dongeng yang tokohnya adalah binatang.',
          'Tokoh adalah pelaku cerita; Latar adalah tempat dan waktu kejadian.',
          'Amanat adalah pesan moral baik yang bisa kita terapkan sehari-hari.',
        ],
        highlightFact: 'Membaca cerita jadi makin seru kalau kita tahu tokoh, latar, dan amanatnya!',
      },
      visualIllustration: 'story-elements',
    },
    {
      id: 'dc-scene-8',
      order: 8,
      type: 'completion',
      title: 'Kasus Selesai! Kamu Detektif Cerita Hebat!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Luar biasa!! Semua misteri dongeng berhasil kamu pecahkan dengan cemerlang. Sampai jumpa di cerita seru berikutnya!',
      teacherPrompt:
        'Berikan apresiasi tepuk tangan untuk kelas! Ajak siswa membaca satu dongeng singkat di rumah bersama orang tua.',
      mainContent: {
        heading: 'Selamat! Misi Detektif Cerita Tuntas!',
        subheading: 'Keahlian baru yang sudah kamu kuasai:',
        bulletPoints: [
          'Mengenali tokoh dan sifatnya dalam fabel.',
          'Menemukan latar tempat dan waktu cerita.',
          'Menyimpulkan pesan moral (amanat) dengan tepat.',
        ],
        highlightFact: 'Lencana "Detektif Cerita Seru" resmi menjadi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
