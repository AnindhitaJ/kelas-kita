import type { Lesson } from '../../../types/lesson';

export const smp7MtkS2PerbandinganLesson: Lesson = {
  id: 'smp7-mtk-s2-perbandingan',
  slug: 'smp7-mtk-s2-perbandingan',
  title: 'Perbandingan Senilai, Berbalik Nilai, & Skala',
  subtitle: 'Dari rasio & laju perubahan, perbandingan senilai, berbalik nilai, hingga membaca skala peta!',
  subject: 'Matematika',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Rasio & Laju Perubahan', 'Perbandingan Senilai', 'Perbandingan Berbalik Nilai & Skala'],
  estimatedMinutes: 35,
  coverTheme: 'yellow',
  coverIllustration: 'fraction-anatomy',
  summary:
    'Kenapa makin banyak pekerja bikin proyek makin cepat selesai, sedangkan makin banyak bensin bikin jarak makin jauh? Yuk bedah tuntas Rasio, Perbandingan Senilai, Berbalik Nilai, dan Skala dalam 4 Babak (18 Halaman) bareng Bubu!',
  learningObjectives: [
    'Menyederhanakan rasio dua besaran sejenis dan menghitung laju perubahan (satuan berbeda).',
    'Membedakan dan menyelesaikan masalah perbandingan senilai serta perbandingan berbalik nilai.',
    'Menghitung jarak sebenarnya, jarak pada peta, dan skala peta dengan konversi satuan yang tepat.',
    'Menyelesaikan masalah kontekstual HOTS terkait perbandingan dan skala.',
  ],
  tags: ['Perbandingan', 'Rasio', 'Senilai', 'Berbalik Nilai', 'Skala', 'Matematika SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'prb-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Rasio & Laju Perubahan',
      title: 'Rahasia Resep Masakan, Kecepatan, & Peta!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Halo sobat Kelas 7 Semester 2! Bubu di sini. Dari takaran kopi susu 1 : 3, kecepatan 60 km/jam, sampai skala peta Indonesia 1 : 1.000.000—semuanya pakai ilmu Perbandingan!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau resep 1 gelas es teh butuh 2 sendok gula, berapa sendok gula yang dibutuhkan untuk 5 gelas?" (10 sendok!).',
      mainContent: {
        heading: 'Perbandingan Senilai, Berbalik Nilai, & Skala',
        subheading: 'Matematika SMP Kelas 7 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Perbandingan membantu kita memprediksi ukuran, waktu, biaya, hingga jarak nyata hanya dari sebuah rasio sederhana!',
        highlightFact: 'Mari tuntaskan 4 Babak seru dari rasio dasar sampai skala peta bersama Bubu!',
      },
      visualIllustration: 'fraction-anatomy',
    },
    {
      id: 'prb-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Rasio & Laju Perubahan',
      title: 'Menyederhanakan Rasio Dua Besaran Sejenis',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Di kelas 7A ada 12 siswa laki-laki dan 18 siswa perempuan. Rasio 12 : 18 bisa disederhanakan dengan membagi keduanya dengan FPB (6) → menjadi 2 : 3!',
      teacherPrompt:
        'Ingatkan syarat wajib rasio besaran sejenis: SATUANNYA HARUS SAMA dulu (misal: 50 cm : 2 m harus diubah jadi 50 cm : 200 cm = 1 : 4)!',
      keyTakeaway:
        'Rasio a : b disederhanakan dengan membagi kedua bilangan oleh FPB-nya, dan satuannya wajib disamakan terlebih dahulu.',
      mainContent: {
        heading: 'Aturan Emas Menyederhanakan Rasio',
        bulletPoints: [
          '12 : 18 → bagi 6 keduanya → 2 : 3.',
          'Samakan satuan dulu: 50 cm : 2 m = 50 cm : 200 cm = 1 : 4.',
          'Urutan penting! Rasio A : B berbeda dengan B : A.',
        ],
      },
      visualIllustration: 'sd6-ratio-fraction',
    },
    {
      id: 'prb-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Rasio & Laju Perubahan',
      title: 'Laju Perubahan (Unit Rate)',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Bagaimana jika dua besarannya beda satuan, seperti jarak (km) dan waktu (jam), atau harga (rupiah) dan jumlah barang? Itu disebut Laju Perubahan (Unit Rate)!',
      teacherPrompt:
        'Ajak siswa membandingkan belanja hemat: Toko A jual 3 pulpen Rp9.000 (Rp3.000/pulpen) vs Toko B jual 5 pulpen Rp12.500 (Rp2.500/pulpen).',
      keyTakeaway:
        'Laju satuan (unit rate) = membagi besaran pertama dengan besaran kedua untuk mendapatkan nilai per 1 satuan (km/jam, Rp/buah).',
      mainContent: {
        heading: 'Contoh Laju Perubahan di Sekitar Kita',
        bulletPoints: [
          'Kecepatan: 180 km dalam 3 jam → 60 km/jam.',
          'Harga satuan: Rp15.000 untuk 5 buku → Rp3.000/buku.',
          'Konsumsi BBM: 120 km butuh 4 liter → 30 km/liter.',
        ],
      },
      visualIllustration: 'math-fractions',
    },
    {
      id: 'prb-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Rasio & Laju Perubahan',
      title: 'Cek Cepat: Sederhanakan Rasio Beda Satuan!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Uji ketelitian Babak 1! Berapakah bentuk paling sederhana dari rasio 30 menit : 2 jam?',
      teacherPrompt:
        'Ingatkan siswa mengubah 2 jam menjadi 120 menit terlebih dahulu!',
      mainContent: {
        heading: 'Menyederhanakan 30 menit : 2 jam',
        subheading: 'Samakan satuan ke menit terlebih dahulu (1 jam = 60 menit)!',
      },
      visualIllustration: 'equivalent-fractions',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Bentuk paling sederhana dari perbandingan 30 menit : 2 jam adalah...',
        options: [
          { id: 'a', label: '1 : 4', emoji: '⏱️' },
          { id: 'b', label: '15 : 1', emoji: '⚠️' },
          { id: 'c', label: '1 : 2', emoji: '🕒' },
          { id: 'd', label: '3 : 2', emoji: '⏳' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Cepat dan tepat! 2 jam = 120 menit, jadi 30 : 120 dibagi 30 keduanya = 1 : 4!',
        feedbackIncorrect:
          'Jangan langsung bagi 30 dengan 2! Ubah dulu 2 jam menjadi 120 menit, lalu sederhanakan 30 : 120.',
        hint: '2 jam = 120 menit → 30 : 120 = 1 : 4!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'prb-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Perbandingan Senilai',
      title: 'Makin Besar A, Makin Besar Pula B!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Pada Perbandingan Senilai, jika satu besaran naik 2 kali lipat, besaran pasangannya ikut naik 2 kali lipat juga—searah!',
      teacherPrompt:
        'Tulis rumus perbandingan senilai di papan: a₁ / b₁ = a₂ / b₂ (kali silang!).',
      keyTakeaway:
        'Perbandingan Senilai (searah): a₁/a₂ = b₁/b₂. Contoh: jumlah barang vs total harga, bensin vs jarak tempuh.',
      mainContent: {
        heading: 'Rumus & Contoh Perbandingan Senilai',
        bulletPoints: [
          '3 liter bensin dapat menempuh 45 km.',
          'Jika punya 7 liter bensin, jaraknya: (7/3) × 45 = 105 km!',
          'Rasio jarak per liter selalu tetap: 45/3 = 105/7 = 15 km/liter.',
        ],
      },
      visualIllustration: 'fraction-anatomy',
    },
    {
      id: 'prb-s6',
      order: 6,
      type: 'content',
      chapterTitle: 'Babak 2: Perbandingan Senilai',
      title: 'Trik Cepat Cara Satuan vs Kali Silang',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Ada dua jurus jitu menyelesaikan perbandingan senilai: (1) cari nilai 1 satuan dulu, atau (2) pakai kali silang a₁/b₁ = a₂/b₂. Pilih yang paling nyaman!',
      teacherPrompt:
        'Tunjukkan contoh 4 kg jeruk = Rp60.000 → 1 kg = Rp15.000 → 6 kg = Rp90.000.',
      mainContent: {
        heading: '2 Jurus Menyelesaikan Soal Senilai',
        bulletPoints: [
          'Jurus Nilai Satuan: 4 kg = Rp60.000 → 1 kg = Rp15.000 → 6 kg = 6 × Rp15.000 = Rp90.000.',
          'Jurus Kali Silang: 4/60.000 = 6/x → 4x = 360.000 → x = Rp90.000.',
        ],
      },
      visualIllustration: 'sd6-ratio-fraction',
    },
    {
      id: 'prb-s7',
      order: 7,
      type: 'question',
      chapterTitle: 'Babak 2: Perbandingan Senilai',
      title: 'Hitung Harga 8 Buku Tulis!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk praktik! Jika harga 5 buku tulis adalah Rp20.000, berapakah harga 8 buku tulis yang sama?',
      teacherPrompt:
        'Bimbing siswa mencari harga 1 buku dulu (Rp4.000), lalu dikalikan 8.',
      mainContent: {
        heading: 'Latihan Perbandingan Senilai',
        subheading: '5 buku = Rp20.000 → berapa harga 8 buku?',
      },
      visualIllustration: 'math-fractions',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Jika 5 buku seharga Rp20.000, maka harga 8 buku adalah Rp',
        sentenceAfter: '.',
        acceptedAnswers: ['32000', '32.000'],
        wordBank: ['32.000', '28.000', '40.000', '12.500'],
        placeholder: 'Harga...',
        feedbackCorrect:
          'Mantap! Harga 1 buku = Rp20.000 ÷ 5 = Rp4.000, maka 8 buku = 8 × Rp4.000 = Rp32.000!',
        feedbackIncorrect:
          'Cari harga 1 buku dulu: 20.000 ÷ 5 = 4.000, kemudian kalikan dengan 8!',
        hint: '8 × 4.000 = 32.000!',
      },
    },
    {
      id: 'prb-s8',
      order: 8,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Perbandingan Senilai',
      title: 'Awas Beda Arah: Perbandingan Berbalik Nilai!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Sekarang balik arah! Jika 4 pekerja butuh 12 hari membangun pagar, lalu pekerjanya ditambah jadi 8 orang, apakah harinya makin lama? Tentu makin CEPAT (6 hari)! Itulah Berbalik Nilai!',
      teacherPrompt:
        'Tekankan ciri Berbalik Nilai: HASIL KALI kedua besaran selalu TETAP (a₁ × b₁ = a₂ × b₂)!',
      keyTakeaway:
        'Perbandingan Berbalik Nilai (berlawanan arah): makin besar A, makin kecil B. Rumus cepat: a₁ × b₁ = a₂ × b₂!',
      mainContent: {
        heading: 'Rumus Sakti Berbalik Nilai: a₁ × b₁ = a₂ × b₂',
        bulletPoints: [
          '4 pekerja × 12 hari = 48 (total beban kerja tetap).',
          'Jika 8 pekerja: 8 × hari = 48 → hari = 48 ÷ 8 = 6 hari!',
          'Contoh lain: kecepatan vs waktu tempuh, jumlah hewan vs lama persediaan pakan.',
        ],
      },
      visualIllustration: 'equivalent-fractions',
    },
    {
      id: 'prb-s9',
      order: 9,
      type: 'activity',
      chapterTitle: 'Babak 2: Perbandingan Senilai',
      title: 'Sortir 6 Kasus: Senilai atau Berbalik Nilai?',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Kemampuan paling penting di bab ini adalah membedakan mana yang Senilai dan mana yang Berbalik Nilai! Yuk sortir 6 kasus nyata ini ke keranjang yang tepat!',
      teacherPrompt:
        'Ajak siswa bertanya pada diri sendiri untuk tiap kartu: "Kalau besaran pertama naik, besaran kedua ikut naik atau malah turun?"',
      mainContent: {
        heading: 'Bedakan Kasus Senilai vs Berbalik Nilai',
        subheading: 'Ikut naik → Senilai; malah turun → Berbalik Nilai!',
      },
      visualIllustration: 'fraction-anatomy',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan 6 hubungan besaran berikut ke jenis perbandingan yang tepat:',
        zones: [
          { id: 'senilai', title: '📈 Perbandingan Senilai', hint: 'A naik → B ikut naik' },
          { id: 'berbalik', title: '🔄 Berbalik Nilai', hint: 'A naik → B malah turun' },
        ],
        items: [
          { id: 'k1', label: 'Jumlah bensin & jarak tempuh', emoji: '⛽', targetZoneId: 'senilai' },
          { id: 'k2', label: 'Jumlah pekerja & lama selesai proyek', emoji: '👷', targetZoneId: 'berbalik' },
          { id: 'k3', label: 'Jumlah roti & total harga', emoji: '🍞', targetZoneId: 'senilai' },
          { id: 'k4', label: 'Kecepatan mobil & waktu tempuh', emoji: '🚗', targetZoneId: 'berbalik' },
          { id: 'k5', label: 'Banyak kambing & lama habisnya rumput', emoji: '🐐', targetZoneId: 'berbalik' },
          { id: 'k6', label: 'Banyak tepung & jumlah kue', emoji: '🧁', targetZoneId: 'senilai' },
        ],
        feedbackCorrect:
          'Sempurna! Kamu sudah jago membedakan arah hubungan senilai dan berbalik nilai!',
        feedbackIncorrect:
          'Cek lagi logika tiap kasus: makin kencang mobil → waktu makin singkat (berbalik); makin banyak bensin → jarak makin jauh (senilai).',
        hint: 'Pekerja-waktu, kecepatan-waktu, dan kambing-pakan adalah Berbalik Nilai!',
      },
    },

    // ==================== BABAK 3 (Halaman 10–14) ====================
    {
      id: 'prb-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Skala Peta & Denah',
      title: 'Membaca Skala Peta 1 : 500.000',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Pernah lihat tulisan "Skala 1 : 500.000" di pojok peta Indonesia? Artinya 1 cm di peta mewakili 500.000 cm (alias 5 km) jarak sebenarnya di bumi!',
      teacherPrompt:
        'Ingatkan konversi emas skala peta: 1 km = 100.000 cm (tinggal coret atau tambah 5 angka nol!).',
      keyTakeaway:
        'Skala = Jarak Peta (JP) : Jarak Sebenarnya (JS) dalam satuan cm. Ingat: 1 km = 100.000 cm!',
      mainContent: {
        heading: 'Segitiga Rumus Skala Peta',
        bulletPoints: [
          'Skala = JP / JS (keduanya dalam cm).',
          'JS = JP × angka skala (lalu ubah cm ke km dengan dibagi 100.000).',
          'JP = JS (dalam cm) ÷ angka skala.',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'prb-s11',
      order: 11,
      type: 'explanation',
      chapterTitle: 'Babak 3: Skala Peta & Denah',
      title: 'Contoh Hitung Jarak Sebenarnya & Jarak Peta',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Misalkan jarak Kota A ke Kota B pada peta berskala 1 : 200.000 adalah 4 cm. Berapa km jarak sebenarnya? Kalikan 4 × 200.000 = 800.000 cm = 8 km!',
      teacherPrompt:
        'Latih siswa menghapus 5 angka nol saat mengubah cm → km: 800.000 cm = 8 km.',
      mainContent: {
        heading: 'Langkah Cepat Menghitung Skala',
        bulletPoints: [
          'Diketahui: Skala = 1 : 200.000 dan JP = 4 cm.',
          'JS = 4 × 200.000 cm = 800.000 cm.',
          'Ubah ke km (bagi 100.000): 800.000 ÷ 100.000 = 8 km!',
        ],
      },
      visualIllustration: 'map-symbols',
    },
    {
      id: 'prb-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Skala Peta & Denah',
      title: 'Benar atau Salah: Uji Jebakan Berbalik Nilai!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Cek logikamu! Perhatikan pernyataan soal kecepatan dan waktu berikut—Benar atau Salah?',
      teacherPrompt:
        'Minta siswa mengecek dengan rumus a₁ × b₁ = a₂ × b₂: 60 × 4 = 240; 80 × 3 = 240.',
      mainContent: {
        heading: 'Uji Hubungan Kecepatan & Waktu Tempuh',
        subheading: 'Makin cepat mobil melaju, waktu tempuhnya makin singkat!',
      },
      visualIllustration: 'sd6-ratio-fraction',
      interaction: {
        type: 'true-false',
        statement: 'Jika mobil berkecepatan 60 km/jam menempuh perjalanan dalam 4 jam, maka pada kecepatan 80 km/jam waktu tempuhnya menjadi 3 jam.',
        correctAnswer: true,
        feedbackCorrect:
          'Benar banget! Ini berbalik nilai: jarak = 60 × 4 = 240 km. Pada 80 km/jam, waktu = 240 ÷ 80 = 3 jam!',
        feedbackIncorrect:
          'Coba hitung jaraknya dulu: 60 × 4 = 240 km. Lalu bagi 240 dengan 80 km/jam → hasilnya tepat 3 jam (Benar)!',
        hint: '60 × 4 = 240 dan 80 × 3 = 240!',
      },
    },
    {
      id: 'prb-s13',
      order: 13,
      type: 'case-study',
      chapterTitle: 'Babak 3: Skala Peta & Denah',
      title: 'Denah Kelas: Dari Meter ke Sentimeter',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Skala juga dipakai arsitek menggambar denah! Jika panjang ruang kelas 8 meter digambar pada denah berskala 1 : 100, maka panjangnya di kertas adalah 800 cm ÷ 100 = 8 cm.',
      teacherPrompt:
        'Ingatkan konversi meter ke cm: 1 m = 100 cm (tambah 2 nol).',
      mainContent: {
        heading: 'Skala pada Denah Bangunan',
        bulletPoints: [
          'Panjang sebenarnya = 8 m = 800 cm.',
          'Skala denah = 1 : 100.',
          'Panjang pada denah = 800 ÷ 100 = 8 cm.',
        ],
      },
      visualIllustration: 'map-symbols',
    },
    {
      id: 'prb-s14',
      order: 14,
      type: 'activity',
      chapterTitle: 'Babak 3: Skala Peta & Denah',
      title: 'Hitung Jarak Sebenarnya di Peta!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Pada peta berskala 1 : 500.000, jarak dua kota adalah 6 cm. Berapa kilometer (km) jarak sebenarnya kedua kota tersebut?',
      teacherPrompt:
        'Bimbing siswa: 6 × 500.000 = 3.000.000 cm = 30 km.',
      mainContent: {
        heading: 'Konversi Jarak Peta ke Kilometer',
        subheading: 'Skala 1 : 500.000 dan JP = 6 cm (1 km = 100.000 cm)!',
      },
      visualIllustration: 'indonesia-map',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Jarak sebenarnya kedua kota tersebut adalah ',
        sentenceAfter: ' km.',
        acceptedAnswers: ['30'],
        wordBank: ['30', '3', '300', '12'],
        placeholder: 'km...',
        feedbackCorrect:
          'Brilian! 6 × 500.000 cm = 3.000.000 cm, lalu bagi 100.000 = 30 km!',
        feedbackIncorrect:
          'Kalikan 6 × 500.000 = 3.000.000 cm, lalu coret 5 nol untuk mengubahnya ke km!',
        hint: '3.000.000 ÷ 100.000 = 30 km!',
      },
    },

    // ==================== BABAK 4 (Halaman 15–18) ====================
    {
      id: 'prb-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Studi Kasus: Membagi Hadiah Sesuai Rasio!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Uang Rp100.000 dibagikan kepada Adi dan Budi dengan perbandingan 2 : 3. Karena yang diketahui adalah JUMLAH uang, maka penyebutnya adalah jumlah rasio (2 + 3 = 5)!',
      teacherPrompt:
        'Tunjukkan di papan: Bagian Adi = (2/5) × 100.000 = Rp40.000; Bagian Budi = (3/5) × 100.000 = Rp60.000.',
      mainContent: {
        heading: 'Trik Membagi Berdasarkan Rasio',
        bulletPoints: [
          'Rasio Adi : Budi = 2 : 3 → jumlah angka rasio = 2 + 3 = 5.',
          'Uang Adi = 2/5 × Rp100.000 = Rp40.000.',
          'Uang Budi = 3/5 × Rp100.000 = Rp60.000.',
        ],
      },
      visualIllustration: 'fraction-anatomy',
    },
    {
      id: 'prb-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Tantangan HOTS Bonus (+15 XP)!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan HOTS Bonus +15 XP! Suatu proyek direncanakan selesai dalam 20 hari oleh 12 pekerja. Jika proyek ingin dipercepat agar selesai dalam 15 hari, berapa TAMBAHAN pekerja yang diperlukan?',
      teacherPrompt:
        'Hati-hati pada kata "TAMBAHAN": total pekerja baru = (20 × 12) ÷ 15 = 16 orang → tambahan = 16 - 12 = 4 pekerja!',
      mainContent: {
        heading: 'Penalaran Berbalik Nilai HOTS (+15 XP Bonus!)',
        subheading: 'Cari total pekerja baru dulu, lalu kurangi 12 pekerja awal!',
      },
      visualIllustration: 'equivalent-fractions',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Proyek selesai 20 hari oleh 12 pekerja. Agar selesai dalam 15 hari, banyak TAMBAHAN pekerja yang diperlukan adalah...',
        options: [
          { id: 'a', label: '4 pekerja', emoji: '👷' },
          { id: 'b', label: '16 pekerja', emoji: '🏗️' },
          { id: 'c', label: '3 pekerja', emoji: '🔧' },
          { id: 'd', label: '5 pekerja', emoji: '📏' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Luar biasa teliti! Total pekerja yang dibutuhkan = (20 × 12) ÷ 15 = 16 pekerja. Jadi TAMBAHANNYA adalah 16 - 12 = 4 pekerja!',
        feedbackIncorrect:
          'Hati-hati kata "TAMBAHAN"! 16 adalah TOTAL pekerja. Kurangi dengan 12 pekerja yang sudah ada!',
        hint: 'Total pekerja = 240 ÷ 15 = 16. Tambahannya = 16 - 12 = 4!',
        isBonus: true,
      },
    },
    {
      id: 'prb-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Peta Konsep 4 Kunci Perbandingan & Skala',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 Halaman hampir tuntas! Ini 4 poin inti Perbandingan & Skala buat catatan emasmu.',
      teacherPrompt:
        'Minta siswa menyebutkan kembali perbedaan rumus senilai vs berbalik nilai.',
      mainContent: {
        heading: '4 Kunci Menguasai Perbandingan & Skala',
        bulletPoints: [
          'Rasio: samakan satuan dulu lalu bagi dengan FPB. Laju satuan: nilai per 1 satuan.',
          'Senilai (searah): a₁/b₁ = a₂/b₂ (kali silang).',
          'Berbalik Nilai (berlawanan): a₁ × b₁ = a₂ × b₂ (hasil kali tetap).',
          'Skala = JP : JS (dalam cm). Ingat: 1 km = 100.000 cm!',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'prb-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Navigator Rasio! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Mantap jiwa!! Kamu baru saja menuntaskan seluruh 18 Halaman Perbandingan Senilai, Berbalik Nilai, & Skala! Bubu bangga banget!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Bab Perbandingan & Skala Dikuasai!',
        subheading: 'Seluruh 4 Babak Matematika Kelas 7 Semester 2 selesai:',
        bulletPoints: [
          'Menyederhanakan rasio dan menghitung laju perubahan satuan.',
          'Membedakan serta menyelesaikan perbandingan senilai dan berbalik nilai.',
          'Menghitung skala peta, denah, serta tantangan HOTS.',
        ],
        highlightFact: 'Lencana "Master Rasio & Skala Kelas 7" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
