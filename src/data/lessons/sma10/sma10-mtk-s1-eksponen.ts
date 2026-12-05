import type { Lesson } from '../../../types/lesson';

export const sma10MtkS1EksponenLesson: Lesson = {
  id: 'sma10-mtk-s1-eksponen',
  slug: 'ledakan-angka-eksponen-dan-pertumbuhan-eksponensial',
  title: 'Ledakan Angka: Eksponen & Pertumbuhan Eksponensial',
  subtitle: 'Dari teka-teki lipat kertas ke bulan, 7 sifat pangkat, bentuk akar, hingga pertumbuhan & peluruhan!',
  subject: 'Matematika',
  level: 'SMA',
  grade: 10,
  semester: 1,
  phase: 'Fase E',
  topics: ['7 Sifat Eksponen & Pangkat Pecahan', 'Pertumbuhan Eksponensial', 'Peluruhan & Persamaan Eksponen'],
  estimatedMinutes: 35,
  coverTheme: 'coral',
  coverIllustration: 'paper-fold-moon',
  summary:
    'Tahukah kamu melipat selembar kertas HVS sebanyak 42 kali secara teoritis cukup tebal untuk menembus Bulan? Yuk kuasai 7 sifat eksponen, pangkat pecahan, pertumbuhan bakteri, hingga simulasi investasi dalam 18 scene persiapan ujian & UTBK!',
  learningObjectives: [
    'Membedakan laju pertumbuhan eksponensial dan pertumbuhan linear.',
    'Menerapkan 7 sifat utama eksponen serta mengubah bentuk akar ke pangkat pecahan.',
    'Memodelkan pertumbuhan P(t) = P₀(1 + r)ᵗ dan peluruhan eksponensial P(t) = P₀(1 - r)ᵗ.',
    'Menyelesaikan persamaan eksponen sederhana dan studi kasus bunga majemuk.',
  ],
  tags: ['Eksponen', 'Pangkat Pecahan', 'Pertumbuhan Eksponensial', 'Peluruhan', 'Matematika SMA Kelas 10'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'eks-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Kekuatan Lipat Ganda Eksponen',
      title: 'Teka-Teki Melipat Kertas 42 Kali ke Bulan!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Halo teman-teman Kelas 10! Bubu siap jadi partner diskusimu. Selembar kertas tebalnya cuma 0,1 mm, tapi kalau dilipat 42 kali (2⁴² lapis), tingginya melampaui jarak Bumi ke Bulan (384.000 km)! Itulah dahsyatnya Eksponen!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau kertas dilipat 10 kali, tebalnya baru sekitar 10 cm. Kenapa di lipatan ke-42 tiba-tiba mencapai Bulan?"',
      mainContent: {
        heading: 'Ledakan Angka: Eksponen & Pertumbuhan',
        subheading: 'Matematika SMA Kelas 10 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Eksponen bukan sekadar perkalian berulang, melainkan bahasa matematika untuk memodelkan pertumbuhan bakteri, bunga majemuk, hingga penyebaran informasi viral.',
        highlightFact: 'Siap tuntasin 4 Babak lengkap dari sifat dasar sampai latihan tipe UTBK!',
      },
      visualIllustration: 'paper-fold-moon',
    },
    {
      id: 'eks-s2',
      order: 2,
      type: 'content',
      chapterTitle: 'Babak 1: Kekuatan Lipat Ganda Eksponen',
      title: 'Definisi Bilangan Berpangkat aⁿ',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Secara formal, aⁿ berarti bilangan basis (a) dikalikan dengan dirinya sendiri sebanyak n faktor. Ingat baik-baik bedanya basis dan eksponen ya!',
      teacherPrompt:
        'Tekankan perbedaan 2⁴ = 2×2×2×2 = 16 dengan 2×4 = 8.',
      keyTakeaway: 'aⁿ = a × a × ... × a (sebanyak n faktor) — a disebut Basis (bilangan pokok), n disebut Eksponen (pangkat).',
      mainContent: {
        heading: 'Basis (a) & Eksponen (n)',
        bulletPoints: [
          '2⁴ = 2 × 2 × 2 × 2 = 16 (basis = 2, eksponen = 4).',
          '(-3)² = (-3) × (-3) = +9, sedangkan -3² = -(3 × 3) = -9 (hati-hati tanda kurung!).',
        ],
      },
      visualIllustration: 'exponent-tower',
    },
    {
      id: 'eks-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Kekuatan Lipat Ganda Eksponen',
      title: 'Kurva Pertumbuhan Eksponensial vs Linear',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Lihat grafik di samping! Fungsi linear (2x) naik stabil berupa garis lurus, sedangkan eksponensial (2ˣ) awalnya landai lalu meroket tajam seperti roket!',
      teacherPrompt:
        'Bandingkan di x = 10: Linear 2(10) = 20, sedangkan Eksponensial 2¹⁰ = 1.024!',
      mainContent: {
        heading: 'Linear (Tambah Tetap) vs Eksponensial (Kali Tetap)',
        bulletPoints: [
          'Linear f(x) = mx + c → perubahan bertambah konstan (+m) tiap langkah.',
          'Eksponensial f(x) = a · bˣ → perubahan dikalikan rasio konstan (×b) tiap langkah.',
        ],
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'eks-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Kekuatan Lipat Ganda Eksponen',
      title: 'Cek Konsep: Linear vs Eksponensial!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Uji naluri matematikamu! Dari 4 situasi berikut, manakah yang paling tepat dimodelkan sebagai pertumbuhan EKSPONENSIAL?',
      teacherPrompt:
        'Ajak siswa membedakan kata kunci "bertambah tetap" (linear) vs "berlipat ganda / persentase bunga majemuk" (eksponensial).',
      mainContent: {
        heading: 'Identifikasi Pola Eksponensial',
        subheading: 'Cari pola yang selalu DIKALIKAN rasio tetap!',
      },
      visualIllustration: 'exponential-growth',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Manakah situasi di bawah ini yang mengikuti pola pertumbuhan EKSPONENSIAL?',
        options: [
          { id: 'a', label: 'Menabung Rp10.000 tetap setiap hari di celengan', emoji: '🪙' },
          { id: 'b', label: 'Jumlah sel bakteri yang membelah diri menjadi 2 kali lipat setiap jam', emoji: '🧫' },
          { id: 'c', label: 'Mobil melaju dengan kecepatan konstan 60 km/jam', emoji: '🚗' },
          { id: 'd', label: 'Tinggi tumpukan buku yang ditambah 1 buku tiap menit', emoji: '📚' },
        ],
        correctOptionId: 'b',
        feedbackCorrect:
          'Spot on! Pembelahan sel 2 kali lipat tiap jam membentuk rasio perkalian tetap (×2) → pertumbuhan eksponensial!',
        feedbackIncorrect:
          'Opsi lain bertambah secara tetap (linear). Cari fenomena yang jumlahnya berlipat ganda (dikali rasio tetap)!',
        hint: 'Cari kalimat yang menyebut "2 kali lipat setiap jam"!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'eks-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: 7 Sifat Eksponen & Pangkat Pecahan',
      title: '7 Sifat Utama Eksponen (Wajib Kuasai!)',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Ini 7 sifat kunci eksponen yang paling sering dipakai dari ulangan harian sampai soal UTBK. Syarat utamanya: basis harus sama!',
      teacherPrompt:
        'Soroti bahwa a⁰ = 1 (untuk a ≠ 0) dan a⁻ⁿ = 1/aⁿ adalah dua sifat yang paling sering jadi jebakan.',
      keyTakeaway:
        '1) aᵐ·aⁿ = aᵐ⁺ⁿ · 2) aᵐ/aⁿ = aᵐ⁻ⁿ · 3) (aᵐ)ⁿ = aᵐⁿ · 4) (ab)ⁿ = aⁿbⁿ · 5) (a/b)ⁿ = aⁿ/bⁿ · 6) a⁰ = 1 · 7) a⁻ⁿ = 1/aⁿ.',
      mainContent: {
        heading: 'Cheat-Sheet 7 Sifat Eksponen',
        bulletPoints: [
          'Perkalian basis sama → pangkat ditambah; Pembagian → pangkat dikurang.',
          'Pangkat dipangkatkan → pangkat dikalikan: (2³)² = 2⁶.',
          'Pangkat nol = 1 (a ≠ 0); Pangkat negatif = kebalikan (1/aⁿ).',
        ],
      },
      visualIllustration: 'exponent-rules',
    },
    {
      id: 'eks-s6',
      order: 6,
      type: 'activity',
      chapterTitle: 'Babak 2: 7 Sifat Eksponen & Pangkat Pecahan',
      title: 'Cocokkan Bentuk Pangkat & Hasilnya!',
      backgroundTheme: 'space-purple',
      characterExpression: 'curious',
      dialogueText:
        'Yuk pemanasan cepat! Kelompokkan 4 ekspresi eksponen berikut ke nilai hasil penyederhanaannya!',
      teacherPrompt:
        'Ajak siswa menghitung cepat masing-masing bentuk pangkat sebelum menempatkannya.',
      mainContent: {
        heading: 'Sortir Penyederhanaan Eksponen',
        subheading: 'Terapkan sifat pangkat nol, pangkat negatif, dan perkalian pangkat!',
      },
      visualIllustration: 'exponent-rules',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 4 bentuk eksponen berikut ke kategori Hasil = 1 / Pecahan atau Hasil Bilangan Bulat > 1:',
        zones: [
          { id: 'kecil', title: '🔹 Hasil ≤ 1 (Nol & Negatif)', hint: 'Pangkat 0 atau pangkat negatif' },
          { id: 'besar', title: '🔥 Hasil > 1 (Pangkat Positif)', hint: 'Bilangan bulat lebih dari 1' },
        ],
        items: [
          { id: 'e1', label: '7⁰ (= 1)', emoji: '1️⃣', targetZoneId: 'kecil' },
          { id: 'e2', label: '2⁻³ (= 1/8)', emoji: '➗', targetZoneId: 'kecil' },
          { id: 'e3', label: '2³ × 2² (= 2⁵ = 32)', emoji: '⚡', targetZoneId: 'besar' },
          { id: 'e4', label: '(3²)² (= 3⁴ = 81)', emoji: '🚀', targetZoneId: 'besar' },
        ],
        feedbackCorrect:
          'Mantap! 7⁰ = 1 dan 2⁻³ = 1/8 (≤ 1), sedangkan 2⁵ = 32 dan 3⁴ = 81 (> 1)!',
        feedbackIncorrect:
          'Cek lagi nilai pangkat nol (selalu 1) dan pangkat negatif (menjadi pecahan 1/aⁿ)!',
        hint: '7⁰ dan 2⁻³ masuk kotak kiri; 2³×2² dan (3²)² masuk kotak kanan!',
      },
    },
    {
      id: 'eks-s7',
      order: 7,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: 7 Sifat Eksponen & Pangkat Pecahan',
      title: 'Mengubah Bentuk Akar ke Pangkat Pecahan',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Trik super penting di SMA: bentuk akar sebenarnya adalah eksponen berpangkat pecahan! Pangkat di dalam akar jadi pembilang, indeks akar jadi penyebut.',
      teacherPrompt:
        'Tulis contoh di papan: ⁿ√(aᵐ) = a^(m/n). Contoh: √9 = 9^(1/2) = 3, dan ∛(8²) = 8^(2/3) = (2³)^(2/3) = 2² = 4!',
      keyTakeaway: 'Hubungan Akar & Eksponen: ⁿ√(aᵐ) = a^(m/n). Khusus akar kuadrat: √a = a^(1/2).',
      mainContent: {
        heading: 'Jembatan Bentuk Akar & Pangkat Pecahan',
        bulletPoints: [
          '√16 = 16^(1/2) = (4²)^(1/2) = 4.',
          '8^(2/3) = (2³)^(2/3) = 2² = 4.',
          '27^(1/3) = (3³)^(1/3) = 3.',
        ],
      },
      visualIllustration: 'exponent-tower',
    },
    {
      id: 'eks-s8',
      order: 8,
      type: 'explanation',
      chapterTitle: 'Babak 2: 7 Sifat Eksponen & Pangkat Pecahan',
      title: 'Strategi UTBK: Samakan Basis ke Bilangan Prima!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Kalau ketemu operasi pangkat campuran kayak (8² × 4³) / 2⁵, jangan dikalikan manual! Ubah semua basis ke bilangan prima 2 dulu!',
      teacherPrompt:
        'Tunjukkan keajaibannya: 8² = (2³)² = 2⁶, 4³ = (2²)³ = 2⁶ → (2⁶ × 2⁶) / 2⁵ = 2^(12-5) = 2⁷ = 128!',
      mainContent: {
        heading: 'Trik Cepat Menyamakan Basis',
        bulletPoints: [
          'Ubah 4 = 2², 8 = 2³, 16 = 2⁴, atau 9 = 3², 27 = 3³.',
          'Gunakan sifat (aᵐ)ⁿ = aᵐⁿ lalu jumlah/kurangkan pangkatnya.',
        ],
      },
      visualIllustration: 'exponent-rules',
    },
    {
      id: 'eks-s9',
      order: 9,
      type: 'activity',
      chapterTitle: 'Babak 2: 7 Sifat Eksponen & Pangkat Pecahan',
      title: 'Sederhanakan Operasi Pangkat Campuran!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Giliranmu pakai trik sifat eksponen! Sederhanakan bentuk (2⁵ × 2³) ÷ 2⁴ berikut ini!',
      teacherPrompt:
        'Bimbing siswa: 5 + 3 - 4 = 4 → 2⁴ = 16!',
      mainContent: {
        heading: 'Hitung (2⁵ × 2³) ÷ 2⁴',
        subheading: 'Gunakan aᵐ · aⁿ ÷ aᵖ = a^(m + n - p)!',
      },
      visualIllustration: 'exponent-rules',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Hasil penyederhanaan (2⁵ × 2³) ÷ 2⁴ = 2^(5+3-4) = 2⁴ = ',
        sentenceAfter: '.',
        acceptedAnswers: ['16'],
        wordBank: ['16', '8', '32', '64'],
        placeholder: 'Hasil...',
        feedbackCorrect:
          'Cepat dan akurat! 2^(5 + 3 - 4) = 2⁴ = 16!',
        feedbackIncorrect:
          'Cek lagi pangkatnya: 5 + 3 = 8, lalu 8 - 4 = 4. Berapa nilai 2⁴?',
        hint: '2⁴ = 2 × 2 × 2 × 2 = 16!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'eks-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Pertumbuhan & Peluruhan Eksponensial',
      title: 'Model Pertumbuhan Eksponensial P(t) = P₀(1 + r)ᵗ',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Rumus pertumbuhan ini dipakai di biologi (bakteri), demografi (penduduk), sampai keuangan (bunga majemuk bank)!',
      teacherPrompt:
        'Jelaskan tiap simbol: P₀ = jumlah awal, r = laju pertumbuhan (desimal), t = waktu/periode.',
      keyTakeaway: 'Pertumbuhan Eksponensial: P(t) = P₀(1 + r)ᵗ — faktor pengali (1 + r) > 1.',
      mainContent: {
        heading: 'Memahami Rumus Pertumbuhan',
        bulletPoints: [
          'P₀ = nilai awal saat t = 0.',
          'r = persentase pertumbuhan per periode (misal 10% = 0,1).',
          'Jika berlipat 2 setiap periode: P(t) = P₀ · 2ᵗ.',
        ],
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'eks-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Pertumbuhan & Peluruhan Eksponensial',
      title: 'Model Peluruhan Eksponensial P(t) = P₀(1 - r)ᵗ',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Kebalikan dari pertumbuhan adalah Peluruhan! Contohnya harga HP/laptop yang menyusut 20% tiap tahun, atau meluruhnya zat radioaktif di Fisika.',
      teacherPrompt:
        'Tunjukkan kurva menurun yang tidak pernah menyentuh 0 (asimtot datar y = 0).',
      keyTakeaway: 'Peluruhan Eksponensial: P(t) = P₀(1 - r)ᵗ — faktor pengali 0 < (1 - r) < 1.',
      mainContent: {
        heading: 'Kapan Terjadi Peluruhan?',
        bulletPoints: [
          'Basis/faktor pengalinya berada di antara 0 dan 1 (contoh: 0,8 atau 1/2).',
          'Contoh: Harga gadget Rp10 juta menyusut 20% tiap tahun → P(t) = 10 · (0,8)ᵗ.',
        ],
      },
      visualIllustration: 'exponential-decay',
    },
    {
      id: 'eks-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Pertumbuhan & Peluruhan Eksponensial',
      title: 'True or False: Pertumbuhan vs Peluruhan!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Cek ketelitian analisis fungsi! Lihat fungsi f(t) = 500 · (0,75)ᵗ — apakah fungsi ini menggambarkan PELURUHAN?',
      teacherPrompt:
        'Ajak siswa melihat angka basis di dalam kurung (0,75 < 1).',
      mainContent: {
        heading: 'Analisis Basis Fungsi f(t) = 500 · (0,75)ᵗ',
        subheading: 'Apakah basis 0,75 menunjukkan pertumbuhan atau peluruhan?',
      },
      visualIllustration: 'exponential-decay',
      interaction: {
        type: 'true-false',
        statement:
          'Fungsi f(t) = 500 · (0,75)ᵗ merupakan model PELURUHAN eksponensial dengan laju penurunan 25% setiap periode.',
        correctAnswer: true,
        feedbackCorrect:
          '100% Benar! Karena basis 0,75 = 1 - 0,25 berada di antara 0 dan 1, nilainya meluruh 25% tiap periode.',
        feedbackIncorrect:
          'Perhatikan angka 0,75! Karena 0,75 < 1 (yaitu 1 - 0,25), nilainya terus menyusut 25% (peluruhan).',
        hint: '0,75 = 1 - 0,25 → faktor (1 - r) < 1 berarti peluruhan 25%!',
      },
    },
    {
      id: 'eks-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 3: Pertumbuhan & Peluruhan Eksponensial',
      title: 'Menghitung Koloni Bakteri Setelah t Jam',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Contoh soal langganan ujian: Awalnya ada 50 bakteri yang membelah diri jadi 2 setiap 1 jam. Setelah 3 jam, berapa jumlahnya?',
      teacherPrompt:
        'Tulis: P(3) = 50 × 2³ = 50 × 8 = 400 bakteri!',
      mainContent: {
        heading: 'Langkah Hitung Pembelahan Bakteri',
        bulletPoints: [
          'P₀ = 50 bakteri, rasio b = 2, waktu t = 3 jam.',
          'P(3) = 50 · 2³ = 50 × 8 = 400 bakteri!',
        ],
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'eks-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Pertumbuhan & Peluruhan Eksponensial',
      title: 'Kuis Koloni Bakteri di Laboratorium!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Giliranmu! Di cawan petri awalnya ada 100 bakteri yang membelah menjadi 2 setiap jam. Berapa jumlah bakteri setelah 4 jam?',
      teacherPrompt:
        'Minta siswa menghitung 100 × 2⁴.',
      mainContent: {
        heading: 'Hitung P(4) = 100 · 2⁴',
        subheading: 'Ingat: 2⁴ = 16!',
      },
      visualIllustration: 'exponential-growth',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Awalnya terdapat 100 bakteri yang membelah diri menjadi 2 kali lipat setiap jam. Jumlah bakteri setelah 4 jam adalah...',
        options: [
          { id: 'a', label: '1.600 bakteri', emoji: '🧫' },
          { id: 'b', label: '800 bakteri', emoji: '🔬' },
          { id: 'c', label: '400 bakteri', emoji: '🧪' },
          { id: 'd', label: '3.200 bakteri', emoji: '⚡' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Brilian! P(4) = 100 × 2⁴ = 100 × 16 = 1.600 bakteri!',
        feedbackIncorrect:
          'Cek lagi nilai 2⁴: 2×2×2×2 = 16, lalu kalikan dengan 100!',
        hint: '100 × 16 = 1.600!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'eks-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Investasi & Persamaan Eksponen',
      title: 'Studi Kasus: Keajaiban Bunga Majemuk (Compound Interest)!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Babak Final! Albert Einstein kabarnya menyebut bunga majemuk sebagai keajaiban dunia ke-8. Dengan investasi Rp10 juta berbunga majemuk 10% per tahun, uangmu tumbuh mengikuti 10 · (1,1)ᵗ!',
      teacherPrompt:
        'Tunjukkan: Tahun 0 = 10 jt, Tahun 1 = 11 jt, Tahun 2 = 12,1 jt (bunga ikut berbunga!), Tahun 10 ≈ 25,9 juta!',
      mainContent: {
        heading: 'Simulasi Investasi Jangka Panjang',
        bulletPoints: [
          'Bunga tunggal = linear; Bunga majemuk = eksponensial P₀(1 + r)ᵗ.',
          'Semakin awal kamu mulai berinvestasi (t besar), semakin tajam lonjakan hasilnya!',
        ],
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'eks-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Investasi & Persamaan Eksponen',
      title: 'Soal Bonus (+15 XP): Persamaan Eksponen!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus tipe UTBK (+15 XP)! Tentukan nilai x yang memenuhi persamaan 2^(x + 1) = 32!',
      teacherPrompt:
        'Trik cepat: ubah 32 menjadi 2⁵, lalu samakan pangkatnya: x + 1 = 5 → x = 4!',
      mainContent: {
        heading: 'Selesaikan 2^(x + 1) = 32 (+15 XP!)',
        subheading: 'Samakan basis kanan menjadi 2 pangkat berapa?',
      },
      visualIllustration: 'exponent-tower',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Nilai x yang memenuhi persamaan eksponen 2^(x + 1) = 32 adalah...',
        options: [
          { id: 'a', label: 'x = 4', emoji: '🎯' },
          { id: 'b', label: 'x = 5', emoji: '🔢' },
          { id: 'c', label: 'x = 3', emoji: '📐' },
          { id: 'd', label: 'x = 15', emoji: '❌' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Solid banget! Karena 32 = 2⁵, maka 2^(x+1) = 2⁵ → x + 1 = 5 → x = 4!',
        feedbackIncorrect:
          'Ubah 32 ke basis 2 dulu (32 = 2⁵), lalu selesaikan x + 1 = 5!',
        hint: '2⁵ = 32, jadi x + 1 = 5 → x = 4!',
        isBonus: true,
      },
    },
    {
      id: 'eks-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Investasi & Persamaan Eksponen',
      title: 'Rangkuman Lengkap Eksponen Fase E',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene tuntas dengan keren! Ini ringkasan pegangan untuk ulangan dan persiapan UTBK nanti.',
      teacherPrompt:
        'Review cepat 7 sifat eksponen dan beda pertumbuhan vs peluruhan.',
      mainContent: {
        heading: '4 Poin Kunci Eksponen Kelas 10',
        bulletPoints: [
          '7 Sifat Eksponen (syarat basis sama) + pangkat pecahan ⁿ√(aᵐ) = a^(m/n).',
          'Pertumbuhan P₀(1+r)ᵗ punya basis > 1; Peluruhan P₀(1-r)ᵗ punya 0 < basis < 1.',
          'Persamaan eksponen a^f(x) = a^g(x) → samakan basis lalu f(x) = g(x).',
        ],
      },
      visualIllustration: 'exponent-rules',
    },
    {
      id: 'eks-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Investasi & Persamaan Eksponen',
      title: 'Exponent Master! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Awesome!! Kamu baru saja menuntaskan 18 scene Eksponen & Pertumbuhan Eksponensial Kelas 10! Siap lanjut ke Logaritma!',
      teacherPrompt:
        'Berikan apresiasi tepuk tangan untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Bab Eksponen Fase E Tuntas!',
        subheading: 'Kompetensi Matematika SMA Kelas 10 yang dikuasai:',
        bulletPoints: [
          '7 Sifat Eksponen & konversi bentuk akar ke pangkat pecahan.',
          'Pemodelan pertumbuhan & peluruhan eksponensial.',
          'Persamaan eksponen & aplikasi bunga majemuk.',
        ],
        highlightFact: 'Lencana "Exponent Master Fase E" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
