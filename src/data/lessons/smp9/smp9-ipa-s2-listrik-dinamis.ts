import type { Lesson } from '../../../types/lesson';

export const smp9IpaS2ListrikDinamisLesson: Lesson = {
  id: 'smp9-ipa-s2-listrik-dinamis',
  slug: 'arus-energi-listrik-dinamis-dan-rangkaian',
  title: 'Arus Energi: Listrik Dinamis & Rangkaian',
  subtitle: 'Dari analogi pipa air, Hukum Ohm (V = I·R), rangkaian Seri vs Paralel, hingga hitung tagihan kWh!',
  subject: 'IPA',
  level: 'SMP',
  grade: 9,
  semester: 2,
  phase: 'Fase D',
  topics: ['Arus, Tegangan & Hukum Ohm', 'Konduktor vs Isolator', 'Rangkaian Seri, Paralel & Energi kWh'],
  estimatedMinutes: 35,
  coverTheme: 'cyan',
  coverIllustration: 'series-vs-parallel',
  summary:
    'Bagaimana energi listrik dari PLTA bisa mengalir ribuan kilometer hingga mengisi baterai HP-mu? Yuk bedah tuntas Hukum Ohm, konduktor-isolator, rangkaian seri vs paralel, sampai cara menghitung tagihan listrik rumah dalam 18 scene seru!',
  learningObjectives: [
    'Memahami konsep Arus Listrik (I), Tegangan (V), dan Hambatan (R) serta arah aliran elektron vs arus konvensional.',
    'Menerapkan Hukum Ohm (V = I · R) untuk menghitung kuat arus, tegangan, dan hambatan.',
    'Membedakan bahan Konduktor, Isolator, dan Semikonduktor.',
    'Membandingkan rangkaian Seri vs Paralel serta menghitung pemakaian energi listrik (kWh).',
  ],
  tags: ['Listrik Dinamis', 'Hukum Ohm', 'Seri Paralel', 'Energi Listrik', 'IPA SMP Kelas 9'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'lis-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Konsep Arus, Tegangan & Hambatan',
      title: 'Dari PLTA Sampai ke Charger HP-mu!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Yo, sobat sains Kelas 9! Pernah kepikiran gimana listrik dari pembangkit PLTA di gunung bisa langsung nyalain lampu kamar dan ngecas HP-mu dalam sekejap? Yuk bedah rahasia Listrik Dinamis bareng Bubu!',
      teacherPrompt:
        'Tanyakan ke kelas: "Apa yang terjadi kalau salah satu lampu di ruang tamu mati—apakah TV dan kulkas ikut mati?" (Ini pengantar ke rangkaian paralel!).',
      mainContent: {
        heading: 'Arus Energi: Listrik Dinamis & Rangkaian',
        subheading: 'IPA SMP Kelas 9 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Listrik dinamis mempelajari muatan listrik yang mengalir (bergerak) melalui penghantar dalam rangkaian tertutup.',
        highlightFact: 'Syarat wajib arus listrik mengalir: harus ada sumber tegangan (beda potensial) DAN rangkaian tertutup!',
      },
      visualIllustration: 'series-vs-parallel',
    },
    {
      id: 'lis-s2',
      order: 2,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Konsep Arus, Tegangan & Hambatan',
      title: 'Analogi Pipa Air: V, I, dan R!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Biar gampang dibayangin, anggap kabel listrik itu kayak pipa air! Tegangan (V) adalah dorongan pompanya, Arus (I) adalah derasnya aliran air, dan Hambatan (R) adalah bagian pipa yang sempit!',
      teacherPrompt:
        'Tunjuk 3 label pada ilustrasi pipa air: V (Volt = dorongan), I (Ampere = aliran), R (Ohm = penyempitan/hambatan).',
      keyTakeaway:
        'V = Tegangan (Volt) · I = Kuat Arus (Ampere) · R = Hambatan (Ohm / Ω).',
      mainContent: {
        heading: '3 Besaran Utama Listrik Dinamis',
        bulletPoints: [
          'Tegangan / Beda Potensial (V, satuan Volt): energi pendorong muatan listrik.',
          'Kuat Arus Listrik (I, satuan Ampere): banyaknya muatan yang mengalir tiap detik (I = Q / t).',
          'Hambatan Listrik (R, satuan Ohm / Ω): penghambat laju aliran arus di penghantar.',
        ],
      },
      visualIllustration: 'electric-water-analogy',
    },
    {
      id: 'lis-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Konsep Arus, Tegangan & Hambatan',
      title: 'Arah Arus Konvensional vs Aliran Elektron',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Awas jebakan ujian! Arah arus listrik konvensional dan arah aliran elektron itu SALING BERLAWANAN lho!',
      teacherPrompt:
        'Ingatkan siswa: Elektron bermuatan negatif (-), jadi ia mengalir dari kutub NEGATIF ke POSITIF; sedangkan Arus Konvensional disepakati dari POSITIF ke NEGATIF.',
      keyTakeaway:
        'Arus Konvensional: Kutub (+) → Kutub (-)  |  Aliran Elektron: Kutub (-) → Kutub (+).',
      mainContent: {
        heading: 'Dua Arah yang Saling Berlawanan',
        bulletPoints: [
          'Aliran Elektron (muatan negatif): bergerak dari kutub NEGATIF (potensial rendah) ke kutub POSITIF (potensial tinggi).',
          'Arus Listrik Konvensional: disepakati mengalir dari kutub POSITIF (+) ke kutub NEGATIF (-).',
        ],
      },
      visualIllustration: 'electric-water-analogy',
    },
    {
      id: 'lis-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Konsep Arus, Tegangan & Hambatan',
      title: 'Kuis Arah Elektron vs Arus Konvensional!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Cek pemahaman Babak 1 dulu! Pernyataan manakah yang BENAR tentang arah aliran elektron dalam rangkaian baterai?',
      teacherPrompt:
        'Beri waktu 10 detik bagi siswa memilih opsi A, B, C, atau D.',
      mainContent: {
        heading: 'Uji Konsep Arah Aliran Listrik',
        subheading: 'Ingat sifat muatan negatif elektron!',
      },
      visualIllustration: 'electric-water-analogy',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Di luar sumber baterai pada rangkaian tertutup, bagaimana arah aliran elektron dibandingkan arus konvensional?',
        options: [
          { id: 'a', label: 'Elektron mengalir dari kutub (-) ke (+), berlawanan dengan arus konvensional', emoji: '⚡' },
          { id: 'b', label: 'Elektron mengalir dari kutub (+) ke (-), searah arus konvensional', emoji: '🔋' },
          { id: 'c', label: 'Elektron diam dan tidak pernah bergerak di kabel', emoji: '🧱' },
          { id: 'd', label: 'Arus listrik mengalir meskipun sakelar terbuka (putus)', emoji: '🔌' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat sekali! Elektron bermuatan negatif sehingga tertarik menuju kutub positif (+), berlawanan dengan arah arus konvensional (+ ke -).',
        feedbackIncorrect:
          'Ingat: elektron bermuatan negatif (-) sehingga ia mengalir dari kutub negatif (-) menuju kutub positif (+)!',
        hint: 'Elektron bergerak dari (-) ke (+), berlawanan dengan arus konvensional!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'lis-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Hukum Ohm & Bahan Penghantar',
      title: 'Segitiga Sakti Hukum Ohm (V = I · R)',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Georg Simon Ohm menemukan hubungan super rapi antara Tegangan, Arus, dan Hambatan. Cukup tutup huruf yang dicari di segitiga ini!',
      teacherPrompt:
        'Peragakan menutup 1 huruf segitiga: tutup V → I×R; tutup I → V/R; tutup R → V/I.',
      keyTakeaway: 'Hukum Ohm: V = I × R   |   I = V / R   |   R = V / I.',
      mainContent: {
        heading: 'Cara Menggunakan Segitiga Hukum Ohm',
        bulletPoints: [
          'Mencari Tegangan (V): V = I × R.',
          'Mencari Kuat Arus (I): I = V / R (makin besar hambatan, makin kecil arus).',
          'Mencari Hambatan (R): R = V / I.',
        ],
      },
      visualIllustration: 'ohm-triangle',
    },
    {
      id: 'lis-s6',
      order: 6,
      type: 'explanation',
      chapterTitle: 'Babak 2: Hukum Ohm & Bahan Penghantar',
      title: 'Contoh Hitung Kuat Arus pada Lampu Senter',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Misal baterai 6 Volt dihubungkan ke bohlam berhambatan 3 Ohm. Berapa kuat arus yang mengalir? Tinggal bagi: I = V / R = 6 / 3 = 2 Ampere!',
      teacherPrompt:
        'Tekankan pentingnya mengecek satuan SI: Volt, Ampere, dan Ohm.',
      mainContent: {
        heading: 'Contoh Penerapan Hukum Ohm',
        bulletPoints: [
          'Diketahui: V = 6 Volt, R = 3 Ω.',
          'Ditanya: Kuat arus I = ?',
          'Jawab: I = V / R = 6 / 3 = 2 Ampere.',
        ],
      },
      visualIllustration: 'ohm-triangle',
    },
    {
      id: 'lis-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Hukum Ohm & Bahan Penghantar',
      title: 'Hitung Kuat Arus dengan Hukum Ohm!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Giliranmu! Sebuah rangkaian memiliki tegangan V = 12 Volt dan hambatan R = 4 Ohm. Lengkapi hasil kuat arus I berikut!',
      teacherPrompt:
        'Ajak siswa membagi 12 Volt dengan 4 Ohm.',
      mainContent: {
        heading: 'Hitung I dari V = 12 V dan R = 4 Ω',
        subheading: 'Gunakan rumus I = V / R!',
      },
      visualIllustration: 'ohm-triangle',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Berdasarkan Hukum Ohm (I = V / R), kuat arus yang mengalir pada rangkaian 12 V dengan hambatan 4 Ω adalah ',
        sentenceAfter: ' Ampere.',
        acceptedAnswers: ['3'],
        wordBank: ['3', '48', '8', '16'],
        placeholder: 'Hasil arus...',
        feedbackCorrect:
          'Mantap! I = 12 / 4 = 3 Ampere!',
        feedbackIncorrect:
          'Hati-hati jangan dikali ya! Untuk mencari I, bagi V dengan R: 12 / 4.',
        hint: '12 dibagi 4 sama dengan 3!',
      },
    },
    {
      id: 'lis-s8',
      order: 8,
      type: 'content',
      chapterTitle: 'Babak 2: Hukum Ohm & Bahan Penghantar',
      title: 'Konduktor, Isolator, & Semikonduktor',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Kenapa bagian dalam kabel terbuat dari tembaga, sedangkan kulit luarnya dibungkus plastik atau karet? Karena perbedaan sifat daya hantar listriknya!',
      teacherPrompt:
        'Jelaskan peran Semikonduktor (Silikon & Germanium) sebagai bahan utama chip prosesor di HP dan laptop!',
      keyTakeaway:
        'Konduktor = mudah menghantar (logam) · Isolator = menghambat/pelindung (karet, plastik) · Semikonduktor = chip elektronik (silikon).',
      mainContent: {
        heading: '3 Kelompok Bahan Penghantar Listrik',
        bulletPoints: [
          'Konduktor: hambatan sangat kecil, mudah menghantarkan listrik (tembaga, perak, aluminium, besi).',
          'Isolator: hambatan sangat besar, tidak menghantarkan listrik (karet, plastik, kayu kering, kaca).',
          'Semikonduktor: menghantar listrik dalam kondisi tertentu (silikon, germanium — otak dari chip HP & komputer!).',
        ],
      },
      visualIllustration: 'electric-water-analogy',
    },
    {
      id: 'lis-s9',
      order: 9,
      type: 'activity',
      chapterTitle: 'Babak 2: Hukum Ohm & Bahan Penghantar',
      title: 'Pilah 6 Bahan: Konduktor vs Isolator!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Waktunya sortir di lab! Kelompokkan 6 bahan berikut ke kotak Konduktor atau Isolator!',
      teacherPrompt:
        'Diskusikan cepat ke-6 bahan bersama kelas untuk melatih keselamatan listrik sehari-hari.',
      mainContent: {
        heading: 'Klasifikasi 6 Bahan Listrik',
        subheading: 'Bedakan mana penghantar listrik dan mana pelindung/isolator!',
      },
      visualIllustration: 'electric-water-analogy',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 bahan berikut ke kategori Konduktor atau Isolator:',
        zones: [
          { id: 'konduktor', title: '⚡ Konduktor', hint: 'Mudah menghantarkan listrik' },
          { id: 'isolator', title: '🛡️ Isolator', hint: 'Menghambat / melindungi dari setrum' },
        ],
        items: [
          { id: 'tembaga', label: 'Kawat Tembaga', emoji: '🟠', targetZoneId: 'konduktor' },
          { id: 'karet', label: 'Sarung Tangan Karet', emoji: '🧤', targetZoneId: 'isolator' },
          { id: 'aluminium', label: 'Aluminium', emoji: '🪙', targetZoneId: 'konduktor' },
          { id: 'plastik', label: 'Pembungkus Plastik', emoji: '🔌', targetZoneId: 'isolator' },
          { id: 'besi', label: 'Paku Besi', emoji: '🔩', targetZoneId: 'konduktor' },
          { id: 'kayu', label: 'Kayu Kering', emoji: '🪵', targetZoneId: 'isolator' },
        ],
        feedbackCorrect:
          'Sempurna! Logam (tembaga, aluminium, besi) adalah konduktor, sedangkan karet, plastik, dan kayu kering adalah isolator!',
        feedbackIncorrect:
          'Cek lagi ya: semua logam masuk Konduktor, sedangkan karet, plastik, dan kayu kering masuk Isolator.',
        hint: 'Konduktor = Tembaga, Aluminium, Besi; Isolator = Karet, Plastik, Kayu Kering!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'lis-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Rangkaian Seri vs Paralel',
      title: 'Perbandingan Rangkaian Seri & Paralel',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Masuk Babak 3! Lihat dua diagram lampu di samping. Pada rangkaian Seri cuma ada 1 jalur kabel, sedangkan Paralel punya jalur bercabang!',
      teacherPrompt:
        'Bandingkan efek ketika 1 lampu putus: pada Seri seluruh rangkaian terbuka (semua padam); pada Paralel cabang lain tetap tertutup (tetap menyala)!',
      keyTakeaway:
        'Seri (1 jalur): 1 putus → semua padam, Rs = R₁ + R₂.  |  Paralel (bercabang): 1 putus → lain tetap nyala, 1/Rp = 1/R₁ + 1/R₂.',
      mainContent: {
        heading: 'Seri vs Paralel dalam Sekilas',
        bulletPoints: [
          'Rangkaian Seri: disusun berurutan (1 jalur), arus sama di tiap lampu, jika 1 padam semua ikut padam.',
          'Rangkaian Paralel: disusun bercabang, tegangan tiap cabang sama, jika 1 lampu dimatikan lampu lain tetap menyala terang!',
        ],
      },
      visualIllustration: 'series-vs-parallel',
    },
    {
      id: 'lis-s11',
      order: 11,
      type: 'question',
      chapterTitle: 'Babak 3: Rangkaian Seri vs Paralel',
      title: 'True or False: Instalasi Listrik Rumah!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Menurutmu, kenapa instalasi lampu dan stopkontak di rumah kita dipasang secara PARALEL?',
      teacherPrompt:
        'Minta siswa menjawab BENAR atau SALAH sambil membayangkan sakelar kamar tidur vs ruang tamu.',
      mainContent: {
        heading: 'Cek Fakta Instalasi Listrik Rumah',
        subheading: 'Benar atau Salah pernyataan berikut?',
      },
      visualIllustration: 'series-vs-parallel',
      interaction: {
        type: 'true-false',
        statement:
          'Instalasi listrik di rumah dipasang secara Paralel agar saat lampu kamar dimatikan, lampu ruang tamu dan kulkas tetap bisa menyala dengan tegangan penuh.',
        correctAnswer: true,
        feedbackCorrect:
          '100% Benar! Rangkaian paralel membuat tiap perangkat bisa dinyalakan/dimatikan secara independen dengan tegangan yang sama (220 V).',
        feedbackIncorrect:
          'Bayangkan kalau rumah dipasang Seri: setiap kamu mematikan lampu kamar, kulkas dan Wi-Fi ikut mati semua!',
        hint: 'Rangkaian paralel bercabang memungkinkan tiap alat menyala atau mati sendiri-sendiri!',
      },
    },
    {
      id: 'lis-s12',
      order: 12,
      type: 'explanation',
      chapterTitle: 'Babak 3: Rangkaian Seri vs Paralel',
      title: 'Menghitung Hambatan Pengganti Seri & Paralel',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Cara hitung hambatan totalnya juga gampang banget! Untuk Seri tinggal dijumlahkan, untuk Paralel pakai penjumlahan pecahan!',
      teacherPrompt:
        'Beri contoh cepat: R₁ = 6 Ω dan R₂ = 6 Ω. Jika Seri → 6 + 6 = 12 Ω. Jika Paralel → 1/Rp = 1/6 + 1/6 = 2/6 → Rp = 3 Ω!',
      keyTakeaway: 'Seri: Rs = R₁ + R₂ (hambatan membesar)  |  Paralel: 1/Rp = 1/R₁ + 1/R₂ (hambatan mengecil!).',
      mainContent: {
        heading: 'Contoh Hitung R₁ = 6 Ω dan R₂ = 6 Ω',
        bulletPoints: [
          'Disusun Seri: Rs = 6 + 6 = 12 Ω.',
          'Disusun Paralel: 1/Rp = 1/6 + 1/6 = 2/6 → dibalik jadi Rp = 6/2 = 3 Ω!',
          'Trik cepat 2 resistor sama besar paralel: tinggal dibagi 2!',
        ],
      },
      visualIllustration: 'ohm-triangle',
    },
    {
      id: 'lis-s13',
      order: 13,
      type: 'content',
      chapterTitle: 'Babak 3: Rangkaian Seri vs Paralel',
      title: 'Analisis Kecerahan Lampu: Seri vs Paralel',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Jika 2 lampu identik dihubungkan ke baterai yang sama, rangkaian mana yang nyala lampunya LEBIH TERANG? Ternyata Paralel!',
      teacherPrompt:
        'Jelaskan alasannya: pada Paralel tiap lampu mendapat tegangan penuh dari baterai, sedangkan pada Seri tegangan baterai terbagi dua!',
      mainContent: {
        heading: 'Mengapa Lampu Paralel Lebih Terang?',
        bulletPoints: [
          'Pada rangkaian Seri, tegangan baterai dibagi ke semua lampu → nyala lebih redup.',
          'Pada rangkaian Paralel, tiap lampu menerima tegangan penuh yang sama → nyala jauh lebih terang!',
        ],
      },
      visualIllustration: 'series-vs-parallel',
    },
    {
      id: 'lis-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Rangkaian Seri vs Paralel',
      title: 'Kuis Analisis Kecerahan & Hambatan!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Cek pemahaman Babak 3! Dua resistor masing-masing 10 Ω disusun secara PARALEL. Berapakah hambatan penggantinya?',
      teacherPrompt:
        'Ajak siswa memakai rumus 1/Rp = 1/10 + 1/10 atau trik cepat bagi 2!',
      mainContent: {
        heading: 'Hitung Hambatan Paralel 10 Ω & 10 Ω',
        subheading: '1/Rp = 1/10 + 1/10 = 2/10 → jangan lupa dibalik!',
      },
      visualIllustration: 'series-vs-parallel',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Dua hambatan identik masing-masing 10 Ω dirangkai secara PARALEL. Hambatan penggantinya adalah...',
        options: [
          { id: 'a', label: '5 Ω', emoji: '🎯' },
          { id: 'b', label: '20 Ω', emoji: '➕' },
          { id: 'c', label: '10 Ω', emoji: '⚖️' },
          { id: 'd', label: '100 Ω', emoji: '✖️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat banget! 1/Rp = 1/10 + 1/10 = 2/10, lalu dibalik menjadi Rp = 10/2 = 5 Ω!',
        feedbackIncorrect:
          'Hati-hati, 20 Ω adalah hasil rangkaian SERI! Untuk Paralel, gunakan 1/Rp = 1/10 + 1/10 lalu balik pecahannya.',
        hint: '10/2 = 5 Ω!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'lis-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Energi Listrik (kWh) & Hemat Energi',
      title: 'Menghitung Pemakaian Energi Listrik (kWh) di Rumah!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Babak Final! Pernah lihat meteran listrik di depan rumah yang satuannya kWh (kilowatt-hour)? Yuk belajar cara menghitung pemakaian energi listrik biar bisa bantu orang tua hemat tagihan!',
      teacherPrompt:
        'Jelaskan rumus W = P × t (Daya dalam kW × waktu dalam jam) dan tips hemat listrik seperti memakai lampu LED dan mencabut charger saat tidak dipakai.',
      keyTakeaway: 'Energi Listrik: W = P × t  (1 kWh = 1.000 Watt digunakan selama 1 jam).',
      mainContent: {
        heading: 'Rumus kWh & 3 Tips Hemat Listrik',
        bulletPoints: [
          'Rumus: W (kWh) = Daya (Watt) × Waktu (jam) ÷ 1.000.',
          'Gunakan lampu LED hemat energi (daya jauh lebih kecil tapi tetap terang).',
          'Matikan lampu & cabut charger yang sudah penuh agar tidak ada daya standby terbuang.',
        ],
      },
      visualIllustration: 'ohm-triangle',
    },
    {
      id: 'lis-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Energi Listrik (kWh) & Hemat Energi',
      title: 'Soal Bonus (+15 XP): Hitung Energi kWh!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus +15 XP! Sebuah TV berdaya 100 Watt menyala selama 10 jam dalam sehari. Berapa kWh energi listrik yang terpakai hari itu?',
      teacherPrompt:
        'Hitung bersama: 100 W × 10 jam = 1.000 Wh = 1 kWh!',
      mainContent: {
        heading: 'Hitung Pemakaian Listrik TV (+15 XP!)',
        subheading: 'W = (100 Watt × 10 jam) ÷ 1.000',
      },
      visualIllustration: 'ohm-triangle',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Sebuah TV 100 Watt menyala selama 10 jam. Energi listrik yang digunakan adalah...',
        options: [
          { id: 'a', label: '1 kWh', emoji: '🎯' },
          { id: 'b', label: '10 kWh', emoji: '⚡' },
          { id: 'c', label: '100 kWh', emoji: '📺' },
          { id: 'd', label: '0,1 kWh', emoji: '🔋' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Sempurna! 100 Watt × 10 jam = 1.000 Wh = 1 kWh!',
        feedbackIncorrect:
          'Cek konversinya ya: 100 × 10 = 1.000 Wh. Karena 1 kWh = 1.000 Wh, hasilnya adalah 1 kWh!',
        hint: '1.000 Wh dibagi 1.000 sama dengan 1 kWh!',
        isBonus: true,
      },
    },
    {
      id: 'lis-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Energi Listrik (kWh) & Hemat Energi',
      title: 'Peta Rangkuman Listrik Dinamis',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene tuntas dengan cemerlang! Ini rangkuman lengkap Listrik Dinamis Kelas 9 yang wajib kamu ingat.',
      teacherPrompt:
        'Ajak siswa merangkum Hukum Ohm, beda Seri vs Paralel, dan 1 cara menghemat listrik di rumah.',
      mainContent: {
        heading: '4 Kunci Listrik Dinamis',
        bulletPoints: [
          'Arus konvensional (+ ke -) berlawanan dengan aliran elektron (- ke +).',
          'Hukum Ohm: V = I × R (Volt, Ampere, Ohm).',
          'Rangkaian Seri (1 jalur, Rs = R₁+R₂) vs Paralel (bercabang, 1/Rp = 1/R₁+1/R₂).',
          'Energi listrik: W = P × t (dalam kWh) — bijaklah menggunakan energi!',
        ],
      },
      visualIllustration: 'series-vs-parallel',
    },
    {
      id: 'lis-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Energi Listrik (kWh) & Hemat Energi',
      title: 'Electric Master! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Keren abis!! Kamu baru saja menuntaskan 18 scene Listrik Dinamis & Rangkaian Kelas 9! Terus semangat menuju kelulusan SMP!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Bab Listrik Dinamis Tuntas!',
        subheading: 'Seluruh 4 Babak IPA Kelas 9 berhasil dikuasai:',
        bulletPoints: [
          'Konsep V, I, R dan Hukum Ohm (V = I·R).',
          'Klasifikasi bahan Konduktor, Isolator, dan Semikonduktor.',
          'Rangkaian Seri, Paralel, dan perhitungan energi kWh.',
        ],
        highlightFact: 'Lencana "Circuit Master Kelas 9" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
