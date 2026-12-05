import type { Lesson } from '../../../types/lesson';

export const sd1MtkS1BilanganLesson: Lesson = {
  id: 'sd1-mtk-s1-bilangan',
  slug: 'petualangan-menghitung-dan-mengenal-bentuk',
  title: 'Petualangan Menghitung & Mengenal Bentuk',
  subtitle: 'Ayo berhitung 1–10, tambah-kurang seru, dan mengenal bangun datar di sekitar rumah bersama Bubu!',
  subject: 'Matematika',
  level: 'SD',
  grade: 1,
  semester: 1,
  phase: 'Fase A',
  topics: ['Berhitung 1–10', 'Penjumlahan & Pengurangan', 'Bangun Datar Sekitar'],
  estimatedMinutes: 30,
  coverTheme: 'yellow',
  coverIllustration: 'counting-fruits',
  summary:
    'Halo adik-adik Kelas 1! Ayo main hitung buah apel, tiup balon warna-warni, berbagi kue, dan mencari bentuk lingkaran, segitiga, persegi, serta persegi panjang di rumah bersama Bubu!',
  learningObjectives: [
    'Membilang dan membandingkan banyak benda dari 1 sampai 10.',
    'Melakukan penjumlahan dan pengurangan sederhana dengan bantuan gambar.',
    'Mengenali 4 bangun datar dasar: Lingkaran, Segitiga, Persegi, dan Persegi Panjang.',
    'Mengurutkan bilangan dari yang terkecil ke yang terbesar.',
  ],
  tags: ['Bilangan 1–10', 'Penjumlahan', 'Pengurangan', 'Bangun Datar', 'Matematika SD Kelas 1'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'sd1-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Ayo Berhitung 1–10!',
      title: 'Halo Adik Hebat! Siap Berhitung?',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Halo teman kecil! Aku Bubu! Hari ini kita mau main berhitung apel, balon, dan mencari bentuk seru!',
      teacherPrompt:
        'Ajak siswa menghitung jari tangan 1 sampai 10 bersama-sama dengan suara lantang!',
      mainContent: {
        heading: 'Petualangan Menghitung 1–10!',
        subheading: 'Matematika Kelas 1 SD • 18 Halaman Seru',
        body: 'Berhitung itu seru sekali! Kita bisa menghitung apel, balon, dan mainan di sekitar kita.',
      },
      visualIllustration: 'counting-fruits',
    },
    {
      id: 'sd1-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Ayo Berhitung 1–10!',
      title: 'Keranjang Apel & Balon Bubu',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Lihat keranjang Bubu! Ada 5 apel merah di atas dan 4 balon warna-warni di bawah. Yuk hitung pelan-pelan!',
      teacherPrompt:
        'Tunjuk satu per satu apel 1, 2, 3, 4, 5 lalu balon 6, 7, 8, 9 bersama kelas.',
      mainContent: {
        heading: 'Hitung Satu per Satu!',
        bulletPoints: [
          '🍎 Apel merah: 1, 2, 3, 4, 5 (ada 5 apel).',
          '🎈 Balon warna-warni: ada 4 balon.',
        ],
      },
      visualIllustration: 'counting-fruits',
    },
    {
      id: 'sd1-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Ayo Berhitung 1–10!',
      title: 'Lebih Banyak vs Lebih Sedikit',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Mana yang lebih banyak: 5 apel atau 4 balon? Betul! 5 lebih banyak dari 4!',
      teacherPrompt:
        'Minta siswa membandingkan jumlah pensil di tangan kiri (3) dan tangan kanan (5).',
      keyTakeaway: '5 lebih banyak dari 4  |  4 lebih sedikit dari 5.',
      mainContent: {
        heading: 'Membandingkan Banyak Benda',
        bulletPoints: [
          '5 apel LEBIH BANYAK daripada 4 balon.',
          '4 balon LEBIH SEDIKIT daripada 5 apel.',
        ],
      },
      visualIllustration: 'counting-fruits',
    },
    {
      id: 'sd1-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Ayo Berhitung 1–10!',
      title: 'Ayo Hitung Jumlah Apel!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Coba hitung ada berapa buah apel merah di gambar? Pilih angka yang benar ya!',
      teacherPrompt:
        'Ajak siswa menunjuk layar dan menghitung bersama 1, 2, 3, 4, 5.',
      mainContent: {
        heading: 'Ada Berapa Apel Merah?',
        subheading: 'Hitung dengan teliti ya!',
      },
      visualIllustration: 'counting-fruits',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Ada berapa buah apel merah pada gambar di samping?',
        options: [
          { id: 'a', label: '5 apel', emoji: '🍎' },
          { id: 'b', label: '3 apel', emoji: '🍏' },
          { id: 'c', label: '8 apel', emoji: '🍓' },
          { id: 'd', label: '2 apel', emoji: '🍒' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Hore! Benar sekali! Ada 5 buah apel merah yang segar!',
        feedbackIncorrect: 'Yuk hitung lagi pelan-pelan dari kiri ke kanan: 1, 2, 3, 4, 5!',
        hint: 'Hitung baris apel di bagian atas: 1, 2, 3, 4, 5!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'sd1-s5',
      order: 5,
      type: 'content',
      chapterTitle: 'Babak 2: Tambah & Kurang Seru!',
      title: 'Penjumlahan: Digabung Jadi Lebih Banyak!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Kalau Bubu punya 3 apel lalu Ibu memberi 2 apel lagi, apel Bubu jadi makin banyak: 3 + 2 = 5!',
      teacherPrompt:
        'Peragakan dengan 3 jari tangan kiri + 2 jari tangan kanan = 5 jari!',
      keyTakeaway: 'Penjumlahan (+) artinya digabung sehingga jumlahnya bertambah banyak.',
      mainContent: {
        heading: '3 Apel + 2 Apel = 5 Apel',
        body: 'Tanda "+" dibaca tambah. Kita menggabungkan dua kelompok benda menjadi satu!',
      },
      visualIllustration: 'counting-fruits',
    },
    {
      id: 'sd1-s6',
      order: 6,
      type: 'story',
      chapterTitle: 'Babak 2: Tambah & Kurang Seru!',
      title: 'Cerita Berbagi Kue (Pengurangan)',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Bubu punya 4 potong kue ulang tahun. Lalu 1 potong diberikan ke teman! Sisa kue Bubu sekarang: 4 - 1 = 3 potong!',
      teacherPrompt:
        'Ajak siswa membuka 4 jari lalu melipat 1 jari. Sisa berapa jari? 3!',
      keyTakeaway: 'Pengurangan (-) artinya diambil atau diberikan sehingga sisanya berkurang.',
      mainContent: {
        heading: '4 Kue - 1 Kue = 3 Kue',
        body: 'Tanda "-" dibaca kurang. Berbagi dengan teman itu baik sekali!',
      },
      visualIllustration: 'cake-sliced',
    },
    {
      id: 'sd1-s7',
      order: 7,
      type: 'explanation',
      chapterTitle: 'Babak 2: Tambah & Kurang Seru!',
      title: 'Tips Menghitung dengan Jari Tangan',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Gampang banget! Untuk 5 + 3, buka 5 jari lalu tambah 3 jari lagi. Yuk hitung: 6, 7, 8!',
      teacherPrompt:
        'Latih serempak di kelas: 4 + 2 = 6, lalu 6 - 2 = 4!',
      mainContent: {
        heading: 'Hitung Cepat Pakai Jari',
        bulletPoints: [
          'Tambah (+): hitung maju (5 → 6, 7, 8).',
          'Kurang (-): hitung mundur atau lipat jari.',
        ],
      },
      visualIllustration: 'counting-fruits',
    },
    {
      id: 'sd1-s8',
      order: 8,
      type: 'activity',
      chapterTitle: 'Babak 2: Tambah & Kurang Seru!',
      title: 'Ayo Lengkapi Penjumlahan Balon!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Bubu punya 4 balon, lalu ditiup lagi 3 balon baru! Berapa semua balon Bubu sekarang?',
      teacherPrompt:
        'Ajak siswa menghitung 4 + 3 menggunakan jari.',
      mainContent: {
        heading: 'Hitung 4 + 3 = ...',
        subheading: 'Pilih angka yang tepat ya!',
      },
      visualIllustration: 'counting-fruits',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: '4 balon ditambah 3 balon sama dengan ',
        sentenceAfter: ' balon.',
        acceptedAnswers: ['7'],
        wordBank: ['7', '5', '9', '6'],
        placeholder: 'Angka...',
        feedbackCorrect: 'Pintar sekali! 4 + 3 = 7 balon warna-warni!',
        feedbackIncorrect: 'Yuk hitung maju dari 4 sebanyak 3 langkah: 5, 6, 7!',
        hint: '4 jari + 3 jari = 7 jari!',
      },
    },
    {
      id: 'sd1-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Tambah & Kurang Seru!',
      title: 'Kuis Pengurangan Kue!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Ada 6 potong kue di piring. Adik makan 2 potong kue. Berapa sisa kue di piring sekarang?',
      teacherPrompt:
        'Minta siswa membuka 6 jari lalu melipat 2 jari.',
      mainContent: {
        heading: 'Hitung 6 - 2 = ...',
        subheading: 'Pilih sisa kue yang benar!',
      },
      visualIllustration: 'cake-party',
      interaction: {
        type: 'multiple-choice',
        prompt: '6 kue dimakan 2 kue. Sisa kue sekarang adalah...',
        options: [
          { id: 'a', label: '4 kue', emoji: '🍰' },
          { id: 'b', label: '8 kue', emoji: '🎂' },
          { id: 'c', label: '3 kue', emoji: '🧁' },
          { id: 'd', label: '5 kue', emoji: '🍪' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Hebat! 6 - 2 = 4 potong kue!',
        feedbackIncorrect: 'Buka 6 jari lalu lipat 2 jari, tinggal 4 jari ya!',
        hint: '6 dikurangi 2 sama dengan 4!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'sd1-s10',
      order: 10,
      type: 'content',
      chapterTitle: 'Babak 3: Mengenal Bangun Datar',
      title: '4 Bentuk Seru di Sekitar Rumah!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Lihat benda di sekitarmu—ternyata semuanya punya bentuk bangun datar yang lucu!',
      teacherPrompt:
        'Ajak siswa menunjuk benda di kelas yang berbentuk lingkaran (jam dinding) dan persegi panjang (papan tulis/buku).',
      keyTakeaway: '4 Bangun Datar: Lingkaran (bulat) · Segitiga (3 sisi) · Persegi (4 sisi sama) · Persegi Panjang (buku/pintu).',
      mainContent: {
        heading: 'Kenalan dengan 4 Bangun Datar',
        bulletPoints: [
          '🔴 Lingkaran: bulat tanpa sudut (roda, jam dinding).',
          '🔺 Segitiga: punya 3 sisi & 3 sudut (atap rumah, potongan pizza).',
          '🟩 Persegi & 🟦 Persegi Panjang: punya 4 sisi (jendela, buku).',
        ],
      },
      visualIllustration: 'basic-shapes',
    },
    {
      id: 'sd1-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Mengenal Bangun Datar',
      title: 'Bedanya Persegi vs Persegi Panjang',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Sama-sama punya 4 sisi, tapi Persegi keempat sisinya SAMA PANJANG, sedangkan Persegi Panjang ada sisi yang lebih panjang seperti buku!',
      teacherPrompt:
        'Tunjukkan buku tulis (Persegi Panjang) vs kertas origami (Persegi).',
      mainContent: {
        heading: 'Persegi vs Persegi Panjang',
        bulletPoints: [
          'Persegi: 4 sisi sama panjang (kertas origami, ubin).',
          'Persegi Panjang: 2 sisi panjang & 2 sisi pendek (buku, pintu).',
        ],
      },
      visualIllustration: 'basic-shapes',
    },
    {
      id: 'sd1-s12',
      order: 12,
      type: 'activity',
      chapterTitle: 'Babak 3: Mengenal Bangun Datar',
      title: 'Cocokkan Benda ke Bentuk Bangun Datarnya!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Ayo bermain! Pasangkan roda sepeda, atap rumah, dan buku tulis ke nama bentuk yang tepat ya!',
      teacherPrompt:
        'Tanyakan satu per satu ke siswa bentuk roda, atap rumah, dan buku.',
      mainContent: {
        heading: 'Pasangkan Benda & Bentuknya',
        subheading: 'Ketuk atau seret ke kotak bentuk yang cocok!',
      },
      visualIllustration: 'basic-shapes',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan benda di rumah ke bentuk Lingkaran, Segitiga, atau Persegi Panjang:',
        zones: [
          { id: 'lingkaran', title: '🔴 Lingkaran', hint: 'Bulat mulus' },
          { id: 'segitiga', title: '🔺 Segitiga', hint: 'Punya 3 ujung lancip' },
          { id: 'ppanjang', title: '🟦 Persegi Panjang', hint: '4 sisi, 2 panjang 2 pendek' },
        ],
        items: [
          { id: 'roda', label: 'Roda Sepeda', emoji: '🛞', targetZoneId: 'lingkaran' },
          { id: 'atap', label: 'Atap Rumah', emoji: '🏠', targetZoneId: 'segitiga' },
          { id: 'buku', label: 'Buku Tulis', emoji: '📘', targetZoneId: 'ppanjang' },
        ],
        feedbackCorrect: 'Pintar banget! Roda = Lingkaran, Atap = Segitiga, dan Buku = Persegi Panjang!',
        feedbackIncorrect: 'Yuk cek bentuknya: roda itu bulat (Lingkaran), atap lancip 3 sisi (Segitiga), buku itu Persegi Panjang!',
        hint: 'Roda → Lingkaran, Atap → Segitiga, Buku → Persegi Panjang!',
      },
    },
    {
      id: 'sd1-s13',
      order: 13,
      type: 'case-study',
      chapterTitle: 'Babak 3: Mengenal Bangun Datar',
      title: 'Berburu Bentuk di Kamar Tidur!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Wah, di kamar tidur juga banyak bentuk! Pintu berbentuk persegi panjang, jam dinding berbentuk lingkaran!',
      teacherPrompt:
        'Minta siswa menyebutkan 1 benda berbentuk lingkaran yang ada di rumah mereka.',
      mainContent: {
        heading: 'Bentuk Ada di Mana-Mana!',
        body: 'Matematika bukan cuma di buku, tapi ada di jam, roda, jendela, dan mainan kita!',
      },
      visualIllustration: 'basic-shapes',
    },
    {
      id: 'sd1-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Mengenal Bangun Datar',
      title: 'Benar atau Salah tentang Segitiga?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Coba tebak! Apakah Segitiga memiliki 3 sisi? Benar atau Salah ya?',
      teacherPrompt:
        'Ajak siswa menghitung 3 sisi segitiga di layar.',
      mainContent: {
        heading: 'Cek Fakta Segitiga',
        subheading: 'Pilih BENAR atau SALAH!',
      },
      visualIllustration: 'basic-shapes',
      interaction: {
        type: 'true-false',
        statement: 'Bangun datar Segitiga memiliki 3 sisi dan 3 sudut.',
        correctAnswer: true,
        feedbackCorrect: 'Benar sekali! Sesuai namanya, Segi-TIGA punya 3 sisi!',
        feedbackIncorrect: 'Coba lihat namanya: Segi-TIGA artinya punya 3 sisi ya!',
        hint: 'Segi-TIGA = 3 sisi!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'sd1-s15',
      order: 15,
      type: 'content',
      chapterTitle: 'Babak 4: Mengurutkan Bilangan & Misi Akhir',
      title: 'Mengurutkan dari Terkecil ke Terbesar',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Babak Terakhir! Kalau ada angka acak 7, 2, 5, urutan dari yang PALING KECIL ke PALING BESAR adalah: 2, 5, 7!',
      teacherPrompt:
        'Latih serempak: urutkan 8, 3, 6 dari yang terkecil → 3, 6, 8!',
      keyTakeaway: 'Urutan terkecil ke terbesar: mulai dari angka yang paling sedikit sampai paling banyak.',
      mainContent: {
        heading: 'Urutkan Angka Seperti Naik Tangga!',
        body: '2 → 5 → 7. Makin ke kanan, angkanya makin besar!',
      },
      visualIllustration: 'counting-fruits',
    },
    {
      id: 'sd1-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Mengurutkan Bilangan & Misi Akhir',
      title: 'Soal Bonus (+15 XP): Urutkan Bilangan!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus +15 XP! Mana urutan angka 9, 4, 1, 6 dari yang PALING KECIL ke PALING BESAR?',
      teacherPrompt:
        'Bantu siswa mencari angka paling kecil dulu (1), lalu 4, 6, 9!',
      mainContent: {
        heading: 'Urutkan 9, 4, 1, 6 (+15 XP!)',
        subheading: 'Mulai dari angka yang paling kecil ya!',
      },
      visualIllustration: 'counting-fruits',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Urutan bilangan 9, 4, 1, 6 dari yang terkecil ke terbesar adalah...',
        options: [
          { id: 'a', label: '1, 4, 6, 9', emoji: '🌟' },
          { id: 'b', label: '9, 6, 4, 1', emoji: '⬇️' },
          { id: 'c', label: '4, 1, 6, 9', emoji: '🔀' },
          { id: 'd', label: '1, 6, 4, 9', emoji: '❓' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Yeay!! Hebat banget! 1, 4, 6, 9 adalah urutan dari terkecil ke terbesar!',
        feedbackIncorrect: 'Cari angka paling kecil dulu (1), lalu 4, lalu 6, terakhir 9!',
        hint: 'Mulai dari angka 1, lalu 4, 6, 9!',
        isBonus: true,
      },
    },
    {
      id: 'sd1-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Mengurutkan Bilangan & Misi Akhir',
      title: 'Hebat! Ini yang Kita Pelajari Hari Ini',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Wah, hari ini kamu pintar sekali! Yuk ingat lagi 3 hal seru bersama Bubu!',
      teacherPrompt:
        'Ajak siswa bertepuk tangan 3 kali untuk merayakan semangat belajar mereka!',
      mainContent: {
        heading: 'Rangkuman Matematika Kelas 1',
        bulletPoints: [
          'Berhitung 1–10 dan mengurutkan dari terkecil ke terbesar.',
          'Tambah (+) makin banyak, Kurang (-) makin sedikit.',
          '4 Bangun Datar: Lingkaran, Segitiga, Persegi, Persegi Panjang.',
        ],
      },
      visualIllustration: 'basic-shapes',
    },
    {
      id: 'sd1-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Mengurutkan Bilangan & Misi Akhir',
      title: 'Hore!! Kamu Juara Berhitung Kelas 1!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay!! Semua 18 halaman petualangan sudah selesai! Bubu bangga banget sama kamu!',
      teacherPrompt:
        'Berikan pujian dan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Misi Kelas 1 Selesai!',
        subheading: 'Kamu berhasil menuntaskan:',
        bulletPoints: [
          'Menghitung & mengurutkan angka 1–10.',
          'Penjumlahan dan pengurangan seru.',
          'Mengenal 4 bentuk bangun datar.',
        ],
        highlightFact: 'Lencana "Bintang Berhitung Kelas 1" resmi jadi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
