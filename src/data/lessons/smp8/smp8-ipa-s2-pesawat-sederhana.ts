import type { Lesson } from '../../../types/lesson';

export const smp8IpaS2PesawatSederhanaLesson: Lesson = {
  id: 'smp8-ipa-s2-pesawat-sederhana',
  slug: 'kekuatan-super-dengan-pesawat-sederhana',
  title: 'Kekuatan Super dengan Pesawat Sederhana',
  subtitle: 'Dari konsep Usaha (W = F·s), Tuas jenis 1–3, Katrol, Bidang Miring, hingga rangka lengan manusia!',
  subject: 'IPA',
  level: 'SMP',
  grade: 8,
  semester: 2,
  phase: 'Fase D',
  topics: ['Konsep Usaha (W = F·s)', 'Tuas Jenis 1, 2, 3 & KM', 'Katrol, Bidang Miring & Rangka Manusia'],
  estimatedMinutes: 35,
  coverTheme: 'mint',
  coverIllustration: 'lever-types',
  summary:
    'Bagaimana manusia zaman dulu bisa mengangkat batu raksasa tanpa truk derek? Rahasianya adalah Pesawat Sederhana! Yuk pelajari Usaha, Tuas, Katrol, Bidang Miring, sampai cara kerja otot lengan kita dalam 18 scene lengkap!',
  learningObjectives: [
    'Memahami syarat terjadinya Usaha (W = F · s) dalam Fisika.',
    'Membedakan Tuas Jenis 1, 2, dan 3 serta menghitung Keuntungan Mekanis (KM) tuas.',
    'Membandingkan Katrol Tetap, Katrol Bebas, Katrol Majemuk, dan Bidang Miring.',
    'Menghubungkan prinsip pesawat sederhana dengan kerja rangka dan otot manusia.',
  ],
  tags: ['Pesawat Sederhana', 'Usaha', 'Tuas', 'Katrol', 'Bidang Miring', 'IPA SMP Kelas 8'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'ps-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Konsep Usaha dalam Fisika',
      title: 'Memindahkan Batu Raksasa Tanpa Mesin!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Yo, tim sains Kelas 8! Pernah lihat gunting, gerobak dorong, atau jalan berkelok di pegunungan? Semuanya adalah "kekuatan super" Fisika bernama Pesawat Sederhana!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau kalian harus mengangkat batu 100 kg tanpa mesin, alat sederhana apa yang akan kalian pakai?"',
      mainContent: {
        heading: 'Kekuatan Super dengan Pesawat Sederhana',
        subheading: 'IPA SMP Kelas 8 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Pesawat sederhana adalah alat mekanik sederhana yang membantu melipatgandakan gaya atau mengubah arah gaya agar pekerjaan terasa jauh lebih ringan.',
        highlightFact: 'Pesawat sederhana bukan pesawat terbang ya, melainkan alat pengungkit, katrol, bidang miring, dan roda berporos!',
      },
      visualIllustration: 'pulley-inclined',
    },
    {
      id: 'ps-s2',
      order: 2,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Konsep Usaha dalam Fisika',
      title: 'Apa Itu Usaha (W = F · s)?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Hati-hati! Dalam Fisika, capek berkeringat belum tentu berarti ada Usaha! Usaha hanya terjadi jika gaya (F) berhasil membuat benda BERPINDAH tempat (s)!',
      teacherPrompt:
        'Minta 1 siswa mendorong dinding kelas selama 3 detik, lalu tanyakan: "Apakah dinding berpindah? Berarti berapa nilai Usahanya dalam Fisika?" (Nol!).',
      keyTakeaway: 'Rumus Usaha: W = F × s  (W = Joule, F = Newton, s = meter). Jika s = 0, maka W = 0!',
      mainContent: {
        heading: 'Syarat Terjadinya Usaha',
        bulletPoints: [
          'Ada Gaya (F) yang bekerja pada benda.',
          'Ada Perpindahan (s) searah dengan gaya tersebut.',
          'Contoh: mendorong meja 20 N hingga bergeser 3 m → W = 20 × 3 = 60 Joule.',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'ps-s3',
      order: 3,
      type: 'case-study',
      chapterTitle: 'Babak 1: Konsep Usaha dalam Fisika',
      title: 'Kenapa Mendorong Tembok Bernilai W = 0?',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Meski kamu mendorong tembok beton dengan gaya 500 Newton sampai ngos-ngosan, perpindahannya s = 0 meter. Jadi W = 500 × 0 = 0 Joule!',
      teacherPrompt:
        'Jelaskan bahwa energi kimia di otot memang terpakai jadi panas tubuh, tetapi usaha mekanik pada tembok tetap 0.',
      mainContent: {
        heading: 'Usaha Nol vs Usaha Positif',
        bulletPoints: [
          'Mendorong tembok yang diam → s = 0 → W = 0 Joule.',
          'Mengangkat koper dari lantai ke atas meja → ada perpindahan ke atas → W > 0 Joule.',
        ],
      },
      visualIllustration: 'human-arm-lever',
    },
    {
      id: 'ps-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Konsep Usaha dalam Fisika',
      title: 'True or False: Studi Kasus Usaha!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk cek pemahaman Babak 1! Baca kasus mobil mogok di bawah ini—BENAR atau SALAH?',
      teacherPrompt:
        'Minta kelas menjawab serempak BENAR atau SALAH beserta alasannya.',
      mainContent: {
        heading: 'Uji Konsep Usaha Fisika',
        subheading: 'Ingat rumus W = F × s!',
      },
      visualIllustration: 'pulley-inclined',
      interaction: {
        type: 'true-false',
        statement:
          'Jika Raka mendorong mobil mogok sekuat tenaga tetapi mobil tidak bergerak sedikit pun (s = 0), maka nilai usaha Fisika pada mobil tersebut adalah 0 Joule.',
        correctAnswer: true,
        feedbackCorrect:
          'Tepat sekali! Tanpa perpindahan (s = 0), hasil perkalian W = F × 0 selalu bernilai 0 Joule.',
        feedbackIncorrect:
          'Ingat definisi Fisika: Usaha = Gaya × Perpindahan. Kalau tidak berpindah, W = 0!',
        hint: 'Masukkan s = 0 ke dalam rumus W = F × s!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'ps-s5',
      order: 5,
      type: 'content',
      chapterTitle: 'Babak 2: Tuas (Pengungkit) & Rumus KM',
      title: '3 Titik Kunci pada Tuas / Pengungkit',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Tuas adalah batang pengungkit yang bertumpu pada satu titik. Ada 3 titik penting: Tumpu (T), Beban (B), dan Kuasa (K)!',
      teacherPrompt:
        'Jelaskan panjang Lengan Kuasa (lk = jarak T ke K) dan Lengan Beban (lb = jarak T ke B).',
      keyTakeaway: 'Semakin panjang Lengan Kuasa (lk), semakin kecil gaya yang dibutuhkan untuk mengangkat beban!',
      mainContent: {
        heading: 'Anatomi Tuas / Pengungkit',
        bulletPoints: [
          'Titik Tumpu (T): poros tempat tuas bertumpu.',
          'Titik Beban (B): tempat beban berat (w) diletakkan.',
          'Titik Kuasa (K): tempat tangan kita memberikan gaya (F).',
        ],
      },
      visualIllustration: 'lever-types',
    },
    {
      id: 'ps-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Tuas (Pengungkit) & Rumus KM',
      title: 'Trik Hafal Tuas Jenis 1, 2, dan 3: "T-B-K"!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Biar nggak ketukar jenis tuas, cukup lihat apa yang ada DI TENGAH! Hafalkan singkatan sakti: T-B-K (Tumpu, Beban, Kuasa)!',
      teacherPrompt:
        'Ulangi bersama kelas: "Jenis 1: Tumpu di tengah (Gunting)! Jenis 2: Beban di tengah (Gerobak)! Jenis 3: Kuasa di tengah (Pinset)!"',
      keyTakeaway: 'Yang di TENGAH: Jenis 1 = Tumpu (Gunting) · Jenis 2 = Beban (Gerobak) · Jenis 3 = Kuasa (Pinset).',
      mainContent: {
        heading: 'Perbedaan 3 Jenis Tuas',
        bulletPoints: [
          'Tuas Jenis 1 (T di tengah): Gunting, jungkat-jungkit, tang, linggis.',
          'Tuas Jenis 2 (B di tengah): Gerobak dorong roda satu, pemecah kemiri, pembuka tutup botol.',
          'Tuas Jenis 3 (K di tengah): Pinset, stapler, sekop, alat pancing.',
        ],
      },
      visualIllustration: 'lever-types',
    },
    {
      id: 'ps-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Tuas (Pengungkit) & Rumus KM',
      title: 'Sortir 6 Alat ke Jenis Tuas!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Waktunya praktik! Kelompokkan 6 alat sehari-hari ini ke Tuas Jenis 1, 2, atau 3!',
      teacherPrompt:
        'Ajak siswa membayangkan posisi tangan (Kuasa), engsel (Tumpu), dan benda yang dijepit/diangkat (Beban) pada tiap alat.',
      mainContent: {
        heading: 'Klasifikasi 6 Alat Tuas Sehari-Hari',
        subheading: 'Ingat singkatan T-B-K untuk posisi di tengah!',
      },
      visualIllustration: 'lever-types',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 alat berikut ke Jenis 1 (Tumpu tengah), Jenis 2 (Beban tengah), atau Jenis 3 (Kuasa tengah):',
        zones: [
          { id: 'j1', title: '✂️ Jenis 1 (Tumpu Tengah)', hint: 'Contoh: Gunting' },
          { id: 'j2', title: '🛞 Jenis 2 (Beban Tengah)', hint: 'Contoh: Gerobak dorong' },
          { id: 'j3', title: '🥢 Jenis 3 (Kuasa Tengah)', hint: 'Contoh: Pinset' },
        ],
        items: [
          { id: 'gunting', label: 'Gunting', emoji: '✂️', targetZoneId: 'j1' },
          { id: 'jungkat', label: 'Jungkat-jungkit', emoji: '⚖️', targetZoneId: 'j1' },
          { id: 'gerobak', label: 'Gerobak Dorong', emoji: '🛞', targetZoneId: 'j2' },
          { id: 'kemiri', label: 'Pemecah Kemiri', emoji: '🌰', targetZoneId: 'j2' },
          { id: 'pinset', label: 'Pinset', emoji: '🥢', targetZoneId: 'j3' },
          { id: 'stapler', label: 'Stapler', emoji: '📎', targetZoneId: 'j3' },
        ],
        feedbackCorrect:
          'Sempurna! Kamu sudah mahir mengenali Tuas Jenis 1, 2, dan 3 di kehidupan sehari-hari!',
        feedbackIncorrect:
          'Cek lagi titik tengahnya: Gunting & Jungkat-jungkit (Jenis 1), Gerobak & Pemecah Kemiri (Jenis 2), Pinset & Stapler (Jenis 3).',
        hint: 'Gunting/Jungkat = Jenis 1; Gerobak/Pemecah Kemiri = Jenis 2; Pinset/Stapler = Jenis 3.',
      },
    },
    {
      id: 'ps-s8',
      order: 8,
      type: 'explanation',
      chapterTitle: 'Babak 2: Tuas (Pengungkit) & Rumus KM',
      title: 'Rumus Keuntungan Mekanis (KM) Tuas',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Seberapa ringan sih sebuah tuas? Kita ukur pakai Keuntungan Mekanis (KM)! Makin besar KM, makin enteng beban yang diangkat!',
      teacherPrompt:
        'Tulis di papan: w × lb = F × lk, sehingga KM = w / F = lk / lb.',
      keyTakeaway: 'Rumus Tuas: w × lb = F × lk   |   Keuntungan Mekanis: KM = w / F = lk / lb.',
      mainContent: {
        heading: 'Menghitung Gaya Kuasa pada Tuas',
        bulletPoints: [
          'w = berat beban (N), F = gaya kuasa (N).',
          'lb = lengan beban (m), lk = lengan kuasa (m).',
          'Jika lk = 2 m dan lb = 0,5 m → KM = 2 / 0,5 = 4 kali lebih ringan!',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'ps-s9',
      order: 9,
      type: 'activity',
      chapterTitle: 'Babak 2: Tuas (Pengungkit) & Rumus KM',
      title: 'Hitung Gaya Kuasa Mengungkit Batu!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Yuk hitung! Batu seberat w = 400 N diungkit dengan lengan beban lb = 0,5 m dan lengan kuasa lk = 2 m. Berapa gaya kuasa F yang dibutuhkan?',
      teacherPrompt:
        'Bimbing siswa: F = (w × lb) / lk = (400 × 0,5) / 2 = 200 / 2 = 100 N!',
      mainContent: {
        heading: 'Gunakan Rumus w × lb = F × lk',
        subheading: '400 × 0,5 = F × 2',
      },
      visualIllustration: 'lever-types',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Gaya kuasa minimum yang diperlukan untuk mengangkat batu 400 N tersebut adalah ',
        sentenceAfter: ' Newton.',
        acceptedAnswers: ['100'],
        wordBank: ['100', '200', '400', '50'],
        placeholder: 'Hasil gaya...',
        feedbackCorrect:
          'Cepat dan tepat! Karena KM = 2 / 0,5 = 4, gaya yang dibutuhkan hanya 400 / 4 = 100 Newton!',
        feedbackIncorrect:
          'Cek lagi perkaliannya: 400 × 0,5 = 200, lalu bagi dengan lk = 2!',
        hint: '200 dibagi 2 sama dengan 100!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'ps-s10',
      order: 10,
      type: 'content',
      chapterTitle: 'Babak 3: Katrol, Bidang Miring & Rangka Manusia',
      title: 'Katrol Tetap, Bebas, & Majemuk',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Selain tuas, ada Katrol yang sering kita lihat di tiang bendera, sumur timba, hingga derek pelabuhan!',
      teacherPrompt:
        'Tekankan nilai KM: Katrol Tetap = 1 (mengubah arah gaya), Katrol Bebas = 2, Katrol Majemuk = jumlah tali penahan beban.',
      keyTakeaway: 'KM Katrol Tetap = 1 · KM Katrol Bebas = 2 · KM Katrol Majemuk = jumlah tali penahan beban (n).',
      mainContent: {
        heading: '3 Jenis Katrol & Keuntungan Mekanisnya',
        bulletPoints: [
          'Katrol Tetap (tiang bendera): KM = 1 (gaya sama, tapi lebih mudah menarik ke bawah).',
          'Katrol Bebas (katrol ikut bergerak): KM = 2 (gaya jadi setengahnya!).',
          'Katrol Majemuk (gabungan tetap + bebas): KM = jumlah tali yang menopang beban.',
        ],
      },
      visualIllustration: 'pulley-inclined',
    },
    {
      id: 'ps-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Katrol, Bidang Miring & Rangka Manusia',
      title: 'Bidang Miring: Kenapa Jalan Gunung Berkelok?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Pernah naik ke puncak gunung lewat jalan yang muter-muter berkelok? Itu bukan biar jauh, tapi supaya lintasannya (s) makin PANJANG sehingga tanjakannya landai dan ringan!',
      teacherPrompt:
        'Tulis rumus KM Bidang Miring = s / h (panjang lintasan dibagi tinggi). Makin landai (s besar), makin besar KM.',
      keyTakeaway: 'Bidang Miring: KM = s / h = w / F. Makin landai (s panjang), makin ringan dorongannya!',
      mainContent: {
        heading: 'Rahasia Bidang Miring',
        bulletPoints: [
          's = panjang papan/lintasan miring; h = ketinggian.',
          'Contoh sehari-hari: papan menaikkan drum ke truk, tangga, kapak, dan sekrup.',
          'Semakin panjang s untuk tinggi h yang sama, semakin besar Keuntungan Mekanisnya!',
        ],
      },
      visualIllustration: 'pulley-inclined',
    },
    {
      id: 'ps-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Katrol, Bidang Miring & Rangka Manusia',
      title: 'Pilih Bidang Miring Paling Ringan!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Untuk menaikkan kotak ke bak truk setinggi h = 1 meter, papan bidang miring manakah yang membuat dorongan paling ringan?',
      teacherPrompt:
        'Ajak siswa membandingkan rasio s / h dari keempat papan.',
      mainContent: {
        heading: 'Tantangan Bidang Miring',
        subheading: 'Ingat: KM = s / h (makin besar KM, makin ringan)!',
      },
      visualIllustration: 'pulley-inclined',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Untuk tinggi bak truk h = 1 m, papan bidang miring manakah yang paling ringan digunakan?',
        options: [
          { id: 'a', label: 'Papan panjang 1,5 meter (curam)', emoji: '📐' },
          { id: 'b', label: 'Papan panjang 2 meter', emoji: '📏' },
          { id: 'c', label: 'Papan panjang 4 meter (paling landai)', emoji: '🎯' },
          { id: 'd', label: 'Mengangkat vertikal langsung tanpa papan', emoji: '💪' },
        ],
        correctOptionId: 'c',
        feedbackCorrect:
          'Tepat! Papan 4 meter memiliki KM = 4 / 1 = 4, sehingga gaya dorong hanya seperempat berat kotak!',
        feedbackIncorrect:
          'Ingat ya: makin panjang dan landai papannya (s besar), makin kecil gaya yang dibutuhkan.',
        hint: 'Cari papan yang paling panjang dan paling landai!',
      },
    },
    {
      id: 'ps-s13',
      order: 13,
      type: 'content',
      chapterTitle: 'Babak 3: Katrol, Bidang Miring & Rangka Manusia',
      title: 'Pesawat Sederhana di Tubuh Kita!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Keren banget nih: tubuh manusia sendiri adalah mesin pesawat sederhana alami! Saat kamu mengangkat barbel dengan lengan bawah, itu menerapkan prinsip Tuas Jenis 3!',
      teacherPrompt:
        'Minta siswa menekuk siku seperti mengangkat barbel dan merasakan otot bisep (Kuasa) menarik tulang di antara Siku (Tumpu) dan Tangan (Beban).',
      mainContent: {
        heading: 'Prinsip Tuas pada Rangka & Otot Manusia',
        bulletPoints: [
          'Mengangkat barbel dengan lengan → Siku = Tumpu, Otot Bisep = Kuasa (di tengah), Barbel = Beban → Tuas Jenis 3.',
          'Mendongakkan kepala → Leher = Tumpu di tengah → Tuas Jenis 1.',
          'Berjinjit dengan ujung kaki → Ujung jari kaki = Tumpu, Berat tubuh = Beban di tengah → Tuas Jenis 2.',
        ],
      },
      visualIllustration: 'human-arm-lever',
    },
    {
      id: 'ps-s14',
      order: 14,
      type: 'explanation',
      chapterTitle: 'Babak 3: Katrol, Bidang Miring & Rangka Manusia',
      title: 'Kenapa Lengan Manusia Pakai Tuas Jenis 3?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Meskipun Tuas Jenis 3 punya KM < 1, keunggulannya adalah gerakan tangan jadi SUPER CEPAT dan jangkauannya luas—cocok buat melempar bola atau bermain bulu tangkis!',
      teacherPrompt:
        'Jelaskan trade-off Fisika: Tuas Jenis 3 menukar gaya lebih besar demi kecepatan dan rentang gerak yang lebar.',
      mainContent: {
        heading: 'Keunggulan Gerak pada Lengan',
        bulletPoints: [
          'Kontraksi otot bisep beberapa sentimeter saja membuat telapak tangan bergerak sangat cepat.',
          'Memungkinkan manusia melempar, menulis, dan bermain olahraga dengan lincah.',
        ],
      },
      visualIllustration: 'human-arm-lever',
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'ps-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Desain Gudang & Misi Penguasaan',
      title: 'Tantangan: Merancang Sistem Angkat Gudang!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Kamu diminta membantu petugas gudang mengangkat peti 600 N ke rak setinggi 3 meter dengan gaya tarikan maksimal hanya 150 N. Sistem katrol apa yang paling pas?',
      teacherPrompt:
        'Hitung bersama kelas: KM yang dibutuhkan = 600 / 150 = 4 → gunakan Katrol Majemuk dengan 4 tali penahan!',
      mainContent: {
        heading: 'Solusi Insinyur Gudang',
        bulletPoints: [
          'Beban w = 600 N, gaya maksimum F = 150 N.',
          'Keuntungan Mekanis yang dibutuhkan: KM = 600 / 150 = 4.',
          'Solusi: Pasang Katrol Majemuk (takal) dengan 4 tali penahan beban!',
        ],
      },
      visualIllustration: 'pulley-inclined',
    },
    {
      id: 'ps-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Desain Gudang & Misi Penguasaan',
      title: 'Soal Bonus (+15 XP): Katrol Majemuk!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus +15 XP! Jika beban seberat 900 N diangkat menggunakan katrol majemuk dengan 3 tali penahan beban (KM = 3), berapakah gaya tarik yang diperlukan?',
      teacherPrompt:
        'Ajak siswa menghitung cepat F = w / KM = 900 / 3.',
      mainContent: {
        heading: 'Hitung Gaya Katrol Majemuk (+15 XP!)',
        subheading: 'Gunakan rumus KM = w / F!',
      },
      visualIllustration: 'pulley-inclined',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Beban 900 N diangkat memakai katrol majemuk dengan KM = 3. Gaya tarik yang dibutuhkan adalah...',
        options: [
          { id: 'a', label: '300 Newton', emoji: '🎯' },
          { id: 'b', label: '450 Newton', emoji: '⚖️' },
          { id: 'c', label: '900 Newton', emoji: '🏋️' },
          { id: 'd', label: '2.700 Newton', emoji: '❌' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Mantap! F = w / KM = 900 / 3 = 300 Newton—tiga kali lebih ringan!',
        feedbackIncorrect:
          'Ingat ya, katrol majemuk memperkecil gaya: bagi berat beban (900 N) dengan KM (3)!',
        hint: '900 dibagi 3 sama dengan 300!',
        isBonus: true,
      },
    },
    {
      id: 'ps-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Desain Gudang & Misi Penguasaan',
      title: 'Rangkuman Kekuatan Pesawat Sederhana',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Keren! Semua konsep Usaha dan Pesawat Sederhana sudah kamu kuasai tuntas!',
      teacherPrompt:
        'Ulangi cepat 3 rumus utama bersama seluruh kelas.',
      mainContent: {
        heading: 'Peta Rumus Pesawat Sederhana',
        bulletPoints: [
          'Usaha: W = F × s (wajib ada perpindahan!).',
          'Tuas: T-B-K (Jenis 1-2-3), rumus KM = w / F = lk / lb.',
          'Katrol: Tetap (KM=1), Bebas (KM=2), Majemuk (KM=n tali).',
          'Bidang Miring: KM = s / h; Lengan manusia = Tuas Jenis 3.',
        ],
      },
      visualIllustration: 'lever-types',
    },
    {
      id: 'ps-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Desain Gudang & Misi Penguasaan',
      title: 'Physics Hero! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Luar biasa!! 18 scene Pesawat Sederhana tuntas dengan gemilang! Kamu sekarang melihat dunia dengan kacamata Fisika!',
      teacherPrompt:
        'Apresiasi seluruh kelas dengan tepuk tangan meriah!',
      mainContent: {
        heading: 'Selamat! Bab Pesawat Sederhana Tuntas!',
        subheading: 'Seluruh 4 Babak IPA Kelas 8 berhasil dikuasai:',
        bulletPoints: [
          'Konsep Usaha (W = F·s) dan kasus W = 0.',
          'Klasifikasi Tuas Jenis 1–3 & perhitungan Keuntungan Mekanis.',
          'Katrol, Bidang Miring, & mekanika rangka manusia.',
        ],
        highlightFact: 'Lencana "Simple Machine Engineer Kelas 8" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
