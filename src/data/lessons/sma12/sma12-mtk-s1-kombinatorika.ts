import type { Lesson } from '../../../types/lesson';

export const sma12MtkS1KombinatorikaLesson: Lesson = {
  id: 'sma12-mtk-s1-kombinatorika',
  slug: 'seni-menghitung-peluang-permutasi-dan-kombinasi',
  title: 'Seni Menghitung Peluang: Permutasi & Kombinasi',
  subtitle: 'Dari keamanan PIN ATM 6 digit, Faktorial, Permutasi Siklis, hingga membedakan Permutasi vs Kombinasi!',
  subject: 'Matematika',
  level: 'SMA',
  grade: 12,
  semester: 1,
  phase: 'Fase F',
  topics: ['Aturan Perkalian & Faktorial', 'Permutasi & Permutasi Siklis', 'Kombinasi & Studi Kasus Panitia'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'pin-filling-slots',
  summary:
    'Seberapa aman PIN ATM 6 digit dari pembobolan, dan kapan kita harus memakai Permutasi vs Kombinasi di soal UTBK? Yuk kuasai Filling Slots, Faktorial, Permutasi Siklis, dan Kombinasi dalam 18 scene super tajam bareng Bubu!',
  learningObjectives: [
    'Menerapkan Aturan Penjumlahan, Aturan Perkalian (Filling Slots), dan notasi Faktorial (n!).',
    'Menghitung Permutasi P(n,r), Permutasi Unsur Sama, dan Permutasi Siklis (n - 1)!.',
    'Menghitung Kombinasi C(n,r) dan membedakan dengan tepat kapan memakai Permutasi vs Kombinasi.',
    'Menyelesaikan soal cerita kombinatorika bersyarat (tipe UTBK / SNBT).',
  ],
  tags: ['Kombinatorika', 'Permutasi', 'Kombinasi', 'Faktorial', 'UTBK', 'Matematika SMA Kelas 12'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'kmb-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Aturan Pencacahan & Faktorial',
      title: 'Seberapa Aman PIN ATM 6 Digit?',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Halo pejuang Kelas 12! Bubu siap nemenin persiapan ujian & UTBK-mu. Pernah penasaran ada berapa banyak kemungkinan PIN ATM 6 digit dari angka 0–9? Jawabannya 1.000.000 kemungkinan! Semua dihitung pakai Kombinatorika!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau PIN-nya cuma 4 digit vs 6 digit, berapa kali lipat peningkatannya?" (10.000 vs 1.000.000 = 100 kali lebih aman!).',
      mainContent: {
        heading: 'Seni Menghitung Peluang: Permutasi & Kombinasi',
        subheading: 'Matematika SMA Kelas 12 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Kaidah Pencacahan (Kombinatorika) adalah seni menghitung banyaknya susunan atau pilihan tanpa harus mendaftar satu per satu secara manual!',
        highlightFact: 'Bab ini termasuk materi paling sering muncul di UTBK-SNBT Penalaran Matematika!',
      },
      visualIllustration: 'pin-filling-slots',
    },
    {
      id: 'kmb-s2',
      order: 2,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Aturan Pencacahan & Faktorial',
      title: 'Aturan Penjumlahan vs Aturan Perkalian (Filling Slots)',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Biar nggak salah pilih operasi, pegang kata kuncinya: "ATAU" (pilihan terpisah) = TAMBAH; "DAN" (berpasangan/berurutan) = KALI!',
      teacherPrompt:
        'Contoh: punya 3 baju dan 2 celana → dipakai bersamaan (baju DAN celana) = 3 × 2 = 6 outfit!',
      keyTakeaway:
        'Aturan Penjumlahan (ATAU): m + n  |  Aturan Perkalian / Filling Slots (DAN / berurutan): m × n.',
      mainContent: {
        heading: 'Kapan Ditambah, Kapan Dikali?',
        bulletPoints: [
          'Aturan Penjumlahan: memilih 1 transportasi dari 3 bus ATAU 2 kereta → 3 + 2 = 5 cara.',
          'Aturan Perkalian (Filling Slots): memilih 1 baju (3) DAN 1 celana (2) → 3 × 2 = 6 outfit.',
        ],
      },
      visualIllustration: 'pin-filling-slots',
    },
    {
      id: 'kmb-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Aturan Pencacahan & Faktorial',
      title: 'Mengenal Notasi Faktorial (n!)',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Tanda seru (!) di Matematika bukan berarti angkanya lagi teriak ya, hehe—itu notasi Faktorial: perkalian mundur dari n sampai 1!',
      teacherPrompt:
        'Ingatkan definisi khusus penting: 0! = 1 dan 1! = 1.',
      keyTakeaway: 'n! = n × (n - 1) × (n - 2) × ... × 1.  Definisi khusus: 0! = 1 dan 1! = 1.',
      mainContent: {
        heading: 'Nilai Faktorial Populer',
        bulletPoints: [
          '3! = 3 × 2 × 1 = 6.',
          '4! = 4 × 3 × 2 × 1 = 24.',
          '5! = 5 × 4 × 3 × 2 × 1 = 120.',
        ],
      },
      visualIllustration: 'exponent-tower',
    },
    {
      id: 'kmb-s4',
      order: 4,
      type: 'activity',
      chapterTitle: 'Babak 1: Aturan Pencacahan & Faktorial',
      title: 'Hitung Kombinasi Outfit dengan Filling Slots!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Giliranmu pakai Filling Slots! Di lemari ada 4 kaus, 3 celana, dan 2 pasang sepatu. Berapa banyak setelan outfit berbeda yang bisa kamu pakai?',
      teacherPrompt:
        'Bimbing siswa mengalikan 4 × 3 × 2.',
      mainContent: {
        heading: 'Aturan Perkalian Outfit',
        subheading: '4 kaus × 3 celana × 2 sepatu = ...',
      },
      visualIllustration: 'pin-filling-slots',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Banyaknya variasi outfit berbeda dari 4 kaus, 3 celana, dan 2 pasang sepatu adalah 4 × 3 × 2 = ',
        sentenceAfter: ' setelan.',
        acceptedAnswers: ['24'],
        wordBank: ['24', '9', '12', '48'],
        placeholder: 'Hasil...',
        feedbackCorrect:
          'Tepat! Karena kaus, celana, dan sepatu dipakai bersamaan (DAN), hasilnya 4 × 3 × 2 = 24 setelan!',
        feedbackIncorrect:
          'Jangan dijumlahkan ya! Gunakan Aturan Perkalian: 4 × 3 × 2.',
        hint: '4 × 3 = 12, lalu 12 × 2 = 24!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'kmb-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Permutasi & Permutasi Siklis',
      title: 'Permutasi P(n, r): URUTAN DIPERHATIKAN!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Kalau posisi Juara 1 & Juara 2 ditukar antara Andi dan Budi, hasilnya JELAS BEDA kan? Nah, saat URUTAN PENTING (AB ≠ BA), gunakan PERMUTASI!',
      teacherPrompt:
        'Tulis rumus P(n, r) = n! / (n - r)!. Contoh: memilih Ketua & Sekretaris dari 5 kandidat → P(5, 2) = 5 × 4 = 20 cara.',
      keyTakeaway:
        'Permutasi (URUTAN PENTING, AB ≠ BA): P(n, r) = n! / (n - r)!. Contoh: Juara 1–2–3, Ketua–Sekretaris–Bendahara.',
      mainContent: {
        heading: 'Ciri Khas & Rumus Permutasi',
        bulletPoints: [
          'Kata kunci: juara/peringkat, jabatan berbeda, susunan angka/kode, urutan antrean.',
          'Contoh: Memilih Juara 1 & 2 dari 5 peserta → P(5, 2) = 5! / 3! = 5 × 4 = 20 cara.',
        ],
      },
      visualIllustration: 'perm-vs-comb',
    },
    {
      id: 'kmb-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Permutasi & Permutasi Siklis',
      title: 'Permutasi Unsur Sama & Permutasi Siklis',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Ada dua variasi spesial Permutasi yang favorit banget di soal ujian: susunan huruf yang punya huruf kembar (misal "KATA") dan duduk melingkar (Siklis)!',
      teacherPrompt:
        'Tunjukkan contoh: "KATA" (4 huruf, dua huruf A kembar) → 4! / 2! = 12 susunan; 5 orang duduk melingkar → (5 - 1)! = 4! = 24 cara!',
      keyTakeaway:
        'Unsur Sama: n! / (k₁! · k₂! ...)  |  Permutasi Siklis (melingkar): P_siklis = (n - 1)!.',
      mainContent: {
        heading: '2 Variasi Spesial Permutasi',
        bulletPoints: [
          'Permutasi Unsur Sama: bagi n! dengan faktorial jumlah unsur yang kembar.',
          'Permutasi Siklis (meja bundar): satu orang jadi patokan sehingga rumusnya (n - 1)!.',
        ],
      },
      visualIllustration: 'perm-vs-comb',
    },
    {
      id: 'kmb-s7',
      order: 7,
      type: 'explanation',
      chapterTitle: 'Babak 2: Permutasi & Permutasi Siklis',
      title: 'Kenapa Meja Bundar Rumusnya (n - 1)!?',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Di meja bundar tidak ada ujung kiri atau ujung kanan—kalau semua orang geser 1 kursi searah jarum jam, susunan tetangganya tetap SAMA! Makanya 1 orang dikunci sebagai patokan, sisanya (n - 1)!.',
      teacherPrompt:
        'Contoh cepat: 4 sahabat duduk melingkar → (4 - 1)! = 3! = 6 cara.',
      mainContent: {
        heading: 'Logika Permutasi Siklis',
        bulletPoints: [
          'Baris lurus (4 orang): 4! = 24 susunan.',
          'Meja bundar (4 orang): (4 - 1)! = 3! = 6 susunan.',
        ],
      },
      visualIllustration: 'perm-vs-comb',
    },
    {
      id: 'kmb-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Permutasi & Permutasi Siklis',
      title: 'Kuis Permutasi Siklis Meja Bundar!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk hitung cepat! Ada 5 pengurus OSIS duduk melingkar mengelilingi meja bundar untuk rapat. Berapa banyak susunan duduk berbeda yang mungkin?',
      teacherPrompt:
        'Ingatkan rumus (n - 1)! untuk n = 5.',
      mainContent: {
        heading: '5 Pengurus OSIS di Meja Bundar',
        subheading: 'Gunakan P_siklis = (5 - 1)! = 4!',
      },
      visualIllustration: 'perm-vs-comb',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Banyaknya cara 5 pengurus OSIS duduk mengelilingi sebuah meja bundar adalah...',
        options: [
          { id: 'a', label: '24 cara', emoji: '🎯' },
          { id: 'b', label: '120 cara', emoji: '🪑' },
          { id: 'c', label: '20 cara', emoji: '🔄' },
          { id: 'd', label: '6 cara', emoji: '📐' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat! P_siklis = (5 - 1)! = 4! = 4 × 3 × 2 × 1 = 24 cara!',
        feedbackIncorrect:
          'Hati-hati, 120 (5!) adalah untuk duduk berjajar lurus! Untuk meja bundar, gunakan (5 - 1)! = 4!.',
        hint: '(5 - 1)! = 4! = 4 × 3 × 2 × 1 = 24!',
      },
    },
    {
      id: 'kmb-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Permutasi & Permutasi Siklis',
      title: 'Kuis Susunan Huruf dengan Unsur Sama!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Satu lagi soal klasik Permutasi! Berapa banyak susunan huruf berbeda yang dapat dibentuk dari kata "BUBU"?',
      teacherPrompt:
        'BUBU punya 4 huruf, terdiri dari dua huruf B dan dua huruf U → 4! / (2! × 2!) = 24 / 4 = 6!',
      mainContent: {
        heading: 'Permutasi Huruf Kata "BUBU"',
        subheading: 'Total 4 huruf (2 huruf B dan 2 huruf U) → 4! / (2! · 2!)',
      },
      visualIllustration: 'perm-vs-comb',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Banyaknya susunan huruf berbeda dari kata "BUBU" adalah...',
        options: [
          { id: 'a', label: '6 susunan', emoji: '🦉' },
          { id: 'b', label: '24 susunan', emoji: '🔤' },
          { id: 'c', label: '12 susunan', emoji: '✏️' },
          { id: 'd', label: '4 susunan', emoji: '🔢' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Keren! 4! / (2! × 2!) = 24 / (2 × 2) = 24 / 4 = 6 susunan (BUBU, BBUU, BUUB, UUBB, UBBU, UBUB)!',
        feedbackIncorrect:
          'Karena ada 2 huruf B yang sama dan 2 huruf U yang sama, bagi 4! (24) dengan (2! × 2!) = 4!',
        hint: '24 dibagi (2 × 2) = 24 / 4 = 6!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'kmb-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Kombinasi & Duel Permutasi vs Kombinasi',
      title: 'Kombinasi C(n, r): URUTAN TIDAK DIPERHATIKAN!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Kalau kamu memilih 2 teman untuk masuk tim basket (Andi & Budi = Budi & Andi), urutannya NGGAK ngaruh! Di sinilah KOMBINASI beraksi!',
      teacherPrompt:
        'Tulis rumus C(n, r) = n! / (r! · (n - r)!). Jelaskan bahwa dibagi r! bertujuan membuang susunan yang dianggap sama.',
      keyTakeaway:
        'Kombinasi (URUTAN BEBAS, AB = BA): C(n, r) = n! / [r! · (n - r)!]. Contoh: tim, jabat tangan, ambil bola acak.',
      mainContent: {
        heading: 'Ciri Khas & Rumus Kombinasi',
        bulletPoints: [
          'Kata kunci: memilih tim/delegasi tanpa jabatan, jabat tangan, memilih soal, mengambil bola sekaligus.',
          'Contoh: Memilih 2 orang dari 5 calon tim → C(5, 2) = (5 × 4) / (2 × 1) = 10 cara.',
        ],
      },
      visualIllustration: 'perm-vs-comb',
    },
    {
      id: 'kmb-s11',
      order: 11,
      type: 'content',
      chapterTitle: 'Babak 3: Kombinasi & Duel Permutasi vs Kombinasi',
      title: 'Duel Penentuan: Kapan Permutasi, Kapan Kombinasi?',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Ini dia tabel pembanding yang paling menyelamatkan saat UTBK! Cukup tanyakan satu hal: "Kalau posisi dua orang ditukar, apakah hasilnya dianggap BEDA?"',
      teacherPrompt:
        'Uji cepat: "Ya, beda" → Permutasi. "Sama saja" → Kombinasi!',
      keyTakeaway:
        'Tukar posisi A & B: Jika hasilnya BEDA → PERMUTASI! Jika hasilnya SAMA SAJA → KOMBINASI!',
      mainContent: {
        heading: 'Tes Cepat Permutasi vs Kombinasi',
        bulletPoints: [
          'Ketua & Wakil (Andi ketua, Budi wakil ≠ Budi ketua, Andi wakil) → PERMUTASI.',
          'Jabat tangan (Andi salaman Budi = Budi salaman Andi) → KOMBINASI.',
        ],
      },
      visualIllustration: 'perm-vs-comb',
    },
    {
      id: 'kmb-s12',
      order: 12,
      type: 'activity',
      chapterTitle: 'Babak 3: Kombinasi & Duel Permutasi vs Kombinasi',
      title: 'Pilah 6 Studi Kasus: Permutasi vs Kombinasi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Waktunya latihan tajam! Kelompokkan 6 kasus soal cerita ini ke kotak Permutasi atau Kombinasi!',
      teacherPrompt:
        'Diskusikan ke-6 kasus bersama kelas menggunakan tes "tukar posisi A & B".',
      mainContent: {
        heading: 'Klasifikasi 6 Kasus Permutasi vs Kombinasi',
        subheading: 'Ingat: Urutan Penting = Permutasi · Urutan Bebas = Kombinasi!',
      },
      visualIllustration: 'perm-vs-comb',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 studi kasus soal cerita berikut ke Permutasi atau Kombinasi:',
        zones: [
          { id: 'perm', title: '🏆 Permutasi (Urutan Penting)', hint: 'AB ≠ BA (jabatan, juara, PIN)' },
          { id: 'komb', title: '🤝 Kombinasi (Urutan Bebas)', hint: 'AB = BA (tim, salaman, acak)' },
        ],
        items: [
          { id: 'juara', label: 'Menentukan Juara 1, 2, dan 3 lomba', emoji: '🏆', targetZoneId: 'perm' },
          { id: 'basket', label: 'Memilih 5 pemain inti tim basket', emoji: '🏀', targetZoneId: 'komb' },
          { id: 'pengurus', label: 'Memilih Ketua, Sekretaris & Bendahara', emoji: '📋', targetZoneId: 'perm' },
          { id: 'salaman', label: 'Menghitung banyak jabat tangan di rapat', emoji: '🤝', targetZoneId: 'komb' },
          { id: 'sandi', label: 'Menyusun kode PIN loker 4 angka beda', emoji: '🔒', targetZoneId: 'perm' },
          { id: 'bola', label: 'Mengambil 3 bola sekaligus dari kantong', emoji: '🎱', targetZoneId: 'komb' },
        ],
        feedbackCorrect:
          'Luar biasa! Kamu sudah anti-tertukar antara kasus Permutasi dan Kombinasi!',
        feedbackIncorrect:
          'Cek lagi ya: Juara, Pengurus berjabatan, dan PIN butuh urutan (Permutasi); Tim, Salaman, dan Ambil bola sekaligus tidak butuh urutan (Kombinasi).',
        hint: 'Juara, Pengurus, PIN → Permutasi; Tim basket, Salaman, Ambil bola → Kombinasi!',
      },
    },
    {
      id: 'kmb-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 3: Kombinasi & Duel Permutasi vs Kombinasi',
      title: 'Trik Hitung Cepat Kombinasi Tanpa Faktorial Panjang',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Pro-tip UTBK dari Bubu! Untuk menghitung C(8, 2), cukup kalikan 2 angka mundur dari 8 lalu bagi 2! → (8 × 7) / (2 × 1) = 28. Super kilat!',
      teacherPrompt:
        'Latih cepat di kelas: C(6, 2) = (6×5)/2 = 15; C(7, 2) = (7×6)/2 = 21!',
      mainContent: {
        heading: 'Shortcut Hitung Kombinasi',
        bulletPoints: [
          'C(n, 1) = n  |  C(n, n) = 1  |  C(n, 0) = 1.',
          'C(8, 2) = (8 × 7) / (2 × 1) = 28.',
          'Sifat simetri: C(10, 8) = C(10, 2) = (10 × 9) / 2 = 45!',
        ],
      },
      visualIllustration: 'perm-vs-comb',
    },
    {
      id: 'kmb-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Kombinasi & Duel Permutasi vs Kombinasi',
      title: 'Kuis Jabat Tangan di Pertemuan!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Cek kecepatan hitungmu! Dalam sebuah diskusi kelompok terdapat 6 siswa dan semuanya saling berjabat tangan tepat satu kali. Ada berapa jabat tangan yang terjadi?',
      teacherPrompt:
        '1 jabat tangan melibatkan 2 orang tanpa urutan → C(6, 2) = (6 × 5) / 2 = 15!',
      mainContent: {
        heading: 'Hitung Banyak Jabat Tangan 6 Siswa',
        subheading: 'Gunakan Kombinasi C(6, 2)!',
      },
      visualIllustration: 'perm-vs-comb',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Jika 6 siswa saling berjabat tangan satu sama lain tepat satu kali, banyaknya jabat tangan yang terjadi adalah...',
        options: [
          { id: 'a', label: '15 jabat tangan', emoji: '🤝' },
          { id: 'b', label: '30 jabat tangan', emoji: '👥' },
          { id: 'c', label: '12 jabat tangan', emoji: '🔢' },
          { id: 'd', label: '36 jabat tangan', emoji: '❌' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Kilat dan tepat! C(6, 2) = (6 × 5) / 2 = 15 jabat tangan!',
        feedbackIncorrect:
          '30 adalah Permutasi P(6, 2)! Karena A salaman B sama dengan B salaman A, bagi dengan 2! → 30 / 2 = 15.',
        hint: '(6 × 5) dibagi 2 sama dengan 15!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'kmb-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Panitia Bersyarat & Misi Penguasaan',
      title: 'Studi Kasus UTBK: Menyusun Panitia dengan Syarat!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Dari 4 siswa putra dan 3 siswa putri, akan dipilih tim panitia berisi 3 orang dengan syarat TEPAT 2 siswa putri dan 1 siswa putra. Gimana cara menghitungnya?',
      teacherPrompt:
        'Tunjukkan penggabungan Kombinasi + Aturan Perkalian: C(3, 2) × C(4, 1) = 3 × 4 = 12 cara!',
      mainContent: {
        heading: 'Kombinasi + Aturan Perkalian',
        bulletPoints: [
          'Pilih 2 putri dari 3 putri → C(3, 2) = 3 cara.',
          'Pilih 1 putra dari 4 putra → C(4, 1) = 4 cara.',
          'Karena dipilih bersamaan (DAN), kalikan keduanya → 3 × 4 = 12 tim panitia!',
        ],
      },
      visualIllustration: 'perm-vs-comb',
    },
    {
      id: 'kmb-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Panitia Bersyarat & Misi Penguasaan',
      title: 'Soal Bonus (+15 XP): Panitia Bersyarat!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus tipe SNBT (+15 XP)! Dari 5 putra dan 4 putri, akan dipilih 2 putra DAN 2 putri untuk mewakili sekolah di olimpiade. Berapa banyak cara pemilihannya?',
      teacherPrompt:
        'Hitung: C(5, 2) × C(4, 2) = 10 × 6 = 60 cara!',
      mainContent: {
        heading: 'Pilih 2 Putra & 2 Putri (+15 XP Bonus!)',
        subheading: 'Hitung C(5, 2) × C(4, 2)!',
      },
      visualIllustration: 'perm-vs-comb',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Dari 5 siswa putra dan 4 siswa putri, banyak cara memilih tim berisi 2 putra dan 2 putri adalah...',
        options: [
          { id: 'a', label: '60 cara', emoji: '🎯' },
          { id: 'b', label: '16 cara', emoji: '➕' },
          { id: 'c', label: '120 cara', emoji: '🏆' },
          { id: 'd', label: '40 cara', emoji: '📐' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Sempurna! C(5, 2) = 10 dan C(4, 2) = 6, lalu kalikan (aturan DAN): 10 × 6 = 60 cara!',
        feedbackIncorrect:
          'Jangan ditambah (10 + 6 = 16) ya! Karena memilih putra DAN putri bersamaan, kalikan C(5,2) × C(4,2) = 10 × 6.',
        hint: 'C(5,2) = 10 dan C(4,2) = 6 → 10 × 6 = 60!',
        isBonus: true,
      },
    },
    {
      id: 'kmb-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Panitia Bersyarat & Misi Penguasaan',
      title: 'Rangkuman Lengkap Kombinatorika Kelas 12',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene Kelas 12 tuntas! Simpan 4 kunci ini sebagai senjata andalanmu di UTBK-SNBT!',
      teacherPrompt:
        'Review singkat: ATAU = tambah, DAN = kali, Urutan penting = Permutasi, Urutan bebas = Kombinasi.',
      mainContent: {
        heading: '4 Poin Kunci Kombinatorika',
        bulletPoints: [
          'Penjumlahan (ATAU) vs Perkalian / Filling Slots (DAN) + Faktorial (0! = 1).',
          'Permutasi (urutan penting): P(n,r) = n!/(n-r)!, Unsur Sama, & Siklis (n-1)!.',
          'Kombinasi (urutan bebas): C(n,r) = n!/[r!(n-r)!].',
          'Kasus bersyarat: pecah per kelompok lalu gabungkan dengan Aturan Perkalian/Penjumlahan.',
        ],
      },
      visualIllustration: 'perm-vs-comb',
    },
    {
      id: 'kmb-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Panitia Bersyarat & Misi Penguasaan',
      title: 'Combinatorics Pro! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'GGWP, Pejuang Kampus Impian!! Kamu baru saja menuntaskan 18 scene Permutasi & Kombinasi Kelas 12! Semangat terus menuju ujian & UTBK!',
      teacherPrompt:
        'Berikan tepuk tangan dan semangat untuk seluruh siswa Kelas 12!',
      mainContent: {
        heading: 'Selamat! Bab Kombinatorika Fase F Tuntas!',
        subheading: 'Kompetensi Matematika SMA Kelas 12 yang dikuasai:',
        bulletPoints: [
          'Aturan pencacahan (Filling Slots) & operasi Faktorial.',
          'Permutasi biasa, unsur sama, dan permutasi siklis.',
          'Kombinasi & pemecahan soal cerita bersyarat tipe UTBK.',
        ],
        highlightFact: 'Lencana "Combinatorics Pro Fase F" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
