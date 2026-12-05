import type { Lesson } from '../../../types/lesson';

export const smp7BindoS2BeritaLesson: Lesson = {
  id: 'smp7-bindo-s2-berita',
  slug: 'smp7-bindo-s2-berita',
  title: 'Teks Berita & Surat Pribadi/Resmi',
  subtitle: 'Menjadi jurnalis anti-hoaks dengan ADIKSIMBA, piramida terbalik, hingga ahli menulis surat pribadi & resmi!',
  subject: 'Bahasa Indonesia',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Unsur Berita ADIKSIMBA', 'Cek Fakta & Anti-Hoaks', 'Surat Pribadi vs Surat Resmi'],
  estimatedMinutes: 35,
  coverTheme: 'cyan',
  coverIllustration: 'detective-kiki',
  summary:
    'Ayo masuk ke ruang redaksi bersama Detektif Bubu! Kita akan membedah unsur berita ADIKSIMBA, menyusun piramida terbalik, menyaring hoaks di media sosial, lalu menguasai struktur serta bahasa surat pribadi dan surat resmi.',
  learningObjectives: [
    'Mengidentifikasi 6 unsur berita (ADIKSIMBA / 5W+1H) serta struktur piramida terbalik (judul, teras, tubuh, ekor).',
    'Mengevaluasi kebenaran informasi dengan prinsip cek fakta dan mengenali ciri berita hoaks.',
    'Membandingkan tujuan, struktur, dan ragam bahasa antara surat pribadi dan surat resmi (dinas).',
    'Menyunting kesalahan penulisan tanggal surat, alamat tujuan, salam pembuka, dan kata baku pada surat resmi.',
  ],
  tags: ['Teks Berita', 'ADIKSIMBA', 'Anti-Hoaks', 'Surat Pribadi', 'Surat Resmi', 'Bahasa Indonesia SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'ber-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Ruang Redaksi & Unsur ADIKSIMBA',
      title: 'Selamat Datang di Redaksi Kelas 7!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Halo calon jurnalis andal! Setiap hari kita dibanjiri berita di ponsel dan televisi. Hari ini Bubu ajak kamu membongkar cara kerja Teks Berita, teknik Anti-Hoaks, plus rahasia menulis Surat Pribadi dan Resmi!',
      teacherPrompt:
        'Tanyakan ke siswa: berita apa yang terakhir kali mereka baca atau dengar minggu ini, dan dari mana sumbernya?',
      mainContent: {
        heading: 'Teks Berita & Surat Pribadi/Resmi',
        subheading: 'Bahasa Indonesia SMP Kelas 7 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Teks berita melaporkan peristiwa aktual dan faktual secara objektif, sementara surat adalah sarana komunikasi tertulis baik untuk urusan personal maupun resmi.',
        highlightFact: 'Siapkan kartu pers dan kaca pembesarmu! 4 Babak investigasi bahasa siap dimulai.',
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'ber-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Ruang Redaksi & Unsur ADIKSIMBA',
      title: 'Breaking News: Robot Pembersih Karya Siswa SMP!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Lihat berita utama pagi ini: "Tim Ekskul Robotik SMP Harapan berhasil meraih juara nasional di Jakarta pada Sabtu lalu berkat robot pemilah sampah otomatis bertenaga surya." Lengkap banget infonya, kan?',
      teacherPrompt:
        'Minta siswa menyebutkan satu per satu fakta yang mereka tangkap dari berita singkat Bubu: siapa, apa, di mana, dan kapan.',
      keyTakeaway:
        'Berita yang baik harus faktual (berdasarkan fakta nyata), aktual (hangat/terbaru), objektif (tidak memihak), dan lengkap.',
      mainContent: {
        heading: '4 Syarat Utama Teks Berita',
        bulletPoints: [
          '📌 Faktual: Benar-benar terjadi, bukan karangan atau gosip.',
          '⏰ Aktual: Peristiwanya masih baru atau sedang hangat dibicarakan.',
          '⚖️ Objektif: Sesuai kenyataan, tidak dicampuri opini sepihak penulis.',
          '🧩 Lengkap & Jelas: Menjawab seluruh pertanyaan penting pembaca (ADIKSIMBA).',
        ],
      },
      visualIllustration: 'sd3-main-idea',
    },
    {
      id: 'ber-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Ruang Redaksi & Unsur ADIKSIMBA',
      title: 'Kode Rahasia Jurnalis: ADIKSIMBA',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Di dunia jurnalistik internasional disebut 5W+1H, sedangkan di Bahasa Indonesia kita punya singkatan keren yang gampang dihafal: ADIKSIMBA!',
      teacherPrompt:
        'Ajak siswa melafalkan kepanjangan A-DI-K-SI-M-BA secara berantai di kelas.',
      keyTakeaway:
        'ADIKSIMBA = Apa (What), Di mana (Where), Kapan (When), Siapa (Who), Mengapa (Why), Bagaimana (How).',
      mainContent: {
        heading: '6 Unsur Berita ADIKSIMBA (5W + 1H)',
        bulletPoints: [
          'A — Apa (What): Peristiwa apa yang terjadi?',
          'DI — Di mana (Where): Lokasi kejadian peristiwa.',
          'K — Kapan (When): Waktu terjadinya peristiwa.',
          'SI — Siapa (Who): Pihak atau narasumber yang terlibat.',
          'M — Mengapa (Why): Penyebab atau alasan peristiwa terjadi.',
          'BA — Bagaimana (How): Proses atau kronologi terjadinya peristiwa.',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'ber-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Ruang Redaksi & Unsur ADIKSIMBA',
      title: 'Deteksi Unsur ADIKSIMBA!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Cek kejelianmu sebagai reporter pemula! Baca kutipan berita berikut dan tentukan unsur ADIKSIMBA mana yang ditunjukkan bagian bercetak tebal.',
      teacherPrompt:
        'Tanyakan mengapa informasi penyebab ("karena curah hujan tinggi") sangat penting bagi pembaca berita bencana.',
      mainContent: {
        heading: 'Kuis Unsur Berita ADIKSIMBA',
        subheading: 'Temukan unsur yang tepat dari kutipan berita!',
      },
      visualIllustration: 'sd3-main-idea',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Kutipan: "Banjir merendam tiga desa di Kabupaten Demak sejak Senin pagi KARENA tanggul sungai jebol akibat curah hujan ekstrem." Bagian berhuruf kapital menjawab unsur...',
        options: [
          { id: 'a', label: 'Mengapa (Why)', emoji: '🤔' },
          { id: 'b', label: 'Di mana (Where)', emoji: '📍' },
          { id: 'c', label: 'Kapan (When)', emoji: '📅' },
          { id: 'd', label: 'Siapa (Who)', emoji: '👤' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat sekali! Kata "karena" dan "akibat" menjelaskan alasan/penyebab peristiwa, yaitu unsur Mengapa (Why).',
        feedbackIncorrect: 'Perhatikan kata hubung "karena" dan "akibat". Itu menjelaskan penyebab kejadian, bukan waktu atau tempat!',
        hint: 'Kata "karena" selalu merujuk pada penyebab atau alasan.',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'ber-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: Piramida Terbalik & Detektif Anti-Hoaks',
      title: 'Struktur Piramida Terbalik Teks Berita',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Kenapa informasi terpenting berita selalu ditaruh di paragraf pertama, bukan di akhir seperti cerita misteri? Karena pembaca berita ingin tahu inti kejadiannya dalam hitungan detik!',
      teacherPrompt:
        'Gambar segitiga terbalik (▽) di papan tulis: bagian paling lebar di atas adalah Teras Berita (Lead), makin ke bawah makin detail tambahan.',
      keyTakeaway:
        'Piramida terbalik: Judul → Teras Berita/Lead (inti ADIKSIMBA) → Tubuh Berita (rincian & kutipan narasumber) → Ekor Berita (info tambahan).',
      mainContent: {
        heading: 'Susunan Piramida Terbalik',
        bulletPoints: [
          '📰 Judul Berita (Headline): Singkat, padat, menarik, dan sesuai isi (tidak clickbait).',
          '🔺 Teras Berita (Lead): Paragraf 1 yang memuat inti terpenting (biasanya Apa, Siapa, Di mana, Kapan).',
          '📄 Tubuh Berita (Body): Uraian rinci Mengapa dan Bagaimana, lengkap dengan kutipan narasumber.',
          '🔻 Ekor Berita (Leg): Informasi pelengkap yang tidak terlalu krusial jika dipotong ruang cetak.',
        ],
      },
      visualIllustration: 'sd6-form-eksplanasi',
    },
    {
      id: 'ber-s6',
      order: 6,
      type: 'case-study',
      chapterTitle: 'Babak 2: Piramida Terbalik & Detektif Anti-Hoaks',
      title: 'Awas Hoaks! Saring Sebelum Sharing',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Suatu hari grup chat kelas ramai pesan berantai: "AWAS!! BESOK SEMUA SEKOLAH LIBUR 1 BULAN, SEBARKAN KE 10 GRUP SEKARANG JUGA!!" Wah, bau-bau hoaks nih! Gimana cara membuktikannya?',
      teacherPrompt:
        'Ajak siswa menyebutkan 2 ciri pesan berantai hoaks yang paling sering mereka temui di grup chat atau media sosial.',
      keyTakeaway:
        'Cek fakta sebelum menyebar berita: periksa sumber resmi, tanggal terbit, nada judul (provokatif/huruf kapital semua), dan bandingkan dengan media tepercaya.',
      mainContent: {
        heading: '4 Langkah Cek Fakta Anti-Hoaks',
        bulletPoints: [
          '🔍 Cek Sumbernya: Apakah berasal dari media resmi atau instansi berwenang (misal Dinas Pendidikan/BMKG)?',
          '🚨 Waspadai Judul Provokatif: Banyak tanda seru (!!!), HURUF KAPITAL SEMUA, dan memaksa "sebarkan sekarang!".',
          '📅 Cek Tanggal & Konteks: Berita lama sering didaur ulang seolah baru terjadi hari ini.',
          '⚖️ Bandingkan (Cross-check): Cek apakah minimal 2 media kredibel memberitakan hal yang sama.',
        ],
      },
      visualIllustration: 'sd6-bio-argument',
    },
    {
      id: 'ber-s7',
      order: 7,
      type: 'question',
      chapterTitle: 'Babak 2: Piramida Terbalik & Detektif Anti-Hoaks',
      title: 'Benar atau Salah: Etika Membaca Berita',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Uji naluri anti-hoaksmu! Tentukan apakah pernyataan berikut ini Benar atau Salah.',
      teacherPrompt:
        'Tekankan pentingnya membaca isi berita secara utuh, bukan hanya judulnya saja.',
      mainContent: {
        heading: 'Kuis Literasi Digital',
        subheading: 'Apakah kebiasaan ini benar atau salah?',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'true-false',
        statement: 'Jika sebuah berita memiliki judul yang sangat mengejutkan dan dikirim oleh teman dekat di grup chat, kita boleh langsung meneruskannya tanpa mengecek sumber resminya.',
        correctAnswer: false,
        feedbackCorrect: 'Benar, pernyataan itu SALAH! Meskipun dikirim teman dekat, kita tetap wajib memeriksa sumber resmi dan membaca isi berita secara utuh sebelum membagikan.',
        feedbackIncorrect: 'Hati-hati! Teman dekat pun bisa saja keliru menerima hoaks. Selalu terapkan prinsip "Saring Sebelum Sharing".',
        hint: 'Apakah pesan dari orang dikenal otomatis bebas dari hoaks?',
      },
    },
    {
      id: 'ber-s8',
      order: 8,
      type: 'activity',
      chapterTitle: 'Babak 2: Piramida Terbalik & Detektif Anti-Hoaks',
      title: 'Pisahkan Fakta Berita vs Ciri Hoaks!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu Detektif Bubu menyortir 4 ciri pesan berikut ke kotak Berita Kredibel atau kotak Indikasi Hoaks!',
      teacherPrompt:
        'Diskusikan mengapa pencantuman narasumber yang jelas menjadi pembeda utama berita kredibel.',
      mainContent: {
        heading: 'Sortir Berita Kredibel vs Hoaks',
        subheading: 'Seret setiap ciri ke keranjang yang tepat!',
      },
      visualIllustration: 'sd6-bio-argument',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan ciri-ciri berikut ke kategori yang sesuai:',
        zones: [
          { id: 'kredibel', title: 'Berita Kredibel (Tepercaya)', hint: 'Berdasarkan fakta & sumber jelas' },
          { id: 'hoaks', title: 'Indikasi Hoaks / Clickbait', hint: 'Provokatif & tanpa sumber jelas' },
        ],
        items: [
          { id: 'h1', label: 'Mencantumkan nama narasumber resmi dan tanggal kejadian', emoji: '✅', targetZoneId: 'kredibel' },
          { id: 'h2', label: 'Judul berhuruf kapital semua dengan perintah "VIRALKAN!"', emoji: '🚨', targetZoneId: 'hoaks' },
          { id: 'h3', label: 'Bisa diverifikasi di situs instansi resmi terkait', emoji: '🔎', targetZoneId: 'kredibel' },
          { id: 'h4', label: 'Hanya menyebut "katanya dari grup sebelah" tanpa bukti', emoji: '❓', targetZoneId: 'hoaks' },
        ],
        feedbackCorrect: 'Mantap, Detektif Anti-Hoaks! Kamu bisa mengenali tanda berita terpercaya dan jebakan hoaks dengan cepat.',
        feedbackIncorrect: 'Cek lagi ya: berita kredibel selalu punya narasumber dan bisa diverifikasi, sedangkan hoaks biasanya anonim dan provokatif.',
        hint: 'Perhatikan ada tidaknya sumber resmi yang bisa dicek ulang!',
      },
    },
    {
      id: 'ber-s9',
      order: 9,
      type: 'content',
      chapterTitle: 'Babak 2: Piramida Terbalik & Detektif Anti-Hoaks',
      title: 'Kaidah Kebahasaan Teks Berita',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Satu lagi rahasia jurnalis: bahasa berita itu baku, lugas, dan sering memakai kalimat langsung untuk mengutip ucapan narasumber!',
      teacherPrompt:
        'Tunjukkan contoh kata kerja pewarta (mengatakan, menjelaskan, mengungkapkan) dalam kutipan berita.',
      keyTakeaway:
        'Kebahasaan teks berita: bahasa baku, kalimat tunggal/lugas, konjungsi kronologis (kemudian, sejak), konjungsi "bahwa", dan kata kerja pewarta.',
      mainContent: {
        heading: 'Ciri Kebahasaan Teks Berita',
        bulletPoints: [
          '📘 Bahasa Baku: Sesuai KBBI dan EYD agar dipahami seluruh pembaca di Indonesia.',
          '🗣️ Kalimat Langsung & Kata Kerja Pewarta: "Kami bangga atas prestasi ini," ungkap Kepala Sekolah.',
          '🔗 Konjungsi "bahwa" (pengubah kalimat langsung menjadi tak langsung): Kepala Sekolah mengatakan bahwa pihaknya bangga.',
          '⏳ Keterangan Waktu & Tempat: pada Senin (12/2), di Lapangan Merdeka.',
        ],
      },
      visualIllustration: 'punctuation-badges',
    },

    // ==================== BABAK 3 (Halaman 10–13) ====================
    {
      id: 'ber-s10',
      order: 10,
      type: 'story',
      chapterTitle: 'Babak 3: Mengenal Surat Pribadi vs Surat Resmi',
      title: 'Dua Amplop di Meja Bubu',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Hari ini Bubu menerima dua surat sekaligus! Pertama, surat tulisan tangan dari sahabat pena di Bali yang menyapa "Halo Bubu yang baik!". Kedua, surat berkop resmi dari OSIS SMP Nusantara tentang undangan lomba mading. Beda banget, kan?',
      teacherPrompt:
        'Tanyakan kepada siswa: kapan mereka terakhir mengirim pesan/surat ke keluarga dan kapan mereka menerima surat edaran dari sekolah?',
      keyTakeaway:
        'Surat Pribadi bersifat personal dan bahasanya akrab/santun; Surat Resmi (Dinas) dikeluarkan lembaga/instansi dengan format dan bahasa baku.',
      mainContent: {
        heading: 'Dua Dunia Surat-Menyurat',
        bulletPoints: [
          '💌 Surat Pribadi: Dari individu kepada keluarga, sahabat, atau guru untuk keperluan pribadi (menanyakan kabar, ucapan terima kasih).',
          '🏛️ Surat Resmi (Dinas): Dari instansi/organisasi (sekolah, OSIS, kantor desa) untuk keperluan resmi (undangan rapat, permohonan izin).',
        ],
      },
      visualIllustration: 'sd5-email-speech',
    },
    {
      id: 'ber-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Mengenal Surat Pribadi vs Surat Resmi',
      title: 'Anatomi Surat Pribadi vs Surat Resmi',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Perhatikan baik-baik bagian-bagian yang HANYA dimiliki Surat Resmi: Kop Surat, Nomor Surat, Lampiran, dan Perihal! Surat Pribadi tidak memerlukan keempat unsur tersebut.',
      teacherPrompt:
        'Bandingkan kedua struktur di papan tulis agar siswa langsung melihat 4 komponen pembeda surat resmi.',
      keyTakeaway:
        'Ciri khas struktur Surat Resmi: memiliki Kop Surat, Nomor, Lampiran, Perihal, serta stempel/tanda tangan pejabat berwenang.',
      mainContent: {
        heading: 'Perbandingan Struktur Surat',
        bulletPoints: [
          '💌 Surat Pribadi: Tempat & tanggal → Alamat tujuan → Salam pembuka akrab → Pembuka, Isi, Penutup → Salam penutup & nama pengirim.',
          '🏛️ Surat Resmi: Kop Surat → Tanggal → Nomor, Lampiran, Perihal → Alamat tujuan → Salam pembuka baku ("Dengan hormat,") → Isi baku → Salam penutup, jabatan, tanda tangan & stempel.',
        ],
      },
      visualIllustration: 'sd5-email-speech',
    },
    {
      id: 'ber-s12',
      order: 12,
      type: 'activity',
      chapterTitle: 'Babak 3: Mengenal Surat Pribadi vs Surat Resmi',
      title: 'Pilah Unsur Surat Pribadi & Resmi!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu Bubu merapikan potongan surat yang tercecer ini ke amplop Surat Pribadi atau amplop Surat Resmi!',
      teacherPrompt:
        'Minta siswa memperhatikan ragam bahasa (santai vs baku) dan keberadaan kop/nomor surat.',
      mainContent: {
        heading: 'Aktivitas Klasifikasi Unsur Surat',
        subheading: 'Seret setiap bagian ke jenis surat yang tepat!',
      },
      visualIllustration: 'sd5-email-speech',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan setiap potongan berikut ke jenis suratnya:',
        zones: [
          { id: 'pribadi', title: 'Surat Pribadi', hint: 'Akrab, personal, tanpa kop surat' },
          { id: 'resmi', title: 'Surat Resmi (Dinas)', hint: 'Baku, berlembaga, ada kop & nomor' },
        ],
        items: [
          { id: 's1', label: 'Kop Surat & Nomor: 012/OSIS-SMPN1/II/2026', emoji: '🏛️', targetZoneId: 'resmi' },
          { id: 's2', label: '"Halo Rina sahabatku, apa kabar kamu di Makassar?"', emoji: '💌', targetZoneId: 'pribadi' },
          { id: 's3', label: '"Dengan hormat, kami mengundang Bapak/Ibu menghadiri rapat..."', emoji: '📋', targetZoneId: 'resmi' },
          { id: 's4', label: '"Salam kangen dari sahabatmu, Dinda."', emoji: '🤗', targetZoneId: 'pribadi' },
        ],
        feedbackCorrect: 'Luar biasa! Kamu sangat paham perbedaan struktur dan bahasa surat pribadi vs surat resmi.',
        feedbackIncorrect: 'Periksa kembali: kop surat, nomor, dan sapaan "Dengan hormat" milik Surat Resmi; sapaan akrab milik Surat Pribadi.',
        hint: 'Cari mana yang bernada akrab/santai dan mana yang formal/baku!',
      },
    },
    {
      id: 'ber-s13',
      order: 13,
      type: 'question',
      chapterTitle: 'Babak 3: Mengenal Surat Pribadi vs Surat Resmi',
      title: 'Lengkapi Salam Pembuka Surat Resmi!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'OSIS SMP Nusantara sedang mengetik surat resmi permohonan izin penggunaan aula kepada Kepala Sekolah. Bantu lengkapi salam pembuka baku berikut!',
      teacherPrompt:
        'Ingatkan siswa bahwa kata setelah "Dengan" pada salam pembuka resmi diawali huruf kecil ("Dengan hormat,") dan diakhiri tanda koma.',
      mainContent: {
        heading: 'Latihan Salam Pembuka Baku',
        subheading: 'Lengkapi frasa salam pembuka standar untuk surat resmi!',
      },
      visualIllustration: 'punctuation-badges',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Dengan ',
        sentenceAfter: ', melalui surat ini kami mengajukan permohonan izin peminjaman aula sekolah.',
        acceptedAnswers: ['hormat'],
        wordBank: ['hormat', 'kangen', 'santai', 'gembira'],
        placeholder: 'ketik kata baku...',
        feedbackCorrect: 'Tepat sekali! "Dengan hormat," adalah salam pembuka baku yang paling umum digunakan pada surat resmi (dinas).',
        feedbackIncorrect: 'Untuk surat resmi kepada Kepala Sekolah, gunakan salam pembuka formal: "Dengan hormat,".',
        hint: 'Salam pembuka surat resmi yang paling standar: "Dengan ..., "',
      },
    },

    // ==================== BABAK 4 (Halaman 14–18) ====================
    {
      id: 'ber-s14',
      order: 14,
      type: 'case-study',
      chapterTitle: 'Babak 4: Bahasa Baku Surat & Tantangan Redaksi',
      title: 'Klinik Ejaan Surat Resmi (EYD V)',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Banyak orang dewasa pun masih keliru saat menulis alamat tujuan dan penutup surat resmi, lho! Yuk pelajari 3 kesalahan paling klasik biar suratmu 100% bebas salah.',
      teacherPrompt:
        'Tulis contoh salah "Kepada Yth. Bapak Kepala Sekolah" lalu coret "Kepada" di papan tulis untuk menjelaskan prinsip kehematan kalimat.',
      keyTakeaway:
        'Hindari pemborosan pada surat resmi: cukup tulis "Yth." (tanpa "Kepada"), hindari "Di tempat" jika alamat jelas, dan gunakan "Atas perhatian Bapak/Ibu" (bukan "perhatiannya").',
      mainContent: {
        heading: '3 Koreksi Penting Surat Resmi',
        bulletPoints: [
          '❌ "Kepada Yth. Bapak Kepala Sekolah" → ✅ "Yth. Kepala SMP Nusantara" (hemat, tidak dobel "Kepada" dan tidak dobel "Bapak" sebelum jabatan).',
          '❌ "Bandung, 14 Pebruari 2026" → ✅ "Bandung, 14 Februari 2026" (nama bulan baku: Februari, November).',
          '❌ "Atas perhatiannya, kami ucapkan banyak terima kasih." → ✅ "Atas perhatian Bapak/Ibu, kami mengucapkan terima kasih."',
        ],
      },
      visualIllustration: 'punctuation-badges',
    },
    {
      id: 'ber-s15',
      order: 15,
      type: 'question',
      chapterTitle: 'Babak 4: Bahasa Baku Surat & Tantangan Redaksi',
      title: 'Pilih Penutup Surat Resmi yang Efektif!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Sekretaris OSIS meminta bantuanmu memeriksa kalimat penutup surat undangan rapat. Manakah kalimat penutup surat resmi yang paling baku dan santun?',
      teacherPrompt:
        'Jelaskan mengapa kata ganti "-nya" pada "atas perhatiannya" kurang tepat jika ditujukan langsung kepada penerima surat.',
      mainContent: {
        heading: 'Kuis Kalimat Efektif Surat Resmi',
        subheading: 'Pilih penutup surat yang sesuai kaidah EYD V!',
      },
      visualIllustration: 'sd5-email-speech',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Manakah kalimat penutup surat resmi yang paling tepat dan baku?',
        options: [
          { id: 'a', label: 'Atas perhatian dan kehadiran Bapak/Ibu, kami mengucapkan terima kasih.', emoji: '✅' },
          { id: 'b', label: 'Atas perhatiannya, kami haturkan beribu-ribu terima kasih banyak.', emoji: '❌' },
          { id: 'c', label: 'Makasih banget ya atas kedatangannya besok pagi.', emoji: '💬' },
          { id: 'd', label: 'Atas kehadiran saudara-saudara semuanya, kami bilang terima kasih.', emoji: '⚠️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Sempurna! Pilihan A menggunakan sapaan langsung "Bapak/Ibu", kata kerja baku "mengucapkan", dan tidak berlebihan.',
        feedbackIncorrect: 'Hindari akhiran "-nya" (perhatiannya), bentuk berlebihan (beribu-ribu terima kasih banyak), atau bahasa santai (makasih banget).',
        hint: 'Cari kalimat yang menyapa langsung "Bapak/Ibu" dan memakai kata baku "mengucapkan".',
      },
    },
    {
      id: 'ber-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Bahasa Baku Surat & Tantangan Redaksi',
      title: 'Tantangan Bonus HOTS: Analisis Berita & Surat!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Ini dia Tantangan Bonus HOTS! OSIS ingin menyebarkan informasi lomba kebersihan ke seluruh sekolah sekaligus mengirim undangan resmi ke juri dari Dinas Lingkungan Hidup. Bagaimana strategi komunikasi yang paling tepat?',
      teacherPrompt:
        'Ajak siswa menggabungkan pemahaman mereka tentang fungsi teks berita, anti-hoaks, dan surat resmi dalam satu skenario nyata.',
      mainContent: {
        heading: 'Tantangan Bonus HOTS ⭐',
        subheading: 'Pecahkan kasus komunikasi sekolah dengan tepat!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Agar seluruh siswa tahu jadwal lomba dengan akurat DAN juri dari Dinas Lingkungan Hidup hadir secara formal, langkah paling tepat yang harus dilakukan OSIS adalah...',
        options: [
          {
            id: 'a',
            label: 'Membuat berita mading/web sekolah bermuatan lengkap ADIKSIMBA untuk siswa, serta mengirim Surat Resmi berkop OSIS dan bernomor surat kepada Dinas.',
            emoji: '🏆',
          },
          {
            id: 'b',
            label: 'Mengirim pesan berantai berhuruf kapital semua ke grup chat dan mengirim surat pribadi santai ke Dinas.',
            emoji: '🚫',
          },
          {
            id: 'c',
            label: 'Menulis cerita fantasi tentang lomba kebersihan agar juri dari Dinas tertarik datang.',
            emoji: '🪄',
          },
          {
            id: 'd',
            label: 'Cukup menempel judul "LOMBA HEBOH!!!" di dinding tanpa mencantumkan tanggal dan tempat.',
            emoji: '❓',
          },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat 100%! Berita lengkap ADIKSIMBA mencegah kesalahpahaman siswa, dan Surat Resmi menunjukkan profesionalitas kepada instansi luar.',
        feedbackIncorrect: 'Pikirkan fungsi tiap jenis teks: informasi publik yang lengkap butuh ADIKSIMBA, sedangkan undangan ke instansi resmi wajib memakai Surat Resmi.',
        hint: 'Gabungkan unsur berita ADIKSIMBA + format Surat Resmi!',
      },
    },
    {
      id: 'ber-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Bahasa Baku Surat & Tantangan Redaksi',
      title: 'Rangkuman Redaksi & Korespondensi',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Keren banget! Kamu kini punya dua bekal penting untuk kehidupan sehari-hari: kritis membaca berita dan cakap menulis surat pribadi maupun resmi.',
      teacherPrompt:
        'Ajak siswa mengulang singkatan ADIKSIMBA dan 4 unsur wajib yang hanya ada di Surat Resmi.',
      keyTakeaway:
        'Teks Berita (ADIKSIMBA + Piramida Terbalik + Cek Fakta) & Surat (Pribadi akrab vs Resmi baku berkop & bernomor).',
      mainContent: {
        heading: 'Peta Ingatan Berita & Surat',
        bulletPoints: [
          '📰 Unsur Berita: ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana).',
          '🔺 Struktur Berita: Judul → Teras (Lead) → Tubuh → Ekor (Piramida Terbalik).',
          '🛡️ Anti-Hoaks: Cek sumber resmi, tanggal, judul provokatif, dan lakukan cross-check.',
          '✉️ Surat: Surat Resmi wajib memuat Kop, Nomor, Lampiran, Perihal, dan bahasa baku EYD V.',
        ],
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'ber-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Bahasa Baku Surat & Tantangan Redaksi',
      title: 'Misi Jurnalis & Sekretaris Muda Selesai!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Selamat! Kamu resmi lulus dari Akademi Jurnalis & Korespondensi Bubu! Terus biasakan cek fakta sebelum berbagi info dan menulis surat dengan bahasa yang santun, ya!',
      teacherPrompt:
        'Berikan latihan proyek: siswa menulis 1 berita singkat (1 paragraf teras ADIKSIMBA) tentang kegiatan sekolah atau 1 surat pribadi untuk teman/guru.',
      mainContent: {
        heading: 'Selamat! Kamu Menguasai Teks Berita & Surat! 🎉',
        subheading: '18 Halaman • 4 Babak Tuntas • Bahasa Indonesia Kelas 7',
        body: 'Kamu telah menyelesaikan seluruh misi mulai dari ADIKSIMBA, piramida terbalik, cek fakta anti-hoaks, hingga penyuntingan surat resmi.',
        highlightFact: 'Lencana Terbuka: Jurnalis Muda Anti-Hoaks 🏆',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
