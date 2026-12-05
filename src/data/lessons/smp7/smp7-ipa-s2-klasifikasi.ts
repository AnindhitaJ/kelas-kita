import type { Lesson } from '../../../types/lesson';

export const smp7IpaS2KlasifikasiLesson: Lesson = {
  id: 'smp7-ipa-s2-klasifikasi',
  slug: 'smp7-ipa-s2-klasifikasi',
  title: 'Klasifikasi Makhluk Hidup',
  subtitle: 'Dari 8 ciri kehidupan, kunci dikotomi & tata nama ilmiah, hingga menjelajah 5 Kingdom makhluk hidup!',
  subject: 'IPA',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Ciri Makhluk Hidup', 'Kunci Determinasi & Dikotomi', '5 Kingdom Makhluk Hidup'],
  estimatedMinutes: 35,
  coverTheme: 'mint',
  coverIllustration: 'fable-forest',
  summary:
    'Ayo masuk ke hutan ekspedisi biologi bersama Bubu! Kamu akan membedakan makhluk hidup vs benda tak hidup, membaca kunci dikotomi dan aturan Binomial Nomenklatur, serta mengenal keunikan 5 Kingdom dari bakteri mikroskopis hingga mamalia.',
  learningObjectives: [
    'Mengidentifikasi ciri-ciri makhluk hidup untuk membedakannya dari benda tak hidup.',
    'Menggunakan kunci determinasi dan kunci dikotomi sederhana untuk mengidentifikasi organisme.',
    'Menjelaskan urutan tingkatan takson dan aturan penulisan nama ilmiah (Binomial Nomenklatur).',
    'Membedakan karakteristik utama 5 Kingdom: Monera, Protista, Fungi, Plantae, dan Animalia.',
  ],
  tags: ['Klasifikasi', '5 Kingdom', 'Kunci Dikotomi', 'Taksonomi', 'Binomial Nomenklatur', 'IPA SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'klas-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Ciri-Ciri Makhluk Hidup',
      title: 'Ekspedisi Mengenal Jutaan Penghuni Bumi!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Halo penjelajah hayati Kelas 7! Tahukah kamu di Bumi ada jutaan spesies makhluk hidup? Biar nggak pusing mengenalinya, hari ini Bubu ajak kamu belajar ilmu klasifikasi dari hutan sampai laboratorium!',
      teacherPrompt:
        'Tanyakan pada siswa: "Bagaimana cara kalian mengelompokkan buku di perpustakaan atau barang di supermarket? Mengapa pengelompokan itu penting?"',
      mainContent: {
        heading: 'Klasifikasi Makhluk Hidup',
        subheading: 'IPA SMP Kelas 7 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Ilmuwan mengelompokkan makhluk hidup berdasarkan persamaan dan perbedaan cirinya agar mudah dikenali, dipelajari, dan dilestarikan.',
        highlightFact: 'Siapkan lup dan catatan lapanganmu—4 Babak petualangan taksonomi dimulai!',
      },
      visualIllustration: 'fable-forest',
    },
    {
      id: 'klas-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Ciri-Ciri Makhluk Hidup',
      title: 'Robot Bisa Jalan, Apakah Robot Makhluk Hidup?',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Robot canggih bisa bergerak, berbicara, bahkan mengisi daya baterai seperti "makan" listrik! Tapi mengapa ilmuwan tetap menyebut robot sebagai benda tak hidup, sedangkan tumbuhan putri malu yang diam di tempat disebut makhluk hidup?',
      teacherPrompt:
        'Ajak siswa membandingkan robot vs tumbuhan putri malu berdasarkan ciri tumbuh, berkembang biak, dan metabolisme sel.',
      keyTakeaway: 'Makhluk hidup harus memenuhi keseluruhan ciri kehidupan, bukan hanya bergerak atau butuh energi saja.',
      mainContent: {
        heading: 'Makhluk Hidup vs Benda Tak Hidup',
        bulletPoints: [
          'Robot bergerak karena mesin, tetapi tidak tersusun atas sel, tidak tumbuh, dan tidak berkembang biak.',
          'Tumbuhan putri malu tampak diam, tetapi memiliki sel, berfotosintesis, tumbuh, bereproduksi, dan mengatup saat disentuh (iritabilitas).',
          'Jadi, benda baru disebut makhluk hidup jika memiliki ciri-ciri kehidupan secara utuh!',
        ],
      },
      visualIllustration: 'plant-anatomy',
    },
    {
      id: 'klas-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Ciri-Ciri Makhluk Hidup',
      title: '8 Ciri Utama Makhluk Hidup',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Bubu punya daftar cek 8 ciri makhluk hidup! Dari bernapas sampai beradaptasi, semua organisme di Bumi menjalankan proses-proses keren ini.',
      teacherPrompt:
        'Berikan contoh konkret untuk iritabilitas (putri malu mengatup, pupil mata mengecil saat silau) dan ekskresi (keringat, CO₂).',
      keyTakeaway: '8 ciri makhluk hidup: bergerak, bernapas, perlu nutrisi, tumbuh & berkembang, berkembang biak, peka rangsang, ekskresi, dan beradaptasi.',
      mainContent: {
        heading: 'Daftar Cek 8 Ciri Kehidupan',
        bulletPoints: [
          '1. Bernapas (respirasi) & 2. Memerlukan nutrisi (makanan/energi).',
          '3. Bergerak & 4. Peka terhadap rangsang (iritabilitas).',
          '5. Tumbuh (bertambah ukuran) & berkembang (menuju dewasa).',
          '6. Berkembang biak (reproduksi) untuk melestarikan jenisnya.',
          '7. Mengeluarkan zat sisa (ekskresi) & 8. Beradaptasi dengan lingkungan.',
        ],
      },
      visualIllustration: 'sd3-metamorphosis',
    },
    {
      id: 'klas-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Ciri-Ciri Makhluk Hidup',
      title: 'Tebak Ciri Kehidupan yang Sedang Terjadi!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Cek pemahaman Babak 1! Daun putri malu langsung mengatup begitu tersentuh jari, dan tunas tanaman di jendela tumbuh membelok ke arah cahaya Matahari. Ciri makhluk hidup apakah itu?',
      teacherPrompt:
        'Tekankan istilah ilmiah "iritabilitas" sebagai kepekaan terhadap rangsang.',
      mainContent: {
        heading: 'Kuis Ciri Makhluk Hidup',
        subheading: 'Pilih istilah yang paling tepat!',
      },
      visualIllustration: 'plant-anatomy',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Daun putri malu mengatup saat disentuh menunjukkan ciri makhluk hidup berupa...',
        options: [
          { id: 'a', label: 'Peka terhadap rangsang (iritabilitas)', emoji: '🌿' },
          { id: 'b', label: 'Mengeluarkan zat sisa (ekskresi)', emoji: '💧' },
          { id: 'c', label: 'Berkembang biak (reproduksi)', emoji: '🌱' },
          { id: 'd', label: 'Bernapas (respirasi)', emoji: '💨' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat sekali! Kemampuan menanggapi rangsang sentuhan atau cahaya disebut iritabilitas.',
        feedbackIncorrect: 'Kurang tepat nih. Sentuhan jari adalah rangsangan dari luar yang langsung ditanggapi daun putri malu.',
        hint: 'Cari kata kunci "rangsang".',
      },
    },

    // ==================== BABAK 2 (Halaman 5–8) ====================
    {
      id: 'klas-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: Taksonomi & Kunci Dikotomi',
      title: 'Urutan Takson & Aturan Nama Ilmiah',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Bapak Taksonomi Carolus Linnaeus membuat sistem tingkatan pengelompokan (takson) dan nama ilmiah dua kata (Binomial Nomenklatur) supaya ilmuwan di Indonesia, Jepang, dan Brasil tetap membicarakan hewan yang sama!',
      teacherPrompt:
        'Ajarkan jembatan keledai urutan takson: Ki-Fi-Ke-Or-Fa-Ge-Spe (Kingdom, Filum/Divisi, Kelas, Ordo, Famili, Genus, Spesies).',
      keyTakeaway: 'Urutan takson dari terbesar ke terkecil: Kingdom → Filum/Divisi → Kelas → Ordo → Famili → Genus → Spesies.',
      mainContent: {
        heading: 'Taksonomi & Binomial Nomenklatur',
        bulletPoints: [
          'Semakin ke bawah tingkat takson, semakin sedikit anggotanya namun semakin banyak persamaan cirinya.',
          'Aturan Binomial Nomenklatur: terdiri dari 2 kata bahasa Latin/yang dilatinkan.',
          'Kata pertama = Genus (diawali huruf kapital); Kata kedua = penunjuk Spesies (huruf kecil semua).',
          'Ditulis miring (italic) atau digarisbawahi terpisah, contoh: Oryza sativa (padi), Panthera tigris (harimau).',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'klas-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Taksonomi & Kunci Dikotomi',
      title: 'Cara Membaca Kunci Determinasi (Dikotomi)',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Kunci dikotomi itu mirip permainan "Pilih Jalan A atau B"! Di setiap langkah selalu ada 2 pernyataan yang berlawanan. Ikuti nomor petunjuknya sampai ketemu nama makhluk hidupnya!',
      teacherPrompt:
        'Contohkan membaca kunci dikotomi: 1a bertulang belakang (ke 2) / 1b tidak bertulang belakang (Invertebrata); 2a menyusui (Mamalia) / 2b bertelur bersisik (Reptil/Ikan).',
      keyTakeaway: 'Kunci dikotomi selalu bercabang dua ciri yang berlawanan (a dan b) di setiap nomor untuk mengidentifikasi organisme.',
      mainContent: {
        heading: 'Contoh Kunci Determinasi Sederhana',
        bulletPoints: [
          '1a. Bertulang belakang (Vertebrata) .............. lanjut ke 2',
          '1b. Tidak bertulang belakang (Invertebrata) ... Serangga/Cacing',
          '2a. Bernapas dengan insang & bersirip .......... Pisces (Ikan)',
          '2b. Bernapas dengan paru-paru ..................... lanjut ke 3',
          '3a. Tubuh berbulu & bersayap ........................ Aves (Burung)',
          '3b. Tubuh berambut & menyusui ..................... Mamalia',
        ],
      },
      visualIllustration: 'fable-forest',
    },
    {
      id: 'klas-s7',
      order: 7,
      type: 'question',
      chapterTitle: 'Babak 2: Taksonomi & Kunci Dikotomi',
      title: 'Uji Penulisan Nama Ilmiah!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Berdasarkan aturan Binomial Nomenklatur dari Carolus Linnaeus, cek apakah pernyataan penulisan nama ilmiah padi berikut ini Benar atau Salah!',
      teacherPrompt:
        'Ingatkan aturan kapitalisasi: Genus huruf kapital di awal, spesies huruf kecil semua.',
      mainContent: {
        heading: 'Benar atau Salah: Binomial Nomenklatur',
        subheading: 'Perhatikan penggunaan huruf kapital dan jumlah katanya!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'true-false',
        statement: 'Dalam aturan Binomial Nomenklatur, penulisan nama ilmiah padi yang benar adalah Oryza Sativa (kedua kata diawali huruf kapital).',
        correctAnswer: false,
        feedbackCorrect: 'Jeli banget! Pernyataan itu SALAH karena kata kedua (penunjuk spesies) harus diawali huruf kecil: Oryza sativa.',
        feedbackIncorrect: 'Hati-hati! Hanya kata pertama (Genus) yang diawali huruf kapital, sedangkan kata kedua (spesies) huruf kecil semua: Oryza sativa.',
        hint: 'Cek huruf "S" pada kata Sativa—seharusnya besar atau kecil?',
      },
    },
    {
      id: 'klas-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Taksonomi & Kunci Dikotomi',
      title: 'Lengkapi Urutan Takson Tertinggi ke Terendah!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Ayo lengkapi satu tingkat takson yang hilang pada urutan klasifikasi hewan berikut: Kingdom → Filum → Kelas → Ordo → Famili → ... → Spesies!',
      teacherPrompt:
        'Ulangi jembatan keledai Ki-Fi-Ke-Or-Fa-Ge-Spe bersama seluruh kelas.',
      mainContent: {
        heading: 'Lengkapi Tingkatan Takson',
        subheading: 'Pilih istilah takson yang berada tepat di atas Spesies!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Tingkatan takson yang berada tepat di antara Famili dan Spesies adalah',
        sentenceAfter: 'yang juga menjadi kata pertama pada nama ilmiah.',
        acceptedAnswers: ['Genus', 'genus'],
        wordBank: ['Genus', 'Divisi', 'Ordo', 'Kingdom'],
        placeholder: 'Ketik nama takson...',
        feedbackCorrect: 'Benar! Urutannya adalah Famili → Genus → Spesies, dan Genus menjadi kata pertama nama ilmiah.',
        feedbackIncorrect: 'Belum tepat. Ingat urutan: Kingdom - Filum - Kelas - Ordo - Famili - Genus - Spesies.',
        hint: 'Dimulai dengan huruf G!',
      },
    },

    // ==================== BABAK 3 (Halaman 9–12) ====================
    {
      id: 'klas-s9',
      order: 9,
      type: 'content',
      chapterTitle: 'Babak 3: Dunia Mikroskopis (Monera, Protista, Fungi)',
      title: 'Kingdom Monera & Protista: Penghuni Dunia Mikro',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Robert Whittaker membagi makhluk hidup menjadi 5 Kingdom! Dua kingdom pertama kebanyakan super kecil sehingga harus dilihat pakai mikroskop: Monera dan Protista.',
      teacherPrompt:
        'Jelaskan perbedaan prokariotik (tidak punya membran inti sel) pada Monera vs eukariotik (punya membran inti sel) pada Protista.',
      keyTakeaway: 'Monera = uniseluler prokariotik (bakteri & ganggang biru); Protista = eukariotik sederhana (Amoeba, Paramecium, alga).',
      mainContent: {
        heading: 'Monera vs Protista',
        bulletPoints: [
          'Kingdom Monera: bersel satu (uniseluler) dan prokariotik (inti sel belum bermembran). Contoh: bakteri Lactobacillus (pembuat yogurt), Escherichia coli.',
          'Kingdom Protista: sudah eukariotik (inti sel bermembran), umumnya bersel satu atau multiseluler sederhana.',
          'Contoh Protista: Amoeba & Paramecium (mirip hewan), ganggang/alga hijau & rumput laut (mirip tumbuhan).',
        ],
      },
      visualIllustration: 'bacteriophage-anatomy',
    },
    {
      id: 'klas-s10',
      order: 10,
      type: 'case-study',
      chapterTitle: 'Babak 3: Dunia Mikroskopis (Monera, Protista, Fungi)',
      title: 'Kingdom Fungi: Mengapa Jamur Bukan Tumbuhan?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Jamur tumbuh di tanah atau batang kayu, kok tidak masuk Kingdom Tumbuhan (Plantae) ya? Jawabannya satu kata ajaib: KLOROFIL! Jamur tidak punya klorofil sehingga tidak bisa berfotosintesis.',
      teacherPrompt:
        'Tanyakan contoh jamur bermanfaat dalam makanan Indonesia: Rhizopus oryzae (tempe), ragi Saccharomyces (roti/tape), jamur tiram.',
      keyTakeaway: 'Fungi bersifat eukariotik, tidak berklorofil, heterotrof (mengurai sisa organik), dan berkembang biak dengan spora.',
      mainContent: {
        heading: 'Ciri Unik Kingdom Fungi (Jamur)',
        bulletPoints: [
          'Tidak memiliki klorofil sehingga tidak berfotosintesis (heterotrof).',
          'Menyerap makanan dari makhluk hidup lain atau menguraikan bahan organik (saprofit).',
          'Tubuh tersusun atas benang halus bernama hifa dan berkembang biak dengan spora.',
          'Contoh: jamur tempe (Rhizopus), ragi roti, jamur kuping, dan jamur tiram.',
        ],
      },
      visualIllustration: 'fable-forest',
    },
    {
      id: 'klas-s11',
      order: 11,
      type: 'content',
      chapterTitle: 'Babak 3: Dunia Mikroskopis (Monera, Protista, Fungi)',
      title: 'Kingdom Plantae: Pabrik Oksigen di Bumi',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Sekarang masuk ke Kingdom Plantae (Tumbuhan)! Semua anggotanya eukariotik, bersel banyak, berdinding sel, dan punya klorofil untuk membuat makanan sendiri lewat fotosintesis (autotrof).',
      teacherPrompt:
        'Bandingkan 3 kelompok besar tumbuhan: Lumut (Bryophyta), Paku (Pteridophyta), dan Tumbuhan Berbiji (Spermatophyta: berbiji terbuka & tertutup).',
      keyTakeaway: 'Plantae terdiri dari tumbuhan lumut, tumbuhan paku, dan tumbuhan berbiji (Gymnospermae & Angiospermae).',
      mainContent: {
        heading: '3 Kelompok Besar Kingdom Plantae',
        bulletPoints: [
          'Tumbuhan Lumut (Bryophyta): tidak berpembuluh, berkembang biak dengan spora, hidup di tempat lembap.',
          'Tumbuhan Paku (Pteridophyta): sudah punya akar-batang-daun sejati & pembuluh, daun muda menggulung, berspora.',
          'Tumbuhan Berbiji (Spermatophyta): dibagi menjadi biji terbuka (pinus, melinjo) dan biji tertutup (monokotil seperti jagung/padi & dikotil seperti mangga/kacang).',
        ],
      },
      visualIllustration: 'plant-anatomy',
    },
    {
      id: 'klas-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Dunia Mikroskopis (Monera, Protista, Fungi)',
      title: 'Kuis Ciri Jamur vs Tumbuhan!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Uji ketajamanmu! Apa alasan utama para ahli biologi memisahkan jamur (Fungi) dari kelompok tumbuhan (Plantae)?',
      teacherPrompt:
        'Pastikan siswa mengaitkan ketiadaan klorofil dengan sifat heterotrof jamur.',
      mainContent: {
        heading: 'Kuis Kingdom Fungi',
        subheading: 'Pilih alasan ilmiah yang paling tepat!',
      },
      visualIllustration: 'fable-forest',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Mengapa jamur (Fungi) tidak dimasukkan ke dalam Kingdom Plantae (Tumbuhan)?',
        options: [
          { id: 'a', label: 'Jamur tidak memiliki klorofil sehingga tidak dapat berfotosintesis', emoji: '🍄' },
          { id: 'b', label: 'Jamur dapat berlari berpindah tempat seperti hewan', emoji: '🏃' },
          { id: 'c', label: 'Jamur bersifat prokariotik seperti bakteri', emoji: '🦠' },
          { id: 'd', label: 'Jamur selalu hidup di dasar laut dalam', emoji: '🌊' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat! Ketiadaan klorofil membuat jamur bersifat heterotrof dan dipisahkan ke Kingdom Fungi.',
        feedbackIncorrect: 'Bukan itu alasannya. Ingat perbedaan cara mendapatkan makanan antara tumbuhan hijau dan jamur!',
        hint: 'Tumbuhan berwarna hijau dan membuat makanan sendiri dengan bantuan zat apa?',
      },
    },

    // ==================== BABAK 4 (Halaman 13–18) ====================
    {
      id: 'klas-s13',
      order: 13,
      type: 'deep-dive',
      chapterTitle: 'Babak 4: Kingdom Animalia & Tantangan HOTS',
      title: 'Kingdom Animalia: Vertebrata vs Invertebrata',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Kingdom kelima adalah Animalia (Hewan)! Semua hewan bersifat multiseluler, eukariotik, heterotrof, dan aktif bergerak. Ilmuwan membagi hewan menjadi dua kelompok raksasa: bertulang belakang (Vertebrata) dan tidak bertulang belakang (Invertebrata).',
      teacherPrompt:
        'Ajak siswa menyebutkan 5 kelas Vertebrata: Pisces, Amfibi, Reptilia, Aves, dan Mamalia.',
      keyTakeaway: 'Animalia terbagi menjadi Invertebrata (tidak bertulang belakang) dan Vertebrata (Pisces, Amfibi, Reptilia, Aves, Mamalia).',
      mainContent: {
        heading: 'Peta Besar Kingdom Animalia',
        bulletPoints: [
          'Invertebrata (tanpa tulang belakang): serangga/Arthropoda (lebah, kupu-kupu), Mollusca (siput, cumi-cumi), cacing, ubur-ubur.',
          'Vertebrata (bertulang belakang) terdiri dari 5 kelas:',
          '1. Pisces (ikan) · 2. Amfibi (katak) · 3. Reptilia (kadal, ular) · 4. Aves (burung) · 5. Mamalia (kucing, paus, kelelawar).',
        ],
      },
      visualIllustration: 'bee-pollination',
    },
    {
      id: 'klas-s14',
      order: 14,
      type: 'case-study',
      chapterTitle: 'Babak 4: Kingdom Animalia & Tantangan HOTS',
      title: 'Jebakan Klasifikasi: Paus & Kelelawar!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Hati-hati terjebak penampilan luar! Paus berenang di laut tapi BUKAN ikan, dan kelelawar terbang di langit tapi BUKAN burung. Keduanya ternyata satu kelas dengan kucing: Mamalia!',
      teacherPrompt:
        'Diskusikan mengapa klasifikasi modern melihat ciri anatomi & fisiologi (bernapas dengan paru-paru, melahirkan, kelenjar susu), bukan sekadar tempat hidup.',
      keyTakeaway: 'Klasifikasi didasarkan pada struktur tubuh & fisiologi, bukan hanya habitat atau cara bergerak.',
      mainContent: {
        heading: 'Mengapa Paus & Kelelawar adalah Mamalia?',
        bulletPoints: [
          'Keduanya bernapas menggunakan paru-paru (paus muncul ke permukaan laut untuk bernapas).',
          'Keduanya melahirkan anak dan memiliki kelenjar susu untuk menyusui.',
          'Keduanya berdarah panas (homoioterm) dan memiliki rambut (bukan sisik ikan atau bulu burung).',
        ],
      },
      visualIllustration: 'ricefield-foodchain',
    },
    {
      id: 'klas-s15',
      order: 15,
      type: 'activity',
      chapterTitle: 'Babak 4: Kingdom Animalia & Tantangan HOTS',
      title: 'Klasifikasikan Penghuni 5 Kingdom!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Saatnya misi penyortiran laboratorium! Kelompokkan empat organisme berikut ke dalam Kingdom yang tepat ya!',
      teacherPrompt:
        'Minta siswa menyebutkan satu ciri pembeda dari setiap organisme yang mereka tempatkan.',
      mainContent: {
        heading: 'Aktivitas Pengelompokan 5 Kingdom',
        subheading: 'Seret setiap organisme ke Kingdom yang sesuai!',
      },
      visualIllustration: 'fable-forest',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan setiap makhluk hidup ke Kingdom-nya yang tepat:',
        zones: [
          { id: 'monera', title: 'Monera', hint: 'Bakteri prokariotik' },
          { id: 'fungi', title: 'Fungi', hint: 'Jamur tanpa klorofil' },
          { id: 'plantae', title: 'Plantae', hint: 'Tumbuhan berklorofil' },
          { id: 'animalia', title: 'Animalia', hint: 'Hewan multiseluler' },
        ],
        items: [
          { id: 'k1', label: 'Bakteri Lactobacillus (yogurt)', emoji: '🦠', targetZoneId: 'monera' },
          { id: 'k2', label: 'Jamur tempe (Rhizopus oryzae)', emoji: '🍄', targetZoneId: 'fungi' },
          { id: 'k3', label: 'Tumbuhan paku suplir', emoji: '🌿', targetZoneId: 'plantae' },
          { id: 'k4', label: 'Kupu-kupu & Paus biru', emoji: '🦋', targetZoneId: 'animalia' },
        ],
        feedbackCorrect: 'Hebat! Kamu sudah mahir menempatkan organisme ke dalam Kingdom yang tepat!',
        feedbackIncorrect: 'Ada yang masih keliru nih. Ingat: bakteri = Monera, jamur = Fungi, paku = Plantae, kupu-kupu/paus = Animalia.',
        hint: 'Perhatikan apakah organisme itu bakteri, jamur, tumbuhan, atau hewan.',
      },
    },
    {
      id: 'klas-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Kingdom Animalia & Tantangan HOTS',
      title: 'Tantangan Bonus HOTS: Detektif Kunci Dikotomi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Ini dia Tantangan Bonus HOTS dari Bubu! Baca kunci determinasi ini baik-baik: 1a. Bertulang belakang (ke 2) | 1b. Tak bertulang belakang (Invertebrata) | 2a. Menyusui (Mamalia) | 2b. Tidak menyusui (ke 3) | 3a. Tubuh berbulu (Aves) | 3b. Tubuh bersisik kering (Reptilia). Apa urutan kunci determinasi untuk KOMODO?',
      teacherPrompt:
        'Ajak siswa menelusuri langkah demi langkah: Komodo bertulang belakang (1a) → tidak menyusui (2b) → tubuh bersisik kering (3b).',
      mainContent: {
        heading: 'Tantangan HOTS: Menelusuri Kunci Determinasi',
        subheading: 'Temukan kode kunci determinasi yang tepat untuk Komodo!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Berdasarkan kunci determinasi (1a bertulang belakang → 2; 2a menyusui / 2b tidak menyusui → 3; 3a berbulu / 3b bersisik kering), urutan kunci determinasi untuk Komodo adalah...',
        options: [
          { id: 'a', label: '1a – 2b – 3b', emoji: '🦎' },
          { id: 'b', label: '1a – 2a – 3b', emoji: '🐋' },
          { id: 'c', label: '1b – 2b – 3a', emoji: '🦅' },
          { id: 'd', label: '1a – 2b – 3a', emoji: '🦜' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Brilian! Komodo bertulang belakang (1a), tidak menyusui (2b), dan bersisik kering (3b → Reptilia).',
        feedbackIncorrect: 'Yuk telusuri pelan-pelan! Komodo adalah reptil: bertulang belakang (1a), tidak menyusui (2b), dan bersisik kering (3b).',
        hint: 'Komodo bertulang belakang (1a), bertelur/tidak menyusui (2b), dan bukan berbulu melainkan bersisik (3b).',
      },
    },
    {
      id: 'klas-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Kingdom Animalia & Tantangan HOTS',
      title: 'Rangkuman Pintar Klasifikasi Makhluk Hidup',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Luar biasa! Sebelum menamatkan ekspedisi biologi hari ini, yuk simpan poin-poin inti dari 4 babak yang baru kita jelajahi!',
      teacherPrompt:
        'Minta siswa menyebutkan 1 contoh spesies dari masing-masing 5 Kingdom sebagai refleksi penutup.',
      keyTakeaway: '8 ciri kehidupan, urutan takson, Binomial Nomenklatur, kunci dikotomi, dan 5 Kingdom adalah pilar taksonomi.',
      mainContent: {
        heading: 'Intisari Klasifikasi Makhluk Hidup',
        bulletPoints: [
          'Makhluk hidup memiliki 8 ciri: bernapas, perlu nutrisi, bergerak, peka rangsang, tumbuh-berkembang, bereproduksi, ekskresi, dan beradaptasi.',
          'Urutan takson: Kingdom → Filum/Divisi → Kelas → Ordo → Famili → Genus → Spesies.',
          'Binomial Nomenklatur: 2 kata Latin; Genus kapital, spesies huruf kecil, ditulis miring/digarisbawahi terpisah.',
          'Kunci dikotomi memuat 2 ciri berlawanan di tiap langkah untuk mengidentifikasi organisme.',
          '5 Kingdom: Monera (prokariotik), Protista (eukariotik sederhana), Fungi (tanpa klorofil), Plantae (berklorofil), Animalia (Vertebrata & Invertebrata).',
        ],
      },
      visualIllustration: 'fable-forest',
    },
    {
      id: 'klas-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Kingdom Animalia & Tantangan HOTS',
      title: 'Ekspedisi Taksonomi Selesai!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Hore! Kamu resmi menjadi Ahli Taksonomi Muda bersama Bubu! Sekarang setiap kali melihat tumbuhan, jamur, atau hewan di sekitar rumah, kamu bisa langsung menebak Kingdom dan ciri uniknya!',
      teacherPrompt:
        'Berikan pujian kepada siswa dan ajak mereka mengamati 3 makhluk hidup di halaman sekolah untuk diklasifikasikan.',
      mainContent: {
        heading: 'Selamat! Kamu Ahli Klasifikasi Makhluk Hidup!',
        subheading: '18 Halaman • 4 Babak IPA Kelas 7 Selesai',
        body: 'Kamu telah menguasai 8 ciri makhluk hidup, kunci dikotomi, tata nama Binomial Nomenklatur, serta karakteristik 5 Kingdom.',
        highlightFact: 'Jaga keanekaragaman hayati Bumi bersama Bubu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
