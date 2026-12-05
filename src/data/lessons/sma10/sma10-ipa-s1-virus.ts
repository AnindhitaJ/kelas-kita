import type { Lesson } from '../../../types/lesson';

export const sma10IpaS1VirusLesson: Lesson = {
  id: 'sma10-ipa-s1-virus',
  slug: 'kode-genetik-tersembunyi-virus-dan-mekanisme-infeksi',
  title: 'Kode Genetik Tersembunyi: Virus & Mekanisme Infeksi',
  subtitle: 'Dari anatomi Bakteriofag, siklus Litik vs Lisogenik, hingga mekanisme vaksin & sistem imun!',
  subject: 'Biologi',
  level: 'SMA',
  grade: 10,
  semester: 1,
  phase: 'Fase E',
  topics: ['Struktur Bakteriofag', 'Siklus Litik & Lisogenik', 'Peranan Virus, Vaksin & Mutasi'],
  estimatedMinutes: 35,
  coverTheme: 'mint',
  coverIllustration: 'bacteriophage-anatomy',
  summary:
    'Kenapa virus disebut "makhluk peralihan" yang bisa dikristalkan seperti benda mati tapi mampu membajak sel hidup? Yuk bedah struktur bakteriofag, siklus litik-lisogenik, vaksin, hingga mutasi varian baru dalam 18 scene seru!',
  learningObjectives: [
    'Menjelaskan sifat aseluler virus dan struktur bagian tubuh Bakteriofag beserta fungsinya.',
    'Membandingkan tahapan dan hasil akhir Siklus Litik vs Siklus Lisogenik.',
    'Mengidentifikasi peranan merugikan dan menguntungkan virus dalam bioteknologi.',
    'Menjelaskan mekanisme kerja vaksin dalam melatih sel memori sistem imun serta fenomena mutasi virus.',
  ],
  tags: ['Virus', 'Bakteriofag', 'Litik Lisogenik', 'Vaksin', 'Biologi SMA Kelas 10'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'vir-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Makhluk Peralihan & Anatomi Virus',
      title: 'Benda Mati atau Makhluk Hidup?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Halo sobat sains Kelas 10! Bubu siap nemenin kamu bedah salah satu entitas paling misterius di Biologi: Virus! Di luar sel inang ia bisa dikristalkan kayak garam, tapi begitu masuk sel hidup, ia langsung menggandakan diri!',
      teacherPrompt:
        'Tanyakan ke kelas: "Mengapa antibiotik yang ampuh membunuh bakteri TIDAK mempan untuk mengobati flu akibat virus?"',
      mainContent: {
        heading: 'Kode Genetik Tersembunyi: Virus',
        subheading: 'Biologi / IPA SMA Kelas 10 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Virus bersifat aseluler (bukan sel) dan parasit obligat intraseluler—ia hanya bisa bereplikasi dengan membajak mesin sel inang yang hidup.',
        highlightFact: 'Ukuran virus 100× lebih kecil dari bakteri (20–300 nm) — hanya bisa dilihat dengan mikroskop elektron!',
      },
      visualIllustration: 'bacteriophage-anatomy',
    },
    {
      id: 'vir-s2',
      order: 2,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Makhluk Peralihan & Anatomi Virus',
      title: 'Anatomi Bakteriofag (Virus Pemakan Bakteri)',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Lihat bentuk Bakteriofag di samping—mirip banget sama wahana pendarat bulan! Setiap bagiannya punya fungsi spesifik untuk menginfeksi bakteri E. coli.',
      teacherPrompt:
        'Tunjuk 4 bagian utama: Kepala (Kapsid), Materi Genetik (DNA/RNA), Selubung Ekor, dan Serabut Ekor.',
      keyTakeaway:
        'Virus hanya memiliki SALAH SATU asam nukleat (DNA saja atau RNA saja) yang dilindungi selubung protein bernama Kapsid.',
      mainContent: {
        heading: '4 Bagian Utama Struktur Bakteriofag',
        bulletPoints: [
          'Kapsid (Kepala): selubung protein pelindung materi genetik & pemberi bentuk virus.',
          'DNA / RNA: kode genetik pembawa instruksi perbanyakan virus.',
          'Selubung Ekor: saluran penyuntik DNA virus ke dalam sel inang.',
          'Serabut Ekor: "kaki" reseptor untuk mengenali dan menempel kuat pada permukaan sel inang.',
        ],
      },
      visualIllustration: 'bacteriophage-anatomy',
    },
    {
      id: 'vir-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Makhluk Peralihan & Anatomi Virus',
      title: 'Ciri Benda Mati vs Ciri Makhluk Hidup pada Virus',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Ini alasan utama kenapa ahli biologi menyebut virus sebagai metaorganisme atau makhluk peralihan:',
      teacherPrompt:
        'Tekankan bahwa virus tidak punya ribosom, sitoplasma, maupun membran sel sendiri.',
      mainContent: {
        heading: 'Sifat Ganda Virus',
        bulletPoints: [
          'Ciri Benda Mati: bukan sel (aseluler), tidak bermetabolisme sendiri, dapat dikristalkan.',
          'Ciri Makhluk Hidup: memiliki asam nukleat (DNA atau RNA) dan mampu bereplikasi di dalam sel inang.',
        ],
      },
      visualIllustration: 'bacteriophage-anatomy',
    },
    {
      id: 'vir-s4',
      order: 4,
      type: 'activity',
      chapterTitle: 'Babak 1: Makhluk Peralihan & Anatomi Virus',
      title: 'Cocokkan Bagian Virus & Fungsinya!',
      backgroundTheme: 'space-purple',
      characterExpression: 'curious',
      dialogueText:
        'Yuk cek pemahaman anatomi Babak 1! Kelompokkan 4 bagian tubuh Bakteriofag berikut ke kelompok Pelindung/Kode Genetik atau Alat Infeksi!',
      teacherPrompt:
        'Ajak siswa menyebutkan fungsi masing-masing bagian saat mengelompokkannya.',
      mainContent: {
        heading: 'Klasifikasi Struktur Bakteriofag',
        subheading: 'Pasangkan tiap bagian tubuh virus ke perannya!',
      },
      visualIllustration: 'bacteriophage-anatomy',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan 4 struktur Bakteriofag berikut ke bagian Kepala (Pelindung & Kode) atau bagian Ekor (Penempel & Penyuntik):',
        zones: [
          { id: 'kepala', title: '🧬 Bagian Kepala (Kode & Pelindung)', hint: 'Melindungi & membawa cetak biru' },
          { id: 'ekor', title: '💉 Bagian Ekor (Alat Infeksi)', hint: 'Menempel & menyuntikkan DNA' },
        ],
        items: [
          { id: 'kapsid', label: 'Kapsid (Pelindung Protein)', emoji: '🛡️', targetZoneId: 'kepala' },
          { id: 'dna', label: 'DNA / RNA (Materi Genetik)', emoji: '🧬', targetZoneId: 'kepala' },
          { id: 'selubung', label: 'Selubung Ekor (Penyuntik)', emoji: '💉', targetZoneId: 'ekor' },
          { id: 'serabut', label: 'Serabut Ekor (Penempel Inang)', emoji: '🕷️', targetZoneId: 'ekor' },
        ],
        feedbackCorrect:
          'Sempurna! Kapsid & DNA berada di kepala, sedangkan Selubung Ekor & Serabut Ekor berperan menempel dan menyuntikkan DNA!',
        feedbackIncorrect:
          'Cek lagi diagram bakteriofag: Kapsid dan DNA ada di bagian Kepala; Selubung dan Serabut ada di bagian Ekor.',
        hint: 'Kapsid & DNA → Kepala; Selubung Ekor & Serabut Ekor → Ekor!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'vir-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Siklus Litik vs Lisogenik',
      title: 'Siklus Litik: 5 Tahap Pembajakan Cepat!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Masuk Babak 2! Ada dua cara virus memperbanyak diri: Siklus Litik (ganas, langsung menghancurkan sel) dan Siklus Lisogenik (diam-diam menyusup). Ini 5 tahap Siklus Litik!',
      teacherPrompt:
        'Bantu siswa menghafal urutan 5 tahap Litik dengan akronim: A-I-S-P-L (Adsorpsi, Injeksi, Sintesis, Perakitan, Lisis)!',
      keyTakeaway:
        '5 Tahap Siklus Litik (A-I-S-P-L): Adsorpsi → Injeksi → Sintesis → Perakitan → Lisis (sel inang pecah!).',
      mainContent: {
        heading: 'Urutan 5 Tahap Siklus Litik',
        bulletPoints: [
          '1. Adsorpsi (menempel) & 2. Injeksi (menyuntikkan DNA virus).',
          '3. Sintesis (membajak sel inang membuat komponen virus baru).',
          '4. Perakitan (merakit virus utuh) & 5. Lisis (sel inang pecah, virus baru keluar!).',
        ],
      },
      visualIllustration: 'lytic-vs-lysogenic',
    },
    {
      id: 'vir-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Siklus Litik vs Lisogenik',
      title: 'Siklus Lisogenik: Penyusupan Diam-Diam (Profag)',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Di Siklus Lisogenik, virus lebih licik! DNA virus menyisip bergabung ke kromosom bakteri membentuk PROFAG. Saat bakteri membelah, DNA virus ikut tercopy tanpa menghancurkan sel!',
      teacherPrompt:
        'Jelaskan bahwa jika kondisi sel inang melemah atau terkena radiasi UV, profag bisa aktif kembali dan masuk ke Siklus Litik.',
      keyTakeaway: 'Siklus Lisogenik membentuk Profag (gabungan DNA virus + DNA bakteri) — sel inang TIDAK langsung pecah.',
      mainContent: {
        heading: 'Ciri Khas Siklus Lisogenik',
        bulletPoints: [
          'Terjadi penggabungan DNA virus dengan kromosom inang → disebut Profag.',
          'Sel inang tetap hidup dan ikut menggandakan profag setiap kali membelah diri.',
          'Jika daya tahan inang turun, siklus dapat beralih menjadi Siklus Litik.',
        ],
      },
      visualIllustration: 'lytic-vs-lysogenic',
    },
    {
      id: 'vir-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Siklus Litik vs Lisogenik',
      title: 'Urutkan 5 Tahap Siklus Litik!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yuk kunci hafalan A-I-S-P-L! Kelompokkan ke-5 tahap Siklus Litik ke Tahap Awal (1–2) dan Tahap Produksi & Akhir (3–5)!',
      teacherPrompt:
        'Minta siswa menyebutkan urutannya 1 sampai 5 dengan lantang.',
      mainContent: {
        heading: 'Posisikan 5 Tahap Siklus Litik',
        subheading: 'Ingat urutan: Adsorpsi → Injeksi → Sintesis → Perakitan → Lisis!',
      },
      visualIllustration: 'lytic-vs-lysogenic',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 5 tahap Siklus Litik ke Tahap Masuk (1–2) atau Tahap Produksi & Pecah (3–5):',
        zones: [
          { id: 'masuk', title: '1️⃣ Tahap Masuk (1–2)', hint: 'Menempel & menyuntikkan DNA' },
          { id: 'produksi', title: '2️⃣ Tahap Produksi & Pecah (3–5)', hint: 'Membuat, merakit & memecah sel' },
        ],
        items: [
          { id: 'adsorpsi', label: '1. Adsorpsi (Menempel)', emoji: '🧲', targetZoneId: 'masuk' },
          { id: 'injeksi', label: '2. Injeksi (Suntik DNA)', emoji: '💉', targetZoneId: 'masuk' },
          { id: 'sintesis', label: '3. Sintesis (Replikasi)', emoji: '⚙️', targetZoneId: 'produksi' },
          { id: 'perakitan', label: '4. Perakitan (Assembly)', emoji: '🧩', targetZoneId: 'produksi' },
          { id: 'lisis', label: '5. Lisis (Sel Pecah)', emoji: '💥', targetZoneId: 'produksi' },
        ],
        feedbackCorrect:
          'Sempurna! Urutan Siklus Litik adalah Adsorpsi → Injeksi → Sintesis → Perakitan → Lisis!',
        feedbackIncorrect:
          'Cek lagi akronim A-I-S-P-L: Adsorpsi & Injeksi adalah tahap masuk, sedangkan Sintesis, Perakitan, dan Lisis adalah tahap produksi & pecah.',
        hint: 'Adsorpsi & Injeksi di kotak kiri; Sintesis, Perakitan, Lisis di kotak kanan!',
      },
    },
    {
      id: 'vir-s8',
      order: 8,
      type: 'explanation',
      chapterTitle: 'Babak 2: Siklus Litik vs Lisogenik',
      title: 'Perbandingan Cepat Litik vs Lisogenik',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Biar makin tajam buat soal UTBK, cek perbedaan hasil akhir kedua siklus ini dalam satu tarikan napas!',
      teacherPrompt:
        'Tekankan perbedaan kondisi akhir sel inang: Litik = hancur (mati); Lisogenik = tetap hidup membawa profag.',
      mainContent: {
        heading: 'Litik vs Lisogenik dalam 2 Poin',
        bulletPoints: [
          'Siklus Litik: waktu relatif cepat, TIDAK ada tahap profag, sel inang hancur/mati.',
          'Siklus Lisogenik: waktu lebih lama, ADA tahap profag, sel inang tetap hidup & membelah.',
        ],
      },
      visualIllustration: 'lytic-vs-lysogenic',
    },
    {
      id: 'vir-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Siklus Litik vs Lisogenik',
      title: 'True or False: Hasil Akhir Litik & Lisogenik!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Uji ketelitianmu! Baca pernyataan tentang profag dan siklus litik di bawah ini—BENAR atau SALAH?',
      teacherPrompt:
        'Minta kelas menjawab tegas BENAR atau SALAH.',
      mainContent: {
        heading: 'Cek Perbedaan Litik & Lisogenik',
        subheading: 'Perhatikan di siklus mana profag terbentuk!',
      },
      visualIllustration: 'lytic-vs-lysogenic',
      interaction: {
        type: 'true-false',
        statement:
          'Pada Siklus Lisogenik, sel inang langsung pecah (lisis) setelah virus menyuntikkan DNA-nya tanpa membentuk profag.',
        correctAnswer: false,
        feedbackCorrect:
          'Tepat! Pernyataan itu SALAH karena sel inang pecah (lisis) terjadi pada Siklus LITIK, sedangkan Siklus Lisogenik justru membentuk profag tanpa langsung memecah sel.',
        feedbackIncorrect:
          'Eits, kebalik nih! Sel inang langsung pecah itu ciri Siklus LITIK, bukan Lisogenik!',
        hint: 'Lisogenik membentuk Profag (sel tetap hidup); Litik yang memecah sel (Lisis)!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'vir-s10',
      order: 10,
      type: 'content',
      chapterTitle: 'Babak 3: Peranan Virus, Vaksin & Sistem Imun',
      title: 'Peranan Merugikan Virus di Alam',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Masuk Babak 3! Virus bisa menyerang manusia, hewan, hingga tumbuhan. Ini contoh yang paling sering keluar di ujian Biologi:',
      teacherPrompt:
        'Tekankan nama virus & inangnya: HIV (sel T sistem imun), Dengue (DBD lewat nyamuk Aedes aegypti), TMV (daun tembakau).',
      mainContent: {
        heading: 'Penyakit Viral pada Manusia, Hewan & Tumbuhan',
        bulletPoints: [
          'Manusia: HIV (menyerang limfosit T), Influenza, Dengue/DBD, Rabies, SARS-CoV-2.',
          'Hewan: Flu Burung (Avian Influenza), Penyakit Mulut & Kuku (PMK) pada sapi.',
          'Tumbuhan: TMV (Tobacco Mosaic Virus pada daun tembakau), Tungro (pada padi).',
        ],
      },
      visualIllustration: 'bacteriophage-anatomy',
    },
    {
      id: 'vir-s11',
      order: 11,
      type: 'content',
      chapterTitle: 'Babak 3: Peranan Virus, Vaksin & Sistem Imun',
      title: 'Sisi Baik: Virus dalam Bioteknologi Modern!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Jangan salah! Ilmuwan bioteknologi ternyata bisa "menjinakkan" virus untuk menolong manusia—dari membuat vaksin hingga terapi gen!',
      teacherPrompt:
        'Beri contoh nyata: terapi fag (bakteriofag) digunakan membasmi bakteri kebal antibiotik!',
      keyTakeaway:
        'Manfaat Virus: Pembuatan Vaksin, Vektor Terapi Gen, Produksi Interferon, dan Bakteriofag Pembasmi Bakteri Patogen.',
      mainContent: {
        heading: 'Peranan Menguntungkan Virus',
        bulletPoints: [
          'Pembuatan Vaksin (virus dilemahkan/dimatikan untuk melatih kekebalan tubuh).',
          'Terapi Gen (virus jinak dijadikan kurir untuk memperbaiki gen rusak).',
          'Terapi Fag (bakteriofag membantu membunuh bakteri berbahaya).',
        ],
      },
      visualIllustration: 'vaccine-immunity',
    },
    {
      id: 'vir-s12',
      order: 12,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Peranan Virus, Vaksin & Sistem Imun',
      title: 'Bagaimana Vaksin Melatih Sel Memori Imun?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Bayangin vaksin itu kayak "latihan tanding" untuk tentara sistem imun kita! Karena sudah kenal ciri virusnya lebih dulu, tubuh membentuk Sel Memori yang siap menyerang kilat jika virus asli datang!',
      teacherPrompt:
        'Tekankan bedanya Vaksin (pencegahan / melatih imun aktif) vs Obat/Antibiotik.',
      keyTakeaway:
        'Vaksin memicu sistem imun membentuk Antibodi & Sel Memori tanpa harus mengalami sakit parah terlebih dahulu.',
      mainContent: {
        heading: 'Mekanisme Kerja Vaksin',
        bulletPoints: [
          '1. Antigen virus yang dilemahkan/fragmen protein dikenalkan ke tubuh.',
          '2. Sistem imun memproduksi antibodi spesifik dan menyimpan Sel Memori.',
          '3. Saat virus asli masuk, Sel Memori langsung merespons cepat menetralkan infeksi!',
        ],
      },
      visualIllustration: 'vaccine-immunity',
    },
    {
      id: 'vir-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 3: Peranan Virus, Vaksin & Sistem Imun',
      title: 'Mengapa Antibiotik Tidak Mempan untuk Virus?',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Antibiotik bekerja dengan menghancurkan dinding sel dan ribosom bakteri. Karena virus TIDAK punya dinding sel maupun ribosom, antibiotik tidak berpengaruh sama sekali pada infeksi virus!',
      teacherPrompt:
        'Ingatkan bahaya resistensi antibiotik jika diminum sembarangan saat flu biasa.',
      mainContent: {
        heading: 'Fakta Medis Penting',
        bulletPoints: [
          'Antibiotik = khusus infeksi BAKTERI (merusak dinding sel/ribosom bakteri).',
          'Infeksi virus ditangani dengan pencegahan vaksin, istirahat, daya tahan tubuh, atau antivirus spesifik.',
        ],
      },
      visualIllustration: 'vaccine-immunity',
    },
    {
      id: 'vir-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Peranan Virus, Vaksin & Sistem Imun',
      title: 'Studi Kasus Pencegahan Penyakit Viral!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Uji pemahaman Babak 3! Langkah manakah yang paling tepat untuk mencegah penyebaran Demam Berdarah (virus Dengue) dan infeksi virus pernapasan?',
      teacherPrompt:
        'Ajak siswa menganalisis opsi yang benar-benar sesuai mekanisme biologi virus.',
      mainContent: {
        heading: 'Kuis Pencegahan Infeksi Virus',
        subheading: 'Pilih strategi pencegahan yang paling tepat secara ilmiah!',
      },
      visualIllustration: 'vaccine-immunity',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Strategi ilmiah yang tepat untuk mencegah penyakit akibat virus adalah...',
        options: [
          { id: 'a', label: 'Vaksinasi untuk melatih sel memori imun & memutus vektor/penularan', emoji: '🛡️' },
          { id: 'b', label: 'Minum antibiotik setiap hari meski sedang sehat', emoji: '💊' },
          { id: 'c', label: 'Membiarkan genangan air agar nyamuk Aedes berkembang biak', emoji: '🦟' },
          { id: 'd', label: 'Menganggap semua virus pasti merupakan bakteri kecil', emoji: '❌' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat sekali! Vaksinasi melatih sel memori imun dan memutus rantai penularan (seperti 3M Plus untuk DBD) adalah kunci pencegahan virus!',
        feedbackIncorrect:
          'Ingat: antibiotik tidak membunuh virus! Pencegahan terbaik adalah vaksinasi dan memutus jalur penularan.',
        hint: 'Cari opsi yang menyebut vaksinasi dan memutus rantai penularan!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'vir-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Mutasi Varian & Misi Penguasaan',
      title: 'Analisis Kasus: Mengapa Muncul Varian Virus Baru?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Pernah dengar istilah "mutasi" pada virus influenza atau koronavirus? Saat virus RNA menyalin kode genetiknya super cepat, sering terjadi salah ketik (mutasi) yang mengubah bentuk protein permukaannya!',
      teacherPrompt:
        'Jelaskan mengapa vaksin flu musiman perlu diperbarui secara berkala karena tingginya laju mutasi virus RNA.',
      mainContent: {
        heading: 'Mengapa Virus RNA Cepat Bermutasi?',
        bulletPoints: [
          'Enzim penyalin virus RNA jarang memiliki sistem koreksi kesalahan (proofreading).',
          'Perubahan kecil pada kode genetik mengubah protein permukaan → muncul varian baru.',
          'Vaksin booster & pembaruan vaksin membantu sistem imun mengenali varian terbaru.',
        ],
      },
      visualIllustration: 'bacteriophage-anatomy',
    },
    {
      id: 'vir-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Mutasi Varian & Misi Penguasaan',
      title: 'Soal Bonus (+15 XP): Analisis Kasus Biologi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus tipe UTBK (+15 XP)! Mengapa virus HIV sangat berbahaya bagi penderita AIDS?',
      teacherPrompt:
        'Kaitkan dengan sel target spesifik yang diserang HIV (sel limfosit T helper pada sistem kekebalan tubuh).',
      mainContent: {
        heading: 'Analisis Target Sel HIV (+15 XP Bonus!)',
        subheading: 'Sel apa yang dilumpuhkan oleh virus HIV?',
      },
      visualIllustration: 'vaccine-immunity',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Alasan utama virus HIV melemahkan tubuh penderita AIDS adalah karena HIV menyerang...',
        options: [
          { id: 'a', label: 'Sel darah putih (Limfosit T) yang mengatur sistem kekebalan tubuh', emoji: '🎯' },
          { id: 'b', label: 'Sel tulang keras pada rangka kaki', emoji: '🦴' },
          { id: 'c', label: 'Kloroplas pada sel tumbuhan hijau', emoji: '🌿' },
          { id: 'd', label: 'Enamel gigi pada rongga mulut', emoji: '🦷' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Brilian! HIV menyerang sel Limfosit T (CD4+) sehingga pertahanan imun tubuh melemah dan rentan terhadap infeksi oportunistik.',
        feedbackIncorrect:
          'Ingat kepanjangan HIV: Human Immunodeficiency Virus — target utamanya adalah sel sistem imun (Limfosit T)!',
        hint: 'HIV menyerang sel darah putih (Limfosit T) di sistem kekebalan tubuh!',
        isBonus: true,
      },
    },
    {
      id: 'vir-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Mutasi Varian & Misi Penguasaan',
      title: 'Rangkuman Lengkap Bab Virus Fase E',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene Biologi tuntas dengan mulus! Ini 4 poin inti Bab Virus yang wajib kamu simpan.',
      teacherPrompt:
        'Minta siswa menyebutkan kembali urutan A-I-S-P-L dan 2 manfaat virus dalam bioteknologi.',
      mainContent: {
        heading: '4 Poin Kunci Materi Virus',
        bulletPoints: [
          'Aseluler, hanya punya DNA atau RNA, terlindungi kapsid (Bakteriofag).',
          'Litik (A-I-S-P-L, sel inang pecah) vs Lisogenik (membentuk profag, sel tetap hidup).',
          'Merugikan (HIV, Dengue, TMV) vs Menguntungkan (vaksin, terapi gen, terapi fag).',
          'Vaksin melatih sel memori imun; virus RNA cepat bermutasi membentuk varian baru.',
        ],
      },
      visualIllustration: 'bacteriophage-anatomy',
    },
    {
      id: 'vir-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Mutasi Varian & Misi Penguasaan',
      title: 'Virology Explorer! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Keren abis!! Kamu baru saja menuntaskan 18 scene Virus & Mekanisme Infeksi Kelas 10! Siap menghadapi ulangan Biologi dan UTBK!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Bab Virus Fase E Tuntas!',
        subheading: 'Kompetensi Biologi SMA Kelas 10 yang dikuasai:',
        bulletPoints: [
          'Struktur Bakteriofag dan sifat aseluler virus.',
          'Siklus Litik (A-I-S-P-L) vs Siklus Lisogenik (profag).',
          'Peranan virus, mekanisme vaksin, dan mutasi varian.',
        ],
        highlightFact: 'Lencana "Virology Explorer Fase E" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
