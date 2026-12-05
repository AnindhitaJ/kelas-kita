import type { Lesson } from '../../../types/lesson';

export const smp7MtkS1BilanganLesson: Lesson = {
  id: 'smp7-mtk-s1-bilangan',
  slug: 'smp7-mtk-s1-bilangan',
  title: 'Bilangan Bulat & Bilangan Rasional',
  subtitle: 'Dari suhu bawah nol, operasi bilangan bulat, pecahan & desimal rasional, hingga faktorisasi prima serta KPK dan FPB!',
  subject: 'Matematika',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Operasi Bilangan Bulat', 'Bilangan Rasional & Desimal', 'Faktorisasi Prima & KPK/FPB'],
  estimatedMinutes: 35,
  coverTheme: 'yellow',
  coverIllustration: 'math-fractions',
  summary:
    'Kenapa suhu di kulkas bisa negatif, dan bagaimana pecahan serta desimal saling terhubung? Yuk kuasai Bilangan Bulat, Bilangan Rasional, hingga KPK & FPB dalam 4 Babak (18 Halaman) seru bareng Bubu!',
  learningObjectives: [
    'Membandingkan dan mengoperasikan bilangan bulat positif serta negatif dalam konteks sehari-hari.',
    'Mengenali bilangan rasional dalam bentuk pecahan maupun desimal serta melakukan operasinya.',
    'Menentukan faktorisasi prima suatu bilangan untuk menghitung KPK dan FPB.',
    'Menyelesaikan masalah kontekstual yang melibatkan bilangan bulat, rasional, KPK, dan FPB.',
  ],
  tags: ['Bilangan Bulat', 'Bilangan Rasional', 'Pecahan', 'KPK FPB', 'Matematika SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'bil-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Petualangan Bilangan Bulat',
      title: 'Dari Puncak Gunung Hingga Dasar Laut!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Halo sobat Kelas 7! Bubu di sini. Pernah lihat suhu di puncak gunung -5°C atau kapal selam di kedalaman -200 meter? Di situlah Bilangan Bulat bekerja!',
      teacherPrompt:
        'Tanyakan ke kelas: "Selain suhu dan kedalaman laut, di mana lagi kita menemukan angka negatif dalam kehidupan sehari-hari?" (contoh: lantai basement B1/B2, saldo utang, skor game).',
      mainContent: {
        heading: 'Bilangan Bulat & Bilangan Rasional',
        subheading: 'Matematika SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Bilangan bulat mencakup bilangan negatif, nol, dan bilangan positif. Bersama bilangan rasional, keduanya adalah fondasi seluruh matematika SMP!',
        highlightFact: 'Siap menaklukkan 4 Babak seru bersama Bubu dari garis bilangan sampai KPK & FPB?',
      },
      visualIllustration: 'math-fractions',
    },
    {
      id: 'bil-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Petualangan Bilangan Bulat',
      title: 'Misi Kapal Selam & Lift Gedung Tinggi',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Bayangkan lift mal: lantai lobi adalah 0, lantai atas +1, +2, +3, sedangkan parkir basement adalah -1, -2! Semakin ke kiri di garis bilangan, nilainya semakin kecil.',
      teacherPrompt:
        'Gambarkan garis bilangan horizontal di papan tulis dari -5 sampai +5, lalu minta siswa membandingkan -4 dan -1.',
      keyTakeaway:
        'Pada garis bilangan, bilangan di sebelah kanan selalu lebih besar daripada bilangan di sebelah kiri (misal: -2 > -7).',
      mainContent: {
        heading: 'Membaca Garis Bilangan Bulat',
        bulletPoints: [
          'Bilangan bulat positif: 1, 2, 3, ... (di kanan nol).',
          'Nol (0): titik netral di tengah garis bilangan.',
          'Bilangan bulat negatif: -1, -2, -3, ... (di kiri nol; makin besar angkanya, makin kecil nilainya).',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'bil-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Petualangan Bilangan Bulat',
      title: 'Aturan Sakti Operasi Bilangan Bulat',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Menjumlah, mengurang, mengali, dan membagi bilangan negatif itu gampang banget kalau tahu aturan tandanya! Yuk catat kunci emasnya.',
      teacherPrompt:
        'Tekankan perbedaan tanda pada penjumlahan vs perkalian: (-3) + (-2) = -5, sedangkan (-3) × (-2) = +6!',
      keyTakeaway:
        'Perkalian/pembagian: tanda SAMA hasil POSITIF (+), tanda BEDA hasil NEGATIF (-). Pengurangan negatif: a - (-b) = a + b.',
      mainContent: {
        heading: 'Kunci Operasi Hitung Bilangan Bulat',
        bulletPoints: [
          'Kurang bertemu negatif jadi tambah: 5 - (-3) = 5 + 3 = 8.',
          'Tambah bilangan negatif sama dengan mundur: 4 + (-7) = -3.',
          'Kali/bagi tanda sama → positif: (-4) × (-3) = 12.',
          'Kali/bagi tanda beda → negatif: (-15) ÷ 3 = -5.',
        ],
      },
      visualIllustration: 'sd2-multiply-divide',
    },
    {
      id: 'bil-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Petualangan Bilangan Bulat',
      title: 'Cek Cepat: Perubahan Suhu di Freezer!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Uji pemahaman Babak 1! Suhu awal di dalam freezer adalah -6°C. Saat listrik padam, suhunya naik sebesar 9°C. Berapa suhu freezer sekarang?',
      teacherPrompt:
        'Ajak siswa menerjemahkan kata "naik" menjadi operasi penjumlahan: -6 + 9.',
      mainContent: {
        heading: 'Hitung Perubahan Suhu Bilangan Bulat',
        subheading: 'Suhu awal -6°C lalu naik 9°C!',
      },
      visualIllustration: 'math-fractions',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Suhu awal freezer adalah -6°C. Setelah listrik padam, suhunya naik 9°C. Suhu sekarang adalah...',
        options: [
          { id: 'a', label: '3°C', emoji: '❄️' },
          { id: 'b', label: '-15°C', emoji: '🧊' },
          { id: 'c', label: '-3°C', emoji: '🌡️' },
          { id: 'd', label: '15°C', emoji: '☀️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat sekali! -6 + 9 = 3°C. Dari -6 melangkah 9 satuan ke kanan mendarat tepat di +3!',
        feedbackIncorrect:
          'Hati-hati ya! Naik berarti ditambah: -6 + 9. Bayangkan mundur 6 lalu maju 9 langkah!',
        hint: 'Hitung -6 + 9 = 9 - 6!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'bil-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Mengenal Bilangan Rasional & Desimal',
      title: 'Apa Itu Bilangan Rasional (a/b)?',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Bilangan Rasional adalah semua bilangan yang bisa ditulis dalam bentuk pecahan a/b, dengan a dan b bilangan bulat serta b ≠ 0.',
      teacherPrompt:
        'Tunjukkan bahwa bilangan bulat seperti 5 juga rasional karena dapat ditulis 5/1, begitu pula 0,25 = 1/4!',
      keyTakeaway:
        'Bilangan Rasional = semua bilangan yang dapat dinyatakan sebagai a/b (a, b bulat, b ≠ 0), termasuk bulat, pecahan, dan desimal berakhir/berulang.',
      mainContent: {
        heading: 'Wajah-Wajah Bilangan Rasional',
        bulletPoints: [
          'Pecahan biasa & campuran: 3/4, -2/5, 1 1/2.',
          'Bilangan bulat: 7 = 7/1, -4 = -4/1.',
          'Desimal berakhir: 0,5 = 1/2 dan 0,75 = 3/4.',
          'Desimal berulang: 0,333... = 1/3.',
        ],
      },
      visualIllustration: 'fraction-anatomy',
    },
    {
      id: 'bil-s6',
      order: 6,
      type: 'content',
      chapterTitle: 'Babak 2: Mengenal Bilangan Rasional & Desimal',
      title: 'Ubah Pecahan ↔ Desimal ↔ Persen!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Supaya jago membandingkan bilangan rasional, kamu harus lincah mengubah pecahan jadi desimal atau persen! Contoh: 3/4 = 0,75 = 75%.',
      teacherPrompt:
        'Latih konversi cepat penyebut istimewa: per 2, per 4, per 5, per 8, dan per 10.',
      keyTakeaway:
        'Cara cepat ubah pecahan ke desimal: jadikan penyebutnya 10, 100, atau 1000 — atau bagi pembilang dengan penyebut.',
      mainContent: {
        heading: 'Pasangan Pecahan & Desimal Wajib Hafal',
        bulletPoints: [
          '1/2 = 0,5 = 50%',
          '1/4 = 0,25 = 25% · 3/4 = 0,75 = 75%',
          '1/5 = 0,2 = 20% · 2/5 = 0,4 = 40%',
          '1/8 = 0,125 = 12,5%',
        ],
      },
      visualIllustration: 'fraction-percent',
    },
    {
      id: 'bil-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Mengenal Bilangan Rasional & Desimal',
      title: 'Sortir Bilangan ke Kelompok Nilainya!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Kartu bilangan rasional Bubu kecampur! Yuk pasangkan 6 kartu pecahan, desimal, dan persen ini ke keranjang nilai yang setara!',
      teacherPrompt:
        'Ajak siswa menyederhanakan pecahan terlebih dahulu sebelum mencocokkan dengan desimal/persen.',
      mainContent: {
        heading: 'Kelompokkan Bilangan Rasional yang Senilai',
        subheading: 'Cocokkan setiap kartu ke nilai 0,5, 0,25, atau 0,75!',
      },
      visualIllustration: 'equivalent-fractions',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 kartu bilangan rasional berikut ke keranjang nilai yang sama:',
        zones: [
          { id: 'z05', title: '🟣 Senilai 0,5', hint: 'Setengah (50%)' },
          { id: 'z025', title: '🟡 Senilai 0,25', hint: 'Seperempat (25%)' },
          { id: 'z075', title: '🟢 Senilai 0,75', hint: 'Tiga perempat (75%)' },
        ],
        items: [
          { id: 'i1', label: '3/6', emoji: '🟣', targetZoneId: 'z05' },
          { id: 'i2', label: '25%', emoji: '🟡', targetZoneId: 'z025' },
          { id: 'i3', label: '6/8', emoji: '🟢', targetZoneId: 'z075' },
          { id: 'i4', label: '50%', emoji: '🟣', targetZoneId: 'z05' },
          { id: 'i5', label: '2/8', emoji: '🟡', targetZoneId: 'z025' },
          { id: 'i6', label: '75%', emoji: '🟢', targetZoneId: 'z075' },
        ],
        feedbackCorrect:
          'Keren banget! 3/6 & 50% = 0,5; 25% & 2/8 = 0,25; dan 6/8 & 75% = 0,75!',
        feedbackIncorrect:
          'Coba sederhanakan dulu pecahannya: 3/6 = 1/2, 2/8 = 1/4, dan 6/8 = 3/4!',
        hint: '3/6 = 1/2 = 0,5 · 2/8 = 1/4 = 0,25 · 6/8 = 3/4 = 0,75!',
      },
    },
    {
      id: 'bil-s8',
      order: 8,
      type: 'explanation',
      chapterTitle: 'Babak 2: Mengenal Bilangan Rasional & Desimal',
      title: 'Operasi Pecahan & Desimal Tanpa Salah',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Ingat beda aturan tambah dan kali pecahan! Untuk penjumlahan/pengurangan WAJIB samakan penyebut, sedangkan perkalian langsung pembilang × pembilang dan penyebut × penyebut!',
      teacherPrompt:
        'Ingatkan aturan pembagian pecahan: ubah bagi menjadi kali lalu balik pecahan kedua (a/b ÷ c/d = a/b × d/c).',
      keyTakeaway:
        'Tambah/kurang pecahan → samakan penyebut. Kali pecahan → atas×atas, bawah×bawah. Bagi pecahan → kali kebalikannya.',
      mainContent: {
        heading: 'Ringkasan Operasi Bilangan Rasional',
        bulletPoints: [
          'Penjumlahan: 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2.',
          'Perkalian: 2/3 × 3/5 = 6/15 = 2/5.',
          'Pembagian: 3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 1 1/2.',
          'Desimal: sejajarkan tanda koma saat menjumlah/mengurang!',
        ],
      },
      visualIllustration: 'sd6-ratio-fraction',
    },
    {
      id: 'bil-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Mengenal Bilangan Rasional & Desimal',
      title: 'Hitung Cepat: 1/2 + 3/4 dalam Desimal!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk coba! Ibu membeli 1/2 kg gula lalu menambah 3/4 kg gula lagi. Berapa kg total gula Ibu jika ditulis dalam bentuk desimal?',
      teacherPrompt:
        'Ajak siswa memakai cara desimal: 0,5 + 0,75 = 1,25 (atau cara pecahan: 5/4 = 1,25).',
      mainContent: {
        heading: 'Penjumlahan Pecahan ke Desimal',
        subheading: 'Ubah 1/2 dan 3/4 ke desimal, lalu jumlahkan!',
      },
      visualIllustration: 'fraction-percent',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Hasil dari 1/2 + 3/4 dalam bentuk desimal adalah ',
        sentenceAfter: ' kg.',
        acceptedAnswers: ['1,25', '1.25'],
        wordBank: ['1,25', '0,95', '1,5', '4,6'],
        placeholder: 'Desimal...',
        feedbackCorrect:
          'Sip! 1/2 = 0,5 dan 3/4 = 0,75. Jadi 0,5 + 0,75 = 1,25 kg!',
        feedbackIncorrect:
          'Ingat: 1/2 = 0,5 dan 3/4 = 0,75. Jumlahkan dengan koma sejajar: 0,50 + 0,75!',
        hint: '0,50 + 0,75 = 1,25!',
      },
    },

    // ==================== BABAK 3 (Halaman 10–14) ====================
    {
      id: 'bil-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Faktorisasi Prima, KPK, & FPB',
      title: 'Pohon Faktor & Bilangan Prima',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Bilangan Prima adalah bilangan lebih dari 1 yang hanya habis dibagi 1 dan dirinya sendiri: 2, 3, 5, 7, 11, 13, ...',
      teacherPrompt:
        'Tegaskan bahwa 1 BUKAN bilangan prima, dan 2 adalah satu-satunya bilangan prima yang genap!',
      keyTakeaway:
        'Faktorisasi Prima memecah bilangan menjadi perkalian bilangan-bilangan prima berpangkat (contoh: 36 = 2² × 3²).',
      mainContent: {
        heading: 'Memecah Bilangan dengan Pohon Faktor',
        bulletPoints: [
          'Contoh 24: 24 = 2 × 12 = 2 × 2 × 6 = 2 × 2 × 2 × 3 = 2³ × 3.',
          'Contoh 36: 36 = 2 × 18 = 2 × 2 × 9 = 2² × 3².',
          'Setiap bilangan bulat > 1 punya faktorisasi prima yang unik!',
        ],
      },
      visualIllustration: 'sd2-multiply-divide',
    },
    {
      id: 'bil-s11',
      order: 11,
      type: 'explanation',
      chapterTitle: 'Babak 3: Faktorisasi Prima, KPK, & FPB',
      title: 'Cara Membedakan KPK vs FPB!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Sering tertukar antara KPK dan FPB? Ingat mantra Bubu: FPB = Faktor Persekutuan Terbesar (ambil yang SAMA, pangkat TERKECIL), KPK = Kelipatan Persekutuan Terkecil (ambil SEMUA faktor, pangkat TERBESAR)!',
      teacherPrompt:
        'Tuliskan perbandingan 24 = 2³ × 3 dan 36 = 2² × 3² di papan: FPB = 2² × 3 = 12, KPK = 2³ × 3² = 72.',
      keyTakeaway:
        'FPB: faktor SAMA, pangkat KECIL (untuk soal membagi sama banyak). KPK: SEMUA faktor, pangkat BESAR (untuk soal jadwal bertemu lagi).',
      mainContent: {
        heading: 'Mantra Cepat KPK & FPB (Contoh 24 dan 36)',
        bulletPoints: [
          '24 = 2³ × 3 dan 36 = 2² × 3².',
          'FPB (sama, pangkat terkecil) = 2² × 3 = 4 × 3 = 12.',
          'KPK (semua, pangkat terbesar) = 2³ × 3² = 8 × 9 = 72.',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'bil-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Faktorisasi Prima, KPK, & FPB',
      title: 'Benar atau Salah: Uji Konsep Bilangan Prima!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Cek ketelitianmu soal bilangan prima! Benar atau salah pernyataan berikut ini?',
      teacherPrompt:
        'Minta siswa menyebutkan alasan mengapa pernyataan tersebut benar atau salah.',
      mainContent: {
        heading: 'Uji Miskonsepsi Bilangan Prima',
        subheading: 'Periksa apakah angka 1 termasuk bilangan prima!',
      },
      visualIllustration: 'math-fractions',
      interaction: {
        type: 'true-false',
        statement: 'Bilangan 1 merupakan bilangan prima terkecil karena hanya bisa dibagi 1 dan dirinya sendiri.',
        correctAnswer: false,
        feedbackCorrect:
          'Jitu! Bilangan prima harus memiliki TEPAT 2 faktor berbeda (1 dan dirinya sendiri). Angka 1 hanya punya 1 faktor, jadi bilangan prima terkecil adalah 2!',
        feedbackIncorrect:
          'Eits, jebakan klasik! Angka 1 bukan bilangan prima karena hanya punya 1 faktor. Bilangan prima terkecil adalah 2.',
        hint: 'Syarat bilangan prima: tepat 2 faktor berbeda (1 dan dirinya sendiri).',
      },
    },
    {
      id: 'bil-s13',
      order: 13,
      type: 'case-study',
      chapterTitle: 'Babak 3: Faktorisasi Prima, KPK, & FPB',
      title: 'Kapan Pakai KPK? Kapan Pakai FPB?',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Dalam soal cerita, perhatikan kata kuncinya! Kalau ada kata "bertemu bersama lagi setiap beberapa hari" → KPK. Kalau "dibagi ke bingkisan sama banyak" → FPB!',
      teacherPrompt:
        'Beri contoh cepat: lampu A menyala tiap 4 detik, lampu B tiap 6 detik → menyala bersama lagi tiap KPK(4, 6) = 12 detik.',
      mainContent: {
        heading: 'Detektor Kata Kunci Soal Cerita',
        bulletPoints: [
          'Kata kunci KPK: "bersama-sama lagi", "serentak", "bertemu kembali", jadwal berulang.',
          'Kata kunci FPB: "sebanyak-banyaknya", "sama rata", "dibagikan ke paket/kelompok".',
        ],
      },
      visualIllustration: 'sd6-ratio-fraction',
    },
    {
      id: 'bil-s14',
      order: 14,
      type: 'activity',
      chapterTitle: 'Babak 3: Faktorisasi Prima, KPK, & FPB',
      title: 'Hitung FPB untuk Paket Sembako!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'OSIS menyiapkan 18 buku dan 24 pensil untuk dibagikan ke bingkisan yang isinya sama banyak. Berapa jumlah bingkisan terbanyak yang bisa dibuat?',
      teacherPrompt:
        'Ajak siswa memfaktorkan 18 = 2 × 3² dan 24 = 2³ × 3, lalu mengambil FPB = 2 × 3 = 6.',
      mainContent: {
        heading: 'Mencari FPB dari 18 dan 24',
        subheading: '18 = 2 × 3² dan 24 = 2³ × 3 → Ambil faktor sama pangkat terkecil!',
      },
      visualIllustration: 'sd2-multiply-divide',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Jumlah bingkisan terbanyak (FPB dari 18 dan 24) adalah ',
        sentenceAfter: ' bingkisan.',
        acceptedAnswers: ['6'],
        wordBank: ['6', '12', '72', '3'],
        placeholder: 'FPB...',
        feedbackCorrect:
          'Mantap! FPB(18, 24) = 2 × 3 = 6 bingkisan (masing-masing berisi 3 buku dan 4 pensil)!',
        feedbackIncorrect:
          'Cek lagi faktorisasi primanya: 18 = 2 × 3² dan 24 = 2³ × 3. Ambil yang sama pangkat kecil: 2 × 3!',
        hint: '2 × 3 = 6!',
      },
    },

    // ==================== BABAK 4 (Halaman 15–18) ====================
    {
      id: 'bil-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Studi Kasus: Skor Olimpiade Matematika!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Di sebuah lomba, jawaban benar diberi skor +4, salah -2, dan tidak dijawab -1. Jika Raka menjawab 15 benar, 3 salah, dan 2 kosong, berapa total skornya?',
      teacherPrompt:
        'Tuliskan di papan: (15 × 4) + (3 × -2) + (2 × -1) = 60 - 6 - 2 = 52.',
      mainContent: {
        heading: 'Aplikasi Bilangan Bulat pada Sistem Skor',
        bulletPoints: [
          '15 benar → 15 × (+4) = +60.',
          '3 salah → 3 × (-2) = -6.',
          '2 kosong → 2 × (-1) = -2.',
          'Total skor Raka = 60 - 6 - 2 = 52 poin!',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'bil-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Tantangan HOTS Bonus (+15 XP)!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan HOTS Bonus +15 XP! Bus A berangkat dari terminal setiap 12 menit, dan Bus B setiap 15 menit. Jika keduanya berangkat bersama pukul 07.00, pukul berapa mereka berangkat bersama lagi?',
      teacherPrompt:
        'Bimbing siswa mencari KPK(12, 15): 12 = 2² × 3, 15 = 3 × 5 → KPK = 2² × 3 × 5 = 60 menit = 1 jam → 08.00!',
      mainContent: {
        heading: 'Penalaran KPK Kontekstual (+15 XP Bonus!)',
        subheading: 'Cari KPK dari 12 dan 15, lalu tambahkan ke pukul 07.00!',
      },
      visualIllustration: 'math-fractions',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Bus A berangkat tiap 12 menit, Bus B tiap 15 menit. Jika berangkat bersama pukul 07.00, mereka akan berangkat bersama lagi pada pukul...',
        options: [
          { id: 'a', label: '08.00', emoji: '🚌' },
          { id: 'b', label: '07.30', emoji: '⏱️' },
          { id: 'c', label: '07.45', emoji: '🕒' },
          { id: 'd', label: '08.30', emoji: '🚏' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Luar biasa! KPK(12, 15) = 60 menit = 1 jam. Jadi 07.00 + 1 jam = 08.00!',
        feedbackIncorrect:
          'Cek lagi KPK(12, 15): 12 = 2² × 3 dan 15 = 3 × 5 → KPK = 4 × 3 × 5 = 60 menit!',
        hint: '60 menit sama dengan 1 jam setelah 07.00!',
        isBonus: true,
      },
    },
    {
      id: 'bil-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Peta Konsep 4 Poin Emas Bilangan',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 Halaman hampir tuntas! Ini rangkuman 4 kunci utama Bilangan Bulat & Rasional yang wajib kamu pegang.',
      teacherPrompt:
        'Minta 4 siswa membacakan masing-masing 1 poin peta konsep ini.',
      mainContent: {
        heading: '4 Kunci Menguasai Bilangan Bulat & Rasional',
        bulletPoints: [
          'Bilangan bulat: makin ke kanan makin besar; perkalian/pembagian tanda sama (+), tanda beda (-).',
          'Bilangan rasional berbentuk a/b (b ≠ 0), bisa dinyatakan sebagai pecahan, desimal, atau persen.',
          'Tambah/kurang pecahan samakan penyebut; bagi pecahan = kali kebalikannya.',
          'FPB (sama, pangkat kecil) untuk membagi sama rata; KPK (semua, pangkat besar) untuk jadwal bertemu lagi.',
        ],
      },
      visualIllustration: 'fraction-anatomy',
    },
    {
      id: 'bil-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Master Bilangan! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Hebat banget!! Kamu baru saja menuntaskan seluruh 18 Halaman Bilangan Bulat & Bilangan Rasional Kelas 7! Bubu bangga maksimal sama kamu!',
      teacherPrompt:
        'Berikan apresiasi dan tepuk tangan untuk pencapaian seluruh kelas hari ini!',
      mainContent: {
        heading: 'Selamat! Bab Bilangan Bulat & Rasional Dikuasai!',
        subheading: 'Seluruh 4 Babak Matematika Kelas 7 Semester 1 selesai:',
        bulletPoints: [
          'Operasi bilangan bulat positif dan negatif pada garis bilangan.',
          'Konversi dan operasi bilangan rasional (pecahan, desimal, persen).',
          'Faktorisasi prima, KPK, FPB, dan tantangan HOTS.',
        ],
        highlightFact: 'Lencana "Master Bilangan Fase D" resmi menjadi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
