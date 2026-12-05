import type { Lesson } from '../../types/lesson';

export const tataSuryaLesson: Lesson = {
  id: 'ipa-6-tata-surya',
  slug: 'petualangan-mengenal-tata-surya',
  title: 'Petualangan Mengenal Tata Surya',
  subtitle: 'Menjelajahi Matahari dan 8 Planet yang Mengelilinginya bersama Bubu!',
  subject: 'IPA',
  level: 'SD',
  grade: 6,
  semester: 2,
  phase: 'Fase C',
  topics: ['Matahari Pusat Tata Surya', 'Planet Dalam & Luar', 'Orbit & Rotasi'],
  estimatedMinutes: 15,
  coverTheme: 'purple',
  coverIllustration: 'solar-system-overview',
  summary:
    'Ayo naik roket imajinasi bersama Bubu! Di petualangan ini, kita akan mengenal Matahari sebagai pusat tata surya, membedakan planet dalam dan planet luar, serta memecahkan misi seru tentang Bumi dan Saturnus.',
  learningObjectives: [
    'Mengidentifikasi Matahari sebagai pusat Tata Surya dan sumber energi utama.',
    'Menyebutkan urutan 8 planet dalam Tata Surya dari yang terdekat hingga terjauh dari Matahari.',
    'Membedakan ciri-ciri Planet Dalam (batuan) dan Planet Luar (raksasa gas).',
    'Menjelaskan keistimewaan Bumi sebagai planet yang mendukung kehidupan.',
  ],
  tags: ['Tata Surya', 'Planet', 'Luar Angkasa', 'IPA Kelas 6'],
  isFeatured: true,
  scenes: [
    {
      id: 'ts-scene-1',
      order: 1,
      type: 'intro',
      title: 'Misi Luar Angkasa Dimulai!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Halo penjelajah hebat! Aku Bubu. Pakai helm astronotmu ya, hari ini kita akan terbang menjelajahi Tata Surya!',
      teacherPrompt:
        'Ajak siswa menghitung mundur 3-2-1 bersama-sama sebelum klik tombol Lanjut agar suasana kelas langsung hidup!',
      mainContent: {
        heading: 'Selamat Datang di Tata Surya!',
        subheading: 'IPA Kelas 6 • 8 Halaman Petualangan',
        body: 'Di angkasa luas yang gelap dan berkilau, ada satu keluarga raksasa bernama Tata Surya. Di sanalah rumah kita, Planet Bumi, berada!',
        highlightFact:
          'Tahukah kamu? Cahaya Matahari butuh sekitar 8 menit untuk sampai ke mata kita di Bumi!',
      },
      visualIllustration: 'astronaut-kiki',
    },
    {
      id: 'ts-scene-2',
      order: 2,
      type: 'story',
      title: 'Sang Bintang Raksasa: Matahari',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Whoa, hangat sekali di dekat sini! Lihat bola cahaya raksasa di tengah itu—itulah Matahari, pemimpin keluarga Tata Surya kita.',
      teacherPrompt:
        'Tanyakan ke siswa: "Apa yang akan terjadi di Bumi kalau tidak ada sinar Matahari?" Dengarkan 2–3 jawaban siswa.',
      mainContent: {
        heading: 'Matahari, Pusat Tata Surya',
        body: 'Matahari bukan planet, melainkan sebuah bintang! Karena ukurannya sangat besar, gaya gravitasi Matahari menarik semua planet agar tetap berputar mengelilinginya pada jalur yang disebut orbit.',
        bulletPoints: [
          'Menghasilkan cahaya dan panas sendiri dari reaksi gas panas.',
          'Menjadi sumber energi utama bagi tumbuhan, hewan, dan manusia di Bumi.',
          'Massanya mencapai 99,8% dari seluruh massa Tata Surya!',
        ],
      },
      visualIllustration: 'sun-core',
    },
    {
      id: 'ts-scene-3',
      order: 3,
      type: 'content',
      title: 'Keluarga Planet Dalam',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Yuk kenalan dengan 4 planet yang paling dekat dengan Matahari! Mereka semua punya permukaan padat dari batuan, lho.',
      teacherPrompt:
        'Minta siswa menyebutkan keempat nama planet dalam secara berurutan dengan suara lantang: Merkurius, Venus, Bumi, Mars!',
      mainContent: {
        heading: '4 Planet Dalam (Planet Batuan)',
        body: 'Planet dalam berukuran lebih kecil, berbatu, dan letaknya dekat dengan Matahari. Urutannya dari yang paling dekat:',
        bulletPoints: [
          'Merkurius — Planet terkecil dan terdekat dari Matahari.',
          'Venus — Planet terpanas yang dijuluki Bintang Fajar.',
          'Bumi — Planet biru tempat tinggal kita dengan air cair dan oksigen.',
          'Mars — Planet Merah karena tanahnya kaya zat besi berkarat.',
        ],
        highlightFact: 'Bumi adalah satu-satunya planet yang diketahui memiliki kehidupan!',
      },
      visualIllustration: 'inner-planets',
    },
    {
      id: 'ts-scene-4',
      order: 4,
      type: 'explanation',
      title: 'Para Raksasa di Planet Luar',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Sekarang roket kita meluncur lebih jauh melewati sabuk asteroid! Lihat, planet-planet di sini ukurannya super raksasa!',
      teacherPrompt:
        'Bandingkan ukuran Bumi dan Jupiter menggunakan analogi: jika Bumi sebesar kelereng, Jupiter sebesar bola basket!',
      mainContent: {
        heading: '4 Planet Luar (Raksasa Gas & Es)',
        body: 'Di balik sabuk asteroid terdapat empat planet berukuran sangat besar yang tersusun dari gas dan es:',
        bulletPoints: [
          'Jupiter — Planet terbesar di Tata Surya dengan badai Bintik Merah Raksasa.',
          'Saturnus — Terkenal dengan cincin megah dari es dan debu.',
          'Uranus — Planet biru muda yang berputar miring seperti roda menggelinding.',
          'Neptunus — Planet terjauh berwarna biru tua dengan angin super kencang.',
        ],
      },
      visualIllustration: 'outer-planets',
    },
    {
      id: 'ts-scene-5',
      order: 5,
      type: 'question',
      title: 'Tantangan Bubu #1: Tebak Planet!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Hmm, sebelum lanjut ke cincin Saturnus, yuk uji ingatanmu! Planet manakah yang dijuluki Planet Merah?',
      teacherPrompt:
        'Minta siswa mengangkat tangan atau memilih jawaban A, B, C, atau D bersama-sama sebelum guru mengklik pilihan di layar!',
      mainContent: {
        heading: 'Kuis Cepat Tata Surya',
        subheading: 'Pilih satu jawaban yang paling tepat!',
      },
      visualIllustration: 'solar-system-overview',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Planet manakah yang dikenal sebagai "Planet Merah" dan berada tepat setelah Bumi?',
        options: [
          { id: 'a', label: 'Merkurius', emoji: '🪨' },
          { id: 'b', label: 'Mars', emoji: '🔴' },
          { id: 'c', label: 'Jupiter', emoji: '🟠' },
          { id: 'd', label: 'Neptunus', emoji: '🔵' },
        ],
        correctOptionId: 'b',
        feedbackCorrect:
          'Hebat! Mars dijuluki Planet Merah karena permukaannya dipenuhi debu oksida besi (karat).',
        feedbackIncorrect:
          'Belum tepat nih! Coba ingat lagi planet batuan ke-4 dari Matahari yang berwarna kemerahan.',
        hint: 'Planet ini berada tepat setelah Bumi dan warnanya mirip karat besi merah!',
      },
    },
    {
      id: 'ts-scene-6',
      order: 6,
      type: 'activity',
      title: 'Misi Sortir Planet!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Oh tidak, peta roket Bubu tercampur! Bantu aku mengelompokkan planet-planet ini ke Planet Dalam atau Planet Luar ya!',
      teacherPrompt:
        'Panggil 1–2 siswa ke depan kelas (atau minta kelas berseru bersama) untuk menempatkan tiap planet ke kotak yang benar.',
      mainContent: {
        heading: 'Kelompokkan Planet Sesuai Tempatnya',
        subheading: 'Klik atau seret setiap planet ke kelompok yang tepat!',
      },
      visualIllustration: 'saturn-rings',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 4 planet berikut ke kelompok Planet Dalam atau Planet Luar:',
        zones: [
          { id: 'inner', title: 'Planet Dalam (Batuan)', hint: 'Dekat dengan Matahari' },
          { id: 'outer', title: 'Planet Luar (Gas Raksasa)', hint: 'Jauh dari Matahari' },
        ],
        items: [
          { id: 'venus', label: 'Venus', emoji: '🌕', targetZoneId: 'inner' },
          { id: 'jupiter', label: 'Jupiter', emoji: '🟠', targetZoneId: 'outer' },
          { id: 'bumi', label: 'Bumi', emoji: '🌍', targetZoneId: 'inner' },
          { id: 'saturnus', label: 'Saturnus', emoji: '🪐', targetZoneId: 'outer' },
        ],
        feedbackCorrect:
          'Luar biasa! Peta roket Bubu kembali rapi. Kamu sudah bisa membedakan Planet Dalam dan Planet Luar!',
        feedbackIncorrect:
          'Ada yang masih tertukar nih! Ingat: Venus & Bumi dekat Matahari, sedangkan Jupiter & Saturnus adalah raksasa gas di luar.',
        hint: 'Planet yang berukuran raksasa dan tersusun dari gas adalah Jupiter dan Saturnus.',
      },
    },
    {
      id: 'ts-scene-7',
      order: 7,
      type: 'recap',
      title: 'Cek Fakta Sebelum Pulang ke Bumi',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Hampir sampai kembali ke Bumi! Satu pertanyaan lagi ya—lengkapi kalimat rahasia berikut untuk membuka gerbang pendaratan!',
      teacherPrompt:
        'Bacakan kalimat rumpang dengan keras, lalu biarkan seluruh kelas menjawab serempak!',
      mainContent: {
        heading: 'Lengkapi Fakta Tata Surya',
        subheading: 'Ketik atau pilih kata yang tepat untuk melengkapi kalimat!',
      },
      visualIllustration: 'earth-orbit',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Lintasan melingkar tempat planet-planet berputar mengelilingi Matahari disebut ',
        sentenceAfter: '.',
        acceptedAnswers: ['orbit'],
        wordBank: ['orbit', 'komet', 'meteor', 'asteroid'],
        placeholder: 'Ketik jawabanmu...',
        feedbackCorrect:
          'Tepat sekali! Orbit adalah jalur tetap tempat planet beredar mengelilingi Matahari tanpa saling bertabrakan.',
        feedbackIncorrect:
          'Yuk coba lagi! Petunjuknya: kata ini terdiri dari 5 huruf dan dimulai dengan huruf "O".',
        hint: 'Kata ini berawal huruf "O" dan artinya jalur lintasan planet mengelilingi Matahari.',
        isBonus: true,
      },
    },
    {
      id: 'ts-scene-8',
      order: 8,
      type: 'completion',
      title: 'Misi Selesai! Kamu Astronot Hebat!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay!! Roket kita mendarat dengan selamat di Bumi! Kamu baru saja menuntaskan Petualangan Mengenal Tata Surya!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas! Tanyakan satu hal baru paling seru yang mereka ingat hari ini.',
      mainContent: {
        heading: 'Selamat! Petualangan Tuntas!',
        subheading: 'Ringkasan Ilmu yang Kamu Bawa Pulang:',
        bulletPoints: [
          'Matahari adalah bintang pusat Tata Surya yang memberi cahaya dan panas.',
          'Urutan 8 planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.',
          'Planet Dalam tersusun dari batuan; Planet Luar adalah raksasa gas dan es.',
          'Semua planet mengelilingi Matahari pada jalurnya masing-masing (orbit).',
        ],
        highlightFact: 'Lencana "Penjelajah Tata Surya" resmi kamu dapatkan!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
