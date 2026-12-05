import type { Lesson } from '../../../types/lesson';

export const smp9MtkS2TransformasiLesson: Lesson = {
  id: 'smp9-mtk-s2-transformasi',
  slug: 'animasi-koordinat-transformasi-geometri',
  title: 'Animasi Koordinat: Transformasi Geometri',
  subtitle: 'Menguasai Translasi, Refleksi, Rotasi, Dilatasi, dan rahasia desain animasi game serta motif batik!',
  subject: 'Matematika',
  level: 'SMP',
  grade: 9,
  semester: 2,
  phase: 'Fase D',
  topics: ['Translasi (Pergeseran)', 'Refleksi & Rotasi', 'Dilatasi & Komposisi Transformasi'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'geo-translation',
  summary:
    'Bagaimana karakter game bisa melompat, berputar 90°, membesar saat makan power-up, atau bagaimana pengrajin batik menggambar pola super simetris? Semuanya pakai Transformasi Geometri! Yuk kuasai 4 babak lengkap bareng Bubu.',
  learningObjectives: [
    'Menentukan koordinat bayangan hasil Translasi (x+a, y+b) pada bidang Kartesius.',
    'Menerapkan aturan Refleksi (sumbu-X, sumbu-Y, titik asal, garis y=x) dan Rotasi 90°.',
    'Menghitung hasil Dilatasi dengan faktor skala k (memperbesar, memperkecil, maupun negatif).',
    'Menyelesaikan komposisi dua transformasi berurutan dan menerapkannya pada desain pola simetris.',
  ],
  tags: ['Transformasi Geometri', 'Translasi', 'Refleksi', 'Rotasi', 'Dilatasi', 'Matematika SMP Kelas 9'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'trf-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Translasi (Pergeseran)',
      title: 'Rahasia di Balik Animasi Game & Desain Grafis!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yo, sobat Kelas 9! Pernah main game di HP terus lihat karaktermu jalan ke kanan, berbalik arah, berputar, lalu membesar saat dapat power-up? Di balik layar, komputer menghitungnya pakai Transformasi Geometri!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau tombol panah kanan di game ditekan, apakah bentuk karakternya berubah atau cuma posisinya yang bergeser?"',
      mainContent: {
        heading: 'Animasi Koordinat: Transformasi Geometri',
        subheading: 'Matematika SMP Kelas 9 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Ada 4 jenis transformasi utama yang mengubah posisi atau ukuran bangun di bidang Kartesius: Translasi, Refleksi, Rotasi, dan Dilatasi.',
        highlightFact: 'Translasi, Refleksi, dan Rotasi menjaga ukuran bangun tetap sama (kongruen), sedangkan Dilatasi mengubah ukurannya!',
      },
      visualIllustration: 'geo-translation',
    },
    {
      id: 'trf-s2',
      order: 2,
      type: 'content',
      chapterTitle: 'Babak 1: Translasi (Pergeseran)',
      title: 'Konsep Translasi: Geser Tanpa Ubah Bentuk',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Transformasi pertama paling santai: Translasi alias pergeseran! Setiap titik (x, y) cukup digeser mendatar sejauh a dan vertikal sejauh b.',
      teacherPrompt:
        'Tekankan tanda arah: a positif = geser KANAN, a negatif = geser KIRI; b positif = geser ATAS, b negatif = geser BAWAH.',
      keyTakeaway: 'Rumus Translasi T(a, b): titik A(x, y) → bayangan A\'(x + a, y + b).',
      mainContent: {
        heading: 'Aturan Arah Translasi T(a, b)',
        bulletPoints: [
          'a > 0 geser ke KANAN; a < 0 geser ke KIRI.',
          'b > 0 geser ke ATAS; b < 0 geser ke BAWAH.',
          'Contoh: A(2, 3) digeser T(4, -1) → A\'(2+4, 3-1) = A\'(6, 2).',
        ],
      },
      visualIllustration: 'geo-translation',
    },
    {
      id: 'trf-s3',
      order: 3,
      type: 'explanation',
      chapterTitle: 'Babak 1: Translasi (Pergeseran)',
      title: 'Contoh Pergeseran Karakter di Grid Game',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Misalkan karakter Bubu berdiri di titik (-1, 4), lalu melompat 5 langkah ke kanan (+5) dan turun 2 langkah (-2). Di mana posisi barunya?',
      teacherPrompt:
        'Hitung bersama kelas: x\' = -1 + 5 = 4, dan y\' = 4 + (-2) = 2 → posisi baru (4, 2)!',
      mainContent: {
        heading: 'Langkah Cepat Translasi',
        bulletPoints: [
          'Koordinat awal: (-1, 4).',
          'Vektor translasi: T(5, -2).',
          'Koordinat bayangan: (-1 + 5, 4 - 2) = (4, 2)!',
        ],
      },
      visualIllustration: 'geo-translation',
    },
    {
      id: 'trf-s4',
      order: 4,
      type: 'activity',
      chapterTitle: 'Babak 1: Translasi (Pergeseran)',
      title: 'Tentukan Koordinat Bayangan Translasi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Giliranmu! Titik P(3, -2) ditranslasikan oleh T(4, 5). Lengkapi koordinat bayangan P\' berikut!',
      teacherPrompt:
        'Bimbing siswa menjumlahkan 3 + 4 dan -2 + 5.',
      mainContent: {
        heading: 'Hitung Bayangan P(3, -2) oleh T(4, 5)',
        subheading: 'P\'(x + a, y + b) = P\'(3 + 4, -2 + 5)',
      },
      visualIllustration: 'geo-translation',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Hasil translasi titik P(3, -2) oleh T(4, 5) adalah P\'',
        sentenceAfter: '.',
        acceptedAnswers: ['(7, 3)', '(7,3)'],
        wordBank: ['(7, 3)', '(7, -7)', '(-1, 3)', '(12, -10)'],
        placeholder: 'Pilih koordinat...',
        feedbackCorrect:
          'Tepat banget! 3 + 4 = 7 dan -2 + 5 = 3, jadi P\'(7, 3)!',
        feedbackIncorrect:
          'Cek lagi penjumlahannya: x\' = 3 + 4 = 7, dan y\' = -2 + 5 = 3!',
        hint: '3 + 4 = 7 dan -2 + 5 = 3 → (7, 3)!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'trf-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Refleksi & Rotasi',
      title: 'Refleksi (Pencerminan) pada 4 Cermin Utama',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Sama kayak kamu bercermin di kaca, jarak bayangan ke cermin selalu SAMA dengan jarak benda asli ke cermin!',
      teacherPrompt:
        'Trik mudah ingat: cermin sumbu-X → X tetap, Y berubah tanda; cermin sumbu-Y → Y tetap, X berubah tanda!',
      keyTakeaway:
        'Sumbu-X: (x, -y) · Sumbu-Y: (-x, y) · Titik Asal (0,0): (-x, -y) · Garis y = x: (y, x).',
      mainContent: {
        heading: '4 Rumus Cermin Wajib Hafal',
        bulletPoints: [
          'Cermin Sumbu-X: (x, y) → (x, -y).',
          'Cermin Sumbu-Y: (x, y) → (-x, y).',
          'Cermin Titik Asal O(0, 0): (x, y) → (-x, -y).',
          'Cermin Garis y = x: (x, y) → (y, x) (posisi ditukar!).',
        ],
      },
      visualIllustration: 'geo-reflection-rotation',
    },
    {
      id: 'trf-s6',
      order: 6,
      type: 'activity',
      chapterTitle: 'Babak 2: Refleksi & Rotasi',
      title: 'Cocokkan Aturan Koordinat Cermin!',
      backgroundTheme: 'space-purple',
      characterExpression: 'curious',
      dialogueText:
        'Yuk uji hafalan cerminmu! Pasangkan 4 hasil bayangan dari titik A(x, y) ke jenis cermin yang tepat!',
      teacherPrompt:
        'Ajak kelas mengecek huruf mana yang tetap dan mana yang berubah tanda/ditukar.',
      mainContent: {
        heading: 'Klasifikasi Aturan Refleksi',
        subheading: 'Pasangkan hasil bayangan (x, y) ke cerminnya!',
      },
      visualIllustration: 'geo-reflection-rotation',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan rumus bayangan berikut ke Cermin Sumbu (X/Y) atau Cermin Titik/Garis:',
        zones: [
          { id: 'sumbu', title: '🪞 Cermin Sumbu-X & Sumbu-Y', hint: 'Hanya 1 koordinat berubah tanda' },
          { id: 'khusus', title: '✨ Cermin Titik (0,0) & Garis y=x', hint: 'Keduanya berubah atau ditukar' },
        ],
        items: [
          { id: 'sx', label: '(x, -y) → Sumbu-X', emoji: '↔️', targetZoneId: 'sumbu' },
          { id: 'sy', label: '(-x, y) → Sumbu-Y', emoji: '↕️', targetZoneId: 'sumbu' },
          { id: 'o0', label: '(-x, -y) → Titik Asal (0,0)', emoji: '🎯', targetZoneId: 'khusus' },
          { id: 'yx', label: '(y, x) → Garis y = x', emoji: '🔄', targetZoneId: 'khusus' },
        ],
        feedbackCorrect:
          'Mantap! Kamu sudah hafal ke-4 aturan refleksi utama tanpa tertukar!',
        feedbackIncorrect:
          'Cek lagi ya: Sumbu-X & Sumbu-Y hanya mengubah 1 tanda, sedangkan Titik (0,0) & Garis y=x mengubah keduanya.',
        hint: '(x,-y) dan (-x,y) masuk kotak kiri; (-x,-y) dan (y,x) masuk kotak kanan!',
      },
    },
    {
      id: 'trf-s7',
      order: 7,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Refleksi & Rotasi',
      title: 'Rotasi 90° Searah vs Berlawanan Jarum Jam',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Sekarang kita putar objeknya! Di Matematika, sudut rotasi POSITIF (+90°) artinya berputar BERLAWANAN arah jarum jam, sedangkan NEGATIF (-90°) artinya SEARAH jarum jam!',
      teacherPrompt:
        'Tunjukkan dengan tangan: +90° (CCW / berlawanan jarum jam) → (-y, x); -90° (CW / searah jarum jam) → (y, -x).',
      keyTakeaway:
        'Rotasi pusat O(0,0): +90° (berlawanan jarum jam) → (-y, x)  |  -90° (searah jarum jam) → (y, -x)  |  180° → (-x, -y).',
      mainContent: {
        heading: 'Rumus Cepat Rotasi Pusat (0, 0)',
        bulletPoints: [
          'Rotasi +90° (berlawanan jarum jam): (x, y) → (-y, x).',
          'Rotasi -90° (searah jarum jam): (x, y) → (y, -x).',
          'Rotasi 180° (setengah putaran): (x, y) → (-x, -y).',
        ],
      },
      visualIllustration: 'geo-reflection-rotation',
    },
    {
      id: 'trf-s8',
      order: 8,
      type: 'explanation',
      chapterTitle: 'Babak 2: Refleksi & Rotasi',
      title: 'Contoh Rotasi +90° di Kuadran Kartesius',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Contoh cepat: titik B(2, 5) di Kuadran I diputar +90° (berlawanan jarum jam) terhadap O(0,0). Karena masuk ke Kuadran II (x negatif, y positif), hasilnya (-5, 2)!',
      teacherPrompt:
        'Ajarkan siswa mengecek kuadran untuk memverifikasi tanda positif/negatif hasil rotasi!',
      mainContent: {
        heading: 'Trik Verifikasi Kuadran',
        bulletPoints: [
          'Titik awal B(2, 5) berada di Kuadran I (+, +).',
          'Diputar +90° berlawanan jarum jam → pindah ke Kuadran II (-, +).',
          'Tukar angka lalu sesuaikan tanda Kuadran II → B\'(-5, 2)!',
        ],
      },
      visualIllustration: 'coordinate-distance',
    },
    {
      id: 'trf-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Refleksi & Rotasi',
      title: 'Kuis Posisi Akhir Setelah Rotasi!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Tes cepat! Jika titik M(4, 1) dirotasikan sebesar +90° (berlawanan arah jarum jam) dengan pusat O(0,0), di manakah bayangan M\'?',
      teacherPrompt:
        'Ingatkan rumus +90°: (x, y) → (-y, x).',
      mainContent: {
        heading: 'Hitung Bayangan Rotasi +90°',
        subheading: 'Titik M(4, 1) diputar +90° terhadap pusat (0, 0)!',
      },
      visualIllustration: 'geo-reflection-rotation',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Bayangan titik M(4, 1) setelah rotasi +90° (berlawanan jarum jam) terhadap O(0, 0) adalah...',
        options: [
          { id: 'a', label: 'M\'(-1, 4)', emoji: '🎯' },
          { id: 'b', label: 'M\'(1, -4)', emoji: '🔄' },
          { id: 'c', label: 'M\'(-4, -1)', emoji: '📍' },
          { id: 'd', label: 'M\'(4, -1)', emoji: '🪞' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Spot on! Menggunakan aturan +90°: (x, y) → (-y, x), maka M(4, 1) → M\'(-1, 4)!',
        feedbackIncorrect:
          'Cek lagi rumus +90° (berlawanan jarum jam): (x, y) → (-y, x). Jadi y=1 jadi -1 di depan!',
        hint: 'Tukar (4, 1) menjadi (1, 4) lalu beri tanda minus di depan: (-1, 4)!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'trf-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Dilatasi & Komposisi',
      title: 'Dilatasi: Zoom In & Zoom Out dengan Skala k!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Pernah pinch-to-zoom foto di HP? Di Matematika itu disebut Dilatasi dengan faktor skala k!',
      teacherPrompt:
        'Tekankan: k > 1 → bangun diperbesar; 0 < k < 1 → bangun diperkecil; k < 0 → ukuran berubah sekaligus terbalik arah di seberang pusat!',
      keyTakeaway: 'Dilatasi pusat O(0,0) faktor skala k: A(x, y) → A\'(k·x, k·y).',
      mainContent: {
        heading: 'Pengaruh Nilai Faktor Skala k',
        bulletPoints: [
          'Jika k > 1 (misal k = 2): bangun diperbesar 2 kali lipat.',
          'Jika 0 < k < 1 (misal k = 1/2): bangun diperkecil menjadi setengahnya.',
          'Jika k < 0 (skala negatif, misal k = -2): bangun diperbesar 2 kali SEKALIGUS berbalik arah di kuadran seberang!',
        ],
      },
      visualIllustration: 'geo-dilation-batik',
    },
    {
      id: 'trf-s11',
      order: 11,
      type: 'question',
      chapterTitle: 'Babak 3: Dilatasi & Komposisi',
      title: 'True or False: Faktor Skala Negatif!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Cek konsep penting nih! Apa yang terjadi kalau sebuah bangun didilatasi dengan faktor skala k = -2?',
      teacherPrompt:
        'Minta kelas menjawab BENAR atau SALAH sambil mengecek apa arti tanda negatif pada skala dilatasi.',
      mainContent: {
        heading: 'Uji Pemahaman Skala Negatif',
        subheading: 'Analisis efek tanda negatif pada k = -2!',
      },
      visualIllustration: 'geo-dilation-batik',
      interaction: {
        type: 'true-false',
        statement:
          'Dilatasi dengan faktor skala k = -2 menghasilkan bayangan yang ukurannya 2 kali lebih besar dan posisinya berlawanan arah (terbalik) terhadap pusat dilatasi.',
        correctAnswer: true,
        feedbackCorrect:
          'Benar sekali! Angka 2 memperbesar ukuran 2 kali lipat, sedangkan tanda negatif membalik posisinya ke arah berlawanan pusat.',
        feedbackIncorrect:
          'Ingat ya: |k| = 2 memperbesar ukuran 2 kali, dan tanda minus (-) membalik arah bayangan!',
        hint: 'Tanda negatif berarti arahnya berlawanan, dan angka 2 berarti ukurannya 2 kali lebih besar!',
      },
    },
    {
      id: 'trf-s12',
      order: 12,
      type: 'explanation',
      chapterTitle: 'Babak 3: Dilatasi & Komposisi',
      title: 'Komposisi Dua Transformasi Berurutan',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Di animasi nyata, objek sering digeser DULU baru diperbesar! Itu namanya Komposisi Transformasi—cukup kerjakan satu per satu sesuai urutan!',
      teacherPrompt:
        'Tulis langkahnya: Titik Awal → Transformasi 1 (dapat A\') → Transformasi 2 (dapat A\'\').',
      keyTakeaway: 'Komposisi Transformasi: kerjakan langkah pertama dulu untuk dapat A\', lalu masukkan A\' ke langkah kedua untuk dapat A\'\'!',
      mainContent: {
        heading: 'Contoh: Translasi lalu Dilatasi',
        bulletPoints: [
          'Titik awal A(1, 2).',
          'Langkah 1 — Translasi T(2, 1): A\'(1+2, 2+1) = A\'(3, 3).',
          'Langkah 2 — Dilatasi k = 2 pusat (0,0): A\'\'(2×3, 2×3) = A\'\'(6, 6)!',
        ],
      },
      visualIllustration: 'geo-translation',
    },
    {
      id: 'trf-s13',
      order: 13,
      type: 'content',
      chapterTitle: 'Babak 3: Dilatasi & Komposisi',
      title: 'Awas! Urutan Komposisi Sangat Berpengaruh!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Fun fact: Translasi dulu baru Dilatasi hasilnya BEDA dengan Dilatasi dulu baru Translasi! Jadi selalu perhatikan kata "dilanjutkan dengan..." di soal ya!',
      teacherPrompt:
        'Tunjukkan cepat: A(1,2) dilatasi k=2 dulu → (2,4), lalu translasi T(2,1) → (4,5) — beda dengan (6,6)!',
      mainContent: {
        heading: 'Urutan Menentukan Hasil Akhir',
        bulletPoints: [
          'Selalu baca urutan transformasi dari kiri ke kanan pada kalimat soal.',
          'Catat koordinat perantara (A\') dengan rapi sebelum masuk tahap kedua.',
        ],
      },
      visualIllustration: 'geo-dilation-batik',
    },
    {
      id: 'trf-s14',
      order: 14,
      type: 'activity',
      chapterTitle: 'Babak 3: Dilatasi & Komposisi',
      title: 'Hitung Hasil Translasi + Dilatasi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yuk praktik komposisi! Titik K(2, 1) ditranslasi oleh T(1, 3), lalu hasilnya didilatasi dengan faktor skala k = 2 terhadap O(0,0). Berapa koordinat akhir K\'\'?',
      teacherPrompt:
        'Bimbing langkah demi langkah: K\' = (2+1, 1+3) = (3, 4) → kalikan 2 → K\'\' = (6, 8)!',
      mainContent: {
        heading: 'Komposisi Translasi → Dilatasi',
        subheading: 'Langkah 1: (2+1, 1+3) = (3, 4) → Langkah 2: kalikan 2!',
      },
      visualIllustration: 'geo-dilation-batik',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Koordinat akhir bayangan titik K(2, 1) setelah translasi T(1, 3) lalu dilatasi k = 2 adalah K\'\'',
        sentenceAfter: '.',
        acceptedAnswers: ['(6, 8)', '(6,8)'],
        wordBank: ['(6, 8)', '(5, 5)', '(3, 4)', '(4, 6)'],
        placeholder: 'Pilih koordinat...',
        feedbackCorrect:
          'Brilian! Setelah translasi menjadi (3, 4), lalu dikalikan skala k = 2 menghasilkan K\'\'(6, 8)!',
        feedbackIncorrect:
          'Cek 2 tahapnya: (2+1, 1+3) = (3, 4), lalu kalikan masing-masing dengan 2!',
        hint: '3 × 2 = 6 dan 4 × 2 = 8 → (6, 8)!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'trf-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Desain Batik & Misi Penguasaan',
      title: 'Studi Kasus: Pola Batik Simetris Nusantara!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Babak Final! Tahukah kamu kalau motif batik parang, kawung, dan tenun Nusantara menggunakan prinsip Translasi (pengulangan motif), Refleksi (simetri cermin), dan Rotasi?',
      teacherPrompt:
        'Ajak siswa mengamati motif batik kawung/belah ketupat di ilustrasi: satu motif dasar bisa diperbanyak ke seluruh kain menggunakan transformasi geometri!',
      mainContent: {
        heading: 'Matematika dalam Seni Budaya Indonesia',
        bulletPoints: [
          'Translasi → mengulang satu motif kawung berderet rapi di sepanjang kain.',
          'Refleksi → membuat sisi kiri dan kanan motif simetris sempurna.',
          'Dilatasi → membuat versi motif besar untuk pinggiran dan versi kecil untuk isian!',
        ],
      },
      visualIllustration: 'geo-dilation-batik',
    },
    {
      id: 'trf-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Desain Batik & Misi Penguasaan',
      title: 'Soal Bonus (+15 XP): Komposisi Batik!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus +15 XP! Satu titik sudut motif batik di (3, -4) dicerminkan terhadap Sumbu-X, lalu dilanjutkan dengan Translasi T(2, 1). Di mana posisi akhirnya?',
      teacherPrompt:
        'Langkah 1 (Cermin Sumbu-X): (3, -4) → (3, 4). Langkah 2 (Translasi T(2,1)): (3+2, 4+1) = (5, 5)!',
      mainContent: {
        heading: 'Misi Desainer Batik (+15 XP Bonus!)',
        subheading: 'Cermin Sumbu-X: (x, -y) → lalu tambah (2, 1)!',
      },
      visualIllustration: 'geo-dilation-batik',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Titik motif (3, -4) direfleksikan terhadap Sumbu-X lalu ditranslasi oleh T(2, 1). Koordinat akhirnya adalah...',
        options: [
          { id: 'a', label: '(5, 5)', emoji: '🎯' },
          { id: 'b', label: '(-1, -3)', emoji: '🪞' },
          { id: 'c', label: '(5, -3)', emoji: '📐' },
          { id: 'd', label: '(-5, 5)', emoji: '🔄' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Sempurna! Refleksi Sumbu-X mengubah (3, -4) → (3, 4), lalu Translasi T(2, 1) mengubah (3, 4) → (5, 5)!',
        feedbackIncorrect:
          'Cek langkah 1 dulu: refleksi Sumbu-X mengubah y menjadi -y, jadi -4 berubah jadi +4 → (3, 4). Lalu tambah (2, 1)!',
        hint: 'Langkah 1: (3, 4). Langkah 2: (3+2, 4+1) = (5, 5)!',
        isBonus: true,
      },
    },
    {
      id: 'trf-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Desain Batik & Misi Penguasaan',
      title: 'Cheat-Sheet 4 Transformasi Geometri',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene tuntas! Simpan kartu sakti 4 Transformasi Geometri ini buat persiapan ujian akhir SMP Kelas 9!',
      teacherPrompt:
        'Ajak siswa menyebutkan kembali rumus singkat Translasi, Refleksi, Rotasi, dan Dilatasi.',
      mainContent: {
        heading: 'Peta Rumus Transformasi Geometri',
        bulletPoints: [
          'Translasi T(a, b): (x + a, y + b).',
          'Refleksi: Sumbu-X (x, -y), Sumbu-Y (-x, y), O(0,0) (-x, -y), y=x (y, x).',
          'Rotasi O(0,0): +90° (-y, x), -90° (y, -x), 180° (-x, -y).',
          'Dilatasi skala k pusat O(0,0): (k·x, k·y).',
        ],
      },
      visualIllustration: 'geo-translation',
    },
    {
      id: 'trf-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Desain Batik & Misi Penguasaan',
      title: 'Coordinate Animator! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Luar biasa!! Kamu baru saja menuntaskan 18 scene Transformasi Geometri Kelas 9! Siap menghadapi ujian SMP dengan percaya diri!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Bab Transformasi Geometri Tuntas!',
        subheading: 'Seluruh 4 Babak Matematika Kelas 9 berhasil dikuasai:',
        bulletPoints: [
          'Translasi, Refleksi, Rotasi, dan Dilatasi pada bidang Kartesius.',
          'Komposisi dua transformasi berurutan.',
          'Aplikasi transformasi pada animasi dan motif batik Nusantara.',
        ],
        highlightFact: 'Lencana "Geometry Animator Kelas 9" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
