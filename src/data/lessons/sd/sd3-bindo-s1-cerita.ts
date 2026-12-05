import type { Lesson } from '../../../types/lesson';

export const sd3BindoS1CeritaLesson: Lesson = {
  id: 'sd3-bindo-s1-cerita',
  slug: 'detektif-cerita-dan-tanda-baca',
  title: 'Detektif Cerita & Tanda Baca',
  subtitle: 'Membongkar tokoh, latar, amanat dongeng fabel, huruf kapital, serta tanda baca bersama Bubu!',
  subject: 'Bahasa Indonesia',
  level: 'SD',
  grade: 3,
  semester: 1,
  phase: 'Fase B',
  topics: ['Tokoh, Watak & Latar', 'Alur & Amanat Fabel', 'Huruf Kapital & Tanda Baca'],
  estimatedMinutes: 30,
  coverTheme: 'coral',
  coverIllustration: 'detective-kiki',
  summary:
    'Pasang kaca pembesarmu! Bersama Detektif Bubu, kita akan membaca dongeng "Kancil dan Kura-Kura Penjaga Sungai", mengurutkan alur cerita, hingga menyunting huruf kapital dan tanda baca!',
  learningObjectives: [
    'Mengidentifikasi tokoh, watak, dan latar tempat/waktu dalam dongeng fabel.',
    'Menemukan pesan moral (amanat) serta mengurutkan bagian awal, tengah, dan akhir cerita.',
    'Menerapkan aturan huruf kapital (awal kalimat, nama orang, nama hari/kota).',
    'Menggunakan tanda titik (.), tanda tanya (?), dan tanda seru (!) dengan tepat.',
  ],
  tags: ['Fabel', 'Tokoh & Amanat', 'Huruf Kapital', 'Tanda Baca', 'Bahasa Indonesia SD Kelas 3'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'sd3-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Membaca Fabel & Tokoh Cerita',
      title: 'Selamat Datang, Detektif Cerita!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Halo detektif cilik Kelas 3! Bubu membawa kaca pembesar ajaib untuk menyelidiki dongeng fabel dan rahasia tanda baca. Siap?',
      teacherPrompt:
        'Tanyakan ke kelas: "Siapa yang suka membaca dongeng binatang? Dongeng apa yang paling kalian ingat?"',
      mainContent: {
        heading: 'Detektif Cerita & Tanda Baca',
        subheading: 'Bahasa Indonesia Kelas 3 SD • 18 Halaman (4 Babak)',
        body: 'Setiap dongeng punya tokoh, latar, dan pesan baik. Tulisan juga makin rapi jika memakai huruf kapital dan tanda baca yang tepat!',
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'sd3-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Membaca Fabel & Tokoh Cerita',
      title: 'Dongeng: Kancil & Kura-Kura Penjaga Sungai',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Pagi yang cerah di Sungai Jernih, Kancil membuang kulit pisang sembarangan. Kura-Kura yang sabar dan peduli segera memungutnya dan mengingatkan Kancil dengan ramah!',
      teacherPrompt:
        'Bacakan cerita dengan ekspresi suara lembut untuk Kura-Kura dan ceria untuk Kancil.',
      mainContent: {
        heading: 'Kancil & Kura-Kura Penjaga Sungai',
        body: 'Kancil pun merasa malu dan meminta maaf. Sejak hari itu, Kancil dan Kura-Kura kompak menjaga Sungai Jernih tetap bersih bersama-sama!',
      },
      visualIllustration: 'fable-forest',
    },
    {
      id: 'sd3-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Membaca Fabel & Tokoh Cerita',
      title: 'Mengenal Tokoh, Watak, & Latar',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Lihat 3 kartu petunjuk detektif di samping! Yuk kenali siapa pelakunya, bagaimana sifatnya, dan di mana tempatnya!',
      teacherPrompt:
        'Ajak siswa menyebutkan: Tokoh = Kancil & Kura-Kura; Latar tempat = Sungai Jernih; Latar waktu = Pagi yang cerah.',
      keyTakeaway:
        'Tokoh = pelaku cerita · Watak = sifat tokoh · Latar = tempat & waktu kejadian.',
      mainContent: {
        heading: '3 Unsur Pertama Cerita',
        bulletPoints: [
          'Tokoh: Kancil dan Kura-Kura.',
          'Watak: Kura-Kura sabar & peduli lingkungan; Kancil mau mengakui kesalahan.',
          'Latar: di Sungai Jernih pada pagi hari yang cerah.',
        ],
      },
      visualIllustration: 'story-elements',
    },
    {
      id: 'sd3-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Membaca Fabel & Tokoh Cerita',
      title: 'Tebak Watak Tokoh Kura-Kura!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Berdasarkan cerita tadi, bagaimana watak (sifat) Kura-Kura saat melihat Kancil membuang sampah?',
      teacherPrompt:
        'Minta siswa memilih sifat yang paling sesuai dengan tindakan Kura-Kura.',
      mainContent: {
        heading: 'Identifikasi Watak Tokoh',
        subheading: 'Pilih sifat Kura-Kura yang paling tepat!',
      },
      visualIllustration: 'fable-forest',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Watak Kura-Kura dalam dongeng "Kancil dan Kura-Kura Penjaga Sungai" adalah...',
        options: [
          { id: 'a', label: 'Sabar, ramah, dan peduli lingkungan', emoji: '🐢' },
          { id: 'b', label: 'Pemarah dan suka membentak', emoji: '😠' },
          { id: 'c', label: 'Malas dan acuh tak acuh', emoji: '😴' },
          { id: 'd', label: 'Sombong dan pelit', emoji: '😤' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Benar sekali! Kura-Kura memungut sampah dan menegur Kancil dengan sabar serta ramah.',
        feedbackIncorrect: 'Ingat sikap Kura-Kura tadi: ia tidak marah, melainkan menasihati dengan ramah dan peduli sungai!',
        hint: 'Kura-Kura bersikap sabar, ramah, dan peduli kebersihan sungai!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'sd3-s5',
      order: 5,
      type: 'content',
      chapterTitle: 'Babak 2: Pesan Moral & Alur Cerita',
      title: 'Menemukan Pesan Moral (Amanat)',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Pesan kebaikan yang bisa kita tiru dari sebuah dongeng disebut Amanat (Pesan Moral)!',
      teacherPrompt:
        'Tanyakan ke siswa: "Apa kebaikan yang bisa kita praktikkan di sekolah setelah mendengar cerita Sungai Jernih?"',
      keyTakeaway: 'Amanat adalah pesan moral baik dari cerita: jaga kebersihan lingkungan dan berani meminta maaf jika salah!',
      mainContent: {
        heading: 'Pesan Moral Dongeng Tadi',
        bulletPoints: [
          'Buanglah sampah pada tempatnya agar sungai & lingkungan tetap bersih.',
          'Berani meminta maaf dan memperbaiki kesalahan adalah sifat mulia.',
        ],
      },
      visualIllustration: 'fable-moral',
    },
    {
      id: 'sd3-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Pesan Moral & Alur Cerita',
      title: 'Struktur Alur: Awal, Tengah, & Akhir',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Cerita yang seru selalu punya urutan alur: Awal (perkenalan), Tengah (muncul masalah), dan Akhir (penyelesaian)!',
      teacherPrompt:
        'Tunjukkan 3 bagian alur cerita Kancil & Kura-Kura secara singkat.',
      mainContent: {
        heading: '3 Bagian Alur Cerita',
        bulletPoints: [
          '1. Awal: Pengenalan tokoh & tempat (pagi cerah di Sungai Jernih).',
          '2. Tengah (Masalah): Kancil membuang sampah sembarangan.',
          '3. Akhir (Solusi): Kancil minta maaf & keduanya menjaga sungai bersama.',
        ],
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'sd3-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Pesan Moral & Alur Cerita',
      title: 'Urutkan Potongan Alur Cerita!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Potongan cerita Bubu teracak! Bantu kelompokkan ke bagian Awal/Tengah (Masalah) atau bagian Akhir (Penyelesaian)!',
      teacherPrompt:
        'Ajak siswa membaca tiap kalimat lalu menentukan apakah itu awal/masalah atau penyelesaian akhir.',
      mainContent: {
        heading: 'Susun Alur Dongeng Fabel',
        subheading: 'Pasangkan potongan cerita ke bagian yang tepat!',
      },
      visualIllustration: 'story-book',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan 4 potongan cerita berikut ke Awal & Masalah atau Penyelesaian Akhir:',
        zones: [
          { id: 'awal-masalah', title: '📖 Awal & Masalah', hint: 'Pengenalan & muncul konflik' },
          { id: 'akhir', title: '🌟 Penyelesaian Akhir', hint: 'Masalah selesai dengan baik' },
        ],
        items: [
          { id: 'c1', label: 'Pagi cerah di Sungai Jernih yang indah', emoji: '🌅', targetZoneId: 'awal-masalah' },
          { id: 'c2', label: 'Kancil membuang kulit pisang ke sungai', emoji: '🍌', targetZoneId: 'awal-masalah' },
          { id: 'c3', label: 'Kancil meminta maaf kepada Kura-Kura', emoji: '🤝', targetZoneId: 'akhir' },
          { id: 'c4', label: 'Mereka kompak menjaga sungai tetap bersih', emoji: '✨', targetZoneId: 'akhir' },
        ],
        feedbackCorrect: 'Hebat, Detektif! Kamu sudah paham alur Awal → Masalah → Penyelesaian Akhir!',
        feedbackIncorrect: 'Cek lagi urutannya ya: perkenalan sungai & buang sampah di Awal/Masalah; minta maaf & jaga sungai di Akhir!',
        hint: 'Sungai cerah & kulit pisang = Awal/Masalah; Minta maaf & jaga sungai = Akhir!',
      },
    },
    {
      id: 'sd3-s8',
      order: 8,
      type: 'explanation',
      chapterTitle: 'Babak 2: Pesan Moral & Alur Cerita',
      title: 'Kenapa Cerita Perlu Masalah & Solusi?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Dari masalah yang muncul di tengah cerita, kita belajar bagaimana tokoh menyelesaikannya dengan bijak!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau kamu jadi Kura-Kura, bagaimana cara menasihati teman tanpa menyakiti hatinya?"',
      mainContent: {
        heading: 'Belajar Bijak dari Solusi Cerita',
        body: 'Menasihati teman dengan bahasa yang lembut membuat teman lebih mudah menerima kebaikan!',
      },
      visualIllustration: 'fable-moral',
    },
    {
      id: 'sd3-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Pesan Moral & Alur Cerita',
      title: 'True or False: Arti Amanat!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Cek cepat Babak 2! Apakah "Amanat" berarti pesan moral atau nasihat baik dalam cerita?',
      teacherPrompt:
        'Minta siswa menjawab serempak BENAR atau SALAH!',
      mainContent: {
        heading: 'Cek Arti Amanat',
        subheading: 'Pilih BENAR atau SALAH!',
      },
      visualIllustration: 'story-elements',
      interaction: {
        type: 'true-false',
        statement: 'Amanat dalam sebuah cerita adalah pesan moral atau pelajaran baik yang dapat kita tiru.',
        correctAnswer: true,
        feedbackCorrect: '100% Benar! Amanat selalu berisi pesan kebaikan bagi pembaca.',
        feedbackIncorrect: 'Ingat ya, Amanat = pesan moral / pelajaran baik dalam cerita!',
        hint: 'Amanat = pesan moral baik!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'sd3-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Huruf Kapital & Tanda Baca',
      title: 'Kapan Harus Memakai Huruf Kapital (Huruf Besar)?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Supaya tulisan ceritamu rapi seperti buku asli, yuk hafalkan 3 aturan wajib Huruf Kapital!',
      teacherPrompt:
        'Tulis contoh di papan: "Pada hari Senin, Dika pergi ke Bandung." — lingkari P, S, D, B!',
      keyTakeaway:
        'Huruf Kapital dipakai di: (1) Awal kalimat · (2) Nama orang (Dika, Lala) · (3) Nama hari, bulan, & kota (Senin, Bandung).',
      mainContent: {
        heading: '3 Aturan Emas Huruf Kapital',
        bulletPoints: [
          'Huruf pertama di awal kalimat: "Hari ini cerah."',
          'Huruf pertama nama orang: "Bubu, Dika, Lala."',
          'Huruf pertama nama hari, bulan, dan kota: "Senin, Agustus, Surabaya."',
        ],
      },
      visualIllustration: 'punctuation-badges',
    },
    {
      id: 'sd3-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Huruf Kapital & Tanda Baca',
      title: '3 Tanda Baca Andalan: Titik (.), Tanya (?), Seru (!)',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Setiap akhir kalimat wajib diberi tanda baca! Pilih titik, tanya, atau seru sesuai maksud kalimatnya!',
      teacherPrompt:
        'Ajak siswa membacakan 3 contoh kalimat dengan intonasi berbeda (berita, bertanya, berseru)!',
      keyTakeaway:
        'Titik (.) untuk kalimat berita · Tanda Tanya (?) untuk bertanya · Tanda Seru (!) untuk perintah/ajakan/kagum.',
      mainContent: {
        heading: 'Fungsi 3 Tanda Baca Akhir Kalimat',
        bulletPoints: [
          'Titik (.): "Kura-kura menjaga sungai." (kalimat berita).',
          'Tanda Tanya (?): "Di mana rumah Kancil?" (kalimat tanya).',
          'Tanda Seru (!): "Ayo buang sampah pada tempatnya!" (ajakan/perintah).',
        ],
      },
      visualIllustration: 'punctuation-badges',
    },
    {
      id: 'sd3-s12',
      order: 12,
      type: 'activity',
      chapterTitle: 'Babak 3: Huruf Kapital & Tanda Baca',
      title: 'Lengkapi Tanda Baca Kalimat Tanya!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Detektif Bubu menemukan kalimat yang belum ada tanda bacanya! Pilih tanda baca yang paling pas ya!',
      teacherPrompt:
        'Tekankan kata tanya "Siapa" di awal kalimat sebagai petunjuk tanda tanya (?).',
      mainContent: {
        heading: 'Perbaiki Tanda Baca Kalimat',
        subheading: 'Perhatikan kata "Siapa" di awal kalimat!',
      },
      visualIllustration: 'punctuation-badges',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Siapa yang membantu Kancil membersihkan Sungai Jernih',
        sentenceAfter: '',
        acceptedAnswers: ['?'],
        wordBank: ['?', '.', '!', ','],
        placeholder: 'Tanda baca...',
        feedbackCorrect: 'Tepat sekali! Karena diawali kata tanya "Siapa", kalimat ini diakhiri tanda tanya (?)!',
        feedbackIncorrect: 'Lihat kata pertamanya: "Siapa" adalah kata untuk bertanya! Tanda baca apa yang dipakai?',
        hint: 'Kalimat bertanya selalu diakhiri tanda tanya (?)!',
      },
    },
    {
      id: 'sd3-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 3: Huruf Kapital & Tanda Baca',
      title: 'Kapan Memakai Tanda Seru (!)?',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Tanda seru (!) dipakai saat kita memberi perintah, mengajak dengan semangat, atau merasa kagum seperti: "Wah, sungainya bersih sekali!"',
      teacherPrompt:
        'Ajak siswa memberi 1 contoh kalimat ajakan dengan tanda seru!',
      mainContent: {
        heading: 'Contoh Kalimat Bertanda Seru (!)',
        bulletPoints: [
          'Perintah: "Tutup pintu itu!"',
          'Ajakan: "Ayo kita belajar bersama!"',
          'Kagum: "Wah, pelanginya indah sekali!"',
        ],
      },
      visualIllustration: 'punctuation-badges',
    },
    {
      id: 'sd3-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Huruf Kapital & Tanda Baca',
      title: 'Pilih Penulisan Huruf Kapital yang Benar!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Cek ketelitian menyunting! Dari 4 kalimat ini, mana yang penulisan huruf kapital dan tanda bacanya PALING BENAR?',
      teacherPrompt:
        'Ajak siswa mengecek huruf pertama kalimat, nama orang (Rani), nama hari (Minggu), dan nama kota (Bandung).',
      mainContent: {
        heading: 'Kuis Menyunting Huruf Kapital',
        subheading: 'Perhatikan awal kalimat, nama orang, hari, dan kota!',
      },
      visualIllustration: 'punctuation-badges',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Penulisan huruf kapital dan tanda baca yang BENAR adalah...',
        options: [
          { id: 'a', label: 'Pada hari Minggu, Rani pergi ke Bandung.', emoji: '✅' },
          { id: 'b', label: 'pada hari minggu, rani pergi ke bandung.', emoji: '❌' },
          { id: 'c', label: 'Pada hari minggu, Rani pergi ke bandung?', emoji: '❓' },
          { id: 'd', label: 'pada Hari Minggu, rani pergi ke Bandung!', emoji: '🔀' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Pintar sekali! Awal kalimat (Pada), hari (Minggu), nama (Rani), kota (Bandung) memakai huruf kapital dan diakhiri titik (.).',
        feedbackIncorrect: 'Cek lagi huruf besarnya: Pada, Minggu, Rani, dan Bandung wajib huruf kapital!',
        hint: 'Cari kalimat dengan P-M-R-B huruf besar dan diakhiri titik (.)!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'sd3-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Menyunting Paragraf & Misi Akhir',
      title: 'Tantangan Menyunting Paragraf Cerita!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Babak Terakhir! Lihat kalimat yang masih salah ini: "besok hari senin, dima mau ke jakarta" → Setelah disunting menjadi: "Besok hari Senin, Dima mau ke Jakarta."',
      teacherPrompt:
        'Tunjukkan 4 perbaikan yang dilakukan: Besok, Senin, Dima, Jakarta, plus tanda titik di akhir!',
      mainContent: {
        heading: 'Sebelum vs Sesudah Disunting',
        bulletPoints: [
          '❌ Salah: "besok hari senin, dima mau ke jakarta"',
          '✅ Benar: "Besok hari Senin, Dima mau ke Jakarta."',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'sd3-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Menyunting Paragraf & Misi Akhir',
      title: 'Soal Bonus (+15 XP): Pilih Tanda Baca yang Pas!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus +15 XP! Kalimat ajakan "Ayo kita jaga kebersihan kelas bersama___" harus diakhiri tanda baca apa?',
      teacherPrompt:
        'Ingatkan kata "Ayo" adalah kalimat ajakan penuh semangat!',
      mainContent: {
        heading: 'Soal Bonus Tanda Baca (+15 XP!)',
        subheading: 'Ayo kita jaga kebersihan kelas bersama___',
      },
      visualIllustration: 'punctuation-badges',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Tanda baca yang paling tepat mengakhiri kalimat ajakan "Ayo kita jaga kebersihan kelas bersama___" adalah...',
        options: [
          { id: 'a', label: 'Tanda seru (!)', emoji: '❗' },
          { id: 'b', label: 'Tanda tanya (?)', emoji: '❓' },
          { id: 'c', label: 'Tanda koma (,)', emoji: '🔹' },
          { id: 'd', label: 'Tidak perlu tanda baca', emoji: '❌' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Yeay!! Kalimat ajakan diawali "Ayo" menggunakan tanda seru (!) di akhir!',
        feedbackIncorrect: 'Kalimat yang mengajak dengan semangat ("Ayo...") diakhiri tanda seru (!).',
        hint: 'Kalimat ajakan memakai tanda seru (!)!',
        isBonus: true,
      },
    },
    {
      id: 'sd3-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Menyunting Paragraf & Misi Akhir',
      title: 'Catatan Saku Detektif Bahasa Kelas 3',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Semua kasus cerita & tanda baca berhasil kamu pecahkan! Yuk ingat lagi 3 kuncinya!',
      teacherPrompt:
        'Ajak siswa menyebutkan 3 tanda baca akhir kalimat bersama-sama.',
      mainContent: {
        heading: 'Rangkuman Detektif Cerita',
        bulletPoints: [
          'Unsur cerita: Tokoh, Watak, Latar (tempat & waktu), Alur, dan Amanat.',
          'Huruf kapital: awal kalimat, nama orang, nama hari, bulan, dan kota.',
          'Tanda baca akhir: Titik (.), Tanda Tanya (?), dan Tanda Seru (!).',
        ],
      },
      visualIllustration: 'story-elements',
    },
    {
      id: 'sd3-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Menyunting Paragraf & Misi Akhir',
      title: 'Kasus Tuntas! Detektif Bahasa Hebat!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Hore!! 18 scene Detektif Cerita & Tanda Baca selesai dengan gemilang! Bubu bangga padamu!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Misi Kelas 3 Selesai!',
        subheading: 'Keahlian baru yang sudah kamu kuasai:',
        bulletPoints: [
          'Mengidentifikasi tokoh, watak, latar, alur, dan amanat dongeng.',
          'Menulis huruf kapital dengan benar.',
          'Memakai tanda titik, tanya, dan seru secara tepat.',
        ],
        highlightFact: 'Lencana "Detektif Bahasa Kelas 3" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
