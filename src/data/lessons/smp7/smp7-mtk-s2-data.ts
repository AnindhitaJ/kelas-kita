import type { Lesson } from '../../../types/lesson';

export const smp7MtkS2DataLesson: Lesson = {
  id: 'smp7-mtk-s2-data',
  slug: 'smp7-mtk-s2-data',
  title: 'Penyajian Data & Diagram Statistika',
  subtitle: 'Dari data kategorik & numerik, tabel frekuensi, diagram batang & garis, hingga diagram lingkaran persen & derajat!',
  subject: 'Matematika',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Data Kategorik & Numerik', 'Diagram Batang & Garis', 'Diagram Lingkaran & Persentase'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'exponential-growth',
  summary:
    'Bagaimana cara mengubah tumpukan angka survei yang membingungkan menjadi grafik keren yang langsung terbaca dalam 3 detik? Yuk kuasai Penyajian Data & Diagram Statistika dalam 4 Babak (18 Halaman) seru bareng Bubu!',
  learningObjectives: [
    'Membedakan data kategorik (kualitatif) dan data numerik (kuantitatif) serta menyusun tabel frekuensi.',
    'Membaca dan memilih jenis diagram yang tepat (diagram batang, diagram garis, atau diagram lingkaran).',
    'Menghitung persentase (%) dan besar sudut derajat (°) pada diagram lingkaran.',
    'Menafsirkan data statistika untuk menarik kesimpulan dan menyelesaikan soal HOTS.',
  ],
  tags: ['Statistika', 'Penyajian Data', 'Diagram Batang', 'Diagram Garis', 'Diagram Lingkaran', 'Matematika SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'dat-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Mengenal Data Kategorik & Numerik',
      title: 'Mengubah Tumpukan Angka Jadi Grafik Keren!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Halo data scientist muda Kelas 7! Bubu di sini. Pernah lihat grafik pertumbuhan penonton YouTube atau diagram survei hobi teman sekelas? Itulah kekuatan Statistika!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau kita ingin tahu warna favorit 32 siswa di kelas ini, lebih mudah melihat daftar 32 tulisan atau melihat diagram batang?"',
      mainContent: {
        heading: 'Penyajian Data & Diagram Statistika',
        subheading: 'Matematika SMP Kelas 7 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Data mentah yang disajikan lewat tabel dan diagram akan langsung bercerita: mana yang tertinggi, mana yang naik, dan berapa porsinya!',
        highlightFact: 'Ayo tuntaskan 4 Babak seru bareng Bubu dari jenis data sampai diagram lingkaran!',
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'dat-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Mengenal Data Kategorik & Numerik',
      title: 'Survei Ekstrakurikuler & Tinggi Badan Kelas 7B',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Saat mendata kelas 7B, Bubu mencatat dua hal: ekskul pilihan (Basket, Musik, Robotik) dan tinggi badan (152 cm, 160 cm, 155 cm). Keduanya jenis data yang berbeda lho!',
      teacherPrompt:
        'Tekankan perbedaan keduanya: ekskul berupa kata/kelompok (Kategorik), tinggi badan berupa angka hasil ukur (Numerik).',
      keyTakeaway:
        'Data Kategorik = data berbentuk kategori/sifat (warna, hobi, golongan darah). Data Numerik = data berbentuk bilangan hasil hitung/ukur (tinggi, berat, nilai).',
      mainContent: {
        heading: 'Data Kategorik vs Data Numerik',
        bulletPoints: [
          'Data Kategorik (Kualitatif): ekskul favorit, jenis transportasi ke sekolah, golongan darah.',
          'Data Numerik (Kuantitatif): nilai ulangan, tinggi badan (cm), jumlah saudara.',
          'Catatan: nomor sepatu atau kode pos yang tidak bermakna hitungan diperlakukan sebagai kategori!',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'dat-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Mengenal Data Kategorik & Numerik',
      title: 'Merapikan Data dengan Tabel Frekuensi',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Sebelum bikin diagram, langkah pertama yang wajib dilakukan adalah menghitung berapa kali tiap data muncul—itulah yang disebut Frekuensi!',
      teacherPrompt:
        'Tunjukkan cara memakai turus (tally marks: |||| coret) agar tidak ada data yang terlewat saat menghitung frekuensi.',
      keyTakeaway:
        'Frekuensi adalah banyaknya kemunculan suatu nilai atau kategori. Jumlah seluruh frekuensi harus sama dengan total responden!',
      mainContent: {
        heading: 'Anatomi Tabel Frekuensi',
        bulletPoints: [
          'Kolom 1: Kategori atau Nilai Data (misal: Basket, Futsal, Tari).',
          'Kolom 2: Turus (opsional, untuk bantu mencacah tanpa keliru).',
          'Kolom 3: Frekuensi (jumlah kemunculan tiap kategori).',
          'Cek ketelitian: jumlahkan kolom frekuensi = total sampel!',
        ],
      },
      visualIllustration: 'sd1-clock-chart',
    },
    {
      id: 'dat-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Mengenal Data Kategorik & Numerik',
      title: 'Cek Cepat: Mana yang Termasuk Data Numerik?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Uji pemahaman Babak 1! Di antara 4 hasil survei siswa SMP berikut, manakah yang merupakan contoh Data Numerik?',
      teacherPrompt:
        'Ajak siswa memilih data yang berupa angka hasil pengukuran atau pencacahan.',
      mainContent: {
        heading: 'Identifikasi Data Numerik',
        subheading: 'Numerik = berbentuk angka hasil hitung atau ukur!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Manakah di antara data berikut yang termasuk Data Numerik (kuantitatif)?',
        options: [
          { id: 'a', label: 'Waktu tempuh siswa ke sekolah (dalam menit)', emoji: '⏱️' },
          { id: 'b', label: 'Mata pelajaran favorit siswa', emoji: '📚' },
          { id: 'c', label: 'Golongan darah siswa (A, B, AB, O)', emoji: '🩸' },
          { id: 'd', label: 'Jenis kendaraan yang dipakai ke sekolah', emoji: '🚲' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat sekali! Waktu tempuh (misal 15 menit, 25 menit) adalah angka hasil pengukuran, jadi termasuk Data Numerik!',
        feedbackIncorrect:
          'Ingat: mapel favorit, golongan darah, dan jenis kendaraan berupa kategori kata (Data Kategorik). Cari yang berupa angka ukur!',
        hint: 'Cari data yang dinyatakan dengan angka dan satuan pengukuran!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'dat-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Diagram Batang & Diagram Garis',
      title: 'Diagram Batang: Jagoan Membandingkan Kategori!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Diagram Batang memakai batang-batang persegi panjang dengan lebar sama dan jarak terpisah. Tinggi batang menunjukkan besarnya frekuensi!',
      teacherPrompt:
        'Ingatkan siswa untuk selalu memulai sumbu vertikal (frekuensi) dari angka 0 agar perbandingan visual tidak menipu!',
      keyTakeaway:
        'Diagram Batang paling cocok untuk membandingkan frekuensi antar kategori yang terpisah (misal: jumlah siswa per ekskul).',
      mainContent: {
        heading: 'Ciri & Kegunaan Diagram Batang',
        bulletPoints: [
          'Sumbu mendatar (X): nama kategori.',
          'Sumbu tegak (Y): frekuensi atau jumlah (skala harus teratur dari 0).',
          'Tinggi batang langsung menunjukkan kategori terbanyak dan tersedikit.',
        ],
      },
      visualIllustration: 'sd1-clock-chart',
    },
    {
      id: 'dat-s6',
      order: 6,
      type: 'content',
      chapterTitle: 'Babak 2: Diagram Batang & Diagram Garis',
      title: 'Diagram Garis: Jagoan Tren dari Waktu ke Waktu!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Kalau datamu berubah seiring waktu—seperti suhu harian, penjualan kantin tiap bulan, atau tinggi tanaman tiap minggu—pakailah Diagram Garis!',
      teacherPrompt:
        'Tunjukkan bagaimana kemiringan garis langsung memperlihatkan kenaikan tajam, penurunan, atau kondisi stabil.',
      keyTakeaway:
        'Diagram Garis paling tepat untuk menyajikan data berkala (perubahan nilai dari waktu ke waktu) agar tren naik-turunnya jelas terlihat.',
      mainContent: {
        heading: 'Kapan Harus Memakai Diagram Garis?',
        bulletPoints: [
          'Sumbu mendatar (X): urutan waktu (hari, bulan, tahun).',
          'Titik-titik data dihubungkan oleh segmen garis lurus.',
          'Garis menanjak = naik; garis menurun = turun; garis datar = tetap.',
        ],
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'dat-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Diagram Batang & Diagram Garis',
      title: 'Pilih Diagram yang Paling Cocok!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Sebagai analis data, kamu harus tahu diagram mana yang pas untuk tiap kasus! Yuk sortir 6 jenis data berikut ke Diagram Batang, Diagram Garis, atau Diagram Lingkaran!',
      teacherPrompt:
        'Ajak siswa mengenali kata kunci: "antar kategori" → Batang, "dari bulan ke bulan/waktu" → Garis, "persentase/bagian dari keseluruhan" → Lingkaran.',
      mainContent: {
        heading: 'Cocokkan 6 Kasus Data dengan Diagram Terbaik',
        subheading: 'Batang = bandingkan kategori · Garis = tren waktu · Lingkaran = proporsi %!',
      },
      visualIllustration: 'fraction-percent',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 kasus penyajian data berikut ke jenis diagram yang paling sesuai:',
        zones: [
          { id: 'batang', title: '📊 Diagram Batang', hint: 'Membandingkan antar kategori' },
          { id: 'garis', title: '📈 Diagram Garis', hint: 'Perubahan dari waktu ke waktu' },
          { id: 'lingkaran', title: '🥧 Diagram Lingkaran', hint: 'Proporsi/persentase bagian dari 100%' },
        ],
        items: [
          { id: 'd1', label: 'Jumlah peminjam buku per jenis genre', emoji: '📊', targetZoneId: 'batang' },
          { id: 'd2', label: 'Perkembangan suhu udara jam 06.00–18.00', emoji: '📈', targetZoneId: 'garis' },
          { id: 'd3', label: 'Persentase pembagian anggaran OSIS (100%)', emoji: '🥧', targetZoneId: 'lingkaran' },
          { id: 'd4', label: 'Banyak siswa yang ikut tiap ekskul', emoji: '📊', targetZoneId: 'batang' },
          { id: 'd5', label: 'Jumlah pengunjung perpustakaan Jan–Jun', emoji: '📈', targetZoneId: 'garis' },
          { id: 'd6', label: 'Porsi komposisi gas di udara dalam persen', emoji: '🥧', targetZoneId: 'lingkaran' },
        ],
        feedbackCorrect:
          'Tepat semua! Kamu sudah paham kapan memakai diagram batang, garis, dan lingkaran!',
        feedbackIncorrect:
          'Cek lagi kata kuncinya: perubahan jam/bulan → Garis; persentase/porsi keseluruhan → Lingkaran; bandingkan jumlah kategori → Batang!',
        hint: 'Waktu (jam, Jan–Jun) → Garis · Persentase/porsi → Lingkaran!',
      },
    },
    {
      id: 'dat-s8',
      order: 8,
      type: 'case-study',
      chapterTitle: 'Babak 2: Diagram Batang & Diagram Garis',
      title: 'Membaca Kenaikan Tertinggi pada Diagram Garis',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Di sebuah diagram garis penjualan es jeruk kantin: Senin 20 gelas, Selasa 25 gelas, Rabu 40 gelas, Kamis 35 gelas. Kapan kenaikan terbesar terjadi? Dari Selasa ke Rabu (+15 gelas)!',
      teacherPrompt:
        'Tekankan perbedaan antara "penjualan tertinggi" (Rabu = 40) dan "kenaikan terbesar" (Selasa → Rabu = +15).',
      mainContent: {
        heading: 'Analisis Tren Penjualan Kantin',
        bulletPoints: [
          'Senin → Selasa: 25 - 20 = naik 5 gelas.',
          'Selasa → Rabu: 40 - 25 = naik 15 gelas (kenaikan terbesar!).',
          'Rabu → Kamis: 35 - 40 = turun 5 gelas.',
        ],
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'dat-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Diagram Batang & Diagram Garis',
      title: 'Hitung Selisih Tertinggi dan Terendah!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Dari diagram batang pengunjung perpustakaan: Senin 32 siswa, Selasa 45 siswa, Rabu 28 siswa, Kamis 50 siswa. Berapakah selisih pengunjung terbanyak dan tersedikit?',
      teacherPrompt:
        'Ajak siswa mengidentifikasi nilai maksimum (50) dan minimum (28), lalu menghitung 50 - 28.',
      mainContent: {
        heading: 'Menghitung Selisih Data Diagram Batang',
        subheading: 'Senin: 32 · Selasa: 45 · Rabu: 28 · Kamis: 50',
      },
      visualIllustration: 'sd1-clock-chart',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Selisih pengunjung terbanyak dan tersedikit adalah 50 - 28 = ',
        sentenceAfter: ' siswa.',
        acceptedAnswers: ['22'],
        wordBank: ['22', '18', '78', '17'],
        placeholder: 'Selisih...',
        feedbackCorrect:
          'Sip! Terbanyak 50 (Kamis) dan tersedikit 28 (Rabu), sehingga selisihnya 50 - 28 = 22 siswa!',
        feedbackIncorrect:
          'Kurangkan nilai terbesar (50) dengan nilai terkecil (28): 50 - 28!',
        hint: '50 - 28 = 22!',
      },
    },

    // ==================== BABAK 3 (Halaman 10–14) ====================
    {
      id: 'dat-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Diagram Lingkaran (Persen & Derajat)',
      title: 'Rumus Emas 100% dan 360°!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Satu lingkaran penuh bernilai 100% jika memakai persentase, atau 360° jika memakai besar sudut juring!',
      teacherPrompt:
        'Tuliskan dua rumus utama di papan: Persen = (frekuensi / total) × 100%, dan Sudut = (frekuensi / total) × 360°.',
      keyTakeaway:
        'Diagram Lingkaran: total = 100% = 360°. Besar bagian = (frekuensi / total) × 100% atau × 360°.',
      mainContent: {
        heading: '2 Rumus Inti Diagram Lingkaran',
        bulletPoints: [
          'Persentase (%) = (Frekuensi kategori ÷ Total data) × 100%.',
          'Besar Sudut (°) = (Frekuensi kategori ÷ Total data) × 360°.',
          'Patokan cepat: 50% = 180° (setengah), 25% = 90° (siku-siku)!',
        ],
      },
      visualIllustration: 'fraction-percent',
    },
    {
      id: 'dat-s11',
      order: 11,
      type: 'explanation',
      chapterTitle: 'Babak 3: Diagram Lingkaran (Persen & Derajat)',
      title: 'Contoh: 10 dari 40 Siswa Suka Robotik!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Misalkan dari 40 siswa, ada 10 siswa memilih ekskul Robotik. Pecahannya adalah 10/40 = 1/4. Berarti persentasenya 1/4 × 100% = 25%, dan sudutnya 1/4 × 360° = 90°!',
      teacherPrompt:
        'Tunjukkan betapa mudahnya menghitung jika pecahan (frekuensi/total) disederhanakan terlebih dahulu!',
      mainContent: {
        heading: 'Konversi Frekuensi ke Persen & Derajat',
        bulletPoints: [
          'Sederhanakan pecahan: 10/40 = 1/4.',
          'Dalam persen: 1/4 × 100% = 25%.',
          'Dalam derajat: 1/4 × 360° = 90° (sudut siku-siku!).',
        ],
      },
      visualIllustration: 'math-fractions',
    },
    {
      id: 'dat-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Diagram Lingkaran (Persen & Derajat)',
      title: 'Benar atau Salah: Uji Sudut Siku-Siku!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Cek pemahamanmu soal sudut dan persentase diagram lingkaran! Benar atau salah pernyataan berikut?',
      teacherPrompt:
        'Ingatkan siswa bahwa tanda siku-siku pada diagram lingkaran selalu berarti 90° alias 25%!',
      mainContent: {
        heading: 'Uji Hubungan Derajat & Persentase',
        subheading: 'Ingat: 1 lingkaran penuh = 360° = 100%!',
      },
      visualIllustration: 'fraction-percent',
      interaction: {
        type: 'true-false',
        statement: 'Pada diagram lingkaran, juring dengan besar sudut 90° mewakili tepat 25% dari seluruh data.',
        correctAnswer: true,
        feedbackCorrect:
          'Benar banget! 90° / 360° = 1/4, dan 1/4 × 100% = 25%!',
        feedbackIncorrect:
          'Coba cek: 90° dibagi 360° adalah 1/4 bagian. seperempat dari 100% tepat 25% (Benar)!',
        hint: '90° ÷ 360° = 1/4 = 25%!',
      },
    },
    {
      id: 'dat-s13',
      order: 13,
      type: 'case-study',
      chapterTitle: 'Babak 3: Diagram Lingkaran (Persen & Derajat)',
      title: 'Mencari Jumlah Siswa dari Diagram Lingkaran',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Sekarang dibalik! Diketahui total siswa ada 200 orang, dan di diagram lingkaran bagian Basket sebesar 30%. Maka jumlah siswa Basket = (30/100) × 200 = 60 siswa!',
      teacherPrompt:
        'Latih siswa mencari bagian yang belum tertulis: jika Basket 30%, Futsal 45%, maka sisanya = 100% - (30% + 45%) = 25%!',
      mainContent: {
        heading: 'Menghitung Banyak Data dari Persen',
        bulletPoints: [
          'Total responden = 200 siswa.',
          'Bagian Basket = 30%.',
          'Jumlah siswa Basket = (30/100) × 200 = 60 siswa!',
        ],
      },
      visualIllustration: 'fraction-percent',
    },
    {
      id: 'dat-s14',
      order: 14,
      type: 'activity',
      chapterTitle: 'Babak 3: Diagram Lingkaran (Persen & Derajat)',
      title: 'Hitung Jumlah Siswa yang Suka Sains!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Dari survei 60 siswa Kelas 7, sebanyak 20% memilih IPA sebagai mapel favorit. Berapa orang siswa yang memilih IPA?',
      teacherPrompt:
        'Ajak siswa menghitung (20/100) × 60 = (1/5) × 60 = 12 siswa.',
      mainContent: {
        heading: 'Menghitung Frekuensi dari Persentase',
        subheading: '20% dari 60 siswa = (20/100) × 60!',
      },
      visualIllustration: 'math-fractions',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Banyak siswa yang memilih IPA (20% dari 60 siswa) adalah ',
        sentenceAfter: ' siswa.',
        acceptedAnswers: ['12'],
        wordBank: ['12', '20', '15', '6'],
        placeholder: 'Jumlah...',
        feedbackCorrect:
          'Mantap! 20% = 1/5, dan 1/5 × 60 = 12 siswa!',
        feedbackIncorrect:
          'Hitung (20 × 60) ÷ 100 = 1.200 ÷ 100!',
        hint: '20% × 60 = 12!',
      },
    },

    // ==================== BABAK 4 (Halaman 15–18) ====================
    {
      id: 'dat-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Studi Kasus: Hati-Hati Grafik Menipu!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Sebagai pembaca data yang kritis, selalu periksa angka di sumbu vertikal diagram! Grafik yang memotong sumbu Y (tidak mulai dari 0) bisa membuat selisih kecil terlihat seolah sangat besar.',
      teacherPrompt:
        'Diskusikan dengan kelas: mengapa media berita atau iklan kadang memotong sumbu Y pada diagram batang?',
      mainContent: {
        heading: '3 Checklist Membaca Grafik Secara Kritis',
        bulletPoints: [
          'Cek judul grafik dan satuan angkanya (satuan, ribuan, atau juta?).',
          'Cek apakah sumbu Y dimulai dari 0 dan skalanya seragam.',
          'Cek total persentase diagram lingkaran (wajib tepat 100%!).',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'dat-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Tantangan HOTS Bonus (+15 XP)!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan HOTS Bonus +15 XP! Pada diagram lingkaran hobi 120 siswa: Membaca 120°, Olahraga 90°, Musik 60°, dan sisanya Melukis. Berapa orang siswa yang hobinya Melukis?',
      teacherPrompt:
        'Bimbing 2 langkah: (1) Sudut Melukis = 360° - (120° + 90° + 60°) = 90°; (2) Jumlah siswa = (90°/360°) × 120 = 30 siswa!',
      mainContent: {
        heading: 'Penalaran Diagram Lingkaran HOTS (+15 XP Bonus!)',
        subheading: 'Total sudut 360° · Membaca 120° · Olahraga 90° · Musik 60° · Total 120 siswa!',
      },
      visualIllustration: 'fraction-percent',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Dari 120 siswa: Membaca 120°, Olahraga 90°, Musik 60°, sisanya Melukis. Banyak siswa yang hobi Melukis adalah...',
        options: [
          { id: 'a', label: '30 siswa', emoji: '🎨' },
          { id: 'b', label: '90 siswa', emoji: '📐' },
          { id: 'c', label: '40 siswa', emoji: '📚' },
          { id: 'd', label: '20 siswa', emoji: '🎵' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Brilian! Sudut Melukis = 360° - (120° + 90° + 60°) = 90°. Maka jumlah siswanya = (90/360) × 120 = 1/4 × 120 = 30 siswa!',
        feedbackIncorrect:
          'Hati-hati, 90° adalah besar SUDUTnya, bukan jumlah siswanya! Hitung (90/360) × 120 siswa.',
        hint: 'Sudut Melukis = 90° (seperempat lingkaran) → 1/4 × 120 = 30 siswa!',
        isBonus: true,
      },
    },
    {
      id: 'dat-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Peta Konsep 4 Kunci Penyajian Data',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        '18 Halaman hampir selesai! Ini 4 poin utama Penyajian Data & Statistika Kelas 7 untuk peganganmu.',
      teacherPrompt:
        'Minta 4 siswa membacakan masing-masing 1 poin rangkuman dengan lantang.',
      mainContent: {
        heading: '4 Kunci Menguasai Penyajian Data',
        bulletPoints: [
          'Data Kategorik berupa kelompok/sifat; Data Numerik berupa angka hasil hitung/ukur.',
          'Diagram Batang untuk membandingkan kategori; Diagram Garis untuk tren waktu.',
          'Diagram Lingkaran menunjukkan proporsi bagian dari keseluruhan (100% = 360°).',
          'Selalu periksa skala sumbu dan total frekuensi agar tidak tertipu grafik!',
        ],
      },
      visualIllustration: 'exponential-growth',
    },
    {
      id: 'dat-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Data Explorer! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Keren banget!! Kamu baru saja menuntaskan seluruh 18 Halaman Penyajian Data & Diagram Statistika! Bubu super bangga sama kamu!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Bab Penyajian Data & Statistika Dikuasai!',
        subheading: 'Seluruh 4 Babak Matematika Kelas 7 Semester 2 selesai:',
        bulletPoints: [
          'Membedakan data kategorik & numerik serta menyusun tabel frekuensi.',
          'Memilih dan membaca diagram batang, diagram garis, dan diagram lingkaran.',
          'Menghitung persentase, derajat juring, serta menyelesaikan tantangan HOTS.',
        ],
        highlightFact: 'Lencana "Data Explorer Kelas 7" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
