import type { Lesson } from '../../../types/lesson';

export const sma11EkoS2InflasiLesson: Lesson = {
  id: 'sma11-eko-s2-inflasi',
  slug: 'uang-inflasi-dan-strategi-mengendalikan-ekonomi',
  title: 'Uang, Inflasi & Strategi Mengendalikan Ekonomi',
  subtitle: 'Dari harga bakso Rp1.000 vs Rp15.000, menghitung IHK, Demand-Pull vs Cost-Push, hingga kebijakan BI & APBN!',
  subject: 'Ekonomi',
  level: 'SMA',
  grade: 11,
  semester: 2,
  phase: 'Fase F',
  topics: ['Inflasi & Perhitungan IHK', 'Demand-Pull vs Cost-Push', 'Kebijakan Moneter (BI) & Fiskal'],
  estimatedMinutes: 35,
  coverTheme: 'yellow',
  coverIllustration: 'inflation-bakso',
  summary:
    'Kenapa dulu semangkuk bakso cuma Rp1.000 tapi sekarang Rp15.000? Yuk bedah tuntas konsep Inflasi, cara menghitung IHK, pihak yang diuntungkan/dirugikan, hingga strategi Bank Indonesia & Pemerintah mengendalikan ekonomi!',
  learningObjectives: [
    'Memahami konsep Inflasi vs Deflasi dan menghitung laju inflasi dari Indeks Harga Konsumen (IHK).',
    'Membedakan penyebab inflasi Demand-Pull vs Cost-Push serta klasifikasi tingkat keparahannya.',
    'Mengidentifikasi dampak inflasi bagi pihak yang diuntungkan dan dirugikan.',
    'Membedakan instrumen Kebijakan Moneter (Bank Indonesia) dan Kebijakan Fiskal (Pemerintah).',
  ],
  tags: ['Inflasi', 'IHK', 'Kebijakan Moneter', 'Kebijakan Fiskal', 'Ekonomi SMA Kelas 11'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'inf-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Konsep Inflasi & Menghitung IHK',
      title: 'Misteri Bakso Rp1.000 Jadi Rp15.000!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Halo teman-teman Kelas 11! Bubu siap jadi partner diskusi Ekonomimu. Pernah dengar cerita orang tua kalau dulu semangkuk bakso cuma Rp1.000, tapi sekarang Rp15.000? Itulah efek nyata Inflasi!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau hanya harga cabai saja yang naik selama 2 hari saat hujan lebat, apakah itu sudah disebut inflasi?" (Belum, harus umum & terus-menerus!).',
      mainContent: {
        heading: 'Uang, Inflasi & Strategi Ekonomi',
        subheading: 'Ekonomi SMA Kelas 11 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Memahami inflasi dan kebijakan ekonomi bukan cuma penting buat nilai ujian & UTBK, tapi juga bekal cerdas mengelola keuangan pribadi di masa depan!',
        highlightFact: 'Siap tuntasin 4 Babak dari konsep dasar hingga simulasi menjadi Gubernur Bank Sentral!',
      },
      visualIllustration: 'inflation-bakso',
    },
    {
      id: 'inf-s2',
      order: 2,
      type: 'content',
      chapterTitle: 'Babak 1: Konsep Inflasi & Menghitung IHK',
      title: 'Inflasi vs Deflasi: 3 Syarat Wajib Inflasi',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Catat 3 kata kunci sakti definisi Inflasi: (1) Kenaikan harga, (2) Bersifat UMUM (mayoritas barang/jasa), dan (3) Berlangsung TERUS-MENERUS!',
      teacherPrompt:
        'Bandingkan dengan Deflasi (penurunan harga umum terus-menerus yang juga berbahaya karena bisa melesukan produksi).',
      keyTakeaway:
        'Inflasi = kenaikan harga barang & jasa secara UMUM dan TERUS-MENERUS (daya beli uang turun). Kebalikannya: Deflasi.',
      mainContent: {
        heading: 'Membedakan Inflasi & Deflasi',
        bulletPoints: [
          'Inflasi: harga umum naik terus-menerus → nilai/daya beli uang menurun.',
          'Deflasi: harga umum turun terus-menerus → konsumen menunda belanja, bisnis melambat.',
        ],
      },
      visualIllustration: 'inflation-bakso',
    },
    {
      id: 'inf-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Konsep Inflasi & Menghitung IHK',
      title: 'Menghitung Laju Inflasi dari IHK',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Badan Pusat Statistik (BPS) mengukur inflasi menggunakan Indeks Harga Konsumen (IHK). Rumusnya super rapi dan sering banget keluar di ujian!',
      teacherPrompt:
        'Tulis contoh: IHK tahun lalu = 100, IHK tahun ini = 105 → Laju Inflasi = ((105 - 100) / 100) × 100% = 5%!',
      keyTakeaway:
        'Laju Inflasi = [(IHKₙ - IHKₙ₋₁) / IHKₙ₋₁] × 100%.',
      mainContent: {
        heading: 'Langkah Hitung Laju Inflasi',
        bulletPoints: [
          'IHKₙ = Indeks Harga Konsumen periode sekarang.',
          'IHKₙ₋₁ = Indeks Harga Konsumen periode sebelumnya.',
          'Contoh: IHK naik dari 100 ke 105 → (5 / 100) × 100% = 5% (Inflasi Ringan).',
        ],
      },
      visualIllustration: 'inflation-bakso',
    },
    {
      id: 'inf-s4',
      order: 4,
      type: 'activity',
      chapterTitle: 'Babak 1: Konsep Inflasi & Menghitung IHK',
      title: 'Hitung Persentase Kenaikan IHK!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Giliranmu jadi analis BPS! Jika IHK tahun 2024 adalah 120 dan naik menjadi 126 pada tahun 2025, berapakah laju inflasinya?',
      teacherPrompt:
        'Bimbing siswa: ((126 - 120) / 120) × 100% = (6 / 120) × 100% = 5%!',
      mainContent: {
        heading: 'Hitung Laju Inflasi dari IHK 120 → 126',
        subheading: '[(126 - 120) / 120] × 100% = (6 / 120) × 100%',
      },
      visualIllustration: 'inflation-bakso',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Dengan kenaikan IHK dari 120 menjadi 126, maka laju inflasi tahun tersebut adalah ',
        sentenceAfter: '%.',
        acceptedAnswers: ['5', '5%'],
        wordBank: ['5', '6', '10', '12'],
        placeholder: 'Persen...',
        feedbackCorrect:
          'Akurat banget! (126 - 120) / 120 × 100% = 6 / 120 × 100% = 5%!',
        feedbackIncorrect:
          'Hati-hati jangan langsung ambil selisih 6 ya! Bagi selisihnya (6) dengan IHK awal (120), lalu kali 100%!',
        hint: '6 dibagi 120 = 1/20 = 0,05 → dikali 100% = 5%!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'inf-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Penyebab, Jenis & Dampak Inflasi',
      title: 'Demand-Pull vs Cost-Push Inflation',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Masuk Babak 2! Kenapa inflasi bisa terjadi? Lihat dua grafik di samping: bisa karena permintaan belanja meledak (Demand-Pull) atau biaya produksi/BBM naik (Cost-Push)!',
      teacherPrompt:
        'Tunjuk pergeseran kurva: Demand-Pull = kurva Permintaan (D) geser kanan; Cost-Push = kurva Penawaran (S) geser kiri!',
      keyTakeaway:
        'Demand-Pull = permintaan agregat melonjak (misal menjelang Lebaran).  |  Cost-Push = biaya produksi/BBM/bahan baku naik.',
      mainContent: {
        heading: '2 Penyebab Utama Inflasi',
        bulletPoints: [
          'Demand-Pull Inflation: uang beredar banyak / belanja masyarakat melonjak melebihi stok barang.',
          'Cost-Push Inflation: harga BBM, listrik, upah, atau bahan baku naik → produsen menaikkan harga jual.',
        ],
      },
      visualIllustration: 'demand-pull-cost-push',
    },
    {
      id: 'inf-s6',
      order: 6,
      type: 'content',
      chapterTitle: 'Babak 2: Penyebab, Jenis & Dampak Inflasi',
      title: '4 Tingkat Keparahan Inflasi',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Inflasi punya 4 level keparahan per tahun! Inflasi ringan justru sering dianggap wajar karena memicu produsen semangat berproduksi, tapi Hiperinflasi bisa melumpuhkan negara!',
      teacherPrompt:
        'Ingatkan angka batasnya: < 10% (Ringan), 10–30% (Sedang), 30–100% (Berat), > 100% (Hiperinflasi).',
      keyTakeaway:
        'Ringan (<10%) · Sedang (10%–30%) · Berat (30%–100%) · Hiperinflasi (>100% per tahun).',
      mainContent: {
        heading: 'Klasifikasi Inflasi Berdasarkan Keparahan',
        bulletPoints: [
          'Ringan (< 10%/tahun): masih terkendali dan wajar (target BI biasanya ~2–4%).',
          'Sedang (10%–30%): mulai menurunkan daya beli masyarakat berpenghasilan tetap.',
          'Berat (30%–100%) & Hiperinflasi (> 100%): kepercayaan terhadap mata uang merosot drastis!',
        ],
      },
      visualIllustration: 'demand-pull-cost-push',
    },
    {
      id: 'inf-s7',
      order: 7,
      type: 'explanation',
      chapterTitle: 'Babak 2: Penyebab, Jenis & Dampak Inflasi',
      title: 'Siapa yang Diuntungkan & Dirugikan Saat Inflasi?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Menariknya, inflasi nggak merugikan semua orang secara sama! Ada pihak yang justru diuntungkan sementara pihak lain paling terasa dampaknya.',
      teacherPrompt:
        'Jelaskan kenapa Debitur (peminjam uang dengan bunga tetap) diuntungkan: nilai riil uang yang dikembalikan terasa lebih ringan dibanding saat meminjam!',
      mainContent: {
        heading: 'Peta Dampak Inflasi',
        bulletPoints: [
          'Dirugikan: Pegawai bergaji tetap, pensiunan, penabung uang tunai, dan Kreditur (pemberi pinjaman bunga tetap).',
          'Diuntungkan: Debitur (peminjam bunga tetap), pemilik aset riil (tanah/emas), dan pedagang/eksportir tertentu.',
        ],
      },
      visualIllustration: 'inflation-bakso',
    },
    {
      id: 'inf-s8',
      order: 8,
      type: 'activity',
      chapterTitle: 'Babak 2: Penyebab, Jenis & Dampak Inflasi',
      title: 'Pilah Pihak Diuntungkan vs Dirugikan Inflasi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yuk uji naluri ekonomimu! Kelompokkan 4 pihak berikut ke kotak Diuntungkan atau Dirugikan saat terjadi inflasi tinggi!',
      teacherPrompt:
        'Ajak siswa menganalisis dampak daya beli pada masing-masing peran.',
      mainContent: {
        heading: 'Klasifikasi Dampak Inflasi',
        subheading: 'Pilah siapa yang diuntungkan dan siapa yang dirugikan!',
      },
      visualIllustration: 'inflation-bakso',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 4 pihak berikut ke kelompok Diuntungkan atau Dirugikan oleh inflasi:',
        zones: [
          { id: 'untung', title: '📈 Relatif Diuntungkan', hint: 'Nilai riil utang turun / harga aset naik' },
          { id: 'rugi', title: '📉 Dirugikan Inflasi', hint: 'Daya beli pendapatan/piutang menurun' },
        ],
        items: [
          { id: 'debitur', label: 'Debitur (Peminjam Bunga Tetap)', emoji: '💳', targetZoneId: 'untung' },
          { id: 'eksportir', label: 'Eksportir / Pemilik Aset Emas', emoji: '📦', targetZoneId: 'untung' },
          { id: 'pegawai', label: 'Pegawai Gaji Tetap', emoji: '👔', targetZoneId: 'rugi' },
          { id: 'kreditur', label: 'Kreditur (Pemberi Pinjaman)', emoji: '🏦', targetZoneId: 'rugi' },
        ],
        feedbackCorrect:
          'Tepat banget! Debitur & pemilik aset/eksportir cenderung diuntungkan, sedangkan pegawai gaji tetap & kreditur dirugikan karena daya beli uang menyusut.',
        feedbackIncorrect:
          'Ingat: Pegawai gaji tetap & Kreditur menerima uang tetap saat harga naik (Dirugikan), sedangkan Debitur membayar cicilan dengan nilai riil lebih ringan (Diuntungkan).',
        hint: 'Debitur & Eksportir = Diuntungkan; Pegawai Gaji Tetap & Kreditur = Dirugikan!',
      },
    },
    {
      id: 'inf-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Penyebab, Jenis & Dampak Inflasi',
      title: 'Cek Cepat: Demand-Pull vs Cost-Push!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Jika harga minyak dunia dan BBM naik tajam sehingga ongkos angkut dan harga bahan pokok ikut melonjak, jenis inflasi apakah itu?',
      teacherPrompt:
        'Ingatkan kata kunci "biaya produksi / BBM naik" → Cost-Push Inflation!',
      mainContent: {
        heading: 'Identifikasi Penyebab Inflasi',
        subheading: 'Kenaikan harga BBM memicu kenaikan biaya distribusi & produksi!',
      },
      visualIllustration: 'demand-pull-cost-push',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Kenaikan harga barang akibat melonjaknya harga BBM dan biaya produksi disebut...',
        options: [
          { id: 'a', label: 'Cost-Push Inflation (Inflasi Dorongan Biaya)', emoji: '⛽' },
          { id: 'b', label: 'Demand-Pull Inflation (Inflasi Tarikan Permintaan)', emoji: '🛒' },
          { id: 'c', label: 'Deflasi Musiman', emoji: '📉' },
          { id: 'd', label: 'Revaluasi Mata Uang', emoji: '💱' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Spot on! Lonjakan biaya produksi (BBM, listrik, bahan baku) mendorong harga jual naik → Cost-Push Inflation!',
        feedbackIncorrect:
          'Kata kuncinya adalah "biaya produksi (cost)" yang mendorong harga naik → Cost-Push Inflation!',
        hint: 'Cost = Biaya → Cost-Push Inflation!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'inf-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Kebijakan Moneter (BI) & Fiskal',
      title: 'Peran Bank Indonesia: Kebijakan Moneter Kontraktif',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Gimana cara mengerem inflasi yang kepanasan? Bank Indonesia (BI) memakai Kebijakan Moneter Kontraktif untuk mengurangi jumlah uang beredar!',
      teacherPrompt:
        'Jelaskan 3 instrumen utama BI: menaikkan BI Rate (suku bunga acuan), Operasi Pasar Terbuka (menjual SBI/SBN), dan menaikkan Giro Wajib Minimum (GWM).',
      keyTakeaway:
        'Kebijakan Moneter Kontraktif (BI) untuk rem inflasi: Naikkan BI Rate · Jual Surat Berharga (OPT) · Naikkan GWM.',
      mainContent: {
        heading: '3 Senjata Bank Indonesia Menahan Inflasi',
        bulletPoints: [
          'Menaikkan Suku Bunga (BI Rate) → masyarakat lebih suka menabung daripada berutang/belanja.',
          'Operasi Pasar Terbuka (OPT) → BI menjual surat berharga (SBI/SBN) untuk menyerap uang beredar.',
          'Menaikkan Giro Wajib Minimum (GWM) → mengurangi kapasitas bank menyalurkan kredit.',
        ],
      },
      visualIllustration: 'monetary-vs-fiscal',
    },
    {
      id: 'inf-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Kebijakan Moneter (BI) & Fiskal',
      title: 'Peran Pemerintah: Kebijakan Fiskal (APBN)',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Sementara BI mengatur uang & perbankan, Pemerintah (Kementerian Keuangan) ikut turun tangan lewat Kebijakan Fiskal menggunakan APBN (Pajak & Belanja Negara)!',
      teacherPrompt:
        'Tekankan perbedaan pelakunya: Moneter = Bank Sentral (BI); Fiskal = Pemerintah (APBN: Pajak & Pengeluaran Pemerintah).',
      keyTakeaway:
        'Kebijakan Fiskal Kontraktif (Pemerintah) untuk rem inflasi: Mengurangi Belanja Negara (APBN) & Menaikkan Tarif Pajak.',
      mainContent: {
        heading: '2 Senjata Fiskal Pemerintah (APBN)',
        bulletPoints: [
          'Mengurangi/menghemat Belanja Pemerintah agar permintaan agregat tidak terlalu panas.',
          'Menaikkan tarif pajak tertentu untuk mengurangi kelebihan daya beli sementara.',
          'Operasi pasar pangan & subsidi tepat sasaran untuk menjaga stabilitas pasokan.',
        ],
      },
      visualIllustration: 'monetary-vs-fiscal',
    },
    {
      id: 'inf-s12',
      order: 12,
      type: 'activity',
      chapterTitle: 'Babak 3: Kebijakan Moneter (BI) & Fiskal',
      title: 'Sortir Instrumen: Moneter (BI) vs Fiskal (Pemerintah)!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Soal wajib UTBK Ekonomi nih! Kelompokkan 6 instrumen kebijakan berikut ke kotak Moneter (Bank Indonesia) atau Fiskal (Pemerintah)!',
      teacherPrompt:
        'Ajak siswa membedakan kata kunci perbankan/suku bunga (Moneter) vs pajak/APBN/subsidi (Fiskal).',
      mainContent: {
        heading: 'Klasifikasi Instrumen Moneter vs Fiskal',
        subheading: 'Jangan sampai tertukar antara peran BI dan Pemerintah!',
      },
      visualIllustration: 'monetary-vs-fiscal',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 instrumen berikut ke Kebijakan Moneter (BI) atau Kebijakan Fiskal (Pemerintah):',
        zones: [
          { id: 'moneter', title: '🏦 Kebijakan Moneter (BI)', hint: 'Suku bunga, GWM, Surat Berharga' },
          { id: 'fiskal', title: '🏛️ Kebijakan Fiskal (Pemerintah)', hint: 'Pajak, Belanja Negara, APBN' },
        ],
        items: [
          { id: 'birate', label: 'Menaikkan Suku Bunga BI Rate', emoji: '📊', targetZoneId: 'moneter' },
          { id: 'pajak', label: 'Mengatur Tarif Pajak (PPN/PPh)', emoji: '🧾', targetZoneId: 'fiskal' },
          { id: 'opt', label: 'Menjual SBI (Operasi Pasar Terbuka)', emoji: '📜', targetZoneId: 'moneter' },
          { id: 'apbn', label: 'Menghemat Belanja Negara (APBN)', emoji: '🏛️', targetZoneId: 'fiskal' },
          { id: 'gwm', label: 'Menaikkan Giro Wajib Minimum (GWM)', emoji: '🏦', targetZoneId: 'moneter' },
          { id: 'subsidi', label: 'Penyaluran Subsidi Tepat Sasaran', emoji: '🤝', targetZoneId: 'fiskal' },
        ],
        feedbackCorrect:
          'Sempurna! BI Rate, OPT, dan GWM adalah instrumen Moneter BI; sedangkan Pajak, APBN, dan Subsidi adalah instrumen Fiskal Pemerintah!',
        feedbackIncorrect:
          'Cek lagi pelakunya: hal terkait suku bunga, bank, & SBI = Moneter (BI); hal terkait pajak, APBN, & subsidi = Fiskal (Pemerintah).',
        hint: 'BI Rate, SBI, GWM → Moneter; Pajak, APBN, Subsidi → Fiskal!',
      },
    },
    {
      id: 'inf-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 3: Kebijakan Moneter (BI) & Fiskal',
      title: 'Sinergi BI + Pemerintah = Stabilitas Harga',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Di dunia nyata, kebijakan moneter dan fiskal bekerja seperti dua sayap pesawat—keduanya berkoordinasi menjaga inflasi tetap rendah dan pertumbuhan ekonomi sehat!',
      teacherPrompt:
        'Ceritakan sekilas tentang Tim Pengendalian Inflasi Daerah (TPID) yang memantau harga beras, cabai, dan distribusi antarwilayah.',
      mainContent: {
        heading: 'Mengapa Perlu Sinergi?',
        bulletPoints: [
          'Moneter efektif menahan kelebihan uang beredar dan menjaga stabilitas nilai Rupiah.',
          'Fiskal efektif menjaga kelancaran pasokan pangan, logistik, dan bantuan bagi warga rentan.',
        ],
      },
      visualIllustration: 'monetary-vs-fiscal',
    },
    {
      id: 'inf-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Kebijakan Moneter (BI) & Fiskal',
      title: 'True or False: Operasi Pasar Terbuka saat Inflasi!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Cek logika moneter! Saat terjadi inflasi tinggi, apakah Bank Indonesia sebaiknya MENJUAL surat berharga (SBI/SBN) ke masyarakat?',
      teacherPrompt:
        'Logikanya: saat BI MENJUAL surat berharga, masyarakat membayar pakai uang → uang beredar tertarik masuk ke BI → inflasi mereda!',
      mainContent: {
        heading: 'Uji Logika Operasi Pasar Terbuka',
        subheading: 'Pikirkan ke mana arah mengalirnya uang tunai!',
      },
      visualIllustration: 'monetary-vs-fiscal',
      interaction: {
        type: 'true-false',
        statement:
          'Untuk meredam inflasi tinggi, Bank Indonesia MENJUAL surat berharga (SBI/SBN) agar uang beredar di masyarakat terserap kembali ke bank sentral.',
        correctAnswer: true,
        feedbackCorrect:
          'Tepat sekali! Menjual surat berharga = menyerap uang tunai dari masyarakat sehingga jumlah uang beredar berkurang dan inflasi melandai.',
        feedbackIncorrect:
          'Bayangkan transaksi jual-beli: ketika BI menjual surat berharga, masyarakat menyerahkan uangnya ke BI → uang beredar berkurang!',
        hint: 'BI Jual surat berharga → uang masuk ke BI → uang beredar berkurang!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'inf-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Simulasi Gubernur BI & Misi Penguasaan',
      title: 'Simulasi: Kamu Gubernur Bank Sentral!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Bayangkan kamu Gubernur Bank Indonesia. Tiba-tiba inflasi pangan & konsumsi melonjak menembus 9% karena permintaan membludak dan kredit konsumtif terlalu longgar. Langkah apa yang kamu ambil?',
      teacherPrompt:
        'Ajak siswa merumuskan paket respons: menaikkan BI Rate secara terukur, menyerap likuiditas lewat OPT, dan berkoordinasi dengan Pemerintah untuk operasi pasar pangan.',
      mainContent: {
        heading: 'Keputusan Strategis Bank Sentral',
        bulletPoints: [
          'Menaikkan BI Rate secara terukur untuk meredam kredit konsumtif berlebihan.',
          'Menjual surat berharga negara/BI untuk menyerap kelebihan uang beredar.',
          'Berkoordinasi dengan Pemerintah menjaga kelancaran distribusi pangan nasional.',
        ],
      },
      visualIllustration: 'monetary-vs-fiscal',
    },
    {
      id: 'inf-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Simulasi Gubernur BI & Misi Penguasaan',
      title: 'Soal Bonus (+15 XP): Analisis Kebijakan UTBK!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus tipe UTBK (+15 XP)! Kombinasi kebijakan manakah yang paling tepat untuk mengatasi inflasi tinggi (kebijakan kontraktif)?',
      teacherPrompt:
        'Pastikan siswa memilih pasangan kontraktif: menaikkan suku bunga (Moneter) + mengurangi belanja negara (Fiskal).',
      mainContent: {
        heading: 'Paket Kebijakan Anti-Inflasi (+15 XP!)',
        subheading: 'Pilih kombinasi Moneter + Fiskal yang bersifat KONTRAKTIF!',
      },
      visualIllustration: 'monetary-vs-fiscal',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Kombinasi kebijakan Moneter dan Fiskal yang tepat untuk menekan laju inflasi tinggi adalah...',
        options: [
          { id: 'a', label: 'Menaikkan BI Rate dan menghemat belanja negara (APBN)', emoji: '🎯' },
          { id: 'b', label: 'Menurunkan BI Rate dan mencetak uang baru sebanyak-banyaknya', emoji: '💸' },
          { id: 'c', label: 'Menurunkan GWM dan menurunkan seluruh tarif pajak', emoji: '📈' },
          { id: 'd', label: 'Membeli kembali surat berharga dan memperbesar defisit APBN', emoji: '❌' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Brilian! Menaikkan BI Rate (moneter kontraktif) + menghemat belanja negara (fiskal kontraktif) adalah paket klasik pengendali inflasi!',
        feedbackIncorrect:
          'Opsi lain justru bersifat ekspansif (menambah uang beredar & memperparah inflasi). Cari kebijakan yang mengerem uang beredar!',
        hint: 'Untuk mengerem inflasi: NAIKKAN suku bunga BI & HEMAT belanja negara!',
        isBonus: true,
      },
    },
    {
      id: 'inf-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Simulasi Gubernur BI & Misi Penguasaan',
      title: 'Rangkuman Lengkap Inflasi & Kebijakan Ekonomi',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene Ekonomi tuntas! Ini 4 poin inti yang bikin kamu siap tempur menghadapi ujian dan UTBK.',
      teacherPrompt:
        'Review singkat rumus IHK, 4 tingkat inflasi, dan beda Moneter vs Fiskal.',
      mainContent: {
        heading: '4 Kunci Menguasai Bab Inflasi',
        bulletPoints: [
          'Inflasi = kenaikan harga umum & terus-menerus; Laju = [(IHKₙ - IHKₙ₋₁) / IHKₙ₋₁] × 100%.',
          'Penyebab: Demand-Pull (permintaan melonjak) vs Cost-Push (biaya produksi naik).',
          'Dampak: Debitur & pemilik aset relatif diuntungkan; gaji tetap & kreditur dirugikan.',
          'Pengendalian: Moneter BI (BI Rate, OPT, GWM) & Fiskal Pemerintah (Pajak, APBN).',
        ],
      },
      visualIllustration: 'inflation-bakso',
    },
    {
      id: 'inf-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Simulasi Gubernur BI & Misi Penguasaan',
      title: 'Macro Strategist! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Mantap banget!! Kamu baru saja menuntaskan 18 scene Uang, Inflasi & Strategi Ekonomi Kelas 11! Siap jadi ekonom muda cerdas!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Bab Inflasi Fase F Tuntas!',
        subheading: 'Kompetensi Ekonomi SMA Kelas 11 yang dikuasai:',
        bulletPoints: [
          'Konsep inflasi, deflasi, dan perhitungan laju IHK.',
          'Analisis Demand-Pull vs Cost-Push serta peta dampaknya.',
          'Strategi Kebijakan Moneter (BI) dan Kebijakan Fiskal (APBN).',
        ],
        highlightFact: 'Lencana "Macro Strategist Fase F" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
