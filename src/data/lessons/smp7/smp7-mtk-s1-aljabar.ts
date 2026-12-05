import type { Lesson } from '../../../types/lesson';

export const smp7MtkS1AljabarLesson: Lesson = {
  id: 'smp7-mtk-s1-aljabar',
  slug: 'membongkar-kode-rahasia-aljabar',
  title: 'Membongkar Kode Rahasia Aljabar',
  subtitle: 'Dari kotak misteri x, anatomi 4x + 7, substitusi nilai, hingga operasi hitung bentuk aljabar!',
  subject: 'Matematika',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Variabel & Kotak Misteri', 'Anatomi & Suku Sejenis', 'Penjumlahan & Pengurangan Aljabar'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'algebra-mystery-box',
  summary:
    'Kenapa aplikasi belanja dan game online bisa menghitung harga serta skor secara otomatis? Rahasianya adalah kode Aljabar! Yuk bedah tuntas dalam 4 Babak (18 scene) yang santai dan interaktif bareng Bubu.',
  learningObjectives: [
    'Memahami konsep variabel sebagai wadah nilai yang belum diketahui.',
    'Membedakan koefisien, variabel, konstanta, serta suku sejenis dan tak sejenis.',
    'Menghitung nilai bentuk aljabar dengan substitusi nilai variabel.',
    'Menyederhanakan penjumlahan dan pengurangan bentuk aljabar serta menyelesaikan soal cerita.',
  ],
  tags: ['Aljabar', 'Variabel', 'Suku Sejenis', 'Substitusi', 'Matematika SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'alj-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Mengapa Harus Pakai Huruf?',
      title: 'Kode Rahasia di Balik Aplikasi & Game!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yo, sobat Kelas 7! Bubu di sini. Pernah kepikiran gimana aplikasi belanja langsung ngitung total keranjang atau game ngitung skor otomatis? Semua itu pakai kode rahasia bernama Aljabar!',
      teacherPrompt:
        'Tanyakan ke kelas: "Menurut kalian, kenapa programmer dan matematikawan suka memakai huruf x atau y sebagai pengganti angka?"',
      mainContent: {
        heading: 'Membongkar Kode Rahasia Aljabar',
        subheading: 'Matematika SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Huruf di dalam Aljabar bukan untuk bikin pusing, melainkan jalan pintas pintar untuk menulis aturan yang berlaku pada angka berapa pun!',
        highlightFact: 'Hari ini kita akan menuntaskan 4 Babak seru dari nol sampai jago menyederhanakan aljabar!',
      },
      visualIllustration: 'algebra-mystery-box',
    },
    {
      id: 'alj-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Mengapa Harus Pakai Huruf?',
      title: 'Mystery Box Snack di Kantin Sekolah!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Bayangin di kantin ada "Mystery Box Snack" tertutup yang jumlah biskuit di dalamnya belum kita tahu. Kalau kamu beli 1 kotak misteri plus 3 biskuit eceran, totalnya cukup ditulis: x + 3!',
      teacherPrompt:
        'Ajak siswa menebak: "Kalau ternyata isi 1 kotak misteri itu 10 biskuit, berapa total biskuit yang kamu dapat?" (13 biskuit!).',
      mainContent: {
        heading: 'Cerita Kotak Misteri Kantin',
        bulletPoints: [
          '1 kotak misteri (isinya belum diketahui) → dilambangkan huruf x.',
          'Tambahan 3 biskuit di luar kotak → + 3.',
          'Total snack kamu ditulis ringkas → x + 3!',
        ],
      },
      visualIllustration: 'algebra-mystery-box',
    },
    {
      id: 'alj-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Mengapa Harus Pakai Huruf?',
      title: 'Kenalan dengan Variabel',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Nah, huruf x yang mewakili isi kotak misteri tadi punya nama keren: Variabel! Boleh pakai huruf apa saja (x, y, a, b, n), biasanya ditulis huruf kecil.',
      teacherPrompt:
        'Berikan 1 contoh cepat: "Jika harga 1 buku tulis adalah b, maka harga 5 buku tulis ditulis 5b (tanpa tanda kali × agar tidak tertukar dengan huruf x)."',
      keyTakeaway:
        'Variabel adalah simbol huruf (seperti x, y, a) yang menjadi wadah bagi nilai bilangan yang belum diketahui atau dapat berubah.',
      mainContent: {
        heading: 'Aturan Penulisan Variabel',
        bulletPoints: [
          '3 kotak misteri ditulis 3x (artinya 3 × x).',
          '1 kotak misteri cukup ditulis x (angka 1 di depan tidak perlu ditulis).',
          'Dua jenis barang berbeda memakai huruf berbeda, misal x dan y.',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'alj-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Mengapa Harus Pakai Huruf?',
      title: 'Cek Cepat: Terjemahkan Cerita ke Aljabar!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk uji pemahaman Babak 1! Dinda membeli 2 kotak pensil (masing-masing berisi p pensil) dan 5 pensil satuan. Bentuk aljabarnya adalah...',
      teacherPrompt:
        'Minta siswa menyebutkan huruf pilihan jawabannya secara serempak.',
      mainContent: {
        heading: 'Ubah Soal Cerita ke Bentuk Aljabar',
        subheading: '1 kotak = p pensil. Dinda beli 2 kotak + 5 satuan!',
      },
      visualIllustration: 'algebra-mystery-box',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Dinda membeli 2 kotak pensil (isi p pensil per kotak) dan 5 pensil satuan. Total pensil Dinda adalah...',
        options: [
          { id: 'a', label: '2p + 5', emoji: '🎯' },
          { id: 'b', label: '5p + 2', emoji: '✏️' },
          { id: 'c', label: '7p', emoji: '📦' },
          { id: 'd', label: '2 + p + 5', emoji: '➕' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Spot on! 2 kotak berisi p pensil = 2p, ditambah 5 pensil satuan = 2p + 5!',
        feedbackIncorrect:
          'Cek lagi ya: ada 2 kotak (2p) dan 5 satuan (+ 5), jadi totalnya 2p + 5.',
        hint: '2 kotak dikali p menjadi 2p, lalu tambahkan 5!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'alj-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Anatomi Bentuk Aljabar',
      title: 'Membedah Anatomi 4x + 7',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Lihat bentuk 4x + 7 di samping. Setiap bagiannya punya peran resmi: Koefisien, Variabel, dan Konstanta!',
      teacherPrompt:
        'Tunjuk warna pada ilustrasi: merah = Koefisien (4), ungu = Variabel (x), hijau = Konstanta (7).',
      keyTakeaway:
        'Pada 4x + 7: 4 = Koefisien (pengali variabel) · x = Variabel (huruf) · 7 = Konstanta (angka tetap).',
      mainContent: {
        heading: '3 Bagian Penting pada 4x + 7',
        bulletPoints: [
          'Koefisien (4): bilangan yang menempel di depan variabel.',
          'Variabel (x): huruf peubah yang nilainya bisa berganti.',
          'Konstanta (7): bilangan tetap yang berdiri sendiri tanpa huruf.',
        ],
      },
      visualIllustration: 'algebra-terms',
    },
    {
      id: 'alj-s6',
      order: 6,
      type: 'content',
      chapterTitle: 'Babak 2: Anatomi Bentuk Aljabar',
      title: 'Suku Sejenis vs Suku Tak Sejenis',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Bayangkan apel (x) dan jeruk (y). 3 apel dan 5 apel itu satu jenis (Suku Sejenis), tapi 3 apel dan 2 jeruk beda jenis (Suku Tak Sejenis)!',
      teacherPrompt:
        'Ingatkan bahwa pangkat juga harus sama: x dan x² adalah suku TAK sejenis!',
      keyTakeaway:
        'Suku Sejenis = variabel dan pangkatnya PERSIS SAMA (contoh: 3x dan -5x, atau 8 dan -1).',
      mainContent: {
        heading: 'Cara Mengenali Suku Sejenis',
        bulletPoints: [
          'Sejenis: 3x dan 5x (sama-sama x), atau -2y dan -4y (sama-sama y).',
          'Sejenis: 8 dan -1 (sama-sama konstanta tanpa huruf).',
          'Tak Sejenis: 3x dan -2y (huruf berbeda).',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'alj-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Anatomi Bentuk Aljabar',
      title: 'Sortir 6 Kartu Suku ke 3 Keranjang!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Kartu aljabar Bubu kecampur semua! Bantu kelompokkan 6 kartu suku ini ke 3 keranjang suku sejenis ya!',
      teacherPrompt:
        'Ajak siswa memperhatikan tanda minus (-) yang selalu ikut menempel dengan sukunya.',
      mainContent: {
        heading: 'Kelompokkan 6 Suku Sejenis',
        subheading: 'Masukkan tiap kartu ke keranjang x, y, atau Konstanta!',
      },
      visualIllustration: 'algebra-terms',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 kartu berikut ke 3 keranjang suku sejenis yang tepat:',
        zones: [
          { id: 'kx', title: '🟣 Keranjang Suku x', hint: 'Bervariabel x' },
          { id: 'ky', title: '🟡 Keranjang Suku y', hint: 'Bervariabel y' },
          { id: 'kk', title: '🟢 Keranjang Konstanta', hint: 'Angka tanpa huruf' },
        ],
        items: [
          { id: 's3x', label: '3x', emoji: '🟣', targetZoneId: 'kx' },
          { id: 's-2y', label: '-2y', emoji: '🟡', targetZoneId: 'ky' },
          { id: 's5x', label: '5x', emoji: '🟣', targetZoneId: 'kx' },
          { id: 's8', label: '8', emoji: '🟢', targetZoneId: 'kk' },
          { id: 's-4y', label: '-4y', emoji: '🟡', targetZoneId: 'ky' },
          { id: 's-1', label: '-1', emoji: '🟢', targetZoneId: 'kk' },
        ],
        feedbackCorrect:
          'Sempurna! (3x, 5x) di keranjang x, (-2y, -4y) di keranjang y, dan (8, -1) di keranjang konstanta!',
        feedbackIncorrect:
          'Cek lagi huruf di belakang angkanya: x masuk keranjang x, y masuk keranjang y, angka polos masuk konstanta.',
        hint: '3x & 5x → x; -2y & -4y → y; 8 & -1 → Konstanta!',
      },
    },
    {
      id: 'alj-s8',
      order: 8,
      type: 'case-study',
      chapterTitle: 'Babak 2: Anatomi Bentuk Aljabar',
      title: 'Substitusi: Saat Harga Asli Terungkap!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Begitu harga kotak misteri x diumumkan, kita tinggal mengganti huruf x dengan angka aslinya! Cara ini disebut Substitusi.',
      teacherPrompt:
        'Tekankan urutan operasi: kerjakan PERKALIAN lebih dulu sebelum penjumlahan!',
      mainContent: {
        heading: 'Contoh Substitusi pada 4x + 7',
        bulletPoints: [
          'Misalkan diketahui nilai x = 5.',
          'Ganti huruf x dengan angka 5 → 4(5) + 7.',
          'Hitung perkalian dulu: 20 + 7 = 27!',
        ],
      },
      visualIllustration: 'algebra-terms',
    },
    {
      id: 'alj-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Anatomi Bentuk Aljabar',
      title: 'Hitung Nilai 3x + 5 Jika x = 4!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Giliranmu substitusi! Jika diketahui x = 4, berapakah nilai dari bentuk aljabar 3x + 5?',
      teacherPrompt:
        'Bimbing siswa: 3(4) + 5 = 12 + 5 = 17!',
      mainContent: {
        heading: 'Substitusi x = 4 ke dalam 3x + 5',
        subheading: 'Kalikan 3 dengan 4 dulu, lalu tambah 5!',
      },
      visualIllustration: 'algebra-balance',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Jika x = 4, maka nilai dari 3x + 5 adalah 3(4) + 5 = ',
        sentenceAfter: '.',
        acceptedAnswers: ['17'],
        wordBank: ['17', '12', '39', '19'],
        placeholder: 'Hasil...',
        feedbackCorrect:
          'Mantap! 3 × 4 = 12, lalu 12 + 5 = 17!',
        feedbackIncorrect:
          'Ingat: 3x berarti 3 DIKALI x (bukan digabung jadi 34)! Hitung (3 × 4) + 5.',
        hint: '3 × 4 = 12, kemudian 12 + 5 = 17!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'alj-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Operasi Penjumlahan & Pengurangan',
      title: 'Aturan Emas Penjumlahan Aljabar',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Saat menjumlahkan atau mengurangkan aljabar, cukup dekatkan suku-suku sejenis lalu hitung koefisiennya saja!',
      teacherPrompt:
        'Tulis langkahnya: 1. Kelompokkan suku sejenis, 2. Jumlah/kurangkan koefisiennya, 3. Biarkan variabelnya tetap.',
      keyTakeaway:
        'Hanya SUKU SEJENIS yang boleh dijumlahkan/dikurangkan — cukup operasikan angka koefisiennya, hurufnya tetap!',
      mainContent: {
        heading: '3 Langkah Penyederhanaan',
        bulletPoints: [
          'Contoh: 4x + 2y + 3x + y.',
          'Dekatkan yang sejenis: (4x + 3x) + (2y + y).',
          'Hitung koefisiennya: 7x + 3y!',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'alj-s11',
      order: 11,
      type: 'explanation',
      chapterTitle: 'Babak 3: Operasi Penjumlahan & Pengurangan',
      title: 'Awas 2 Jebakan Umum Anak SMP!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Hati-hati! Banyak banget yang terjebak di dua kesalahan klasik ini saat ulangan. Yuk kenali supaya kamu kebal jebakan!',
      teacherPrompt:
        'Tekankan contoh salah: 2x + 3 ≠ 5x (karena 3 tidak punya x!), dan -(x + 2) = -x - 2 (tanda minus masuk ke semua suku dalam kurung).',
      mainContent: {
        heading: '2 Miskonsepsi yang Harus Dihindari',
        bulletPoints: [
          '❌ Jebakan 1: Mengira 2x + 3 = 5x. Padahal 2x dan 3 TAK sejenis, jadi sudah paling sederhana!',
          '❌ Jebakan 2: Lupa tanda negatif di depan kurung → -(x + 2) hasilnya -x - 2, bukan -x + 2.',
        ],
      },
      visualIllustration: 'algebra-terms',
    },
    {
      id: 'alj-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Operasi Penjumlahan & Pengurangan',
      title: 'True or False: Uji Miskonsepsi 4a + 2b!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Cek ketelitianmu! Apakah 4a + 2b bisa disederhanakan menjadi 6ab? Benar atau Salah?',
      teacherPrompt:
        'Minta siswa menjawab tegas BENAR atau SALAH beserta alasannya.',
      mainContent: {
        heading: 'Uji Jebakan Suku Tak Sejenis',
        subheading: 'Apakah 4a dan 2b suku sejenis?',
      },
      visualIllustration: 'algebra-terms',
      interaction: {
        type: 'true-false',
        statement: 'Bentuk aljabar 4a + 2b dapat disederhanakan menjadi 6ab.',
        correctAnswer: false,
        feedbackCorrect:
          'Hebat, kamu nggak kena jebakan! 4a dan 2b adalah suku TAK sejenis (variabel berbeda), jadi tidak bisa dijumlahkan menjadi 6ab.',
        feedbackIncorrect:
          'Eits, kena jebakan nih! 4a dan 2b memiliki variabel berbeda (a dan b), sehingga TIDAK bisa digabung jadi 6ab.',
        hint: 'Ingat analogi apel (a) dan jeruk (b)—apakah 4 apel + 2 jeruk bisa jadi 6 apel-jeruk?',
      },
    },
    {
      id: 'alj-s13',
      order: 13,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Operasi Penjumlahan & Pengurangan',
      title: 'Contoh Bertingkat: (5x + 3y) + (2x - y)',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Yuk bedah soal bertingkat langkah demi langkah! Perhatikan bagaimana tanda minus di depan y ikut terbawa saat dikelompokkan.',
      teacherPrompt:
        'Tunjukkan: 3y - y artinya 3y - 1y = 2y!',
      mainContent: {
        heading: 'Langkah Penyederhanaan (5x + 3y) + (2x - y)',
        bulletPoints: [
          'Langkah 1 — Buka kurung: 5x + 3y + 2x - y.',
          'Langkah 2 — Kelompokkan sejenis: (5x + 2x) + (3y - 1y).',
          'Langkah 3 — Hasil akhir: 7x + 2y!',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'alj-s14',
      order: 14,
      type: 'activity',
      chapterTitle: 'Babak 3: Operasi Penjumlahan & Pengurangan',
      title: 'Gabungkan Transaksi Dua Siswa!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Rafi membeli (4x + 2y) dan Nadia membeli (3x + 5y). Lengkapi total gabungan belanja mereka dalam bentuk paling sederhana!',
      teacherPrompt:
        'Ajak siswa menjumlahkan 4x + 3x dan 2y + 5y.',
      mainContent: {
        heading: 'Sederhanakan (4x + 2y) + (3x + 5y)',
        subheading: 'Gabungkan suku x dengan x, dan y dengan y!',
      },
      visualIllustration: 'algebra-mystery-box',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Hasil penyederhanaan gabungan transaksi (4x + 2y) + (3x + 5y) adalah ',
        sentenceAfter: '.',
        acceptedAnswers: ['7x + 7y', '7x+7y'],
        wordBank: ['7x + 7y', '14xy', '7x + 3y', '12x + 10y'],
        placeholder: 'Pilih hasil...',
        feedbackCorrect:
          'Brilian! (4x + 3x) = 7x dan (2y + 5y) = 7y, jadi hasil akhirnya 7x + 7y!',
        feedbackIncorrect:
          'Cek lagi penjumlahannya: 4 + 3 = 7 untuk x, dan 2 + 5 = 7 untuk y (jangan digabung jadi xy!).',
        hint: '4x + 3x = 7x dan 2y + 5y = 7y!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'alj-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Studi Kasus: Total Belanja & Kembalian!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Kamu bawa uang Rp50.000 (ditulis 50) untuk beli 2 nasi goreng seharga x dan 1 es teh seharga 5. Berapa kembalianmu dalam bentuk aljabar?',
      teacherPrompt:
        'Tulis di papan: Kembalian = 50 - (2x + 5) = 50 - 2x - 5 = 45 - 2x!',
      mainContent: {
        heading: 'Menghitung Kembalian dalam Aljabar',
        bulletPoints: [
          'Total belanja: 2x + 5.',
          'Uang kembalian: 50 - (2x + 5) = 50 - 2x - 5.',
          'Sederhanakan konstanta: 45 - 2x (dalam ribuan rupiah)!',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'alj-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Soal HOTS Bonus (+15 XP)!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan HOTS Bonus +15 XP! Sebuah persegi panjang memiliki panjang (3x + 2) cm dan lebar (x + 1) cm. Berapakah jumlah panjang + lebarnya jika x = 3?',
      teacherPrompt:
        'Bisa dikerjakan 2 cara: sederhanakan dulu (4x + 3) lalu substitusi x = 3 → 4(3) + 3 = 15 cm!',
      mainContent: {
        heading: 'Penalaran Aljabar HOTS (+15 XP Bonus!)',
        subheading: 'Sederhanakan (3x + 2) + (x + 1), lalu ganti x = 3!',
      },
      visualIllustration: 'algebra-mystery-box',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Panjang = (3x + 2) cm dan lebar = (x + 1) cm. Jika x = 3, maka nilai (panjang + lebar) adalah...',
        options: [
          { id: 'a', label: '15 cm', emoji: '🎯' },
          { id: 'b', label: '12 cm', emoji: '📏' },
          { id: 'c', label: '18 cm', emoji: '📐' },
          { id: 'd', label: '11 cm', emoji: '✏️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Luar biasa! (3x + 2) + (x + 1) = 4x + 3. Saat x = 3 → 4(3) + 3 = 12 + 3 = 15 cm!',
        feedbackIncorrect:
          'Coba cek lagi: (3x + x) = 4x dan (2 + 1) = 3 → 4x + 3. Masukkan x = 3: 4(3) + 3!',
        hint: '4(3) + 3 = 12 + 3 = 15 cm!',
        isBonus: true,
      },
    },
    {
      id: 'alj-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Peta Konsep 4 Poin Utama Aljabar',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene tuntas dengan mulus! Ini peta konsep 4 poin emas Aljabar Kelas 7 buat peganganmu.',
      teacherPrompt:
        'Minta 4 siswa membacakan masing-masing 1 poin rangkuman.',
      mainContent: {
        heading: '4 Kunci Menguasai Aljabar Dasar',
        bulletPoints: [
          'Variabel (x, y) = wadah nilai belum diketahui; Koefisien = pengali; Konstanta = angka tetap.',
          'Substitusi = mengganti huruf variabel dengan nilai angka yang diketahui.',
          'Penjumlahan/pengurangan hanya berlaku untuk Suku Sejenis.',
          'Waspadai tanda negatif di depan kurung saat menyederhanakan!',
        ],
      },
      visualIllustration: 'algebra-terms',
    },
    {
      id: 'alj-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Codebreaker! 18 Halaman Aljabar Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'GGWP!! Kamu baru saja membongkar seluruh Kode Rahasia Aljabar Kelas 7 dalam 18 scene penuh! Bubu bangga banget sama kamu!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Kode Rahasia Aljabar Terpecahkan!',
        subheading: 'Seluruh 4 Babak Matematika Kelas 7 Semester 1 dikuasai:',
        bulletPoints: [
          'Konsep variabel, koefisien, konstanta, dan suku sejenis.',
          'Substitusi nilai dan operasi hitung penjumlahan-pengurangan.',
          'Pemecahan soal cerita aljabar & penalaran HOTS.',
        ],
        highlightFact: 'Lencana "Algebra Codebreaker Kelas 7" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
