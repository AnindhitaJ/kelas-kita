import type { Lesson } from '../../../types/lesson';

export const smp8MtkS1PythagorasLesson: Lesson = {
  id: 'smp8-mtk-s1-pythagoras',
  slug: 'misteri-segitiga-siku-siku-teorema-pythagoras',
  title: 'Misteri Segitiga Siku-Siku: Teorema Pythagoras',
  subtitle: 'Dari pembuktian luas 3 persegi, tripel cepat, sampai hitung jarak GPS & koordinat Kartesius!',
  subject: 'Matematika',
  level: 'SMP',
  grade: 8,
  semester: 1,
  phase: 'Fase D',
  topics: ['Teorema Pythagoras a²+b²=c²', 'Tripel Pythagoras', 'Jenis Segitiga & Jarak Koordinat'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'pythagoras-proof',
  summary:
    'Kenapa GPS bisa tahu jarak terpendek dua tempat dan pemadam kebakaran tahu panjang tangga yang pas? Semuanya berawal dari satu teorema legendaris: Teorema Pythagoras! Yuk bedah tuntas dalam 4 babak seru bersama Bubu.',
  learningObjectives: [
    'Mengidentifikasi sisi tegak dan hipotenusa (sisi miring) pada segitiga siku-siku.',
    'Membuktikan dan menerapkan rumus Teorema Pythagoras a² + b² = c².',
    'Menggunakan trik cepat Tripel Pythagoras dan menentukan jenis segitiga (lancip, siku-siku, tumpul).',
    'Menghitung jarak dua titik pada bidang koordinat Kartesius serta menyelesaikan soal cerita HOTS.',
  ],
  tags: ['Pythagoras', 'Tripel Pythagoras', 'Koordinat', 'Matematika SMP Kelas 8'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'pyt-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Konsep Dasar & Pembuktian',
      title: 'Navigasi GPS & Tangga Penyelamat!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yo, sobat Kelas 8! Bubu di sini. Pernah kepikiran gimana aplikasi peta ngitung jarak garis lurus, atau gimana tim damkar tahu panjang tangga buat menjangkau jendela lantai 3? Jawabannya: Teorema Pythagoras!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau kita berjalan 3 meter ke timur lalu 4 meter ke utara, apakah jarak terpendek dari titik awal 7 meter atau lebih pendek?"',
      mainContent: {
        heading: 'Misteri Segitiga Siku-Siku',
        subheading: 'Matematika SMP Kelas 8 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Teorema Pythagoras adalah salah satu rumus paling terkenal sepanjang sejarah yang menghubungkan ketiga sisi pada segitiga siku-siku!',
        highlightFact: 'Siapkan energi—hari ini kita bakal tuntasin 4 Babak dari konsep dasar sampai soal HOTS!',
      },
      visualIllustration: 'pythagoras-proof',
    },
    {
      id: 'pyt-s2',
      order: 2,
      type: 'content',
      chapterTitle: 'Babak 1: Konsep Dasar & Pembuktian',
      title: 'Anatomi Segitiga Siku-Siku',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Sebelum masuk rumus, kenalan dulu sama 3 sisi segitiga siku-siku. Ada satu sisi spesial yang paling panjang, namanya Hipotenusa!',
      teacherPrompt:
        'Tekankan bahwa hipotenusa SELALU berada tepat di seberang sudut siku-siku (90°), tidak peduli bagaimana posisi segitiganya diputar.',
      keyTakeaway:
        'Hipotenusa (c) adalah sisi terpanjang yang SELALU menghadap tepat di depan sudut siku-siku (90°).',
      mainContent: {
        heading: 'Sisi Tegak vs Hipotenusa',
        bulletPoints: [
          'Sisi siku-siku (a dan b): dua sisi yang saling tegak lurus membentuk sudut 90°.',
          'Hipotenusa / Sisi Miring (c): sisi terpanjang yang berada tepat di hadapan sudut 90°.',
        ],
      },
      visualIllustration: 'pythagoras-proof',
    },
    {
      id: 'pyt-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Konsep Dasar & Pembuktian',
      title: 'Pembuktian Visual Luas 3 Persegi',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Lihat ilustrasi 3 persegi di samping! Kalau kita tempelkan persegi di masing-masing sisi segitiga siku-siku, luas persegi biru (a²) ditambah luas persegi hijau (b²) selalu SAMA PERSIS dengan luas persegi kuning (c²)!',
      teacherPrompt:
        'Ajak siswa mengecek dengan angka 3, 4, 5: luas persegi 3×3 = 9, luas 4×4 = 16, dan 9 + 16 = 25 = 5×5!',
      keyTakeaway: 'Luas Persegi a² + Luas Persegi b² = Luas Persegi Hipotenusa c².',
      mainContent: {
        heading: 'Mengapa a² + b² = c²?',
        body: 'Secara geometris, kuadrat panjang sebuah sisi sama dengan luas persegi yang dibangun di sisi tersebut:',
        bulletPoints: [
          'Persegi sisi a (3 satuan) → luas = 3² = 9 petak.',
          'Persegi sisi b (4 satuan) → luas = 4² = 16 petak.',
          'Persegi sisi c (5 satuan) → luas = 5² = 25 petak (pas 9 + 16 = 25!).',
        ],
      },
      visualIllustration: 'pythagoras-proof',
    },
    {
      id: 'pyt-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Konsep Dasar & Pembuktian',
      title: 'Cek Cepat: Identifikasi Hipotenusa!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Tes dulu ketelitianmu sebelum masuk Babak 2! Pada segitiga siku-siku PQR dengan sudut siku-siku di titik Q, sisi manakah yang menjadi hipotenusa?',
      teacherPrompt:
        'Minta siswa membayangkan atau menggambar segitiga PQR dengan sudut 90° di Q, lalu menunjuk sisi di seberang Q.',
      mainContent: {
        heading: 'Tebak Hipotenusa Segitiga PQR',
        subheading: 'Ingat: hipotenusa selalu berada di depan sudut siku-siku!',
      },
      visualIllustration: 'pythagoras-proof',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Jika △PQR siku-siku di titik Q, manakah sisi hipotenusanya?',
        options: [
          { id: 'a', label: 'Sisi PQ', emoji: '📏' },
          { id: 'b', label: 'Sisi QR', emoji: '📐' },
          { id: 'c', label: 'Sisi PR (di seberang ∠Q)', emoji: '🎯' },
          { id: 'd', label: 'Semua sisi sama panjang', emoji: '🔺' },
        ],
        correctOptionId: 'c',
        feedbackCorrect:
          'Spot on! Karena sudut 90° berada di Q, maka sisi yang menghadap tepat di depannya adalah PR, sehingga PR² = PQ² + QR².',
        feedbackIncorrect:
          'Cek lagi posisi sudut 90°-nya! Sisi yang tidak menyentuh titik Q adalah hipotenusa.',
        hint: 'Jika siku-siku di Q, sisi di seberangnya menghubungkan dua huruf lainnya: P dan R!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'pyt-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Rumus & Tripel Pythagoras',
      title: 'Rumus Inti Teorema Pythagoras',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Ini dia senjata utama kita: a² + b² = c². Dari satu rumus ini, kita bisa mencari sisi miring MAUPUN sisi tegaknya!',
      teacherPrompt:
        'Tekankan perbedaan tanda: cari sisi miring (terpanjang) → DIJUMLAHKAN; cari sisi tegak (lebih pendek) → DIKURANGKAN.',
      keyTakeaway:
        'Cari hipotenusa: c = √(a² + b²)  |  Cari sisi tegak: a = √(c² - b²) atau b = √(c² - a²).',
      mainContent: {
        heading: 'Tiga Bentuk Rumus Pythagoras',
        bulletPoints: [
          'Mencari sisi miring (c) → c² = a² + b² (jumlahkan kuadrat dua sisi tegak).',
          'Mencari sisi tegak (a) → a² = c² - b² (kuadrat miring dikurangi kuadrat sisi tegak lain).',
          'Mencari sisi tegak (b) → b² = c² - a².',
        ],
      },
      visualIllustration: 'pythagoras-proof',
    },
    {
      id: 'pyt-s6',
      order: 6,
      type: 'explanation',
      chapterTitle: 'Babak 2: Rumus & Tripel Pythagoras',
      title: 'Contoh Langkah: Hitung Sisi Miring & Tegak',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Yuk lihat contoh konkretnya! Misal sisi tegak a = 6 cm dan b = 8 cm. Berapa panjang sisi miring c? Ikuti 3 langkah ringkas ini!',
      teacherPrompt:
        'Ajak kelas menghitung bersama: 6² = 36, 8² = 64, 36 + 64 = 100, lalu √100 = 10 cm!',
      mainContent: {
        heading: '3 Langkah Cepat Menghitung c',
        bulletPoints: [
          'Langkah 1: Kuadratkan kedua sisi tegak → 6² + 8² = 36 + 64.',
          'Langkah 2: Jumlahkan hasilnya → 36 + 64 = 100.',
          'Langkah 3: Tarik akar kuadrat → c = √100 = 10 cm!',
        ],
      },
      visualIllustration: 'pythagoras-proof',
    },
    {
      id: 'pyt-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Rumus & Tripel Pythagoras',
      title: 'Lengkapi Langkah Akar Kuadrat!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Giliranmu ngitung! Diketahui segitiga siku-siku dengan sisi tegak a = 9 cm dan b = 12 cm. Lengkapi hasil akhir panjang hipotenusa c berikut!',
      teacherPrompt:
        'Bantu siswa menghitung 9² = 81 dan 12² = 144, lalu 81 + 144 = 225. Berapa √225?',
      mainContent: {
        heading: 'Hitung Hipotenusa dari a = 9 dan b = 12',
        subheading: '9² + 12² = 81 + 144 = 225 → c = √225',
      },
      visualIllustration: 'pythagoras-proof',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Karena c² = 9² + 12² = 81 + 144 = 225, maka panjang sisi miring c = √225 = ',
        sentenceAfter: ' cm.',
        acceptedAnswers: ['15'],
        wordBank: ['15', '13', '17', '21'],
        placeholder: 'Hasil akar...',
        feedbackCorrect:
          'Mantap! 15 × 15 = 225, jadi c = 15 cm. (Perhatikan: 9, 12, 15 juga kelipatan 3 dari 3, 4, 5!)',
        feedbackIncorrect:
          'Coba cek perkaliannya! Bilangan berapa yang jika dikalikan dirinya sendiri menghasilkan 225?',
        hint: '15 × 15 = 225!',
      },
    },
    {
      id: 'pyt-s8',
      order: 8,
      type: 'content',
      chapterTitle: 'Babak 2: Rumus & Tripel Pythagoras',
      title: 'Trik Cepat: Tripel Pythagoras!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Mau ngerjain soal ujian dalam 3 detik tanpa ngitung akar panjang-panjang? Hafalkan 4 geng bilangan sakti bernama Tripel Pythagoras ini!',
      teacherPrompt:
        'Tunjukkan bahwa kelipatan dari Tripel Pythagoras juga merupakan Tripel Pythagoras (misal 3-4-5 × 2 = 6-8-10).',
      keyTakeaway:
        '4 Tripel Pythagoras Wajib Hafal: (3, 4, 5) · (5, 12, 13) · (7, 24, 25) · (8, 15, 17) beserta kelipatannya!',
      mainContent: {
        heading: 'Geng Bilangan Bulat Segitiga Siku-Siku',
        bulletPoints: [
          '(3, 4, 5) dan kelipatannya: (6, 8, 10), (9, 12, 15).',
          '(5, 12, 13) dan kelipatannya: (10, 24, 26).',
          '(8, 15, 17) dan (7, 24, 25).',
        ],
      },
      visualIllustration: 'pythagoras-triples',
    },
    {
      id: 'pyt-s9',
      order: 9,
      type: 'activity',
      chapterTitle: 'Babak 2: Rumus & Tripel Pythagoras',
      title: 'Sortir: Tripel Pythagoras vs Bukan!',
      backgroundTheme: 'space-purple',
      characterExpression: 'curious',
      dialogueText:
        'Yuk uji ketajaman matamu! Kelompokkan 4 set angka berikut ke kotak Tripel Pythagoras atau Bukan Tripel!',
      teacherPrompt:
        'Ajak siswa mengecek cepat a² + b² = c² untuk setiap set angka sebelum meletakkannya.',
      mainContent: {
        heading: 'Pilah Tripel Pythagoras',
        subheading: 'Cek apakah a² + b² = c² berlaku untuk masing-masing kelompok angka!',
      },
      visualIllustration: 'pythagoras-triples',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 4 kelompok bilangan berikut ke Tripel Pythagoras atau Bukan Tripel:',
        zones: [
          { id: 'tripel', title: '⚡ Tripel Pythagoras', hint: 'Memenuhi a² + b² = c²' },
          { id: 'bukan', title: '❌ Bukan Tripel', hint: 'a² + b² ≠ c²' },
        ],
        items: [
          { id: 't1', label: '(5, 12, 13)', emoji: '📐', targetZoneId: 'tripel' },
          { id: 't2', label: '(4, 5, 6)', emoji: '🔢', targetZoneId: 'bukan' },
          { id: 't3', label: '(8, 15, 17)', emoji: '📐', targetZoneId: 'tripel' },
          { id: 't4', label: '(6, 7, 10)', emoji: '🔢', targetZoneId: 'bukan' },
        ],
        feedbackCorrect:
          'Keren! 5²+12²=13² (25+144=169) dan 8²+15²=17² (64+225=289), sedangkan (4,5,6) dan (6,7,10) bukan siku-siku.',
        feedbackIncorrect:
          'Cek lagi kuadratnya! 4²+5² = 16+25 = 41 ≠ 36, jadi (4,5,6) bukan tripel.',
        hint: 'Yang termasuk tripel adalah (5, 12, 13) dan (8, 15, 17)!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'pyt-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Jenis Segitiga & Koordinat',
      title: 'Deteksi Jenis Segitiga dari Panjang Sisi',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Masuk Babak 3! Kalau a² + b² TIDAK sama dengan c², segitiga apa yang terbentuk? Ternyata kita bisa langsung tahu apakah itu Lancip atau Tumpul!',
      teacherPrompt:
        'Tekankan syarat: c selalu dipilih sebagai sisi yang PALING PANJANG sebelum membandingkan c² dengan a² + b².',
      keyTakeaway:
        'c² = a² + b² → Siku-siku  |  c² < a² + b² → Lancip  |  c² > a² + b² → Tumpul.',
      mainContent: {
        heading: 'Kebalikan Teorema Pythagoras',
        bulletPoints: [
          'Jika c² = a² + b² → Segitiga Siku-siku.',
          'Jika c² < a² + b² → Segitiga Lancip (semua sudut < 90°).',
          'Jika c² > a² + b² → Segitiga Tumpul (ada sudut > 90°).',
        ],
      },
      visualIllustration: 'pythagoras-triples',
    },
    {
      id: 'pyt-s11',
      order: 11,
      type: 'question',
      chapterTitle: 'Babak 3: Jenis Segitiga & Koordinat',
      title: 'True or False: Uji Jenis Segitiga!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Coba uji segitiga dengan sisi 5 cm, 6 cm, dan 9 cm! Apakah segitiga ini termasuk Segitiga Tumpul?',
      teacherPrompt:
        'Bimbing siswa menghitung: sisi terpanjang c = 9 → c² = 81; sedangkan a² + b² = 25 + 36 = 61. Karena 81 > 61...',
      mainContent: {
        heading: 'Analisis Segitiga Sisi 5, 6, 9',
        subheading: 'Bandingkan 9² dengan 5² + 6²!',
      },
      visualIllustration: 'pythagoras-proof',
      interaction: {
        type: 'true-false',
        statement:
          'Segitiga dengan panjang sisi 5 cm, 6 cm, dan 9 cm adalah Segitiga Tumpul karena 9² (81) lebih besar dari 5² + 6² (61).',
        correctAnswer: true,
        feedbackCorrect:
          '100% Benar! Karena c² = 81 > a² + b² = 61, sudut di hadapan sisi 9 cm lebih besar dari 90° (Segitiga Tumpul).',
        feedbackIncorrect:
          'Cek lagi aturannya! Jika c² > a² + b², maka segitiganya adalah Segitiga Tumpul.',
        hint: '81 > 61 artinya c² > a² + b² → Tumpul!',
      },
    },
    {
      id: 'pyt-s12',
      order: 12,
      type: 'content',
      chapterTitle: 'Babak 3: Jenis Segitiga & Koordinat',
      title: 'Jarak Dua Titik di Bidang Kartesius',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Nah, ini cara kerja GPS dan game 2D saat menghitung jarak antara posisi pemain A dan target B di peta koordinat!',
      teacherPrompt:
        'Tunjuk garis putus-putus horizontal (Δx) dan vertikal (Δy) pada ilustrasi yang membentuk segitiga siku-siku.',
      keyTakeaway: 'Rumus Jarak Dua Titik: d = √((x₂ - x₁)² + (y₂ - y₁)²).',
      mainContent: {
        heading: 'Pythagoras di Bidang Koordinat',
        body: 'Untuk mencari jarak titik A(x₁, y₁) dan B(x₂, y₂), cukup hitung selisih mendatar (Δx) dan selisih tegak (Δy):',
        bulletPoints: [
          'Contoh: A(1, 1) dan B(4, 5).',
          'Δx = 4 - 1 = 3 satuan; Δy = 5 - 1 = 4 satuan.',
          'Jarak d = √(3² + 4²) = √(9 + 16) = √25 = 5 satuan!',
        ],
      },
      visualIllustration: 'coordinate-distance',
    },
    {
      id: 'pyt-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 3: Jenis Segitiga & Koordinat',
      title: 'Hati-Hati Tanda Negatif pada Koordinat!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Pro-tip dari Bubu! Kalau ketemu koordinat negatif kayak (-2, 3), jangan panik—karena setelah dikuadratkan, bilangan negatif selalu berubah jadi POSITIF!',
      teacherPrompt:
        'Ingatkan siswa bahwa (-3)² = (-3) × (-3) = +9, bukan -9.',
      mainContent: {
        heading: 'Tips Anti-Salah Koordinat Negatif',
        bulletPoints: [
          'Selalu kurangi koordinat x dengan x, dan y dengan y secara konsisten.',
          'Hasil kuadrat bilangan negatif selalu positif: (-6)² = 36.',
          'Jarak selalu bernilai positif (tidak pernah negatif).',
        ],
      },
      visualIllustration: 'coordinate-distance',
    },
    {
      id: 'pyt-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Jenis Segitiga & Koordinat',
      title: 'Kuis Koordinat Kartesius!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk hitung jarak antara titik P(0, 0) dan titik Q(6, 8) pada bidang koordinat!',
      teacherPrompt:
        'Minta siswa menggunakan rumus jarak atau langsung mengenali kelipatan Tripel (3, 4, 5)!',
      mainContent: {
        heading: 'Berapa Jarak Titik P(0, 0) ke Q(6, 8)?',
        subheading: 'Gunakan Δx = 6 dan Δy = 8!',
      },
      visualIllustration: 'coordinate-distance',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Jarak antara titik P(0, 0) dan Q(6, 8) pada bidang koordinat Kartesius adalah...',
        options: [
          { id: 'a', label: '10 satuan', emoji: '🎯' },
          { id: 'b', label: '14 satuan', emoji: '➕' },
          { id: 'c', label: '12 satuan', emoji: '📏' },
          { id: 'd', label: '8 satuan', emoji: '📍' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Brilian! d = √(6² + 8²) = √(36 + 64) = √100 = 10 satuan!',
        feedbackIncorrect:
          'Hati-hati, jarak lurus bukan 6 + 8 ya! Gunakan d = √(6² + 8²).',
        hint: '6² + 8² = 36 + 64 = 100. Berapa √100?',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'pyt-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Studi Kasus & Misi Penguasaan',
      title: 'Studi Kasus: Mengukur Tinggi Tiang Bendera!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Di lapangan sekolah, seutas tali sepanjang 13 meter ditarik kencang dari puncak tiang bendera ke patok di tanah yang berjarak 5 meter dari kaki tiang. Berapa tinggi tiangnya?',
      teacherPrompt:
        'Ajak siswa mengidentifikasi: tali 13 m = sisi miring (c), jarak tanah 5 m = sisi alas (a), tinggi tiang = sisi tegak (b).',
      mainContent: {
        heading: 'Aplikasi Nyata di Lapangan Sekolah',
        body: 'Kita tidak perlu memanjat tiang bendera untuk mengukur tingginya! Cukup gunakan segitiga siku-siku:',
        bulletPoints: [
          'Panjang tali miring (c) = 13 meter.',
          'Jarak patok ke kaki tiang (a) = 5 meter.',
          'Tinggi tiang (b) = √(13² - 5²) = √(169 - 25) = √144 = 12 meter!',
        ],
      },
      visualIllustration: 'pythagoras-triples',
    },
    {
      id: 'pyt-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Studi Kasus & Misi Penguasaan',
      title: 'Soal HOTS Bonus (+15 XP)!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan HOTS Bonus buat kamu! Sebuah kapal berlayar 8 km ke arah Timur, lalu berbelok 15 km ke arah Utara. Berapa jarak terpendek kapal dari pelabuhan awal?',
      teacherPrompt:
        'Tantang siswa menjawab dalam 10 detik memakai Tripel Pythagoras (8, 15, ...)!',
      mainContent: {
        heading: 'Misi Navigasi Kapal (+15 XP Bonus!)',
        subheading: 'Timur dan Utara membentuk sudut 90°!',
      },
      visualIllustration: 'coordinate-distance',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Kapal berlayar 8 km ke Timur lalu 15 km ke Utara. Jarak terpendek dari titik awal ke posisi akhir kapal adalah...',
        options: [
          { id: 'a', label: '23 km', emoji: '🚢' },
          { id: 'b', label: '17 km', emoji: '🧭' },
          { id: 'c', label: '19 km', emoji: '🌊' },
          { id: 'd', label: '13 km', emoji: '⚓' },
        ],
        correctOptionId: 'b',
        feedbackCorrect:
          'Luar biasa! √(8² + 15²) = √(64 + 225) = √289 = 17 km—pas banget sama Tripel (8, 15, 17)!',
        feedbackIncorrect:
          'Bukan 8 + 15 ya, karena yang ditanya jarak terpendek (sisi miring)! Hitung √(8² + 15²).',
        hint: 'Ingat Tripel Pythagoras ketiga: (8, 15, ...)!',
        isBonus: true,
      },
    },
    {
      id: 'pyt-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Studi Kasus & Misi Penguasaan',
      title: 'Peta Rangkuman Teorema Pythagoras',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene tuntas dengan keren! Ini peta rangkuman lengkap Teorema Pythagoras yang siap kamu bawa ke ujian.',
      teacherPrompt:
        'Minta 4 siswa membacakan masing-masing 1 poin dari 4 babak yang telah dipelajari hari ini.',
      mainContent: {
        heading: '4 Kunci Penguasaan Pythagoras',
        bulletPoints: [
          'Rumus Inti: a² + b² = c² dengan c selalu hipotenusa (di depan sudut 90°).',
          'Tripel Cepat: (3,4,5), (5,12,13), (7,24,25), (8,15,17) & kelipatannya.',
          'Jenis Segitiga: c² < a²+b² (Lancip), c² = a²+b² (Siku-siku), c² > a²+b² (Tumpul).',
          'Jarak Koordinat: d = √((x₂ - x₁)² + (y₂ - y₁)²).',
        ],
      },
      visualIllustration: 'pythagoras-proof',
    },
    {
      id: 'pyt-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Studi Kasus & Misi Penguasaan',
      title: 'Master of Pythagoras! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'GGWP!! Kamu baru saja menuntaskan 18 scene penuh Teorema Pythagoras Kelas 8! Bangga banget sama kerja kerasmu hari ini!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Teorema Pythagoras Tuntas!',
        subheading: 'Seluruh 4 Babak Matematika Fase D berhasil dikuasai:',
        bulletPoints: [
          'Pembuktian visual & rumus a² + b² = c².',
          'Trik cepat Tripel Pythagoras & deteksi jenis segitiga.',
          'Jarak dua titik koordinat & pemecahan masalah HOTS.',
        ],
        highlightFact: 'Lencana "Pythagoras Grandmaster Kelas 8" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
