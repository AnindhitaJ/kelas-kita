import type { Lesson } from '../../types/lesson';

export const eksponenPertumbuhanLesson: Lesson = {
  id: 'sma-mat-10-eksponen',
  slug: 'eksponen-dan-pertumbuhan-eksponensial',
  title: 'Eksponen & Pertumbuhan Eksponensial',
  subtitle: 'Menguasai sifat-sifat bilangan berpangkat dan memodelkan pertumbuhan cepat di dunia nyata!',
  subject: 'Matematika',
  level: 'SMA',
  grade: 10,
  semester: 1,
  phase: 'Fase E',
  topics: ['Definisi Eksponen', 'Sifat-Sifat Bilangan Berpangkat', 'Pertumbuhan Eksponensial'],
  estimatedMinutes: 20,
  coverTheme: 'coral',
  coverIllustration: 'exponential-growth',
  summary:
    'Dari pembelahan bakteri, bunga majemuk, hingga tren viral media sosial—semuanya mengikuti pola eksponen! Yuk kuasai definisi pangkat, sifat-sifat eksponen, dan model pertumbuhan eksponensial bersama Bubu.',
  learningObjectives: [
    'Memahami makna bilangan berpangkat aⁿ sebagai perkalian berulang dengan basis a.',
    'Menerapkan sifat-sifat eksponen (perkalian, pembagian, pangkat nol, pangkat negatif) untuk menyederhanakan ekspresi.',
    'Mengidentifikasi fenomena pertumbuhan eksponensial dalam kehidupan nyata.',
    'Menyelesaikan persoalan sederhana terkait sifat pangkat dan pertumbuhan eksponensial.',
  ],
  tags: ['Eksponen', 'Bilangan Berpangkat', 'Pertumbuhan Eksponensial', 'Matematika SMA Kelas 10'],
  isFeatured: true,
  scenes: [
    {
      id: 'ep-scene-1',
      order: 1,
      type: 'intro',
      title: 'Unlock Power of Exponents!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Halo teman-teman Kelas 10! Bubu di sini sebagai partner belajarmu. Pernah kepikiran kenapa 1 video viral bisa ditonton jutaan orang cuma dalam hitungan jam? Jawabannya: Eksponen!',
      teacherPrompt:
        'Pancing diskusi singkat: "Jika 1 orang membagikan pesan ke 2 teman setiap 10 menit, kira-kira berapa orang yang tahu setelah 1 jam?"',
      mainContent: {
        heading: 'Eksponen & Pertumbuhan Eksponensial',
        subheading: 'Matematika SMA Kelas 10 • Semester 1 • Fase E',
        body: 'Eksponen (bilangan berpangkat) adalah cara ringkas menuliskan perkalian berulang sekaligus alat matematika super kuat untuk memodelkan pertumbuhan yang melaju cepat.',
        highlightFact:
          'Notasi aⁿ berarti bilangan basis a dikalikan dengan dirinya sendiri sebanyak n kali!',
      },
      visualIllustration: 'exponent-tower',
    },
    {
      id: 'ep-scene-2',
      order: 2,
      type: 'story',
      title: 'Fenomena Pembelahan Bakteri 2ˣ',
      backgroundTheme: 'space-purple',
      characterExpression: 'curious',
      dialogueText:
        'Bayangkan di cawan lab ada 1 bakteri yang membelah diri jadi 2 setiap jam. Jam ke-1 jadi 2, jam ke-2 jadi 4, jam ke-3 jadi 8... di jam ke-10 sudah lebih dari 1.000!',
      teacherPrompt:
        'Tunjukkan kurva merah muda pada grafik dan tekankan perbedaan laju kenaikan eksponensial dibanding pertumbuhan linear biasa.',
      mainContent: {
        heading: 'Mengapa Kurva Eksponen Melaju Tajam?',
        body: 'Pada pertumbuhan eksponensial f(x) = a · bˣ, jumlahnya tidak sekadar ditambah konstan, melainkan selalu DIKALIKAN rasio tetap (b) di setiap tahap:',
        bulletPoints: [
          'Tahap 0 → 2⁰ = 1 bakteri',
          'Tahap 1 → 2¹ = 2 bakteri',
          'Tahap 4 → 2⁴ = 16 bakteri',
          'Tahap 10 → 2¹⁰ = 1.024 bakteri!',
        ],
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'ep-scene-3',
      order: 3,
      type: 'content',
      title: '3 Sifat Kunci Bilangan Berpangkat',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Supaya nggak capek mengalikan angka panjang-panjang, matematikawan punya jalan pintas keren bernama Sifat-Sifat Eksponen. Cek 3 sifat paling sering keluar di ujian!',
      teacherPrompt:
        'Tekankan syarat penting: sifat perkalian dan pembagian pangkat hanya berlaku jika BASIS (a) sama!',
      mainContent: {
        heading: 'Sifat Dasar Eksponen (Basis Sama)',
        bulletPoints: [
          'Perkalian: aᵐ × aⁿ = aᵐ⁺ⁿ (pangkatnya dijumlahkan). Contoh: 2³ × 2² = 2⁵ = 32.',
          'Pembagian: aᵐ ÷ aⁿ = aᵐ⁻ⁿ (pangkatnya dikurangkan). Contoh: 5⁶ ÷ 5⁴ = 5² = 25.',
          'Pangkat Nol: a⁰ = 1 untuk setiap bilangan a ≠ 0. Contoh: 7⁰ = 1, 100⁰ = 1.',
        ],
        highlightFact: 'Kenapa a⁰ = 1? Karena aᵐ ÷ aᵐ = aᵐ⁻ᵐ = a⁰, padahal bilangan dibagi dirinya sendiri sama dengan 1!',
      },
      visualIllustration: 'exponent-rules',
    },
    {
      id: 'ep-scene-4',
      order: 4,
      type: 'question',
      title: 'Quick Check: Benar atau Salah?',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Hati-hati jebakan klasik soal eksponen! Coba periksa pernyataan berikut, BENAR atau SALAH?',
      teacherPrompt:
        'Minta siswa membuktikan secara cepat di buku atau lisan berapa nilai 3⁰ dan 2³ × 2².',
      mainContent: {
        heading: 'Uji Pemahaman Sifat Pangkat',
        subheading: 'Analisis dengan teliti sebelum memilih!',
      },
      visualIllustration: 'exponent-rules',
      interaction: {
        type: 'true-false',
        statement:
          'Nilai dari 5⁰ + 2³ adalah 9, karena 5⁰ = 1 dan 2³ = 8.',
        correctAnswer: true,
        feedbackCorrect:
          'Tepat sekali! Banyak yang terkecoh mengira 5⁰ = 0, padahal setiap bilangan tak nol berpangkat 0 bernilai 1. Jadi 1 + 8 = 9!',
        feedbackIncorrect:
          'Eits, cek lagi sifat pangkat nol! Ingat: a⁰ = 1 untuk a ≠ 0, dan 2³ = 2 × 2 × 2 = 8.',
        hint: 'Hitung masing-masing: 5⁰ = 1 dan 2³ = 8. Lalu jumlahkan keduanya!',
      },
    },
    {
      id: 'ep-scene-5',
      order: 5,
      type: 'content',
      title: 'Sifat Pangkat Dipangkatkan & Pangkat Negatif',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Satu level lebih dalam! Gimana kalau bilangan berpangkat dipangkatkan lagi, atau pangkatnya bernilai negatif?',
      teacherPrompt:
        'Beri contoh singkat di papan tulis: (2²)³ = 2⁶ = 64, dan 2⁻³ = 1/2³ = 1/8.',
      mainContent: {
        heading: 'Sifat Lanjutan Eksponen',
        bulletPoints: [
          'Pangkat dari Pangkat: (aᵐ)ⁿ = aᵐˣⁿ → pangkatnya dikalikan! Contoh: (3²)³ = 3⁶.',
          'Pangkat Negatif: a⁻ⁿ = 1 / aⁿ (untuk a ≠ 0) → pindah ke penyebut menjadi pangkat positif.',
          'Pangkat Pecahan: a^(1/2) = √a → jembatan antara eksponen dan bentuk akar!',
        ],
      },
      visualIllustration: 'exponent-tower',
    },
    {
      id: 'ep-scene-6',
      order: 6,
      type: 'activity',
      title: 'Challenge: Lengkapi Sifat Pangkat!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Yuk kunci pemahamanmu! Pilih bentuk paling sederhana yang tepat untuk melengkapi persamaan eksponen ini!',
      teacherPrompt:
        'Minta siswa menyebutkan hukum pangkat mana yang dipakai (perkalian basis sama → jumlahkan pangkat).',
      mainContent: {
        heading: 'Sederhanakan Bentuk Eksponen',
        subheading: 'Pilih potongan jawaban yang paling tepat!',
      },
      visualIllustration: 'exponent-rules',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Berdasarkan sifat perkalian eksponen dengan basis sama, hasil sederhana dari 3⁴ × 3² adalah ',
        sentenceAfter: '.',
        acceptedAnswers: ['3⁶'],
        wordBank: ['3⁶', '3⁸', '9⁶', '3²'],
        placeholder: 'Pilih hasil...',
        feedbackCorrect:
          'Mantap! Karena basisnya sama (3), kita cukup menjumlahkan pangkatnya: 3⁴⁺² = 3⁶!',
        feedbackIncorrect:
          'Belum tepat nih! Hati-hati, pada perkalian basis sama (aᵐ × aⁿ), pangkatnya DIJUMLAHKAN bukan dikalikan, dan basisnya tetap 3.',
        hint: 'Gunakan rumus aᵐ × aⁿ = aᵐ⁺ⁿ → 4 + 2 = 6 dengan basis tetap 3!',
        isBonus: true,
      },
    },
    {
      id: 'ep-scene-7',
      order: 7,
      type: 'recap',
      title: 'Summary Card Eksponen Kelas 10',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Solid banget! Ini rangkuman ringkas eksponen yang bisa jadi pegangan buat latihan soal maupun ulangan nanti.',
      teacherPrompt:
        'Ajak siswa menuliskan 1 contoh fenomena pertumbuhan eksponensial lain selain bakteri (misal: bunga majemuk bank).',
      mainContent: {
        heading: 'Poin Utama Eksponen & Pertumbuhan',
        bulletPoints: [
          'aᵐ × aⁿ = aᵐ⁺ⁿ dan aᵐ ÷ aⁿ = aᵐ⁻ⁿ (syarat: basis a harus sama).',
          '(aᵐ)ⁿ = aᵐˣⁿ, a⁰ = 1 (a ≠ 0), dan a⁻ⁿ = 1/aⁿ.',
          'Pertumbuhan eksponensial f(x) = a · bˣ meningkat sangat cepat karena selalu dikalikan rasio tetap.',
        ],
        highlightFact: 'Bab selanjutnya yang terkait erat dengan Eksponen adalah Logaritma—kebalikan dari pangkat!',
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'ep-scene-8',
      order: 8,
      type: 'completion',
      title: 'Level Up! Eksponen Mastered!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Awesome!! Kamu baru saja menuntaskan materi Eksponen & Pertumbuhan Eksponensial Kelas 10. Keep up the great momentum!',
      teacherPrompt:
        'Apresiasi seluruh kelas atas keaktifannya! Ajak siswa mencoba 2 soal pengembangan di buku paket Matematika Fase E.',
      mainContent: {
        heading: 'Selamat! Materi Eksponen Fase E Tuntas!',
        subheading: 'Kompetensi Matematika SMA Kelas 10 yang sudah kamu kuasai:',
        bulletPoints: [
          'Memahami konsep bilangan berpangkat & pertumbuhan eksponensial.',
          'Menerapkan sifat perkalian, pembagian, pangkat nol, dan pangkat negatif.',
          'Menyederhanakan bentuk eksponen secara tepat dan cepat.',
        ],
        highlightFact: 'Lencana "Exponent Explorer Fase E" resmi kamu dapatkan!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
