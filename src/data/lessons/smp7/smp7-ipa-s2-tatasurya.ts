import type { Lesson } from '../../../types/lesson';

export const smp7IpaS2TataSuryaLesson: Lesson = {
  id: 'smp7-ipa-s2-tatasurya',
  slug: 'smp7-ipa-s2-tatasurya',
  title: 'Bumi, Bulan, & Tata Surya (Fase D)',
  subtitle: 'Dari planet dalam-luar dan sabuk asteroid, dampak rotasi-revolusi Bumi, hingga fase Bulan dan gerhana!',
  subject: 'IPA',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Sistem Tata Surya & Asteroid', 'Dampak Rotasi & Revolusi Bumi', 'Fase Bulan & Gerhana'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'solar-system-overview',
  summary:
    'Pasang sabuk roketmu dan terbang menjelajahi angkasa bersama Bubu! Kita akan membedah planet terestrial vs jovian, sabuk asteroid & komet, dampak kemiringan sumbu 23,5° saat Bumi berotasi dan berevolusi, hingga mekanisme 8 fase Bulan dan gerhana Matahari-Bulan.',
  learningObjectives: [
    'Membedakan karakteristik planet dalam (terestrial), planet luar (jovian), asteroid, meteoroid, dan komet.',
    'Menganalisis dampak rotasi Bumi (siang-malam, pembagian zona waktu, gerak semu harian) dan revolusi Bumi (pergantian musim).',
    'Menjelaskan proses terjadinya fase-fase Bulan serta pasang surut air laut akibat gravitasi Bulan.',
    'Membandingkan posisi Matahari–Bumi–Bulan pada gerhana Matahari dan gerhana Bulan beserta bayangan umbra-penumbra.',
  ],
  tags: ['Tata Surya', 'Rotasi Bumi', 'Revolusi Bumi', 'Fase Bulan', 'Gerhana', 'IPA SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'ts7-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Arsitektur Sistem Tata Surya',
      title: 'Siap Meluncur ke Luar Angkasa Fase D?',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Halo astronot SMP Kelas 7! Kali ini kita nggak sekadar hafal nama planet, tapi benar-benar membongkar mekanika Tata Surya: mengapa ada musim, mengapa Bulan berubah bentuk, sampai kapan gerhana terjadi. Ayo meluncur bersama Bubu!',
      teacherPrompt:
        'Tanyakan pada siswa: "Apa perbedaan bintang seperti Matahari dengan planet seperti Bumi dan satelit seperti Bulan?"',
      mainContent: {
        heading: 'Bumi, Bulan, & Tata Surya (Fase D)',
        subheading: 'IPA SMP Kelas 7 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Matahari sebagai pusat gravitasi mengikat 8 planet, satelit alami, asteroid, komet, dan meteoroid dalam tarian kosmik yang teratur.',
        highlightFact: 'Selesaikan 4 Babak misi antariksa untuk meraih lencana Astronom Fase D!',
      },
      visualIllustration: 'solar-system-overview',
    },
    {
      id: 'ts7-s2',
      order: 2,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Arsitektur Sistem Tata Surya',
      title: 'Planet Terestrial vs Planet Jovian',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Tahukah kamu bahwa 8 planet kita terbelah menjadi dua "geng" besar yang dipisahkan oleh Sabuk Asteroid? Empat planet dekat Matahari berbatu padat, sedangkan empat planet luar adalah raksasa gas dan es!',
      teacherPrompt:
        'Tunjukkan batas Sabuk Asteroid yang terletak di antara orbit Mars dan Jupiter.',
      keyTakeaway: 'Planet dalam (Merkurius–Mars) berbatu padat & kecil; Planet luar (Jupiter–Neptunus) raksasa gas/es & bercincin.',
      mainContent: {
        heading: 'Dua Kelompok Besar Planet',
        bulletPoints: [
          'Planet Dalam (Terestrial): Merkurius, Venus, Bumi, Mars — berukuran kecil, permukaan berbatu padat, sedikit/tanpa satelit.',
          'Sabuk Asteroid: kumpulan batuan luar angkasa yang mengorbit di antara Mars dan Jupiter.',
          'Planet Luar (Jovian): Jupiter, Saturnus, Uranus, Neptunus — berukuran raksasa, tersusun atas gas/es, memiliki cincin dan banyak satelit.',
        ],
      },
      visualIllustration: 'inner-planets',
    },
    {
      id: 'ts7-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Arsitektur Sistem Tata Surya',
      title: 'Benda Langit Kecil: Komet, Meteoroid, Meteor, Meteorit',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Bintang jatuh itu sebenarnya bukan bintang yang jatuh, lho! Itu adalah meteor yang terbakar karena gesekan atmosfer Bumi. Dan tahukah kamu ekor komet selalu menjauhi Matahari?',
      teacherPrompt:
        'Bedakan 3 istilah berurutan: Meteoroid (di luar angkasa) → Meteor (terbakar di atmosfer) → Meteorit (batuan yang sampai ke permukaan Bumi).',
      keyTakeaway: 'Meteoroid di angkasa, Meteor berpijar di atmosfer, Meteorit jatuh di Bumi; ekor komet selalu menjauhi Matahari.',
      mainContent: {
        heading: 'Mengenal Komet & Keluarga Meteor',
        bulletPoints: [
          'Komet: bola es, debu, dan batuan berorbit sangat lonjong; saat mendekati Matahari, es menyublim membentuk ekor yang selalu menjauhi Matahari akibat angin Matahari.',
          'Meteoroid: pecahan batuan/logam kecil yang melayang di luar angkasa.',
          'Meteor: meteoroid yang bergesekan dan terbakar habis di atmosfer Bumi (tampak seperti bintang jatuh).',
          'Meteorit: sisa batuan meteor yang berhasil mendarat di permukaan Bumi.',
        ],
      },
      visualIllustration: 'outer-planets',
    },
    {
      id: 'ts7-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Arsitektur Sistem Tata Surya',
      title: 'Cek Radar Sabuk Asteroid!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'thinking',
      dialogueText:
        'Kapten Bubu butuh koordinat navigasi! Di antara orbit dua planet manakah Sabuk Asteroid utama berada?',
      teacherPrompt:
        'Ajak siswa mengingat urutan 8 planet dan batas antara planet dalam dan planet luar.',
      mainContent: {
        heading: 'Kuis Posisi Sabuk Asteroid',
        subheading: 'Pilih pasangan planet yang mengapit Sabuk Asteroid!',
      },
      visualIllustration: 'solar-system-overview',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Sabuk Asteroid yang memisahkan planet dalam dan planet luar terletak di antara orbit planet...',
        options: [
          { id: 'a', label: 'Mars dan Jupiter', emoji: '☄️' },
          { id: 'b', label: 'Bumi dan Mars', emoji: '🌍' },
          { id: 'c', label: 'Jupiter dan Saturnus', emoji: '🪐' },
          { id: 'd', label: 'Venus dan Bumi', emoji: '✨' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Navigasi akurat! Sabuk Asteroid berada di antara Mars (planet dalam terakhir) dan Jupiter (planet luar pertama).',
        feedbackIncorrect: 'Belum pas nih! Ingat 4 planet dalam (Merkurius, Venus, Bumi, Mars) lalu batasnya sebelum Jupiter.',
        hint: 'Planet keempat dan planet kelima dari Matahari.',
      },
    },

    // ==================== BABAK 2 (Halaman 5–8) ====================
    {
      id: 'ts7-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: Rotasi & Revolusi Bumi',
      title: 'Rotasi Bumi: Berputar pada Porosnya (24 Jam)',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Bumi kita terus berputar pada porosnya dari barat ke timur selama 23 jam 56 menit (dibulatkan 24 jam). Karena putaran inilah kita punya siang-malam dan 3 zona waktu di Indonesia: WIB, WITA, dan WIT!',
      teacherPrompt:
        'Tanyakan mengapa Papua (WIT) mengalami matahari terbit 2 jam lebih awal daripada Jakarta (WIB).',
      keyTakeaway: 'Dampak rotasi Bumi: pergantian siang-malam, perbedaan waktu (15° = 1 jam), gerak semu harian Matahari, dan pembelokan arah angin.',
      mainContent: {
        heading: '4 Dampak Utama Rotasi Bumi',
        bulletPoints: [
          'Terjadinya pergantian siang dan malam.',
          'Gerak semu harian Matahari (tampak terbit di timur dan terbenam di barat).',
          'Perbedaan zona waktu di Bumi (setiap 15° bujur berselisih 1 jam; Indonesia punya WIB, WITA, WIT).',
          'Pembelokan arah angin dan arus laut (Efek Coriolis) serta pemepatan di kutub.',
        ],
      },
      visualIllustration: 'earth-orbit',
    },
    {
      id: 'ts7-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Rotasi & Revolusi Bumi',
      title: 'Revolusi Bumi & Rahasia Kemiringan 23,5°',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Banyak orang mengira musim panas terjadi karena Bumi lebih dekat ke Matahari—padahal SALAH! Pergantian 4 musim justru terjadi karena poros Bumi miring 23,5° sambil mengelilingi Matahari (revolusi 365,25 hari)!',
      teacherPrompt:
        'Peragakan dengan globe miring: saat belahan utara condong ke Matahari (Juni), utara mengalami musim panas sedangkan selatan musim dingin.',
      keyTakeaway: 'Revolusi Bumi + kemiringan sumbu 23,5° menyebabkan pergantian musim, perubahan lamanya siang-malam, dan gerak semu tahunan Matahari.',
      mainContent: {
        heading: 'Dampak Revolusi Bumi (365¼ Hari)',
        bulletPoints: [
          'Pergantian musim di belahan Bumi utara dan selatan (saat utara musim panas di Juni, selatan musim dingin).',
          'Perbedaan lamanya waktu siang dan malam di berbagai lintang.',
          'Gerak semu tahunan Matahari (bergeser antara 23,5° LU dan 23,5° LS).',
          'Dasar penanggalan kalender Masehi dan tahun kabisat (366 hari setiap 4 tahun).',
        ],
      },
      visualIllustration: 'eclipse-and-rotation',
    },
    {
      id: 'ts7-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Rotasi & Revolusi Bumi',
      title: 'Sortir Dampak Rotasi vs Revolusi Bumi!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Jangan sampai tertukar saat ujian! Bantu Bubu memilah fenomena mana yang disebabkan oleh Rotasi Bumi dan mana yang disebabkan oleh Revolusi Bumi.',
      teacherPrompt:
        'Bahas setiap kartu setelah siswa menyortir untuk memperkuat pembedaan periode harian (rotasi) vs tahunan (revolusi).',
      mainContent: {
        heading: 'Aktivitas Klasifikasi Gerak Bumi',
        subheading: 'Seret setiap fenomena ke penyebab yang tepat!',
      },
      visualIllustration: 'earth-orbit',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan fenomena berikut ke dalam dampak Rotasi Bumi atau Revolusi Bumi:',
        zones: [
          { id: 'rotasi', title: 'Dampak Rotasi Bumi', hint: 'Berputar pada poros (24 jam)' },
          { id: 'revolusi', title: 'Dampak Revolusi Bumi', hint: 'Mengelilingi Matahari (1 tahun)' },
        ],
        items: [
          { id: 'r1', label: 'Perbedaan waktu WIB, WITA, dan WIT', emoji: '🕒', targetZoneId: 'rotasi' },
          { id: 'r2', label: 'Matahari tampak terbit di timur dan terbenam di barat', emoji: '🌅', targetZoneId: 'rotasi' },
          { id: 'r3', label: 'Pergantian musim semi, panas, gugur, dan dingin', emoji: '🍂', targetZoneId: 'revolusi' },
          { id: 'r4', label: 'Terbentuknya tahun kabisat setiap 4 tahun sekali', emoji: '📅', targetZoneId: 'revolusi' },
        ],
        feedbackCorrect: 'Keren banget! Kamu sudah membedakan dampak rotasi harian dan revolusi tahunan dengan sempurna.',
        feedbackIncorrect: 'Masih ada yang tertukar! Ingat: rotasi = 24 jam (siang-malam, zona waktu), revolusi = 1 tahun (musim, kabisat).',
        hint: 'Yang berhubungan dengan jam/harian adalah rotasi; yang berhubungan dengan musim/tahun adalah revolusi.',
      },
    },
    {
      id: 'ts7-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Rotasi & Revolusi Bumi',
      title: 'Cek Mitos Penyebab Musim di Bumi!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Ayo uji pemahaman kritismu! Tentukan apakah pernyataan berikut Benar atau Salah.',
      teacherPrompt:
        'Tegaskan kembali peran kemiringan sumbu rotasi 23,5° terhadap bidang ekliptika.',
      mainContent: {
        heading: 'Benar atau Salah: Rahasia Musim',
        subheading: 'Jangan terkecoh mitos populer!',
      },
      visualIllustration: 'eclipse-and-rotation',
      interaction: {
        type: 'true-false',
        statement: 'Pergantian musim di Bumi terutama disebabkan oleh kemiringan sumbu rotasi Bumi sebesar 23,5° saat berevolusi mengelilingi Matahari.',
        correctAnswer: true,
        feedbackCorrect: 'Benar sekali! Kemiringan 23,5° membuat belahan utara dan selatan bergantian menerima sinar Matahari lebih tegak.',
        feedbackIncorrect: 'Pernyataan itu justru BENAR! Kemiringan 23,5° saat berevolusi adalah penyebab utama pergantian musim.',
        hint: 'Ingat penjelasan Bubu di halaman 6 tentang kemiringan 23,5°!',
      },
    },

    // ==================== BABAK 3 (Halaman 9–12) ====================
    {
      id: 'ts7-s9',
      order: 9,
      type: 'content',
      chapterTitle: 'Babak 3: Bulan, Fase, & Pasang Surut',
      title: 'Mengapa Bentuk Bulan Selalu Berubah?',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Bulan tidak punya cahaya sendiri—ia hanya memantulkan sinar Matahari! Karena Bulan mengelilingi Bumi selama sekitar 29,5 hari (bulan sinodis), bagian terang Bulan yang terlihat dari Bumi ikut berubah-ubah menjadi 8 fase.',
      teacherPrompt:
        'Sebutkan urutan fase utama: Bulan Baru → Sabit Awal → Kuartal Pertama (Separuh) → Cembung → Purnama → Cembung Akhir → Kuartal Ketiga → Sabit Akhir.',
      keyTakeaway: 'Fase Bulan terjadi karena perubahan posisi relatif Matahari–Bumi–Bulan selama revolusi Bulan (29,5 hari).',
      mainContent: {
        heading: 'Siklus Fase Bulan & Kalender Hijriah',
        bulletPoints: [
          'Bulan Baru (New Moon): posisi Bulan di antara Matahari & Bumi; sisi gelap menghadap Bumi.',
          'Bulan Separuh (Kuartal I & III): posisi Matahari–Bumi–Bulan membentuk sudut siku-siku 90°.',
          'Bulan Purnama (Full Moon): Bumi di antara Matahari & Bulan; seluruh sisi terang Bulan tampak bulat penuh.',
          'Siklus 29,5 hari ini menjadi dasar sistem penanggalan kalender Hijriah (Komariah).',
        ],
      },
      visualIllustration: 'eclipse-and-rotation',
    },
    {
      id: 'ts7-s10',
      order: 10,
      type: 'case-study',
      chapterTitle: 'Babak 3: Bulan, Fase, & Pasang Surut',
      title: 'Gravitasi Bulan & Pasang Surut Air Laut',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Pernah main ke pantai dan melihat air laut naik tinggi saat malam purnama? Itu karena gaya tarik gravitasi Bulan menarik air samudra di Bumi! Fenomena ini disebut pasang surut air laut.',
      teacherPrompt:
        'Bandingkan pasang purnama (spring tide — segaris saat Bulan Baru/Purnama) dengan pasang perbani (neap tide — tegak lurus 90° saat Kuartal I/III).',
      keyTakeaway: 'Pasang purnama (tertinggi) terjadi saat Matahari–Bumi–Bulan segaris; pasang perbani (terendah) terjadi saat membentuk sudut 90°.',
      mainContent: {
        heading: 'Pasang Purnama vs Pasang Perbani',
        bulletPoints: [
          'Pasang Purnama (Spring Tide): terjadi saat Bulan Baru dan Bulan Purnama karena gravitasi Matahari & Bulan segaris saling menguatkan.',
          'Pasang Perbani (Neap Tide): terjadi saat Kuartal I dan Kuartal III karena posisi Matahari–Bumi–Bulan tegak lurus (90°) sehingga gaya tariknya saling melemahkan.',
          'Nelayan dan pelabuhan memanfaatkan jadwal pasang surut untuk berlayar dan bersandar.',
        ],
      },
      visualIllustration: 'earth-orbit',
    },
    {
      id: 'ts7-s11',
      order: 11,
      type: 'question',
      chapterTitle: 'Babak 3: Bulan, Fase, & Pasang Surut',
      title: 'Lengkapi Rahasia Pasang Tertinggi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu nelayan memprediksi pasang maksimum! Lengkapi kalimat tentang pasang purnama berikut ini.',
      teacherPrompt:
        'Ingatkan siswa bahwa gaya gravitasi Matahari dan Bulan saling menguatkan saat berada pada satu garis lurus.',
      mainContent: {
        heading: 'Lengkapi Konsep Pasang Surut',
        subheading: 'Pilih kata yang paling tepat untuk melengkapi kalimat!',
      },
      visualIllustration: 'earth-orbit',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Pasang air laut tertinggi (pasang purnama) terjadi saat fase Bulan Baru dan Bulan',
        sentenceAfter: 'karena Matahari, Bumi, dan Bulan berada pada satu garis lurus.',
        acceptedAnswers: ['Purnama', 'purnama'],
        wordBank: ['Purnama', 'Sabit', 'Kuartal', 'Perbani'],
        placeholder: 'Ketik fase Bulan...',
        feedbackCorrect: 'Tepat sekali! Saat Bulan Baru dan Bulan Purnama, gravitasi Matahari dan Bulan bekerja segaris sehingga pasang mencapai maksimum.',
        feedbackIncorrect: 'Belum pas nih! Pasang tertinggi terjadi saat posisi segaris: Bulan Baru dan satu fase lagi yang bulat penuh.',
        hint: 'Fase ketika seluruh permukaan Bulan tampak bulat terang penuh.',
      },
    },
    {
      id: 'ts7-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Bulan, Fase, & Pasang Surut',
      title: 'Mengapa Sisi Bulan yang Menghadap Bumi Selalu Sama?',
      backgroundTheme: 'space-midnight',
      characterExpression: 'thinking',
      dialogueText:
        'Fakta unik nih! Dari zaman dinosaurus sampai sekarang, wajah Bulan yang menghadap Bumi selalu sama. Kok bisa ya?',
      teacherPrompt:
        'Jelaskan konsep rotasi sinkron: periode rotasi Bulan sama dengan periode revolusinya mengelilingi Bumi (~27,3 hari sideris).',
      mainContent: {
        heading: 'Kuis Gerak Bulan',
        subheading: 'Pilih penjelasan astronomis yang tepat!',
      },
      visualIllustration: 'astronaut-kiki',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Mengapa permukaan Bulan yang menghadap ke Bumi selalu sama?',
        options: [
          { id: 'a', label: 'Periode rotasi Bulan sama dengan periode revolusinya mengelilingi Bumi', emoji: '🌕' },
          { id: 'b', label: 'Bulan sama sekali tidak berotasi pada porosnya', emoji: '🛑' },
          { id: 'c', label: 'Bulan berputar lebih cepat daripada Bumi', emoji: '⚡' },
          { id: 'd', label: 'Atmosfer Bulan menahan cahayanya tetap diam', emoji: '☁️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Cerdas! Karena kala rotasi dan kala revolusi Bulan sama, sisi yang sama selalu menghadap Bumi (rotasi sinkron).',
        feedbackIncorrect: 'Bulan sebenarnya tetap berotasi, lho! Hanya saja waktu 1 kali rotasinya persis sama dengan 1 kali revolusinya.',
        hint: 'Bandingkan waktu rotasi Bulan dengan waktu revolusinya.',
      },
    },

    // ==================== BABAK 4 (Halaman 13–18) ====================
    {
      id: 'ts7-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 4: Gerhana & Tantangan HOTS',
      title: 'Gerhana Matahari vs Gerhana Bulan',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Saat Matahari, Bumi, dan Bulan berada tepat pada satu garis lurus, terjadilah pertunjukan langit paling megah: GERHANA! Kuncinya tinggal lihat siapa yang ada di tengah!',
      teacherPrompt:
        'Tuliskan singkatan mudah di papan: M–B–Bu (Matahari–Bumi–Bulan = Gerhana Bulan) dan M–Bu–B (Matahari–Bulan–Bumi = Gerhana Matahari).',
      keyTakeaway: 'Gerhana Matahari: Matahari–Bulan–Bumi (siang, Bulan Baru); Gerhana Bulan: Matahari–Bumi–Bulan (malam, Purnama).',
      mainContent: {
        heading: 'Posisi & Jenis Bayangan Gerhana',
        bulletPoints: [
          'Gerhana Matahari: urutan Matahari – Bulan – Bumi (cahaya Matahari terhalang Bulan; terjadi saat fase Bulan Baru).',
          'Gerhana Bulan: urutan Matahari – Bumi – Bulan (Bulan masuk bayangan Bumi; terjadi saat fase Bulan Purnama).',
          'Umbra: bayangan inti yang sangat gelap (menghasilkan gerhana total).',
          'Penumbra: bayangan kabur di sekitar umbra (menghasilkan gerhana sebagian/penumbra).',
        ],
      },
      visualIllustration: 'eclipse-and-rotation',
    },
    {
      id: 'ts7-s14',
      order: 14,
      type: 'case-study',
      chapterTitle: 'Babak 4: Gerhana & Tantangan HOTS',
      title: 'Mengapa Tidak Ada Gerhana Setiap Bulan?',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Eh, kalau Bulan Baru dan Purnama terjadi setiap bulan, kenapa kita nggak menyaksikan gerhana setiap bulan juga? Ternyata orbit Bulan agak miring sekitar 5° terhadap orbit Bumi!',
      teacherPrompt:
        'Tunjukkan dengan dua tangan bahwa Bulan biasanya melintas sedikit di atas atau di bawah bayangan Bumi, kecuali saat tepat di titik simpul.',
      keyTakeaway: 'Bidang orbit Bulan miring sekitar 5° terhadap bidang orbit Bumi, sehingga gerhana hanya terjadi saat Bulan tepat melintasi titik potongnya.',
      mainContent: {
        heading: 'Rahasia Langkanya Gerhana',
        bulletPoints: [
          'Bidang orbit Bulan miring ~5° terhadap bidang ekliptika (orbit Bumi mengelilingi Matahari).',
          'Pada kebanyakan Bulan Baru & Purnama, Bulan berada sedikit di atas atau di bawah garis lurus Matahari–Bumi.',
          'Gerhana hanya terjadi ketika Bulan Baru atau Purnama kebetulan berada tepat di titik perpotongan (node) kedua bidang orbit.',
        ],
      },
      visualIllustration: 'sun-core',
    },
    {
      id: 'ts7-s15',
      order: 15,
      type: 'activity',
      chapterTitle: 'Babak 4: Gerhana & Tantangan HOTS',
      title: 'Cocokkan Ciri Gerhana Matahari & Gerhana Bulan!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Ayo uji ketelitian astronommu! Kelompokkan empat pernyataan berikut ke Gerhana Matahari atau Gerhana Bulan.',
      teacherPrompt:
        'Pastikan siswa mengerti perbedaan urutan benda langit dan fase Bulan masing-masing gerhana.',
      mainContent: {
        heading: 'Aktivitas Perbandingan Gerhana',
        subheading: 'Seret setiap ciri ke jenis gerhana yang benar!',
      },
      visualIllustration: 'eclipse-and-rotation',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan ciri berikut ke Gerhana Matahari atau Gerhana Bulan:',
        zones: [
          { id: 'gm', title: 'Gerhana Matahari', hint: 'Bulan di tengah' },
          { id: 'gb', title: 'Gerhana Bulan', hint: 'Bumi di tengah' },
        ],
        items: [
          { id: 'g1', label: 'Urutan: Matahari – Bulan – Bumi', emoji: '🌑', targetZoneId: 'gm' },
          { id: 'g2', label: 'Terjadi pada siang hari saat fase Bulan Baru', emoji: '☀️', targetZoneId: 'gm' },
          { id: 'g3', label: 'Urutan: Matahari – Bumi – Bulan', emoji: '🌍', targetZoneId: 'gb' },
          { id: 'g4', label: 'Bulan tampak kemerahan saat masuk umbra Bumi', emoji: '🌕', targetZoneId: 'gb' },
        ],
        feedbackCorrect: 'Sempurna! Kamu tidak tertukar sama sekali antara Gerhana Matahari dan Gerhana Bulan.',
        feedbackIncorrect: 'Yuk cek lagi posisi benda yang berada di tengah: Bulan di tengah = Gerhana Matahari; Bumi di tengah = Gerhana Bulan.',
        hint: 'Ingat: yang di tengah adalah yang menghalangi cahaya Matahari.',
      },
    },
    {
      id: 'ts7-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Gerhana & Tantangan HOTS',
      title: 'Tantangan Bonus HOTS: Zona Waktu & Musim!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Ini dia Tantangan Bonus HOTS dari Bubu! Jika di Jakarta (WIB, 105° BT) sekarang pukul 09.00 pagi pada tanggal 21 Juni, pukul berapakah di Jayapura (WIT, 135° BT) dan musim apakah yang sedang berlangsung di Australia (belahan selatan)?',
      teacherPrompt:
        'Bimbing siswa 2 langkah: (1) selisih bujur 135° - 105° = 30° → +2 jam (11.00 WIT), (2) 21 Juni belahan utara musim panas → selatan musim dingin.',
      mainContent: {
        heading: 'Tantangan HOTS: Rotasi + Revolusi Bumi',
        subheading: 'Gabungkan hitungan zona waktu dan musim belahan Bumi!',
      },
      visualIllustration: 'earth-orbit',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Saat Jakarta (WIB) pukul 09.00 pada 21 Juni, di Jayapura (WIT) pukul berapa dan di Australia (belahan selatan) sedang musim apa?',
        options: [
          { id: 'a', label: 'Pukul 11.00 WIT dan musim dingin', emoji: '❄️' },
          { id: 'b', label: 'Pukul 07.00 WIT dan musim panas', emoji: '☀️' },
          { id: 'c', label: 'Pukul 11.00 WIT dan musim panas', emoji: '🏖️' },
          { id: 'd', label: 'Pukul 10.00 WIT dan musim gugur', emoji: '🍂' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Luar biasa! WIT lebih cepat 2 jam dari WIB (09.00 + 2 = 11.00 WIT), dan pada 21 Juni belahan selatan condong menjauhi Matahari sehingga mengalami musim dingin!',
        feedbackIncorrect: 'Cek dua hal: WIT berada di timur WIB (+2 jam), dan pada Juni Matahari berada di belahan utara sehingga Australia (selatan) justru musim dingin.',
        hint: 'WIT = WIB + 2 jam. Pada Juni, Eropa/Jepang (utara) musim panas, maka Australia (selatan) kebalikannya.',
      },
    },
    {
      id: 'ts7-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Gerhana & Tantangan HOTS',
      title: 'Rangkuman Pintar Bumi, Bulan, & Tata Surya',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Misi luar angkasa hampir tuntas! Yuk simpan peta rangkuman kosmik dari 4 babak yang baru kita jelajahi bersama.',
      teacherPrompt:
        'Ajak siswa melakukan kuis lisan cepat 1 menit: sebutkan satu dampak rotasi, satu dampak revolusi, dan urutan Gerhana Bulan.',
      keyTakeaway: 'Tata Surya teratur oleh gravitasi; rotasi mengatur waktu harian, revolusi + miring 23,5° mengatur musim, dan posisi Bulan mengatur fase, pasang surut, serta gerhana.',
      mainContent: {
        heading: 'Intisari Bumi, Bulan, & Tata Surya',
        bulletPoints: [
          'Planet Dalam (berbatu: Merkurius–Mars) dipisahkan Sabuk Asteroid dari Planet Luar (raksasa gas/es: Jupiter–Neptunus).',
          'Komet berekor menjauhi Matahari; Meteoroid (angkasa) → Meteor (atmosfer) → Meteorit (sampai Bumi).',
          'Rotasi Bumi (24 jam) menyebabkan siang-malam, zona waktu (WIB/WITA/WIT), dan gerak semu harian.',
          'Revolusi Bumi (365¼ hari) + kemiringan 23,5° menyebabkan pergantian musim & tahun kabisat.',
          'Gerhana Matahari (M–Bu–B saat Bulan Baru) dan Gerhana Bulan (M–B–Bu saat Purnama) melibatkan bayangan umbra & penumbra.',
        ],
      },
      visualIllustration: 'solar-system-overview',
    },
    {
      id: 'ts7-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Gerhana & Tantangan HOTS',
      title: 'Misi Antariksa Fase D Tuntas!',
      backgroundTheme: 'space-purple',
      characterExpression: 'celebrate',
      dialogueText:
        'Selamat mendarat kembali di Bumi! Kamu resmi meraih gelar Astronom Muda Fase D bersama Bubu. Malam ini, coba tengok ke langit dan tebak fase Bulan yang sedang tampak ya!',
      teacherPrompt:
        'Apresiasi pencapaian siswa dan ajak mereka mengamati bentuk Bulan selama 1 minggu ke depan sebagai proyek mini.',
      mainContent: {
        heading: 'Selamat! Kamu Astronom Muda Tata Surya!',
        subheading: '18 Halaman • 4 Babak IPA Kelas 7 Selesai',
        body: 'Kamu telah menaklukkan arsitektur Tata Surya, rotasi & revolusi Bumi, fase Bulan, pasang surut air laut, serta mekanisme gerhana.',
        highlightFact: 'Langit malam adalah laboratorium sains terluasmu bersama Bubu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
