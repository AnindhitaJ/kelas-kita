import type { Lesson } from '../../../types/lesson';

export const smp7MtkS1PlsvLesson: Lesson = {
  id: 'smp7-mtk-s1-plsv',
  slug: 'smp7-mtk-s1-plsv',
  title: 'Persamaan Linear Satu Variabel (PLSV)',
  subtitle: 'Dari kalimat terbuka & tertutup, timbangan setara untuk mencari nilai x, hingga pertidaksamaan linear (PtLSV)!',
  subject: 'Matematika',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Kalimat Terbuka & Tertutup', 'Menyelesaikan PLSV', 'Pertidaksamaan Linear'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'algebra-balance',
  summary:
    'Bagaimana cara memecahkan misteri nilai x yang tersembunyi di dalam sebuah persamaan? Pakai prinsip timbangan setara! Yuk tuntaskan PLSV dan PtLSV dalam 4 Babak (18 Halaman) seru bareng Bubu!',
  learningObjectives: [
    'Membedakan kalimat tertutup (pernyataan benar/salah) dan kalimat terbuka yang memuat variabel.',
    'Menyelesaikan Persamaan Linear Satu Variabel (PLSV) menggunakan sifat kesetaraan.',
    'Memahami konsep Pertidaksamaan Linear Satu Variabel (PtLSV) termasuk aturan pembalikan tanda saat dikali/dibagi negatif.',
    'Memodelkan dan memecahkan masalah sehari-hari ke dalam bentuk PLSV dan PtLSV.',
  ],
  tags: ['PLSV', 'PtLSV', 'Persamaan Linear', 'Pertidaksamaan', 'Matematika SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'plsv-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Kalimat Terbuka & Tertutup',
      title: 'Detektif Persamaan: Pecahkan Nilai x!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Halo detektif matematika Kelas 7! Bubu di sini. Kalau sebelumnya kita baru kenalan dengan huruf x, sekarang saatnya kita BONGKAR berapa nilai x sebenarnya menggunakan PLSV!',
      teacherPrompt:
        'Tanyakan ke kelas: "Jika Ibu berkata: umurku ditambah 5 sama dengan 40, bisakah kalian langsung menebak umur Ibu?" (35!).',
      mainContent: {
        heading: 'Persamaan Linear Satu Variabel (PLSV)',
        subheading: 'Matematika SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Persamaan ibarat timbangan yang seimbang. Apa pun yang dilakukan di sisi kiri, harus dilakukan juga di sisi kanan agar tetap setara!',
        highlightFact: 'Kita akan menuntaskan 4 Babak dari kalimat terbuka sampai pertidaksamaan linear!',
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'plsv-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Kalimat Terbuka & Tertutup',
      title: 'Teka-Teki Pernyataan Benar, Salah, atau Misteri?',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Bandingkan dua kalimat ini: "Jakarta ibu kota Indonesia" (jelas BENAR) vs "x + 4 = 10" (belum tahu benar atau salah sebelum x diganti angka!).',
      teacherPrompt:
        'Minta siswa membuat 1 contoh kalimat tertutup yang salah (misal: "2 + 3 = 7") dan 1 contoh kalimat terbuka.',
      keyTakeaway:
        'Kalimat Tertutup sudah pasti nilai kebenarannya (Benar atau Salah). Kalimat Terbuka masih memuat variabel sehingga belum dapat ditentukan kebenarannya.',
      mainContent: {
        heading: 'Beda Kalimat Tertutup vs Kalimat Terbuka',
        bulletPoints: [
          'Kalimat Tertutup (Benar): 5 × 4 = 20.',
          'Kalimat Tertutup (Salah): 9 adalah bilangan genap.',
          'Kalimat Terbuka: x + 4 = 10 (kebenarannya bergantung pada nilai x).',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'plsv-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Kalimat Terbuka & Tertutup',
      title: 'Ciri Wajib PLSV (Linear Satu Variabel)',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Tidak semua persamaan itu PLSV lho! Supaya lolos jadi PLSV, harus memenuhi 3 syarat wajib: ada tanda sama dengan (=), hanya 1 jenis variabel, dan pangkat tertinggi variabelnya 1!',
      teacherPrompt:
        'Beri contoh bukan PLSV: x² + 2 = 6 (pangkat 2) dan x + y = 8 (ada 2 variabel).',
      keyTakeaway:
        'PLSV berbentuk umum ax + b = c (a ≠ 0): tanda "=", tepat 1 variabel, dan berpangkat 1.',
      mainContent: {
        heading: '3 Syarat Persamaan Linear Satu Variabel',
        bulletPoints: [
          'Memiliki tanda hubung sama dengan (=).',
          'Hanya memuat SATU variabel (misal hanya x saja, tidak ada y).',
          'Pangkat variabelnya adalah 1 (bukan x² atau x³).',
          'Contoh PLSV: 2x + 5 = 11 dan 3p - 4 = p + 8.',
        ],
      },
      visualIllustration: 'algebra-terms',
    },
    {
      id: 'plsv-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Kalimat Terbuka & Tertutup',
      title: 'Cek Cepat: Mana yang Termasuk PLSV?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk uji ketajaman matamu di Babak 1! Dari 4 pilihan di bawah ini, manakah yang merupakan Persamaan Linear Satu Variabel (PLSV)?',
      teacherPrompt:
        'Ajak siswa mengeliminasi opsi yang punya pangkat 2, punya 2 variabel, atau memakai tanda pertidaksamaan.',
      mainContent: {
        heading: 'Identifikasi Bentuk PLSV',
        subheading: 'Ingat 3 syarat: tanda "=", 1 variabel, pangkat 1!',
      },
      visualIllustration: 'algebra-mystery-box',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Manakah di antara bentuk matematika berikut yang merupakan PLSV?',
        options: [
          { id: 'a', label: '3x - 7 = 14', emoji: '⚖️' },
          { id: 'b', label: 'x² + 4 = 13', emoji: '📈' },
          { id: 'c', label: '2x + y = 10', emoji: '🔤' },
          { id: 'd', label: '4x - 1 > 7', emoji: '↔️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat sekali! 3x - 7 = 14 memakai tanda "=", hanya punya 1 variabel (x), dan pangkatnya 1!',
        feedbackIncorrect:
          'Cek lagi 3 syaratnya: x² berpangkat 2, 2x + y punya 2 variabel, dan 4x - 1 > 7 adalah pertidaksamaan.',
        hint: 'Cari yang punya tanda "=", satu huruf saja, dan tanpa kuadrat!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'plsv-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Menyelesaikan PLSV dengan Timbangan',
      title: 'Prinsip Timbangan Setara!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Bayangkan x + 5 = 12 seperti timbangan yang sejajar. Agar x sendirian di kiri, kurangi 5 di kiri DAN kurangi 5 di kanan! Hasilnya x = 7!',
      teacherPrompt:
        'Tekankan bahwa "pindah ruas ganti tanda" sebenarnya berasal dari prinsip menambah/mengurangi kedua ruas dengan bilangan yang sama.',
      keyTakeaway:
        'Kedua ruas persamaan boleh ditambah, dikurangi, dikali, atau dibagi bilangan yang sama (bukan nol) agar tetap setara.',
      mainContent: {
        heading: 'Menjaga Keseimbangan Kedua Ruas',
        bulletPoints: [
          'Persamaan awal: x + 5 = 12.',
          'Kurangi 5 di kedua ruas: x + 5 - 5 = 12 - 5.',
          'Hasil penyelesaian: x = 7.',
          'Cek kebenaran: 7 + 5 = 12 (Benar!).',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'plsv-s6',
      order: 6,
      type: 'content',
      chapterTitle: 'Babak 2: Menyelesaikan PLSV dengan Timbangan',
      title: 'PLSV Dua Langkah: 3x - 4 = 11',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Kalau ada koefisien di depan x seperti 3x - 4 = 11, selesaikan dalam 2 langkah rapi: singkirkan konstanta (-4) dulu, baru bagi dengan koefisien (3)!',
      teacherPrompt:
        'Tulis langkah vertikal di papan tulis agar siswa terbiasa menuliskan tanda "=" sejajar ke bawah.',
      keyTakeaway:
        'Strategi 2 langkah PLSV: (1) kumpulkan konstanta di satu ruas, (2) bagi kedua ruas dengan koefisien variabel.',
      mainContent: {
        heading: 'Langkah Rapi Menyelesaikan 3x - 4 = 11',
        bulletPoints: [
          'Langkah 1 — Tambah 4 di kedua ruas: 3x = 11 + 4 → 3x = 15.',
          'Langkah 2 — Bagi 3 di kedua ruas: x = 15 ÷ 3.',
          'Hasil akhir: x = 5!',
        ],
      },
      visualIllustration: 'algebra-terms',
    },
    {
      id: 'plsv-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Menyelesaikan PLSV dengan Timbangan',
      title: 'Pasangkan Persamaan dengan Nilai x-nya!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Saatnya beraksi! Bubu punya 6 kartu PLSV yang harus dipasangkan ke 3 nilai penyelesaian: x = 3, x = 5, atau x = 8. Yuk sortir semuanya!',
      teacherPrompt:
        'Dorong siswa mengecek cepat dengan substitusi mental (memasukkan nilai x ke persamaan).',
      mainContent: {
        heading: 'Sortir 6 PLSV ke Nilai x yang Tepat',
        subheading: 'Hitung atau uji substitusi untuk tiap kartu persamaan!',
      },
      visualIllustration: 'algebra-balance',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 kartu PLSV berikut ke keranjang penyelesaian x yang benar:',
        zones: [
          { id: 'x3', title: '🟣 x = 3', hint: 'Benar jika x diganti 3' },
          { id: 'x5', title: '🟡 x = 5', hint: 'Benar jika x diganti 5' },
          { id: 'x8', title: '🟢 x = 8', hint: 'Benar jika x diganti 8' },
        ],
        items: [
          { id: 'p1', label: 'x + 4 = 7', emoji: '🟣', targetZoneId: 'x3' },
          { id: 'p2', label: '2x = 10', emoji: '🟡', targetZoneId: 'x5' },
          { id: 'p3', label: 'x - 3 = 5', emoji: '🟢', targetZoneId: 'x8' },
          { id: 'p4', label: '4x - 2 = 10', emoji: '🟣', targetZoneId: 'x3' },
          { id: 'p5', label: '3x + 1 = 16', emoji: '🟡', targetZoneId: 'x5' },
          { id: 'p6', label: '2x - 6 = 10', emoji: '🟢', targetZoneId: 'x8' },
        ],
        feedbackCorrect:
          'Sempurna! Semua 6 persamaan mendarat di nilai x yang tepat!',
        feedbackIncorrect:
          'Coba masukkan nilai x ke masing-masing persamaan untuk mengecek apakah ruas kiri = ruas kanan!',
        hint: '4(3)-2 = 10 · 3(5)+1 = 16 · 2(8)-6 = 10!',
      },
    },
    {
      id: 'plsv-s8',
      order: 8,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Menyelesaikan PLSV dengan Timbangan',
      title: 'Variabel di Kedua Ruas: 5x - 3 = 2x + 9',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Gimana kalau variabel x muncul di kiri DAN di kanan? Tenang! Kumpulkan semua suku bervariabel x di kiri dan semua konstanta di kanan!',
      teacherPrompt:
        'Tunjukkan langkahnya: 5x - 2x = 9 + 3 → 3x = 12 → x = 4.',
      mainContent: {
        heading: 'Menyelesaikan 5x - 3 = 2x + 9',
        bulletPoints: [
          'Kurangi 2x di kedua ruas: 5x - 2x - 3 = 9 → 3x - 3 = 9.',
          'Tambah 3 di kedua ruas: 3x = 9 + 3 → 3x = 12.',
          'Bagi 3 di kedua ruas: x = 4!',
        ],
      },
      visualIllustration: 'algebra-mystery-box',
    },
    {
      id: 'plsv-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Menyelesaikan PLSV dengan Timbangan',
      title: 'Pecahkan: 4x + 6 = 2x + 18!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Giliranmu! Kumpulkan x di kiri dan angka di kanan pada persamaan 4x + 6 = 2x + 18. Berapa nilai x?',
      teacherPrompt:
        'Bimbing siswa: 4x - 2x = 18 - 6 → 2x = 12 → x = 6.',
      mainContent: {
        heading: 'Cari Nilai x dari 4x + 6 = 2x + 18',
        subheading: 'Kurangi 2x dan kurangi 6 di kedua ruas!',
      },
      visualIllustration: 'algebra-balance',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Penyelesaian dari persamaan 4x + 6 = 2x + 18 adalah x = ',
        sentenceAfter: '.',
        acceptedAnswers: ['6'],
        wordBank: ['6', '4', '12', '8'],
        placeholder: 'Nilai x...',
        feedbackCorrect:
          'Mantap! 4x - 2x = 18 - 6 → 2x = 12 → x = 6. Cek: 4(6)+6 = 30 dan 2(6)+18 = 30!',
        feedbackIncorrect:
          'Cek lagi pengurangannya: 4x - 2x = 2x dan 18 - 6 = 12. Lalu bagi 12 dengan 2!',
        hint: '2x = 12, maka x = 12 ÷ 2 = 6!',
      },
    },

    // ==================== BABAK 3 (Halaman 10–14) ====================
    {
      id: 'plsv-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Pertidaksamaan Linear (PtLSV)',
      title: 'Kenalan dengan 4 Tanda Pertidaksamaan!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Di dunia nyata sering ada batas minimal atau maksimal, seperti "tinggi minimal 120 cm" (t ≥ 120) atau "kecepatan kurang dari 60 km/jam" (v < 60). Inilah PtLSV!',
      teacherPrompt:
        'Minta siswa membedakan tanda "<" (kurang dari) dan "≤" (kurang dari atau sama dengan / maksimal).',
      keyTakeaway:
        '4 tanda PtLSV: < (kurang dari), > (lebih dari), ≤ (maksimal / paling banyak), ≥ (minimal / paling sedikit).',
      mainContent: {
        heading: 'Kamus 4 Simbol Pertidaksamaan',
        bulletPoints: [
          '< : kurang dari (contoh: x < 5 → 4, 3, 2, ...).',
          '> : lebih dari (contoh: x > 5 → 6, 7, 8, ...).',
          '≤ : kurang dari atau sama dengan / maksimal (5 ikut!).',
          '≥ : lebih dari atau sama dengan / minimal (5 ikut!).',
        ],
      },
      visualIllustration: 'algebra-terms',
    },
    {
      id: 'plsv-s11',
      order: 11,
      type: 'explanation',
      chapterTitle: 'Babak 3: Pertidaksamaan Linear (PtLSV)',
      title: 'ATURAN EMAS: Tanda Berbalik Saat Kali/Bagi Negatif!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'thinking',
      dialogueText:
        'Ini jebakan paling terkenal di PtLSV! Menyelesaikan PtLSV hampir sama persis dengan PLSV, KECUALI satu aturan sakti: jika kedua ruas dikali atau dibagi BILANGAN NEGATIF, tanda pertidaksamaan HARUS DIBALIK!',
      teacherPrompt:
        'Buktikan dengan angka sederhana: 2 < 5 itu benar; jika dikali -1 menjadi -2 > -5 (tanda wajib berbalik!).',
      keyTakeaway:
        'Jika kedua ruas PtLSV dikali atau dibagi bilangan NEGATIF, arah tanda pertidaksamaan WAJIB dibalik (< menjadi >, ≥ menjadi ≤)!',
      mainContent: {
        heading: 'Contoh Pembalikan Tanda pada -2x < 10',
        bulletPoints: [
          'Persamaan awal: -2x < 10.',
          'Bagi kedua ruas dengan -2 (bilangan negatif!).',
          'Tanda "<" BERBALIK menjadi ">" → x > -5!',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'plsv-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Pertidaksamaan Linear (PtLSV)',
      title: 'Benar atau Salah: Uji Jebakan Tanda Negatif!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Uji ketelitianmu! Apakah pernyataan penyelesaian pertidaksamaan berikut ini Benar atau Salah?',
      teacherPrompt:
        'Tanyakan ke kelas mengapa tanda pada -3x ≥ 12 harus berbalik menjadi ≤.',
      mainContent: {
        heading: 'Cek Aturan Pembalikan Tanda PtLSV',
        subheading: 'Perhatikan tanda pada koefisien -3 di depan x!',
      },
      visualIllustration: 'algebra-terms',
      interaction: {
        type: 'true-false',
        statement: 'Penyelesaian dari pertidaksamaan -3x ≥ 12 adalah x ≥ -4.',
        correctAnswer: false,
        feedbackCorrect:
          'Hebat, tidak terjebak! Karena dibagi bilangan negatif (-3), tanda ≥ harus berbalik menjadi ≤, sehingga jawabannya x ≤ -4!',
        feedbackIncorrect:
          'Eits, kena jebakan negatif! Saat membagi kedua ruas dengan -3, tanda ≥ wajib berbalik menjadi ≤ → x ≤ -4.',
        hint: 'Membagi dengan bilangan negatif (-3) membalik arah tanda pertidaksamaan!',
      },
    },
    {
      id: 'plsv-s13',
      order: 13,
      type: 'case-study',
      chapterTitle: 'Babak 3: Pertidaksamaan Linear (PtLSV)',
      title: 'Contoh PtLSV: Budget Jajan di Kantin!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Kamu bawa uang Rp20.000 untuk beli 1 jus seharga Rp8.000 dan beberapa kue seharga Rp3.000/buah. Berapa maksimal kue (k) yang bisa kamu beli?',
      teacherPrompt:
        'Susun modelnya di papan: 3.000k + 8.000 ≤ 20.000 → 3.000k ≤ 12.000 → k ≤ 4.',
      mainContent: {
        heading: 'Memodelkan Batas Anggaran dengan PtLSV',
        bulletPoints: [
          'Model PtLSV: 3.000k + 8.000 ≤ 20.000.',
          'Kurangi 8.000 di kedua ruas: 3.000k ≤ 12.000.',
          'Bagi 3.000 (positif, tanda tetap): k ≤ 4 → maksimal 4 kue!',
        ],
      },
      visualIllustration: 'algebra-mystery-box',
    },
    {
      id: 'plsv-s14',
      order: 14,
      type: 'activity',
      chapterTitle: 'Babak 3: Pertidaksamaan Linear (PtLSV)',
      title: 'Selesaikan PtLSV: 2x - 5 < 9!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yuk latihan satu soal PtLSV! Tentukan batas nilai x dari pertidaksamaan 2x - 5 < 9.',
      teacherPrompt:
        'Ingatkan siswa bahwa koefisien x positif (+2), jadi tanda < tidak perlu dibalik.',
      mainContent: {
        heading: 'Menentukan Himpunan Penyelesaian 2x - 5 < 9',
        subheading: 'Tambah 5 di kedua ruas, lalu bagi 2!',
      },
      visualIllustration: 'algebra-balance',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Penyelesaian dari pertidaksamaan 2x - 5 < 9 adalah x < ',
        sentenceAfter: '.',
        acceptedAnswers: ['7'],
        wordBank: ['7', '2', '14', '4'],
        placeholder: 'Angka...',
        feedbackCorrect:
          'Sip! 2x < 9 + 5 → 2x < 14 → x < 7!',
        feedbackIncorrect:
          'Tambahkan 5 dulu ke 9 (hasilnya 14), lalu bagi 14 dengan 2!',
        hint: '2x < 14, maka x < 14 ÷ 2 = 7!',
      },
    },

    // ==================== BABAK 4 (Halaman 15–18) ====================
    {
      id: 'plsv-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Studi Kasus: Keliling Taman Persegi Panjang!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Sebuah taman persegi panjang memiliki panjang (2x + 3) m dan lebar (x + 1) m. Jika keliling taman 38 m, bagaimana mencari nilai x?',
      teacherPrompt:
        'Tulis rumus keliling: 2(p + l) = 38 → p + l = 19 → (2x + 3) + (x + 1) = 19 → 3x + 4 = 19 → x = 5.',
      mainContent: {
        heading: 'Memecahkan Masalah Geometri dengan PLSV',
        bulletPoints: [
          'Keliling = 2 × (panjang + lebar) = 38 → panjang + lebar = 19.',
          'Substitusi aljabar: (2x + 3) + (x + 1) = 19 → 3x + 4 = 19.',
          'Selesaikan: 3x = 15 → x = 5 meter!',
        ],
      },
      visualIllustration: 'algebra-terms',
    },
    {
      id: 'plsv-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Tantangan HOTS Bonus (+15 XP)!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan HOTS Bonus +15 XP! Jumlah tiga bilangan bulat berurutan adalah 45. Berapakah bilangan yang PALING BESAR di antara ketiganya?',
      teacherPrompt:
        'Ajak siswa memisalkan 3 bilangan berurutan sebagai n, n + 1, dan n + 2: 3n + 3 = 45 → n = 14 → terbesar = 16!',
      mainContent: {
        heading: 'Penalaran PLSV HOTS (+15 XP Bonus!)',
        subheading: 'Misalkan 3 bilangan berurutan: n, (n + 1), dan (n + 2)!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Jumlah tiga bilangan bulat berurutan adalah 45. Bilangan yang paling besar adalah...',
        options: [
          { id: 'a', label: '16', emoji: '🏆' },
          { id: 'b', label: '14', emoji: '🔢' },
          { id: 'c', label: '15', emoji: '🎯' },
          { id: 'd', label: '17', emoji: '✨' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Brilian! n + (n+1) + (n+2) = 45 → 3n + 3 = 45 → 3n = 42 → n = 14. Ketiga bilangan itu 14, 15, 16, jadi yang terbesar adalah 16!',
        feedbackIncorrect:
          'Cek lagi: 14 + 15 + 16 = 45. Yang ditanyakan adalah bilangan PALING BESAR (n + 2)!',
        hint: 'Bilangan tengahnya adalah 45 ÷ 3 = 15, jadi ketiganya 14, 15, dan 16!',
        isBonus: true,
      },
    },
    {
      id: 'plsv-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Peta Konsep 4 Kunci PLSV & PtLSV',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 Halaman hampir rampung! Ini 4 poin sakti PLSV dan PtLSV yang bikin kamu kebal soal jebakan.',
      teacherPrompt:
        'Minta siswa menyebutkan kembali aturan pembalikan tanda pada PtLSV secara serempak.',
      mainContent: {
        heading: '4 Kunci Menguasai PLSV & PtLSV',
        bulletPoints: [
          'Kalimat terbuka memuat variabel; PLSV punya tanda "=", 1 variabel, berpangkat 1.',
          'Prinsip timbangan: perlakukan ruas kiri dan ruas kanan secara adil/sama.',
          'Kumpulkan suku bervariabel di satu ruas dan konstanta di ruas lainnya.',
          'Pada PtLSV, tanda pertidaksamaan WAJIB DIBALIK jika dikali/dibagi bilangan negatif!',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'plsv-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Detektif PLSV! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Keren maksimal!! Seluruh 18 Halaman PLSV & PtLSV Kelas 7 berhasil kamu taklukkan! Bubu angkat topi buat kamu!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas yang telah menuntaskan materi PLSV!',
      mainContent: {
        heading: 'Selamat! Persamaan & Pertidaksamaan Linear Dikuasai!',
        subheading: 'Seluruh 4 Babak Matematika Kelas 7 Semester 1 selesai:',
        bulletPoints: [
          'Membedakan kalimat terbuka, kalimat tertutup, dan syarat PLSV.',
          'Menyelesaikan PLSV satu langkah, dua langkah, dan variabel di kedua ruas.',
          'Menguasai PtLSV termasuk aturan pembalikan tanda negatif & tantangan HOTS.',
        ],
        highlightFact: 'Lencana "Equation Balancer Kelas 7" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
