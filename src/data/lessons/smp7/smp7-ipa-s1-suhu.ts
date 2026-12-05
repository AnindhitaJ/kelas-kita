import type { Lesson } from '../../../types/lesson';

export const smp7IpaS1SuhuLesson: Lesson = {
  id: 'smp7-ipa-s1-suhu',
  slug: 'smp7-ipa-s1-suhu',
  title: 'Suhu, Kalor, & Pemuaian',
  subtitle: 'Dari konversi skala Celcius–Fahrenheit–Kelvin, kalor & asas Black, konduksi–konveksi–radiasi, hingga pemuaian!',
  subject: 'IPA',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Skala Celcius–Fahrenheit–Kelvin', 'Konduksi, Konveksi, Radiasi', 'Pemuaian Panjang & Volume'],
  estimatedMinutes: 35,
  coverTheme: 'coral',
  coverIllustration: 'phase-changes',
  summary:
    'Kenapa rel kereta api selalu diberi celah sambungan, dan bagaimana panas matahari bisa sampai ke bumi melewati ruang hampa? Yuk kupas tuntas Suhu, Kalor, & Pemuaian dalam 4 Babak (18 Halaman) bareng Bubu!',
  learningObjectives: [
    'Mengonversi suhu antar skala Celcius, Reamur, Fahrenheit, dan Kelvin (SI).',
    'Menghitung kalor yang dibutuhkan untuk menaikkan suhu benda (Q = m · c · ΔT).',
    'Membedakan perpindahan kalor secara konduksi, konveksi, dan radiasi dalam kehidupan sehari-hari.',
    'Menjelaskan konsep pemuaian panjang, luas, dan volume beserta aplikasinya dalam teknologi.',
  ],
  tags: ['Suhu', 'Kalor', 'Pemuaian', 'Konduksi Konveksi Radiasi', 'Termometer', 'IPA SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'suh-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Suhu & Konversi Skala Termometer',
      title: 'Mengapa Tangan Kita Tak Bisa Jadi Termometer?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Halo sobat sains Kelas 7! Bubu di sini. Pernah celupkan tangan kanan ke air hangat dan tangan kiri ke air es, lalu keduanya masuk ke air biasa? Rasanya beda! Makanya kita butuh Termometer!',
      teacherPrompt:
        'Tanyakan ke kelas: "Mengapa peraba kulit tidak akurat untuk mengukur suhu, dan alat apa yang dipakai dokter saat mengukur demam?"',
      mainContent: {
        heading: 'Suhu, Kalor, & Pemuaian',
        subheading: 'IPA SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Suhu adalah derajat panas atau dinginnya suatu benda. Hari ini kita bedah tuntas skala termometer, energi kalor, cara panas berpindah, dan rahasia pemuaian benda!',
        highlightFact: 'Mari tuntaskan 4 Babak panas-dingin seru bareng Bubu!',
      },
      visualIllustration: 'phase-changes',
    },
    {
      id: 'suh-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Suhu & Konversi Skala Termometer',
      title: '4 Skala Termometer: C, R, F, dan K!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Di Indonesia kita akrab dengan Celcius (°C), di Amerika pakai Fahrenheit (°F), dan ilmuwan seluruh dunia memakai Kelvin (K) sebagai satuan SI!',
      teacherPrompt:
        'Tulis perbandingan skala 4 termometer di papan: C : R : (F - 32) : (K - 273) = 5 : 4 : 9 : 5.',
      keyTakeaway:
        'Perbandingan skala termometer: C : R : (F - 32) : (K - 273) = 5 : 4 : 9 : 5. Titik beku air: 0°C = 32°F = 273 K.',
      mainContent: {
        heading: 'Titik Tetap Bawah & Atas Air',
        bulletPoints: [
          'Celcius (°C): 0°C sampai 100°C (rentang 100 → rasio 5).',
          'Reamur (°R): 0°R sampai 80°R (rentang 80 → rasio 4).',
          'Fahrenheit (°F): 32°F sampai 212°F (rentang 180 → rasio 9).',
          'Kelvin (K): 273 K sampai 373 K (rentang 100 → rasio 5, tanpa tanda derajat!).',
        ],
      },
      visualIllustration: 'phase-triangle',
    },
    {
      id: 'suh-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Suhu & Konversi Skala Termometer',
      title: 'Rumus Cepat Konversi Celcius ke K & F!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Dua konversi yang paling sering keluar di ujian adalah Celcius ke Kelvin dan Celcius ke Fahrenheit. Gampang banget rumusnya!',
      teacherPrompt:
        'Latih contoh cepat: 25°C = 25 + 273 = 298 K; dan 25°C = (9/5 × 25) + 32 = 45 + 32 = 77°F.',
      keyTakeaway:
        'T(K) = T(°C) + 273 · T(°F) = (9/5 × T°C) + 32 · T(°C) = 5/9 × (T°F - 32).',
      mainContent: {
        heading: 'Rumus Praktis Konversi Suhu',
        bulletPoints: [
          'Celcius → Kelvin: tinggal tambah 273 (contoh: 27°C = 300 K).',
          'Celcius → Fahrenheit: (9/5 × C) + 32 (contoh: 20°C = 36 + 32 = 68°F).',
          'Fahrenheit → Celcius: kurangi 32 dulu, lalu kali 5/9!',
        ],
      },
      visualIllustration: 'phase-changes',
    },
    {
      id: 'suh-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Suhu & Konversi Skala Termometer',
      title: 'Cek Cepat: Ubah 27°C ke Skala Kelvin!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Uji pemahaman Babak 1! Suhu ruang kelas hari ini adalah 27°C. Berapakah suhu tersebut jika dinyatakan dalam satuan SI (Kelvin)?',
      teacherPrompt:
        'Ingatkan siswa rumus tercepat: K = C + 273.',
      mainContent: {
        heading: 'Konversi Celcius ke Kelvin (SI)',
        subheading: 'Ingat: T(K) = T(°C) + 273!',
      },
      visualIllustration: 'phase-triangle',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Suhu ruang kelas adalah 27°C. Dalam skala Kelvin (SI), suhu tersebut sama dengan...',
        options: [
          { id: 'a', label: '300 K', emoji: '🌡️' },
          { id: 'b', label: '246 K', emoji: '❄️' },
          { id: 'c', label: '327 K', emoji: '☀️' },
          { id: 'd', label: '80,6 K', emoji: '🔥' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat sekali! 27 + 273 = 300 K (dan ingat, Kelvin tidak memakai tanda derajat °)!',
        feedbackIncorrect:
          'Untuk mengubah Celcius ke Kelvin, cukup tambahkan 273: 27 + 273!',
        hint: '27 + 273 = 300 K!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'suh-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Kalor & Perpindahan Panas',
      title: 'Apa Bedanya Suhu dan Kalor?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Suhu adalah derajat panas (diukur termometer), sedangkan Kalor (Q) adalah ENERGI panas yang berpindah dari benda bersuhu TINGGI ke benda bersuhu RENDAH!',
      teacherPrompt:
        'Tanyakan: "Kalau kita memegang es batu, apakah dingin yang pindah ke tangan, atau kalor dari tangan kita yang pindah ke es?" (Kalor dari tangan ke es!).',
      keyTakeaway:
        'Kalor (satuan SI: Joule) selalu mengalir alami dari suhu tinggi ke suhu rendah. Rumus menaikkan suhu: Q = m · c · ΔT.',
      mainContent: {
        heading: 'Rumus Emas Kalor: Q = m · c · ΔT',
        bulletPoints: [
          'Q = kalor (Joule) · m = massa benda (kg).',
          'c = kalor jenis zat (J/kg°C) — untuk air, c = 4.200 J/kg°C.',
          'ΔT = perubahan suhu (T akhir - T awal).',
          'Makin besar massa dan kenaikan suhunya, makin besar kalor yang dibutuhkan!',
        ],
      },
      visualIllustration: 'matter-states',
    },
    {
      id: 'suh-s6',
      order: 6,
      type: 'content',
      chapterTitle: 'Babak 2: Kalor & Perpindahan Panas',
      title: '3 Cara Kalor Berpindah: Konduksi, Konveksi, Radiasi!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Saat merebus air di panci atas api unggun, ketiga cara perpindahan kalor terjadi sekaligus lho! Yuk bedakan ketiganya dengan mudah.',
      teacherPrompt:
        'Ajak siswa mengingat kata kunci: Konduksi = rambat zat padat (tanpa pindah partikel), Konveksi = aliran zat cair/gas (partikel ikut pindah), Radiasi = pancaran tanpa zat perantara.',
      keyTakeaway:
        'Konduksi = merambat lewat zat padat (logam). Konveksi = mengalir lewat fluida (air/udara). Radiasi = memancar tanpa medium (matahari, api unggun).',
      mainContent: {
        heading: 'Membedakan 3 Perpindahan Kalor',
        bulletPoints: [
          'Konduksi: panas merambat dari ujung sendok logam ke gagangnya (partikel zat tidak berpindah).',
          'Konveksi: air mendidih berputar & terjadinya angin darat/angin laut (partikel zat ikut mengalir).',
          'Radiasi: panas matahari menembus ruang hampa ke bumi (tanpa zat perantara!).',
        ],
      },
      visualIllustration: 'sun-core',
    },
    {
      id: 'suh-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Kalor & Perpindahan Panas',
      title: 'Sortir 6 Peristiwa Perpindahan Kalor!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Saatnya uji ketajaman analisismu! Kelompokkan 6 peristiwa sehari-hari ini ke Konduksi, Konveksi, atau Radiasi!',
      teacherPrompt:
        'Minta siswa memeriksa mediumnya: logam/padat → Konduksi, air/udara mengalir → Konveksi, pancaran jarak jauh/ruang hampa → Radiasi.',
      mainContent: {
        heading: 'Kelompokkan Konduksi, Konveksi, & Radiasi',
        subheading: 'Perhatikan zat perantara dan pergerakan partikelnya!',
      },
      visualIllustration: 'phase-changes',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 peristiwa kalor berikut ke cara perpindahan panas yang tepat:',
        zones: [
          { id: 'konduksi', title: '🥄 Konduksi', hint: 'Merambat melalui zat padat' },
          { id: 'konveksi', title: '💨 Konveksi', hint: 'Aliran zat cair atau gas' },
          { id: 'radiasi', title: '☀️ Radiasi', hint: 'Pancaran tanpa zat perantara' },
        ],
        items: [
          { id: 'r1', label: 'Gagang sendok logam terasa panas di sup', emoji: '🥄', targetZoneId: 'konduksi' },
          { id: 'r2', label: 'Terjadinya angin darat dan angin laut', emoji: '🌊', targetZoneId: 'konveksi' },
          { id: 'r3', label: 'Panas matahari sampai ke bumi', emoji: '☀️', targetZoneId: 'radiasi' },
          { id: 'r4', label: 'Menyetrika baju dengan setrika listrik', emoji: '👔', targetZoneId: 'konduksi' },
          { id: 'r5', label: 'Gerakan naik-turun air saat direbus', emoji: '🍲', targetZoneId: 'konveksi' },
          { id: 'r6', label: 'Tubuh terasa hangat di dekat api unggun', emoji: '🔥', targetZoneId: 'radiasi' },
        ],
        feedbackCorrect:
          'Sempurna! Kamu sudah mahir membedakan Konduksi, Konveksi, dan Radiasi di sekitar kita!',
        feedbackIncorrect:
          'Cek lagi mediumnya: sendok & setrika (padat) → Konduksi; angin & air mendidih (aliran fluida) → Konveksi; matahari & api unggun → Radiasi!',
        hint: 'Sendok & setrika → Konduksi · Angin & air direbus → Konveksi · Matahari & api unggun → Radiasi!',
      },
    },
    {
      id: 'suh-s8',
      order: 8,
      type: 'explanation',
      chapterTitle: 'Babak 2: Kalor & Perpindahan Panas',
      title: 'Konduktor vs Isolator & Rahasia Termos!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Kenapa wajan terbuat dari aluminium (Konduktor) tapi gagangnya dari plastik atau kayu (Isolator)? Supaya panas cepat memasak makanan, tapi tanganmu tetap aman!',
      teacherPrompt:
        'Jelaskan cara kerja termos: ruang hampa mencegah konduksi & konveksi, sedangkan dinding kaca mengilap memantulkan radiasi!',
      mainContent: {
        heading: 'Konduktor, Isolator, & Teknologi Termos',
        bulletPoints: [
          'Konduktor (penghantar panas baik): tembaga, aluminium, besi.',
          'Isolator (penghambat panas): kayu, plastik, karet, udara.',
          'Termos air panas memakai ruang hampa + dinding perak untuk menahan konduksi, konveksi, dan radiasi sekaligus!',
        ],
      },
      visualIllustration: 'physical-vs-chemical',
    },
    {
      id: 'suh-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Kalor & Perpindahan Panas',
      title: 'Hitung Kalor Memanaskan Air: Q = m · c · ΔT!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk hitung! Berapa Joule kalor yang dibutuhkan untuk memanaskan 2 kg air (c = 4.200 J/kg°C) dari suhu 20°C menjadi 30°C?',
      teacherPrompt:
        'Bimbing siswa: ΔT = 30 - 20 = 10°C → Q = 2 × 4.200 × 10 = 84.000 Joule!',
      mainContent: {
        heading: 'Menghitung Energi Kalor (Q = m · c · ΔT)',
        subheading: 'm = 2 kg · c = 4.200 J/kg°C · ΔT = 30°C - 20°C = 10°C!',
      },
      visualIllustration: 'phase-changes',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Kalor yang diperlukan adalah Q = 2 × 4.200 × 10 = ',
        sentenceAfter: ' Joule.',
        acceptedAnswers: ['84000', '84.000'],
        wordBank: ['84.000', '42.000', '8.400', '252.000'],
        placeholder: 'Joule...',
        feedbackCorrect:
          'Mantap! ΔT = 10°C, sehingga Q = 2 × 4.200 × 10 = 84.000 Joule (atau 84 kJ)!',
        feedbackIncorrect:
          'Hitung dulu kenaikan suhunya: ΔT = 30 - 20 = 10°C. Lalu kalikan 2 × 4.200 × 10!',
        hint: '2 × 4.200 = 8.400, lalu dikali 10 = 84.000!',
      },
    },

    // ==================== BABAK 3 (Halaman 10–14) ====================
    {
      id: 'suh-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Pemuaian Zat Padat, Cair, & Gas',
      title: 'Mengapa Benda Memuai Saat Dipanaskan?',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Saat dipanaskan, partikel penyusun benda bergetar makin kencang dan saling menjauh sehingga ukuran benda bertambah—itulah Pemuaian!',
      teacherPrompt:
        'Tunjukkan 3 jenis pemuaian pada zat padat: muai panjang (rel, kabel), muai luas (kaca jendela), dan muai volume (bola logam).',
      keyTakeaway:
        'Pemuaian adalah bertambahnya panjang, luas, atau volume benda akibat kenaikan suhu. Zat gas memuai paling besar, diikuti cair, lalu padat.',
      mainContent: {
        heading: '3 Jenis Pemuaian Zat',
        bulletPoints: [
          'Muai Panjang (α): terjadi pada benda panjang seperti rel kereta dan kabel listrik.',
          'Muai Luas (β = 2α): terjadi pada lempeng atau kaca jendela.',
          'Muai Volume (γ = 3α): terjadi pada zat padat 3D, zat cair (raksa termometer), dan gas (balon udara).',
        ],
      },
      visualIllustration: 'matter-states',
    },
    {
      id: 'suh-s11',
      order: 11,
      type: 'explanation',
      chapterTitle: 'Babak 3: Pemuaian Zat Padat, Cair, & Gas',
      title: 'Pemuaian dalam Kehidupan Sehari-Hari!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Para insinyur sangat memperhitungkan pemuaian! Tanpa celah di sambungan rel kereta atau bingkai kaca jendela, rel bisa melengkung dan kaca bisa pecah saat siang terik!',
      teacherPrompt:
        'Jelaskan prinsip keping bimetal (dua logam beda koefisien muai yang direkatkan): saat dipanaskan, bimetal melengkung ke arah logam yang koefisien muainya LEBIH KECIL!',
      keyTakeaway:
        'Keping bimetal pada sakelar setrika otomatis akan melengkung ke arah logam berkoefisien muai LEBIH KECIL saat dipanaskan.',
      mainContent: {
        heading: 'Aplikasi & Antisipasi Pemuaian',
        bulletPoints: [
          'Sambungan rel kereta & jembatan diberi celah agar tidak melengkung di siang hari.',
          'Kabel listrik dipasang agak kendur agar tidak putus saat menyusut di malam dingin.',
          'Keping bimetal dipakai pada sakelar otomatis setrika dan alarm kebakaran!',
        ],
      },
      visualIllustration: 'physical-vs-chemical',
    },
    {
      id: 'suh-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Pemuaian Zat Padat, Cair, & Gas',
      title: 'Benar atau Salah: Uji Logika Kabel Listrik!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Cek logika pemuaianmu! Benar atau salah pernyataan tentang pemasangan kabel listrik PLN berikut ini?',
      teacherPrompt:
        'Ajak siswa membayangkan apa yang terjadi pada kabel baja/tembaga saat suhu malam hari turun drastis (menyusut/memendek).',
      mainContent: {
        heading: 'Uji Pemahaman Penyusutan & Pemuaian',
        subheading: 'Panas → memuai (memanjang) · Dingin → menyusut (memendek)!',
      },
      visualIllustration: 'phase-changes',
      interaction: {
        type: 'true-false',
        statement: 'Kabel listrik di jalan raya sengaja dipasang agak kendur agar tidak putus ketika menyusut pada malam hari yang dingin.',
        correctAnswer: true,
        feedbackCorrect:
          'Benar banget! Saat malam hari dingin, kabel logam menyusut (memendek). Jika dipasang terlalu tegang, kabel bisa tertarik hingga putus!',
        feedbackIncorrect:
          'Ingat: saat dingin benda MENYUSUT (memendek), sehingga kabel harus dipasang agak kendur agar punya ruang saat menyusut (Benar)!',
        hint: 'Dingin → menyusut/memendek; jika terlalu tegang akan putus!',
      },
    },
    {
      id: 'suh-s13',
      order: 13,
      type: 'case-study',
      chapterTitle: 'Babak 3: Pemuaian Zat Padat, Cair, & Gas',
      title: 'Rumus Pertambahan Panjang: ΔL = L₀ · α · ΔT',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Seberapa panjang sih rel baja 10 meter memuai jika suhunya naik 20°C? Kita bisa menghitungnya persis dengan rumus ΔL = L₀ · α · ΔT!',
      teacherPrompt:
        'Tulis contoh angka: L₀ = 10 m, α = 0,000012 /°C, ΔT = 20°C → ΔL = 10 × 0,000012 × 20 = 0,0024 m = 2,4 mm.',
      mainContent: {
        heading: 'Menghitung Pemuaian Panjang',
        bulletPoints: [
          'ΔL = pertambahan panjang (m) · L₀ = panjang mula-mula (m).',
          'α = koefisien muai panjang zat (/°C).',
          'ΔT = kenaikan suhu (°C).',
          'Panjang akhir: L = L₀ + ΔL!',
        ],
      },
      visualIllustration: 'phase-triangle',
    },
    {
      id: 'suh-s14',
      order: 14,
      type: 'activity',
      chapterTitle: 'Babak 3: Pemuaian Zat Padat, Cair, & Gas',
      title: 'Konversi Suhu Demam ke Fahrenheit!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Suhu tubuh seseorang adalah 40°C. Jika diukur dengan termometer berskala Fahrenheit, berapa °F suhu tubuh orang tersebut?',
      teacherPrompt:
        'Bimbing siswa: (9/5 × 40) + 32 = 72 + 32 = 104°F.',
      mainContent: {
        heading: 'Mengubah 40°C ke Skala Fahrenheit',
        subheading: 'Rumus: T(°F) = (9/5 × T°C) + 32!',
      },
      visualIllustration: 'phase-changes',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Suhu 40°C jika diubah ke skala Fahrenheit adalah ',
        sentenceAfter: ' °F.',
        acceptedAnswers: ['104'],
        wordBank: ['104', '72', '112', '86'],
        placeholder: 'Derajat F...',
        feedbackCorrect:
          'Mantap! (9/5 × 40) + 32 = 72 + 32 = 104°F!',
        feedbackIncorrect:
          'Hitung (9 × 40) ÷ 5 = 72 dulu, lalu JANGAN LUPA tambahkan 32!',
        hint: '72 + 32 = 104°F!',
      },
    },

    // ==================== BABAK 4 (Halaman 15–18) ====================
    {
      id: 'suh-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Studi Kasus: Membuka Tutup Botol Logam yang Macet!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Tutup botol selai dari logam susah dibuka? Cukup siram tutupnya dengan air hangat! Karena logam punya koefisien muai lebih besar daripada kaca, tutup logam memuai lebih dulu sehingga langsung longgar!',
      teacherPrompt:
        'Tanyakan ke kelas: "Mengapa kita menyiram tutup logamnya dengan air HANGAT, bukan air es?"',
      mainContent: {
        heading: 'Sains Pemuaian di Dapur Rumah',
        bulletPoints: [
          'Koefisien muai logam lebih besar daripada koefisien muai kaca.',
          'Saat disiram air hangat, tutup logam memuai lebih cepat dan melebar.',
          'Cengkeraman tutup mengendur sehingga mudah diputar!',
        ],
      },
      visualIllustration: 'physical-vs-chemical',
    },
    {
      id: 'suh-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Tantangan HOTS Bonus (+15 XP)!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan HOTS Bonus +15 XP! Dua batang logam direkatkan menjadi keping bimetal: Logam A (α = 0,000019 /°C) dan Logam B (α = 0,000011 /°C). Jika bimetal dipanaskan, ke arah manakah ia melengkung?',
      teacherPrompt:
        'Ajak siswa bernalar: Logam A memuai lebih panjang daripada Logam B, sehingga A berada di sisi luar lengkungan dan mendorong bimetal melengkung ke arah Logam B!',
      mainContent: {
        heading: 'Penalaran Keping Bimetal HOTS (+15 XP Bonus!)',
        subheading: 'α Logam A (0,000019) > α Logam B (0,000011) saat dipanaskan!',
      },
      visualIllustration: 'phase-triangle',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Keping bimetal terdiri dari Logam A (α = 0,000019 /°C) dan Logam B (α = 0,000011 /°C). Saat dipanaskan, bimetal akan melengkung ke arah...',
        options: [
          { id: 'a', label: 'Logam B (koefisien muai lebih kecil)', emoji: '🧲' },
          { id: 'b', label: 'Logam A (koefisien muai lebih besar)', emoji: '🔥' },
          { id: 'c', label: 'Tetap lurus tidak melengkung', emoji: '📏' },
          { id: 'd', label: 'Memendek ke kedua arah', emoji: '❄️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Brilian! Logam A memuai lebih panjang sehingga menempati sisi luar lengkungan, membuat bimetal melengkung ke arah Logam B (koefisien muai lebih kecil)!',
        feedbackIncorrect:
          'Ingat prinsip bimetal: saat dipanaskan, logam yang α-nya lebih besar memuai lebih panjang (sisi luar), jadi melengkung ke arah logam ber-α KECIL!',
        hint: 'Dipanaskan → melengkung ke arah koefisien muai (α) yang lebih KECIL!',
        isBonus: true,
      },
    },
    {
      id: 'suh-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Peta Konsep 4 Kunci Suhu, Kalor, & Pemuaian',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 Halaman hampir rampung! Ini 4 poin inti Suhu, Kalor, & Pemuaian Kelas 7 buat pegangan ulanganmu.',
      teacherPrompt:
        'Minta 4 siswa membacakan masing-masing 1 poin peta konsep ini.',
      mainContent: {
        heading: '4 Kunci Menguasai Suhu, Kalor, & Pemuaian',
        bulletPoints: [
          'Konversi skala: C : R : (F - 32) : (K - 273) = 5 : 4 : 9 : 5 (SI Suhu = Kelvin).',
          'Kalor mengalir dari suhu tinggi ke rendah; energi menaikkan suhu Q = m · c · ΔT.',
          'Perpindahan kalor: Konduksi (padat), Konveksi (aliran fluida), Radiasi (tanpa medium).',
          'Pemuaian (ΔL = L₀ · α · ΔT) membuat benda membesar saat panas; bimetal melengkung ke arah α kecil saat dipanaskan.',
        ],
      },
      visualIllustration: 'phase-changes',
    },
    {
      id: 'suh-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Master Termal! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Luar biasa!! Seluruh 18 Halaman Suhu, Kalor, & Pemuaian Kelas 7 berhasil kamu kuasai! Bubu bangga banget sama semangat belajarmu!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Bab Suhu, Kalor, & Pemuaian Dikuasai!',
        subheading: 'Seluruh 4 Babak IPA Kelas 7 Semester 1 selesai:',
        bulletPoints: [
          'Konversi skala termometer Celcius, Reamur, Fahrenheit, dan Kelvin.',
          'Perhitungan kalor (Q = m · c · ΔT) serta Konduksi, Konveksi, dan Radiasi.',
          'Pemuaian panjang, luas, volume, keping bimetal, & tantangan HOTS.',
        ],
        highlightFact: 'Lencana "Master Termal Kelas 7" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
