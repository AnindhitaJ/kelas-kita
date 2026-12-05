import type { Lesson } from '../../../types/lesson';

export const smp7IpsS1InteraksiLesson: Lesson = {
  id: 'smp7-ips-s1-interaksi',
  slug: 'smp7-ips-s1-interaksi',
  title: 'Interaksi Sosial & Lembaga Sosial',
  subtitle: 'Dari syarat kontak & komunikasi, proses asosiatif vs disosiatif, hingga 5 lembaga sosial pengatur masyarakat!',
  subject: 'IPS',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Kontak & Komunikasi Sosial', 'Kerja Sama & Konflik', 'Lembaga Keluarga & Pendidikan'],
  estimatedMinutes: 35,
  coverTheme: 'mint',
  coverIllustration: 'indonesia-map',
  summary:
    'Mengapa manusia disebut makhluk sosial yang tak bisa hidup sendiri? Ayo jelajahi dinamika interaksi sosial bersama Bubu—mulai dari syarat kontak & komunikasi, bentuk kerja sama, akomodasi, persaingan, konflik, hingga peran 5 lembaga sosial yang menjaga harmoni masyarakat!',
  learningObjectives: [
    'Menjelaskan pengertian interaksi sosial beserta dua syarat mutlaknya: kontak sosial dan komunikasi.',
    'Membedakan bentuk interaksi sosial asosiatif (kerja sama, akomodasi, asimilasi, akulturasi) dan disosiatif (persaingan, kontravensi, konflik).',
    'Mengidentifikasi faktor pendorong interaksi sosial seperti imitasi, sugesti, identifikasi, simpati, dan empati.',
    'Menganalisis peran dan fungsi berbagai lembaga sosial (keluarga, pendidikan, ekonomi, agama, politik) dalam kehidupan masyarakat.',
  ],
  tags: ['Interaksi Sosial', 'Asosiatif Disosiatif', 'Lembaga Sosial', 'IPS SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'int-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Hakikat & Syarat Interaksi Sosial',
      title: 'Mengapa Kita Tak Bisa Hidup Sendiri?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Halo sobat sosial Kelas 7! Coba hitung, berapa banyak orang yang sudah berinteraksi denganmu sejak bangun tidur pagi ini? Manusia adalah zoon politicon (makhluk sosial)! Yuk bedah ilmu interaksi sosial bersama Bubu!',
      teacherPrompt:
        'Ajak siswa menyebutkan 3 bentuk interaksi yang sudah mereka lakukan hari ini (tersenyum, mengobrol, mengirim pesan chat).',
      mainContent: {
        heading: 'Interaksi Sosial & Lembaga Sosial',
        subheading: 'IPS SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Interaksi sosial adalah kunci dari semua kehidupan sosial—tanpanya, tidak akan ada kerja sama, budaya, maupun masyarakat.',
        highlightFact: 'Selesaikan 4 Babak eksplorasi dinamika masyarakat untuk menjadi Duta Harmoni Sosial!',
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'int-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Hakikat & Syarat Interaksi Sosial',
      title: 'Dua Syarat Wajib: Kontak Sosial & Komunikasi',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Kalau Bubu melambaikan tangan ke teman di seberang jalan, tapi temannya sedang menunduk dan tidak melihat sama sekali, apakah itu sudah disebut interaksi sosial? Ternyata BELUM! Harus ada hubungan timbal balik!',
      teacherPrompt:
        'Tekankan perbedaan kontak sosial primer (tatap muka langsung) dan kontak sosial sekunder (melalui perantara seperti telepon/chat).',
      keyTakeaway: 'Interaksi sosial hanya terjadi jika memenuhi 2 syarat: Kontak Sosial (primer/sekunder) dan Komunikasi (pesan dipahami & dibalas).',
      mainContent: {
        heading: '2 Syarat Terjadinya Interaksi Sosial',
        bulletPoints: [
          '1. Kontak Sosial: hubungan awal antar-pihak, bisa Primer (berjabat tangan, bertatap muka) atau Sekunder (lewat chat, telepon, surat).',
          '2. Komunikasi: proses penyampaian pesan dari komunikator ke komunikan yang dipahami dan menimbulkan respons timbal balik.',
          'Jika satu pihak bicara namun pihak lain tidak merespons/tidak tahu, interaksi sosial belum terjadi!',
        ],
      },
      visualIllustration: 'sma-sosiologi-interaksi',
    },
    {
      id: 'int-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Hakikat & Syarat Interaksi Sosial',
      title: '5 Faktor Pendorong Interaksi Sosial',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Kenapa kita kadang meniru gaya belajar kakak kelas, atau langsung tergerak membantu korban banjir? Ada 5 faktor psikologis keren yang mendorong interaksi sosial kita!',
      teacherPrompt:
        'Bedakan secara tajam antara Simpati (merasa tertarik/kasihan) dan Empati (merasakan mendalam hingga tergerak melakukan tindakan nyata).',
      keyTakeaway: '5 faktor pendorong interaksi: Imitasi (meniru), Sugesti (terpengaruh), Identifikasi (ingin sama persis), Simpati (tertarik/peduli), Empati (peduli + aksi nyata).',
      mainContent: {
        heading: 'Mengenal 5 Faktor Pendorong Interaksi',
        bulletPoints: [
          'Imitasi: meniru perilaku/gaya orang lain secara sebagian (contoh: meniru gaya rambut idola).',
          'Identifikasi: keinginan menjadi identik/sama persis secara mendalam dengan tokoh panutan.',
          'Sugesti: menerima pengaruh/pandangan orang lain tanpa berpikir panjang (contoh: percaya nasihat dokter).',
          'Simpati: perasaan tertarik atau ikut merasakan keadaan orang lain.',
          'Empati: simpati mendalam yang diwujudkan dalam tindakan nyata menolong.',
        ],
      },
      visualIllustration: 'sma-sosiologi-interaksi',
    },
    {
      id: 'int-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Hakikat & Syarat Interaksi Sosial',
      title: 'Identifikasi Faktor Pendorong Interaksi!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Uji ketajamanmu di Babak 1! Ketika melihat berita gempa bumi di daerah lain, Rina tidak hanya merasa sedih, tetapi langsung menggalang donasi buku dan selimut bersama OSIS. Faktor apakah yang mendorong Rina?',
      teacherPrompt:
        'Soroti kata kunci "tindakan nyata menggalang donasi" sebagai pembeda empati dari simpati.',
      mainContent: {
        heading: 'Kuis Faktor Interaksi Sosial',
        subheading: 'Pilih faktor yang paling tepat!',
      },
      visualIllustration: 'sma-sosiologi-interaksi',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Rina merasa sangat iba melihat korban gempa lalu langsung menggalang donasi bersama teman-temannya. Sikap Rina merupakan contoh...',
        options: [
          { id: 'a', label: 'Empati', emoji: '🤝' },
          { id: 'b', label: 'Imitasi', emoji: '🪞' },
          { id: 'c', label: 'Sugesti', emoji: '💭' },
          { id: 'd', label: 'Kontravensi', emoji: '⚡' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat sekali! Rasa peduli yang mendalam hingga diwujudkan dalam aksi nyata menolong disebut Empati.',
        feedbackIncorrect: 'Hampir tepat! Ingat, kepedulian mendalam yang disertai tindakan nyata menolong disebut Empati.',
        hint: 'Dimulai dengan huruf E—lebih mendalam daripada sekadar simpati!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–8) ====================
    {
      id: 'int-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: Interaksi Asosiatif & Disosiatif',
      title: 'Interaksi Asosiatif: Menuju Persatuan!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Interaksi sosial bisa mengarah pada persatuan (Asosiatif) atau perpecahan (Disosiatif). Yuk kenal dulu 4 bentuk keren interaksi Asosiatif yang bikin masyarakat makin rukun dan kaya budaya!',
      teacherPrompt:
        'Berikan contoh akulturasi di Indonesia (Menara Masjid Kudus perpaduan Hindu-Islam) vs asimilasi (meleburnya dua budaya menjadi budaya baru).',
      keyTakeaway: 'Proses Asosiatif mempererat persatuan: Kerja Sama (gotong royong), Akomodasi (penyelesaian konflik), Akulturasi (padu tanpa hilang asli), Asimilasi (melebur jadi baru).',
      mainContent: {
        heading: '4 Bentuk Interaksi Sosial Asosiatif',
        bulletPoints: [
          'Kerja Sama: usaha bersama mencapai tujuan bersama (gotong royong, piket kelas, koalisi).',
          'Akomodasi: upaya meredakan pertentangan agar tercapai keseimbangan (mediasi, arbitrase, kompromi).',
          'Akulturasi: perpaduan dua kebudayaan tanpa menghilangkan ciri khas budaya asli (contoh: Menara Masjid Kudus).',
          'Asimilasi: peleburan dua kebudayaan berbeda menjadi kebudayaan baru yang ciri aslinya perlahan hilang.',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'int-s6',
      order: 6,
      type: 'case-study',
      chapterTitle: 'Babak 2: Interaksi Asosiatif & Disosiatif',
      title: 'Interaksi Disosiatif: Persaingan, Kontravensi, & Konflik',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Bagaimana dengan lomba cerdas cermat antar-kelas? Itu termasuk Persaingan (Kompetisi) yang sehat—bagian dari proses Disosiatif! Tapi kalau sampai saling menyindir diam-diam (Kontravensi) atau bertengkar (Konflik), kita harus segera menyelesaikannya lewat Akomodasi!',
      teacherPrompt:
        'Tegaskan bahwa persaingan (kompetisi) sehat seperti olimpiade atau olahraga justru bisa memacu prestasi selama taat aturan tanpa kekerasan.',
      keyTakeaway: 'Proses Disosiatif meliputi Persaingan (kompetisi sehat tanpa kekerasan), Kontravensi (sikap menentang tersembunyi), dan Konflik (pertentangan terbuka).',
      mainContent: {
        heading: '3 Bentuk Interaksi Sosial Disosiatif',
        bulletPoints: [
          'Persaingan (Kompetisi): berlomba meraih tujuan terbatas secara sportif tanpa kekerasan (contoh: lomba olimpiade sains).',
          'Kontravensi: sikap tidak suka atau menentang secara tersembunyi (contoh: menyebar rumor, menolak secara diam-diam).',
          'Pertentangan (Konflik): perselisihan terbuka akibat perbedaan kepentingan yang disertai upaya menjatuhkan pihak lawan.',
        ],
      },
      visualIllustration: 'sma-sosiologi-konflik',
    },
    {
      id: 'int-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Interaksi Asosiatif & Disosiatif',
      title: 'Pilahkan Proses Asosiatif vs Disosiatif!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu Bubu menyortir empat peristiwa di sekolah dan masyarakat ini ke kelompok Asosiatif atau Disosiatif!',
      teacherPrompt:
        'Diskusikan mengapa lomba antar-kelas masuk disosiatif (persaingan) meskipun positif, dan mediasi masuk asosiatif (akomodasi).',
      mainContent: {
        heading: 'Aktivitas Klasifikasi Bentuk Interaksi',
        subheading: 'Seret setiap peristiwa ke kelompok yang sesuai!',
      },
      visualIllustration: 'sma-sosiologi-interaksi',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan peristiwa berikut ke Interaksi Asosiatif atau Disosiatif:',
        zones: [
          { id: 'aso', title: 'Interaksi Asosiatif', hint: 'Mengarah pada persatuan/harmoni' },
          { id: 'dis', title: 'Interaksi Disosiatif', hint: 'Persaingan/pertentangan' },
        ],
        items: [
          { id: 'a1', label: 'Warga bergotong royong membersihkan selokan desa', emoji: '🧹', targetZoneId: 'aso' },
          { id: 'a2', label: 'Guru BK menjadi mediator mendamaikan dua siswa', emoji: '🕊️', targetZoneId: 'aso' },
          { id: 'a3', label: 'Tim basket antar-SMP bertanding memperebutkan piala', emoji: '🏀', targetZoneId: 'dis' },
          { id: 'a4', label: 'Menyebar gosip diam-diam karena tidak setuju hasil rapat', emoji: '💬', targetZoneId: 'dis' },
        ],
        feedbackCorrect: 'Keren! Gotong royong & mediasi adalah Asosiatif, sedangkan pertandingan & gosip (kontravensi) adalah Disosiatif.',
        feedbackIncorrect: 'Yuk cek lagi! Yang menyatukan/mendamaikan = Asosiatif; yang berupa persaingan atau penentangan = Disosiatif.',
        hint: 'Mediasi = akomodasi (asosiatif); pertandingan = kompetisi (disosiatif).',
      },
    },
    {
      id: 'int-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Interaksi Asosiatif & Disosiatif',
      title: 'Lengkapi Istilah Perpaduan Budaya Nusantara!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Masjid Menara Kudus memadukan arsitektur candi Hindu-Jawa dengan fungsi masjid Islam tanpa menghilangkan ciri khas budaya aslinya. Proses apakah itu?',
      teacherPrompt:
        'Ingatkan perbedaan kunci: Akulturasi = ciri asli tetap ada; Asimilasi = ciri asli melebur hilang.',
      mainContent: {
        heading: 'Lengkapi Konsep Interaksi Asosiatif',
        subheading: 'Pilih istilah yang tepat untuk perpaduan budaya tersebut!',
      },
      visualIllustration: 'indonesia-map',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Perpaduan dua kebudayaan berbeda yang menghasilkan bentuk budaya baru tanpa menghilangkan ciri khas budaya aslinya disebut',
        sentenceAfter: 'budaya.',
        acceptedAnswers: ['Akulturasi', 'akulturasi'],
        wordBank: ['Akulturasi', 'Asimilasi', 'Kontravensi', 'Akomodasi'],
        placeholder: 'Ketik istilah sosiologi...',
        feedbackCorrect: 'Benar! Akulturasi memadukan dua budaya dengan tetap mempertahankan unsur khas budaya aslinya.',
        feedbackIncorrect: 'Hati-hati tertukar dengan Asimilasi! Jika unsur budaya asli masih tampak dan tidak hilang, itu disebut Akulturasi.',
        hint: 'Dimulai dengan huruf Ak- (mengandung kata "kultur").',
      },
    },

    // ==================== BABAK 3 (Halaman 9–12) ====================
    {
      id: 'int-s9',
      order: 9,
      type: 'content',
      chapterTitle: 'Babak 3: Mengenal Lembaga Sosial',
      title: 'Mengapa Masyarakat Butuh Lembaga Sosial?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Bayangkan kalau jalan raya tidak punya aturan lalu lintas dan sekolah tidak punya tata tertib—pasti kacau! Nah, Lembaga Sosial adalah sistem norma dan aturan yang sengaja dibentuk untuk memenuhi kebutuhan pokok manusia secara tertib.',
      teacherPrompt:
        'Jelaskan bahwa lembaga sosial bukan sekadar gedung fisiknya, melainkan sistem norma/aturannya (contoh: lembaga pendidikan mencakup aturan kurikulum, guru, siswa).',
      keyTakeaway: 'Lembaga sosial adalah himpunan norma yang mengatur perilaku masyarakat untuk memenuhi kebutuhan hidup pokok secara teratur.',
      mainContent: {
        heading: 'Fungsi Utama Lembaga Sosial',
        bulletPoints: [
          'Memberikan pedoman bertingkah laku bagi anggota masyarakat.',
          'Menjaga keutuhan, persatuan, dan keteraturan sosial.',
          'Menjadi alat pengendalian sosial (social control) agar norma tetap dipatuhi.',
          '5 jenis utama: Lembaga Keluarga, Pendidikan, Ekonomi, Agama, dan Politik.',
        ],
      },
      visualIllustration: 'go-to-school',
    },
    {
      id: 'int-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Mengenal Lembaga Sosial',
      title: 'Lembaga Keluarga & Lembaga Pendidikan',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Dua lembaga yang paling dekat dengan pelajar SMP adalah Lembaga Keluarga dan Lembaga Pendidikan! Keduanya punya peran super penting dalam membentuk masa depanmu.',
      teacherPrompt:
        'Ajak siswa membandingkan fungsi proteksi & afeksi (kasih sayang) di keluarga dengan fungsi transfer ilmu & persiapan kerja di sekolah.',
      keyTakeaway: 'Lembaga Keluarga menjalankan fungsi afeksi, proteksi, sosialisasi, & ekonomi; Lembaga Pendidikan mengembangkan bakat, ilmu, dan kemandirian.',
      mainContent: {
        heading: 'Peran Lembaga Keluarga & Pendidikan',
        bulletPoints: [
          'Lembaga Keluarga: fungsi afeksi (kasih sayang), proteksi (perlindungan), sosialisasi (pendidikan karakter awal), reproduksi, dan ekonomi.',
          'Lembaga Pendidikan (formal di sekolah, nonformal di kursus, informal di rumah): mempersiapkan anggota masyarakat mencari nafkah, mengembangkan bakat, dan melestarikan kebudayaan.',
        ],
      },
      visualIllustration: 'sd1-en-colors-family',
    },
    {
      id: 'int-s11',
      order: 11,
      type: 'content',
      chapterTitle: 'Babak 3: Mengenal Lembaga Sosial',
      title: 'Lembaga Ekonomi, Agama, & Politik',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Selain keluarga dan sekolah, masyarakat juga ditopang oleh 3 lembaga besar lainnya: Lembaga Ekonomi untuk pemenuhan kebutuhan barang/jasa, Lembaga Agama untuk pedoman moral spiritual, dan Lembaga Politik untuk menjaga ketertiban hukum negara!',
      teacherPrompt:
        'Minta siswa menyebutkan contoh nyata masing-masing: pasar/koperasi (ekonomi), tempat ibadah/nilai moral (agama), DPR/pemerintah/pemilu (politik).',
      keyTakeaway: 'Lembaga Ekonomi mengatur produksi–distribusi–konsumsi; Lembaga Agama memberi pedoman moral/spiritual; Lembaga Politik mengatur kekuasaan & ketertiban hukum.',
      mainContent: {
        heading: '3 Pilar Lembaga Kemasyarakatan Lainnya',
        bulletPoints: [
          'Lembaga Ekonomi: mengatur kegiatan produksi, distribusi, dan konsumsi agar kebutuhan pangan, sandang, papan terpenuhi (pasar, koperasi, bank).',
          'Lembaga Agama: memberikan pedoman hidup spiritual, moral, dan ketenangan batin bagi umatnya.',
          'Lembaga Politik: memelihara ketertiban, membuat undang-undang, dan melindungi keamanan negara (pemerintah, DPR, pengadilan).',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'int-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Mengenal Lembaga Sosial',
      title: 'Cek Fakta Lembaga Sosial!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Ayo uji pemahamanmu tentang fungsi lembaga sosial! Tentukan apakah pernyataan berikut Benar atau Salah.',
      teacherPrompt:
        'Ingatkan siswa bahwa pendidikan terbagi 3 jalur: formal (sekolah), nonformal (kursus/bimbel), dan informal (keluarga).',
      mainContent: {
        heading: 'Benar atau Salah: Lembaga Sosial',
        subheading: 'Analisis peran lembaga pendidikan!',
      },
      visualIllustration: 'go-to-school',
      interaction: {
        type: 'true-false',
        statement: 'Lembaga pendidikan hanya berlangsung di gedung sekolah (formal) dan tidak mencakup pendidikan di lingkungan keluarga maupun lembaga kursus.',
        correctAnswer: false,
        feedbackCorrect: 'Jeli sekali! Pernyataan itu SALAH karena pendidikan mencakup jalur formal (sekolah), nonformal (kursus/sanggar), dan informal (keluarga).',
        feedbackIncorrect: 'Hati-hati! Lembaga pendidikan tidak hanya di sekolah, tetapi juga meliputi pendidikan informal di keluarga dan nonformal di kursus.',
        hint: 'Apakah belajar menjahit di kursus atau belajar sopan santun di rumah bukan pendidikan?',
      },
    },

    // ==================== BABAK 4 (Halaman 13–18) ====================
    {
      id: 'int-s13',
      order: 13,
      type: 'case-study',
      chapterTitle: 'Babak 4: Harmoni Lembaga & Tantangan HOTS',
      title: 'Ketika Semua Lembaga Bekerja Sama!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Coba lihat kasus nyata ini: Saat terjadi bencana banjir di suatu kota, Lembaga Keluarga melindungi anak-anaknya, Lembaga Politik (pemerintah) mengevakuasi warga, Lembaga Ekonomi menyalurkan logistik, Lembaga Agama menenangkan warga, dan Lembaga Pendidikan membuka posko relawan!',
      teacherPrompt:
        'Tekankan bahwa kelima lembaga sosial saling berkaitan (saling melengkapi) dan tidak bekerja terpisah sendiri-sendiri.',
      keyTakeaway: 'Kelima lembaga sosial saling terkait dan bekerja sama menjaga keseimbangan serta kesejahteraan masyarakat.',
      mainContent: {
        heading: 'Sinergi 5 Lembaga Sosial dalam Masyarakat',
        bulletPoints: [
          'Keluarga memberi rasa aman dan perhatian pertama bagi anggotanya.',
          'Politik/Pemerintah mengatur ketertiban, evakuasi, dan kebijakan darurat.',
          'Ekonomi memastikan pasokan bahan makanan dan distribusi bantuan lancar.',
          'Agama dan Pendidikan memperkuat solidaritas moral serta gerakan relawan.',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'int-s14',
      order: 14,
      type: 'explanation',
      chapterTitle: 'Babak 4: Harmoni Lembaga & Tantangan HOTS',
      title: 'Menyelesaikan Konflik Secara Damai (Akomodasi)',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Dalam pergaulan di SMP, beda pendapat itu wajar banget! Yang paling penting adalah bagaimana kita menyelesaikannya dengan cara Akomodasi yang dewasa seperti kompromi dan mediasi.',
      teacherPrompt:
        'Bedakan Mediasi (pihak ketiga hanya penasihat netral, tidak memutus) vs Arbitrase (pihak ketiga berwenang memberi keputusan mengikat).',
      keyTakeaway: 'Bentuk akomodasi damai: Kompromi (saling mengurangi tuntutan), Mediasi (dibantu penengah netral), dan Arbitrase (keputusan pihak ketiga yang berwenang).',
      mainContent: {
        heading: '3 Jurus Damai Menyelesaikan Konflik',
        bulletPoints: [
          'Kompromi: kedua pihak sama-sama mengalah sebagian agar tercapai kesepakatan bersama.',
          'Mediasi: menghadirkan pihak ketiga yang netral sebagai penengah (pihak ketiga tidak memaksa keputusan).',
          'Arbitrase: menghadirkan pihak ketiga yang memiliki wewenang mengambil keputusan yang wajib ditaati kedua pihak.',
        ],
      },
      visualIllustration: 'sma-sosiologi-konflik',
    },
    {
      id: 'int-s15',
      order: 15,
      type: 'activity',
      chapterTitle: 'Babak 4: Harmoni Lembaga & Tantangan HOTS',
      title: 'Pasangkan Kasus dengan Lembaga Sosialnya!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Saatnya misi klasifikasi sosiologi! Seret setiap aktivitas masyarakat berikut ke Lembaga Sosial yang paling tepat.',
      teacherPrompt:
        'Ajak siswa menjelaskan fungsi spesifik yang sedang dijalankan pada tiap aktivitas.',
      mainContent: {
        heading: 'Aktivitas Pencocokan Lembaga Sosial',
        subheading: 'Hubungkan aktivitas nyata dengan lembaga sosialnya!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan aktivitas berikut ke Lembaga Sosial yang tepat:',
        zones: [
          { id: 'kel', title: 'Lembaga Keluarga', hint: 'Kasih sayang & perlindungan awal' },
          { id: 'pend', title: 'Lembaga Pendidikan', hint: 'Ilmu pengetahuan & bakat' },
          { id: 'ekon', title: 'Lembaga Ekonomi', hint: 'Produksi & jual beli' },
          { id: 'pol', title: 'Lembaga Politik', hint: 'Hukum & pemerintahan' },
        ],
        items: [
          { id: 'ls1', label: 'Orang tua merawat dan menyayangi anak di rumah', emoji: '👨‍👩‍👧', targetZoneId: 'kel' },
          { id: 'ls2', label: 'Siswa mengikuti ekstrakurikuler robotika di sekolah', emoji: '🏫', targetZoneId: 'pend' },
          { id: 'ls3', label: 'Koperasi petani memasarkan hasil panen ke pasar', emoji: '🏪', targetZoneId: 'ekon' },
          { id: 'ls4', label: 'Pemilihan umum memilih wakil rakyat dan kepala daerah', emoji: '🗳️', targetZoneId: 'pol' },
        ],
        feedbackCorrect: 'Sempurna! Semua peran lembaga sosial sudah kamu kenali dengan sangat tepat!',
        feedbackIncorrect: 'Masih ada yang tertukar nih. Cek lagi: orang tua = keluarga, sekolah = pendidikan, koperasi = ekonomi, pemilu = politik.',
        hint: 'Lihat kata kunci utama di tiap aktivitas.',
      },
    },
    {
      id: 'int-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Harmoni Lembaga & Tantangan HOTS',
      title: 'Tantangan Bonus HOTS: Analisis Konflik & Akomodasi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Ini dia Tantangan Bonus HOTS dari Bubu! Dua kelompok siswa berselisih soal jadwal pemakaian lapangan futsal. Ketua OSIS datang sebagai penengah netral yang hanya memberi saran tanpa memaksa, hingga akhirnya kedua kelompok sepakat berbagi jadwal. Bentuk akomodasi dan peran lembaga apakah yang tampak?',
      teacherPrompt:
        'Ajak siswa mengidentifikasi kata kunci "penengah netral tanpa memaksa" (= Mediasi) dan "pengembangan karakter/aturan siswa di sekolah" (= Lembaga Pendidikan).',
      mainContent: {
        heading: 'Tantangan HOTS: Studi Kasus Sekolah',
        subheading: 'Analisis bentuk akomodasi dan lembaga sosial yang berperan!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Ketua OSIS menjadi penengah netral tanpa memaksa keputusan hingga dua kelompok siswa berdamai soal jadwal lapangan sekolah. Proses ini merupakan...',
        options: [
          { id: 'a', label: 'Mediasi dalam lingkungan Lembaga Pendidikan', emoji: '🕊️' },
          { id: 'b', label: 'Kontravensi dalam Lembaga Ekonomi', emoji: '💼' },
          { id: 'c', label: 'Asimilasi dalam Lembaga Politik', emoji: '🏛️' },
          { id: 'd', label: 'Persaingan bebas dalam Lembaga Keluarga', emoji: '🏠' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Brilian! Pihak ketiga yang netral dan hanya memberi saran disebut Mediasi, dan peristiwa ini berlangsung dalam peran Lembaga Pendidikan.',
        feedbackIncorrect: 'Perhatikan petunjuknya: pihak ketiga netral tanpa memaksa = Mediasi (bukan kontravensi/asimilasi), dan terjadi di sekolah (Lembaga Pendidikan).',
        hint: 'Penengah netral = Mediasi; OSIS & sekolah = Lembaga Pendidikan.',
      },
    },
    {
      id: 'int-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Harmoni Lembaga & Tantangan HOTS',
      title: 'Rangkuman Pintar Interaksi & Lembaga Sosial',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Hebat! Sebelum meraih lencana Duta Harmoni Sosial, yuk simpan intisari dari 4 babak pembelajaran kita hari ini!',
      teacherPrompt:
        'Minta siswa menyebutkan 1 contoh interaksi asosiatif yang ingin mereka terapkan di kelas minggu ini.',
      keyTakeaway: 'Kontak & komunikasi melahirkan interaksi asosiatif/disosiatif, yang seluruhnya dijaga keteraturannya oleh 5 lembaga sosial.',
      mainContent: {
        heading: 'Intisari Interaksi Sosial & Lembaga Sosial',
        bulletPoints: [
          'Syarat interaksi sosial: Kontak Sosial (primer/sekunder) dan Komunikasi (ada respons timbal balik).',
          'Faktor pendorong interaksi: Imitasi, Identifikasi, Sugesti, Simpati, dan Empati.',
          'Interaksi Asosiatif: Kerja sama, Akomodasi (kompromi, mediasi, arbitrase), Akulturasi, dan Asimilasi.',
          'Interaksi Disosiatif: Persaingan (kompetisi), Kontravensi, dan Konflik.',
          '5 Lembaga Sosial utama: Keluarga, Pendidikan, Ekonomi, Agama, dan Politik yang saling bersinergi menjaga keteraturan masyarakat.',
        ],
      },
      visualIllustration: 'sma-sosiologi-interaksi',
    },
    {
      id: 'int-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Harmoni Lembaga & Tantangan HOTS',
      title: 'Misi Duta Harmoni Sosial Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Hore! Kamu resmi menuntaskan 18 halaman Interaksi Sosial & Lembaga Sosial bersama Bubu! Mari wujudkan empati, kerja sama, dan akomodasi damai di sekolah maupun di rumah setiap hari!',
      teacherPrompt:
        'Apresiasi partisipasi siswa dan ajak mereka mempraktikkan budaya salam, sapa, serta diskusi musyawarah di kelas.',
      mainContent: {
        heading: 'Selamat! Kamu Duta Harmoni Sosial!',
        subheading: '18 Halaman • 4 Babak IPS Kelas 7 Selesai',
        body: 'Kamu telah menguasai syarat dan faktor interaksi sosial, proses asosiatif-disosiatif, penyelesaian konflik damai, serta 5 lembaga sosial.',
        highlightFact: 'Bangun lingkungan yang rukun dan saling mendukung bersama Bubu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
