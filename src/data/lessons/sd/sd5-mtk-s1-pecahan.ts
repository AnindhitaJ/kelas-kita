import type { Lesson } from '../../../types/lesson';

export const sd5MtkS1PecahanLesson: Lesson = {
  id: 'sd5-mtk-s1-pecahan',
  slug: 'misi-master-pecahan-dan-kpk-fpb',
  title: 'Misi Master Pecahan & KPK-FPB',
  subtitle: 'Dari pecahan senilai pizza, samakan penyebut pakai KPK, sampai mengubah ke Desimal & Persen!',
  subject: 'Matematika',
  level: 'SD',
  grade: 5,
  semester: 1,
  phase: 'Fase C',
  topics: ['Pecahan Senilai & Sederhana', 'Penjumlahan Pecahan dengan KPK', 'Desimal, Persen & Diskon'],
  estimatedMinutes: 30,
  coverTheme: 'yellow',
  coverIllustration: 'equivalent-fractions',
  summary:
    'Siap naik level jadi Master Pecahan Kelas 5? Bareng Bubu, kita akan menyederhanakan pecahan, menjumlahkan pecahan beda penyebut memakai KPK, sampai menghitung diskon persen belanja!',
  learningObjectives: [
    'Mengidentifikasi dan mengelompokkan pecahan senilai serta menyederhanakannya.',
    'Menjumlahkan dan mengurangkan pecahan berpenyebut berbeda dengan bantuan KPK.',
    'Mengubah pecahan biasa ke bentuk Desimal dan Persen (%) serta menyelesaikan soal diskon.',
    'Menyelesaikan soal cerita resep minuman bertakaran pecahan.',
  ],
  tags: ['Pecahan', 'KPK', 'Desimal', 'Persen', 'Matematika SD Kelas 5'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'sd5-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Pecahan Senilai & Menyederhanakan',
      title: 'Selamat Datang di Kedai Pizza Pecahan!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Halo jagoan Kelas 5! Bubu punya tantangan seru di Kedai Pizza Pecahan. Yuk kuasai pecahan senilai, KPK, sampai hitung diskon belanja!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau 1 pizza dipotong 2 diambil 1 (1/2) vs dipotong 4 diambil 2 (2/4), mana yang lebih banyak?" (Sama besar!).',
      mainContent: {
        heading: 'Misi Master Pecahan & KPK-FPB',
        subheading: 'Matematika Kelas 5 SD • 18 Halaman (4 Babak)',
        body: 'Pecahan, desimal, dan persen ternyata adalah tiga "kostum" berbeda untuk nilai yang sama!',
      },
      visualIllustration: 'equivalent-fractions',
    },
    {
      id: 'sd5-s2',
      order: 2,
      type: 'content',
      chapterTitle: 'Babak 1: Pecahan Senilai & Menyederhanakan',
      title: 'Rahasia Pecahan Senilai',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Pecahan senilai artinya angkanya beda, tapi luas bagiannya SAMA PERSIS! Caranya: kalikan atau bagi pembilang & penyebut dengan angka yang sama.',
      teacherPrompt:
        'Tunjukkan 1/2 = 2/4 = 3/6 = 4/8 dan 1/3 = 2/6 = 3/9.',
      keyTakeaway:
        'Pecahan Senilai: kalikan/bagi atas & bawah dengan angka sama (contoh: 1/2 = 2/4 = 3/6).',
      mainContent: {
        heading: 'Contoh Pecahan Senilai',
        bulletPoints: [
          '1/2 senilai dengan 2/4, 3/6, 5/10.',
          '1/3 senilai dengan 2/6, 3/9, 4/12.',
        ],
      },
      visualIllustration: 'equivalent-fractions',
    },
    {
      id: 'sd5-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Pecahan Senilai & Menyederhanakan',
      title: 'Menyederhanakan Pecahan dengan FPB',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Menyederhanakan pecahan berarti mengecilkan angkanya sampai paling sederhana dengan membagi atas dan bawah pakai FPB-nya!',
      teacherPrompt:
        'Contoh: 6/8 → FPB dari 6 dan 8 adalah 2 → (6÷2)/(8÷2) = 3/4!',
      mainContent: {
        heading: 'Langkah Sederhanakan 6/8',
        bulletPoints: [
          'Cari FPB dari 6 dan 8 → yaitu 2.',
          'Bagi pembilang & penyebut dengan 2 → 6/8 = 3/4!',
        ],
      },
      visualIllustration: 'fraction-anatomy',
    },
    {
      id: 'sd5-s4',
      order: 4,
      type: 'activity',
      chapterTitle: 'Babak 1: Pecahan Senilai & Menyederhanakan',
      title: 'Kelompokkan Pecahan Senilai 1/2 dan 1/3!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Ayo sortir! Masukkan 4 pecahan berikut ke keranjang yang senilai dengan 1/2 atau senilai dengan 1/3!',
      teacherPrompt:
        'Ajak siswa menyederhanakan tiap pecahan untuk melihat pasangannya.',
      mainContent: {
        heading: 'Sortir Pecahan Senilai',
        subheading: 'Pasangkan ke kelompok Senilai 1/2 atau Senilai 1/3!',
      },
      visualIllustration: 'equivalent-fractions',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan 4 pecahan berikut ke kotak Senilai 1/2 atau Senilai 1/3:',
        zones: [
          { id: 'half', title: '🍕 Senilai dengan 1/2', hint: 'Penyebut = 2 × pembilang' },
          { id: 'third', title: '🍫 Senilai dengan 1/3', hint: 'Penyebut = 3 × pembilang' },
        ],
        items: [
          { id: 'p24', label: '2/4', emoji: '🍕', targetZoneId: 'half' },
          { id: 'p26', label: '2/6', emoji: '🍫', targetZoneId: 'third' },
          { id: 'p510', label: '5/10', emoji: '🍕', targetZoneId: 'half' },
          { id: 'p39', label: '3/9', emoji: '🍫', targetZoneId: 'third' },
        ],
        feedbackCorrect: 'Mantap! 2/4 & 5/10 senilai dengan 1/2, sedangkan 2/6 & 3/9 senilai dengan 1/3!',
        feedbackIncorrect: 'Cek kelipatannya: pada 1/2 angka bawah selalu 2× angka atas; pada 1/3 angka bawah selalu 3× angka atas!',
        hint: '2/4 & 5/10 → 1/2; 2/6 & 3/9 → 1/3!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'sd5-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Tambah-Kurang Pecahan dengan KPK',
      title: 'Kenapa Harus Samakan Penyebut Dulu?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Masuk Babak 2! Kita TIDAK boleh langsung menjumlahkan 1/2 + 1/3 jadi 2/5 karena ukuran potongannya beda! Kita harus samakan penyebutnya dulu memakai KPK!',
      teacherPrompt:
        'Tekankan: KPK dari 2 dan 3 adalah 6 → ubah keduanya menjadi per-6!',
      keyTakeaway:
        'Aturan Emas: Penjumlahan & pengurangan pecahan WAJIB berpenyebut sama (cari KPK penyebutnya dulu!).',
      mainContent: {
        heading: 'Langkah Hitung 1/2 + 1/3',
        bulletPoints: [
          'KPK dari 2 dan 3 adalah 6.',
          'Ubah 1/2 = 3/6 dan 1/3 = 2/6.',
          'Jumlahkan pembilangnya: 3/6 + 2/6 = 5/6!',
        ],
      },
      visualIllustration: 'math-fractions',
    },
    {
      id: 'sd5-s6',
      order: 6,
      type: 'explanation',
      chapterTitle: 'Babak 2: Tambah-Kurang Pecahan dengan KPK',
      title: 'Contoh Pengurangan: 3/4 - 1/2',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Sama persis untuk pengurangan! Untuk 3/4 - 1/2, KPK dari 4 dan 2 adalah 4. Ubah 1/2 jadi 2/4 → 3/4 - 2/4 = 1/4!',
      teacherPrompt:
        'Latih lisan bersama kelas: 3/4 - 2/4 = 1/4!',
      mainContent: {
        heading: 'Cara Cepat 3/4 - 1/2',
        bulletPoints: [
          'KPK dari 4 dan 2 adalah 4.',
          '3/4 tetap 3/4, sedangkan 1/2 = 2/4.',
          'Hasilnya: 3/4 - 2/4 = 1/4!',
        ],
      },
      visualIllustration: 'cake-sliced',
    },
    {
      id: 'sd5-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Tambah-Kurang Pecahan dengan KPK',
      title: 'Lengkapi Langkah Menyamakan Penyebut!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Giliranmu! Kita mau menghitung 1/3 + 1/4. KPK dari 3 dan 4 adalah 12 → jadi 4/12 + 3/12. Berapa hasil akhirnya?',
      teacherPrompt:
        'Bimbing siswa menjumlahkan pembilang 4 + 3 = 7 dengan penyebut tetap 12!',
      mainContent: {
        heading: 'Hitung 1/3 + 1/4 = 4/12 + 3/12',
        subheading: 'Jumlahkan pembilangnya, penyebut tetap 12!',
      },
      visualIllustration: 'math-fractions',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Setelah penyebut disamakan ke 12, hasil dari 1/3 + 1/4 = 4/12 + 3/12 = ',
        sentenceAfter: '.',
        acceptedAnswers: ['7/12'],
        wordBank: ['7/12', '2/7', '7/24', '5/12'],
        placeholder: 'Hasil...',
        feedbackCorrect: 'Pintar sekali! 4/12 + 3/12 = 7/12 (penyebut tetap 12, tidak dijumlahkan)!',
        feedbackIncorrect: 'Ingat ya: yang dijumlahkan hanya angka ATAS (4 + 3 = 7), penyebut tetap 12!',
        hint: '4 + 3 = 7, penyebutnya tetap 12 → 7/12!',
      },
    },
    {
      id: 'sd5-s8',
      order: 8,
      type: 'content',
      chapterTitle: 'Babak 2: Tambah-Kurang Pecahan dengan KPK',
      title: 'Trik Cepat Cari KPK Dua Penyebut',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Tulis kelipatan masing-masing angka sampai ketemu angka kembar paling kecil! Misal kelipatan 4 (4, 8, 12) dan 6 (6, 12) → KPK = 12!',
      teacherPrompt:
        'Ajak siswa mencari KPK dari 3 dan 5 (15) secara lisan.',
      mainContent: {
        heading: 'Cara Mudah Mencari KPK',
        bulletPoints: [
          'Kelipatan 4: 4, 8, 12, 16...',
          'Kelipatan 6: 6, 12, 18...',
          'Angka kembar pertama = 12 (itulah KPK-nya!).',
        ],
      },
      visualIllustration: 'fraction-anatomy',
    },
    {
      id: 'sd5-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Tambah-Kurang Pecahan dengan KPK',
      title: 'True or False: Penjumlahan Penyebut!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Cek jebakan umum! Apakah hasil dari 1/4 + 1/4 sama dengan 2/8?',
      teacherPrompt:
        'Minta siswa menjawab tegas BENAR atau SALAH!',
      mainContent: {
        heading: 'Cek Aturan Penjumlahan Pecahan',
        subheading: 'Penyebutnya ikut dijumlahkan atau tetap?',
      },
      visualIllustration: 'cake-sliced',
      interaction: {
        type: 'true-false',
        statement: 'Hasil dari 1/4 + 1/4 adalah 2/8 karena pembilang dan penyebutnya sama-sama dijumlahkan.',
        correctAnswer: false,
        feedbackCorrect: 'Hebat! Penyebut TIDAK dijumlahkan! 1/4 + 1/4 = 2/4 = 1/2!',
        feedbackIncorrect: 'Eits, penyebut tidak boleh dijumlahkan ya! 1/4 + 1/4 = 2/4 (yaitu 1/2), bukan 2/8.',
        hint: 'Penyebut tetap 4, jadi 1/4 + 1/4 = 2/4!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'sd5-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Desimal, Persen (%) & Diskon',
      title: 'Mengubah Pecahan ke Desimal & Persen (%)',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Persen (%) artinya "per seratus". Jadi cukup ubah penyebut pecahan menjadi 100!',
      teacherPrompt:
        'Tunjukkan jembatan di ilustrasi: 1/2 = 0,5 = 50%; 1/4 = 0,25 = 25%; 3/4 = 0,75 = 75%!',
      keyTakeaway: '1/2 = 0,5 = 50%  ·  1/4 = 0,25 = 25%  ·  3/4 = 0,75 = 75%  ·  1/5 = 0,2 = 20%.',
      mainContent: {
        heading: '3 Pasangan Wajib Hafal',
        bulletPoints: [
          '1/2 = 50/100 = 0,5 = 50%.',
          '1/4 = 25/100 = 0,25 = 25%.',
          '3/4 = 75/100 = 0,75 = 75%.',
        ],
      },
      visualIllustration: 'fraction-percent',
    },
    {
      id: 'sd5-s11',
      order: 11,
      type: 'case-study',
      chapterTitle: 'Babak 3: Desimal, Persen (%) & Diskon',
      title: 'Menghitung Diskon Belanja di Toko!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Pernah lihat tulisan "DISKON 50%" di toko buku? Karena 50% = 1/2, artinya kamu cuma perlu bayar SETENGAH harganya!',
      teacherPrompt:
        'Contoh: Buku harga Rp40.000 diskon 50% → potongan 1/2 × 40.000 = Rp20.000 → bayar Rp20.000!',
      mainContent: {
        heading: 'Cara Cepat Hitung Diskon',
        bulletPoints: [
          'Diskon 50% = potongan 1/2 harga (bayar setengahnya).',
          'Diskon 25% = potongan 1/4 harga (bagi 4 lalu kurangkan).',
        ],
      },
      visualIllustration: 'fraction-percent',
    },
    {
      id: 'sd5-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Desimal, Persen (%) & Diskon',
      title: 'Kuis Diskon Tas Sekolah!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Harga sebuah tas sekolah Rp100.000 dan sedang DISKON 25%! Berapa rupiah potongan harga (diskon) yang kamu dapat?',
      teacherPrompt:
        'Ingatkan 25% = 25/100 = 1/4 dari Rp100.000!',
      mainContent: {
        heading: 'Hitung Potongan Diskon 25%!',
        subheading: 'Harga awal Rp100.000 · Diskon 25% (1/4)',
      },
      visualIllustration: 'fraction-percent',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Tas seharga Rp100.000 mendapat diskon 25%. Besar potongan harganya adalah...',
        options: [
          { id: 'a', label: 'Rp25.000', emoji: '🎒' },
          { id: 'b', label: 'Rp50.000', emoji: '💰' },
          { id: 'c', label: 'Rp75.000', emoji: '🏷️' },
          { id: 'd', label: 'Rp10.000', emoji: '🪙' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat banget! 25% dari Rp100.000 adalah Rp25.000, jadi kamu cukup bayar Rp75.000!',
        feedbackIncorrect: '25% artinya 25/100. Jadi 25/100 × Rp100.000 = Rp25.000!',
        hint: '25% dari 100.000 adalah 25.000!',
      },
    },
    {
      id: 'sd5-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 3: Desimal, Persen (%) & Diskon',
      title: 'Mengubah Persen ke Desimal dalam 2 Detik!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Trik kilat: untuk mengubah persen ke desimal, tinggal geser koma 2 langkah ke kiri! Misal 75% → 0,75; 40% → 0,40 (0,4)!',
      teacherPrompt:
        'Latih lisan: 20% = 0,2; 50% = 0,5; 85% = 0,85!',
      mainContent: {
        heading: 'Geser Koma 2 Langkah ke Kiri',
        bulletPoints: [
          '75% = 75/100 = 0,75.',
          '25% = 25/100 = 0,25.',
          '50% = 50/100 = 0,5.',
        ],
      },
      visualIllustration: 'fraction-percent',
    },
    {
      id: 'sd5-s14',
      order: 14,
      type: 'content',
      chapterTitle: 'Babak 3: Desimal, Persen (%) & Diskon',
      title: 'Persen di Kehidupan Sehari-Hari',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Lihat baterai HP 80%, diskon toko 25%, atau nilai ulangan 100%—semuanya memakai konsep persen!',
      teacherPrompt:
        'Tanyakan di mana lagi siswa sering melihat simbol "%" sehari-hari.',
      mainContent: {
        heading: 'Persen Ada di Sekitar Kita',
        body: 'Menguasai pecahan, desimal, dan persen bikin kamu jadi pembeli yang cerdas!',
      },
      visualIllustration: 'fraction-percent',
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'sd5-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Resep Minuman & Misi Master',
      title: 'Tantangan Koki: Resep Es Sirup Pecahan!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Untuk membuat segelas es jeruk segar, Bubu mencampur 1/2 liter air putih dan 1/4 liter sari jeruk. Berapa liter total minumannya?',
      teacherPrompt:
        'Hitung bersama: 1/2 + 1/4 = 2/4 + 1/4 = 3/4 liter (atau 0,75 liter)!',
      mainContent: {
        heading: 'Menghitung Takaran Resep Minuman',
        bulletPoints: [
          'Air putih = 1/2 liter = 2/4 liter.',
          'Sari jeruk = 1/4 liter.',
          'Total minuman = 2/4 + 1/4 = 3/4 liter!',
        ],
      },
      visualIllustration: 'equivalent-fractions',
    },
    {
      id: 'sd5-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Resep Minuman & Misi Master',
      title: 'Soal Bonus (+15 XP): Ubah 3/4 ke Persen!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus +15 XP! Jika teko minuman sudah terisi 3/4 bagian, berapa PERSEN bagian teko yang sudah terisi?',
      teacherPrompt:
        'Ajak siswa mengingat 3/4 = 75/100 = 75%!',
      mainContent: {
        heading: 'Soal Bonus Persen (+15 XP!)',
        subheading: 'Berapa persen nilai dari pecahan 3/4?',
      },
      visualIllustration: 'fraction-percent',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Bentuk persen (%) dari pecahan 3/4 adalah...',
        options: [
          { id: 'a', label: '75%', emoji: '🌟' },
          { id: 'b', label: '25%', emoji: '🔹' },
          { id: 'c', label: '50%', emoji: '🍕' },
          { id: 'd', label: '34%', emoji: '❌' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Juara!! 3/4 = 75/100 = 75%!',
        feedbackIncorrect: 'Kalikan atas dan bawah dengan 25: (3×25)/(4×25) = 75/100 = 75%!',
        hint: '3/4 = 0,75 = 75%!',
        isBonus: true,
      },
    },
    {
      id: 'sd5-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Resep Minuman & Misi Master',
      title: 'Rangkuman Master Pecahan Kelas 5',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene tuntas dengan cemerlang! Yuk ingat kembali 3 senjata utamamu!',
      teacherPrompt:
        'Minta 3 siswa membacakan masing-masing 1 poin rangkuman.',
      mainContent: {
        heading: '3 Kunci Master Pecahan',
        bulletPoints: [
          'Pecahan senilai dicari dengan mengali/membagi atas-bawah dengan angka sama.',
          'Tambah & kurang pecahan beda penyebut wajib disamakan penyebutnya pakai KPK.',
          '1/2 = 0,5 = 50% · 1/4 = 0,25 = 25% · 3/4 = 0,75 = 75%.',
        ],
      },
      visualIllustration: 'fraction-percent',
    },
    {
      id: 'sd5-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Resep Minuman & Misi Master',
      title: 'Master Pecahan! Misi Kelas 5 Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay!! Kamu resmi menyandang gelar Master Pecahan & KPK-FPB Kelas 5! Bubu bangga banget sama kamu!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Misi Matematika Kelas 5 Selesai!',
        subheading: 'Kompetensi Fase C yang kamu kuasai:',
        bulletPoints: [
          'Pecahan senilai & menyederhanakan dengan FPB.',
          'Penjumlahan & pengurangan pecahan menggunakan KPK.',
          'Konversi Pecahan, Desimal, Persen (%) & hitung diskon.',
        ],
        highlightFact: 'Lencana "Master Pecahan Kelas 5" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
