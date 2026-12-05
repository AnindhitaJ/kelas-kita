import type { Lesson } from '../../../types/lesson';

export const smp7IpsS2SdaLesson: Lesson = {
  id: 'smp7-ips-s2-sda',
  slug: 'smp7-ips-s2-sda',
  title: 'Potensi Sumber Daya Alam & Aktivitas Ekonomi',
  subtitle: 'Dari kekayaan hutan, tambang & kemaritiman Indonesia, 3 kegiatan ekonomi, hingga hukum permintaan, penawaran, dan pasar!',
  subject: 'IPS',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['SDA Hutan, Tambang & Kemaritiman', 'Kegiatan Ekonomi', 'Permintaan, Penawaran & Pasar'],
  estimatedMinutes: 35,
  coverTheme: 'mint',
  coverIllustration: 'land-and-water',
  summary:
    'Jelajahi kekayaan alam Nusantara dari puncak hutan tropis hingga dasar laut bersama Bubu! Kamu akan membedah potensi SDA hutan, tambang, dan kemaritiman Indonesia, menelusuri rantai produksi–distribusi–konsumsi, serta memahami hukum permintaan, penawaran, dan terbentuknya harga pasar.',
  learningObjectives: [
    'Mengidentifikasi potensi sumber daya alam hutan, tambang (golongan A, B, C), dan kemaritiman Indonesia beserta upaya pelestariannya.',
    'Menjelaskan keterkaitan tiga kegiatan ekonomi utama: produksi, distribusi, dan konsumsi.',
    'Menganalisis hukum permintaan dan hukum penawaran serta faktor-faktor yang memengaruhinya.',
    'Menjelaskan peran pasar dan proses terbentuknya harga keseimbangan (ekuilibrium) dalam aktivitas ekonomi.',
  ],
  tags: ['Sumber Daya Alam', 'Kegiatan Ekonomi', 'Permintaan Penawaran', 'Pasar', 'IPS SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'sda-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Potensi Sumber Daya Alam Indonesia',
      title: 'Menjelajah Harta Karun Alam Nusantara!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Halo ekonom muda Kelas 7! Dari hutan hujan tropis Kalimantan, tambang nikel Sulawesi, sampai terumbu karang Raja Ampat—Indonesia punya kekayaan alam luar biasa! Yuk pelajari cara mengelola dan mengolahnya bersama Bubu!',
      teacherPrompt:
        'Tanyakan pada siswa: "Barang apa di tas sekolahmu hari ini yang bahan bakunya berasal dari alam Indonesia?" (kertas dari kayu hutan, pensil dari grafit/kayu, dll.).',
      mainContent: {
        heading: 'Potensi Sumber Daya Alam & Aktivitas Ekonomi',
        subheading: 'IPS SMP Kelas 7 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Kekayaan sumber daya alam menjadi modal utama kegiatan ekonomi manusia yang harus dikelola secara bijak dan berkelanjutan.',
        highlightFact: 'Selesaikan 4 Babak ekspedisi ekonomi & sumber daya alam bersama Bubu!',
      },
      visualIllustration: 'land-and-water',
    },
    {
      id: 'sda-s2',
      order: 2,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Potensi Sumber Daya Alam Indonesia',
      title: 'Potensi Hutan & Kemaritiman Indonesia',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Dua pertiga wilayah Indonesia adalah lautan, dan daratannya diselimuti hutan tropis yang dijuluki paru-paru dunia! Tapi ingat, hutan dan laut bisa rusak kalau kita mengambilnya secara serakah tanpa pelestarian.',
      teacherPrompt:
        'Bedakan 3 fungsi hutan di Indonesia: Hutan Produksi (hasil kayu/rotan), Hutan Lindung (mencegah banjir/erosi), dan Hutan Konservasi (melindungi satwa/tumbuhan langka).',
      keyTakeaway: 'Hutan (produksi, lindung, konservasi) dan kemaritiman (perikanan, mangrove, terumbu karang) adalah SDA terbarukan yang wajib dijaga kelestariannya.',
      mainContent: {
        heading: 'Kekayaan Hutan & Laut Nusantara',
        bulletPoints: [
          'Hutan Produksi: menghasilkan kayu jati, meranti, rotan, dan getah pinus secara terkendali.',
          'Hutan Lindung & Konservasi: menjaga tata air, mencegah erosi/banjir, serta melindungi flora-fauna langka (orangutan, komodo).',
          'Potensi Kemaritiman: perikanan tangkap & budidaya, hutan mangrove (penahan abrasi & rumah ikan), serta terumbu karang (wisata bahari & habitat biota laut).',
        ],
      },
      visualIllustration: 'fable-forest',
    },
    {
      id: 'sda-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Potensi Sumber Daya Alam Indonesia',
      title: 'Sumber Daya Tambang: Golongan A, B, dan C',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Di bawah perut bumi Indonesia tersimpan bahan tambang yang sangat berharga—tetapi sifatnya TIDAK dapat diperbarui karena butuh jutaan tahun untuk terbentuk kembali! Karena itu pengelolaannya dibagi menjadi 3 golongan.',
      teacherPrompt:
        'Tunjukkan contoh nyata 3 golongan tambang sesuai UU: Golongan A (strategis: minyak bumi, gas alam, batu bara, nikel), Golongan B (vital: emas, perak, tembaga, besi), Golongan C (industri/bangunan: pasir, batu kapur, marmer).',
      keyTakeaway: 'Bahan tambang bersifat tidak terbarukan dan dibagi menjadi Golongan A (strategis), B (vital), dan C (bahan industri/bangunan).',
      mainContent: {
        heading: '3 Golongan Bahan Tambang Indonesia',
        bulletPoints: [
          'Golongan A (Strategis): penting untuk pertahanan dan perekonomian negara (minyak bumi, gas alam, batu bara, nikel, timah).',
          'Golongan B (Vital): memenuhi hajat hidup orang banyak (emas, perak, tembaga, besi, bauksit).',
          'Golongan C (Industri): digunakan langsung untuk bahan bangunan/industri (pasir, batu kapur, marmer, tanah liat).',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'sda-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Potensi Sumber Daya Alam Indonesia',
      title: 'Cek Pelestarian Hutan & Kemaritiman!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Uji pemahaman Babak 1! Mengapa penanaman kembali hutan mangrove di pesisir pantai sangat penting bagi ekonomi sekaligus lingkungan?',
      teacherPrompt:
        'Ajak siswa mengaitkan fungsi ekologis mangrove (menahan abrasi ombak) dan fungsi ekonomisnya (tempat berkembang biak kepiting, udang, dan ikan).',
      mainContent: {
        heading: 'Kuis Potensi Kemaritiman',
        subheading: 'Pilih jawaban yang paling tepat!',
      },
      visualIllustration: 'land-and-water',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Manfaat ekologis sekaligus ekonomis dari keberadaan hutan mangrove di wilayah pesisir adalah...',
        options: [
          { id: 'a', label: 'Menahan abrasi ombak laut sekaligus menjadi tempat berkembang biak ikan dan udang', emoji: '🌿' },
          { id: 'b', label: 'Menghasilkan minyak bumi dan gas alam secara cepat', emoji: '🛢️' },
          { id: 'c', label: 'Mengubah air laut menjadi batu bara', emoji: '🪨' },
          { id: 'd', label: 'Menghalangi seluruh nelayan melaut sepanjang tahun', emoji: '⛵' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat sekali! Akar mangrove menahan abrasi pantai sekaligus menjadi tempat pemijahan ikan, kepiting, dan udang bagi nelayan.',
        feedbackIncorrect: 'Belum pas nih! Pikirkan fungsi akar bakau di tepi laut untuk melindungi pantai dan biota laut.',
        hint: 'Hubungkan mangrove dengan perlindungan pantai (abrasi) dan biota laut.',
      },
    },

    // ==================== BABAK 2 (Halaman 5–8) ====================
    {
      id: 'sda-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: Rantai Kegiatan Ekonomi',
      title: 'Produksi, Distribusi, dan Konsumsi',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Bagaimana biji kopi dari kebun di Gayo Aceh bisa sampai ke cangkir di kota-kota besar? Semua itu melalui 3 rantai kegiatan ekonomi: Produksi (mengolah), Distribusi (menyalurkan), dan Konsumsi (menggunakan)!',
      teacherPrompt:
        'Minta siswa menelusuri rantai produksi–distribusi–konsumsi dari sepiring nasi goreng di kantin sekolah.',
      keyTakeaway: 'Produksi = menciptakan/menambah nilai guna; Distribusi = menyalurkan barang/jasa; Konsumsi = menggunakan barang/jasa untuk memenuhi kebutuhan.',
      mainContent: {
        heading: '3 Kegiatan Pokok Ekonomi',
        bulletPoints: [
          'Produksi: kegiatan menghasilkan barang/jasa atau menambah nilai guna (pelakunya: Produsen). Contoh: petani menanam padi, penjahit membuat seragam.',
          'Distribusi: kegiatan menyalurkan barang dari produsen ke konsumen (pelakunya: Distributor, agen, kurir, pedagang).',
          'Konsumsi: kegiatan menghabiskan atau mengurangi nilai guna barang/jasa untuk memenuhi kebutuhan (pelakunya: Konsumen).',
        ],
      },
      visualIllustration: 'inflation-bakso',
    },
    {
      id: 'sda-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Rantai Kegiatan Ekonomi',
      title: '4 Faktor Produksi di Balik Setiap Barang',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Supaya pabrik roti atau usaha bakso bisa berproduksi, produsen butuh 4 faktor produksi utama: Alam, Tenaga Kerja, Modal, dan Kewirausahaan!',
      teacherPrompt:
        'Jelaskan bahwa "Modal" tidak selalu berupa uang tunai, melainkan juga mesin, oven, gedung, dan peralatan kerja.',
      keyTakeaway: '4 faktor produksi: Alam (bahan baku), Tenaga Kerja (SDM), Modal (uang/mesin/alat), dan Kewirausahaan (keahlian mengelola usaha).',
      mainContent: {
        heading: '4 Faktor Penggerak Produksi',
        bulletPoints: [
          '1. Faktor Alam: tanah, air, hasil tambang, hasil pertanian (bahan baku).',
          '2. Faktor Tenaga Kerja: sumber daya manusia yang mengolah bahan baku.',
          '3. Faktor Modal: uang, mesin, bangunan, dan peralatan produksi.',
          '4. Faktor Kewirausahaan (Entrepreneurship): keahlian merancang, memimpin, dan mengambil keputusan bisnis.',
        ],
      },
      visualIllustration: 'sd5-taste-price',
    },
    {
      id: 'sda-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Rantai Kegiatan Ekonomi',
      title: 'Urutkan Peran dalam Rantai Ekonomi!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu Bubu mengelompokkan empat aktivitas berikut ke dalam kegiatan Produksi, Distribusi, atau Konsumsi!',
      teacherPrompt:
        'Bahas setiap contoh dan tanyakan siapa pelaku ekonominya (produsen, distributor, konsumen).',
      mainContent: {
        heading: 'Aktivitas Klasifikasi Kegiatan Ekonomi',
        subheading: 'Seret setiap aktivitas ke kelompok yang tepat!',
      },
      visualIllustration: 'inflation-bakso',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan aktivitas berikut ke Produksi, Distribusi, atau Konsumsi:',
        zones: [
          { id: 'prod', title: 'Produksi', hint: 'Membuat / menambah nilai guna' },
          { id: 'dist', title: 'Distribusi', hint: 'Menyalurkan barang ke pembeli' },
          { id: 'kons', title: 'Konsumsi', hint: 'Memakai / menghabiskan nilai guna' },
        ],
        items: [
          { id: 'e1', label: 'Pengrajin batik membatik kain mori di Pekalongan', emoji: '🎨', targetZoneId: 'prod' },
          { id: 'e2', label: 'Kurir ekspedisi mengirim paket baju batik ke pelanggan', emoji: '🚚', targetZoneId: 'dist' },
          { id: 'e3', label: 'Siswa memakai seragam batik baru saat upacara', emoji: '👕', targetZoneId: 'kons' },
        ],
        feedbackCorrect: 'Tepat banget! Membatik = Produksi, mengirim paket = Distribusi, memakai baju = Konsumsi.',
        feedbackIncorrect: 'Yuk cek lagi! Membuat barang = Produksi, mengantar/menjual = Distribusi, memakai = Konsumsi.',
        hint: 'Perhatikan kata kerja utamanya: membatik, mengirim, dan memakai.',
      },
    },
    {
      id: 'sda-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Rantai Kegiatan Ekonomi',
      title: 'Cek Pemahaman Faktor Produksi!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tentukan apakah pernyataan mengenai faktor produksi berikut ini Benar atau Salah ya!',
      teacherPrompt:
        'Tegaskan kembali definisi modal dalam ilmu ekonomi (uang + alat/mesin produksi).',
      mainContent: {
        heading: 'Benar atau Salah: Faktor Produksi',
        subheading: 'Jangan terkecoh pengertian sehari-hari tentang modal!',
      },
      visualIllustration: 'sd5-taste-price',
      interaction: {
        type: 'true-false',
        statement: 'Dalam ilmu ekonomi, mesin jahit, komputer desain, dan bangunan bengkel termasuk ke dalam faktor produksi Modal.',
        correctAnswer: true,
        feedbackCorrect: 'Benar sekali! Modal tidak hanya berupa uang tunai, tetapi juga seluruh mesin, peralatan, dan bangunan yang dipakai untuk berproduksi.',
        feedbackIncorrect: 'Pernyataan itu justru BENAR! Dalam ekonomi, barang-barang yang membantu proses produksi (mesin, alat, gedung) juga disebut Modal.',
        hint: 'Ingat penjelasan halaman 6: apakah modal hanya uang tunai, atau juga mesin & alat?',
      },
    },

    // ==================== BABAK 3 (Halaman 9–12) ====================
    {
      id: 'sda-s9',
      order: 9,
      type: 'explanation',
      chapterTitle: 'Babak 3: Permintaan, Penawaran, & Harga Pasar',
      title: 'Hukum Permintaan (Sudut Pandang Pembeli)',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Coba bayangkan saat kantin sekolah sedang promo diskon es jeruk dari Rp8.000 jadi Rp4.000—pasti langsung ramai diserbu pembeli! Itulah Hukum Permintaan: kalau harga TURUN, jumlah yang diminta NAIK!',
      teacherPrompt:
        'Tuliskan panah berlawanan di papan tulis: Permintaan (Pembeli) → Harga ↑ maka Jumlah Diminta ↓; Harga ↓ maka Jumlah Diminta ↑ (ceteris paribus).',
      keyTakeaway: 'Hukum Permintaan berbanding terbalik: jika harga naik, jumlah barang diminta turun; jika harga turun, jumlah diminta naik (ceteris paribus).',
      mainContent: {
        heading: 'Memahami Permintaan (Demand)',
        bulletPoints: [
          'Permintaan: jumlah barang/jasa yang ingin dan mampu dibeli konsumen pada berbagai tingkat harga tertentu.',
          'Hukum Permintaan: Harga NAIK → Permintaan TURUN; Harga TURUN → Permintaan NAIK (dengan syarat faktor lain tetap / ceteris paribus).',
          'Faktor lain yang memengaruhi permintaan: pendapatan pembeli, selera/tren, jumlah penduduk, dan harga barang pengganti.',
        ],
      },
      visualIllustration: 'demand-pull-cost-push',
    },
    {
      id: 'sda-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Permintaan, Penawaran, & Harga Pasar',
      title: 'Hukum Penawaran (Sudut Pandang Penjual)',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Sekarang balik posisimu jadi penjual! Kalau harga mangga di pasar sedang tinggi dan menguntungkan, penjual justru semangat menawarkan mangga lebih banyak! Itulah Hukum Penawaran: berbanding lurus dengan harga!',
      teacherPrompt:
        'Bandingkan langsung: Pembeli (Permintaan) = berlawanan arah dengan harga; Penjual (Penawaran) = searah dengan harga.',
      keyTakeaway: 'Hukum Penawaran berbanding lurus: jika harga naik, jumlah barang ditawarkan naik; jika harga turun, jumlah ditawarkan turun.',
      mainContent: {
        heading: 'Memahami Penawaran (Supply)',
        bulletPoints: [
          'Penawaran: jumlah barang/jasa yang bersedia dan mampu dijual produsen pada berbagai tingkat harga tertentu.',
          'Hukum Penawaran: Harga NAIK → Penawaran NAIK; Harga TURUN → Penawaran TURUN (ceteris paribus).',
          'Faktor lain yang memengaruhi penawaran: biaya produksi, kemajuan teknologi, jumlah produsen, dan perkiraan harga masa depan.',
        ],
      },
      visualIllustration: 'demand-pull-cost-push',
    },
    {
      id: 'sda-s11',
      order: 11,
      type: 'question',
      chapterTitle: 'Babak 3: Permintaan, Penawaran, & Harga Pasar',
      title: 'Lengkapi Hukum Permintaan Pembeli!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Ayo cek ingatanmu soal Hukum Permintaan! Lengkapi kalimat ekonomi berikut dengan kata yang tepat.',
      teacherPrompt:
        'Ingatkan siswa selalu membayangkan diri sebagai pembeli saat menjawab soal Permintaan.',
      mainContent: {
        heading: 'Lengkapi Hukum Permintaan',
        subheading: 'Pilih kata yang tepat untuk menggambarkan perilaku pembeli!',
      },
      visualIllustration: 'demand-pull-cost-push',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Menurut Hukum Permintaan, apabila harga suatu barang turun (faktor lain tetap), maka jumlah barang yang diminta pembeli akan',
        sentenceAfter: 'secara signifikan.',
        acceptedAnswers: ['naik', 'meningkat', 'bertambah', 'Naik', 'Meningkat'],
        wordBank: ['naik', 'turun', 'hilang', 'tetap'],
        placeholder: 'Ketik kata...',
        feedbackCorrect: 'Benar! Harga turun membuat barang makin terjangkau sehingga jumlah yang diminta pembeli naik/meningkat.',
        feedbackIncorrect: 'Ingat sudut pandang pembeli! Kalau harga sedang murah/diskon, jumlah yang diminta justru naik.',
        hint: 'Kebalikan dari kata "turun".',
      },
    },
    {
      id: 'sda-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Permintaan, Penawaran, & Harga Pasar',
      title: 'Analisis Faktor Pendorong Penawaran!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Sebuah pabrik keripik pisang membeli mesin pengiris otomatis baru sehingga proses produksi jadi 2 kali lebih cepat dan murah. Bagaimana dampaknya terhadap penawaran keripik pisang?',
      teacherPrompt:
        'Kaitkan kemajuan teknologi produksi dengan penurunan biaya per unit sehingga produsen mampu menawarkan barang lebih banyak.',
      mainContent: {
        heading: 'Kuis Faktor Penawaran',
        subheading: 'Pilih dampak ekonomi yang paling tepat!',
      },
      visualIllustration: 'sd5-taste-price',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Penggunaan mesin modern yang mempercepat produksi dan menekan biaya akan menyebabkan...',
        options: [
          { id: 'a', label: 'Jumlah penawaran barang meningkat', emoji: '📈' },
          { id: 'b', label: 'Jumlah penawaran barang berhenti total', emoji: '🛑' },
          { id: 'c', label: 'Kualitas bahan baku selalu rusak', emoji: '📉' },
          { id: 'd', label: 'Pembeli dilarang masuk ke pasar', emoji: '🚫' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat sekali! Teknologi modern mengefisienkan produksi sehingga produsen mampu meningkatkan jumlah penawaran barang.',
        feedbackIncorrect: 'Pikirkan dari sisi produsen: jika produksi makin cepat dan hemat biaya, produsen tentu bisa menawarkan lebih banyak barang!',
        hint: 'Produksi makin cepat dan efisien → barang yang ditawarkan makin...',
      },
    },

    // ==================== BABAK 4 (Halaman 13–18) ====================
    {
      id: 'sda-s13',
      order: 13,
      type: 'content',
      chapterTitle: 'Babak 4: Pasar, Harga Keseimbangan & Tantangan HOTS',
      title: 'Pasar Konkret, Pasar Abstrak, & Harga Keseimbangan',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Sekarang pasar nggak cuma pasar tradisional tempat penjual dan pembeli bertemu langsung (Pasar Konkret), lho! Belanja lewat aplikasi marketplace di ponsel juga disebut pasar—namanya Pasar Abstrak!',
      teacherPrompt:
        'Jelaskan 3 fungsi utama pasar: fungsi distribusi, fungsi pembentuk harga (kesepakatan/ekuilibrium), dan fungsi promosi.',
      keyTakeaway: 'Pasar mempertemukan permintaan & penawaran hingga tercapai Harga Keseimbangan (harga kesepakatan penjual & pembeli).',
      mainContent: {
        heading: 'Jenis & Fungsi Pasar',
        bulletPoints: [
          'Pasar Konkret (Nyata): penjual, pembeli, dan barang bertemu langsung di satu tempat (pasar tradisional, supermarket).',
          'Pasar Abstrak (Tidak Nyata): transaksi terjadi tanpa tatap muka langsung (marketplace daring/online, pasar saham).',
          'Harga Keseimbangan (Ekuilibrium): harga yang disepakati bersama saat jumlah yang diminta sama dengan jumlah yang ditawarkan.',
        ],
      },
      visualIllustration: 'sd5-taste-price',
    },
    {
      id: 'sda-s14',
      order: 14,
      type: 'case-study',
      chapterTitle: 'Babak 4: Pasar, Harga Keseimbangan & Tantangan HOTS',
      title: 'Studi Kasus: Mengapa Harga Cabai Melonjak Saat Gagal Panen?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Pernah dengar berita harga cabai melonjak tajam saat musim hujan ekstrem? Itu contoh nyata interaksi permintaan dan penawaran di pasar: pasokan (penawaran) cabai berkurang drastis, sementara kebutuhan (permintaan) masyarakat tetap tinggi!',
      teacherPrompt:
        'Ajak siswa menganalisis: Penawaran turun drastis + Permintaan tetap tinggi → kelangkaan sementara → harga pasar naik.',
      keyTakeaway: 'Ketika penawaran turun drastis sementara permintaan tetap tinggi, harga keseimbangan di pasar akan naik.',
      mainContent: {
        heading: 'Membaca Gejolak Harga Pasar',
        bulletPoints: [
          'Gagal panen akibat cuaca ekstrem membuat pasokan (penawaran) cabai di pasar berkurang tajam.',
          'Sementara itu, masyarakat dan warung makan tetap membutuhkan cabai (permintaan tetap tinggi).',
          'Ketidakseimbangan ini mendorong harga pasar naik hingga tercapai keseimbangan baru.',
          'Solusi pemerintah: operasi pasar, memperbaiki distribusi antar-daerah, dan diversifikasi pangan.',
        ],
      },
      visualIllustration: 'inflation-bakso',
    },
    {
      id: 'sda-s15',
      order: 15,
      type: 'activity',
      chapterTitle: 'Babak 4: Pasar, Harga Keseimbangan & Tantangan HOTS',
      title: 'Kelompokkan Jenis Pasar & Sumber Daya!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Ayo uji ketangkasan ekonomimu! Kelompokkan empat contoh berikut ke dalam Pasar Konkret atau Pasar Abstrak.',
      teacherPrompt:
        'Tanyakan pada siswa pengalaman mereka bertransaksi di kedua jenis pasar tersebut.',
      mainContent: {
        heading: 'Aktivitas Klasifikasi Jenis Pasar',
        subheading: 'Seret setiap contoh transaksi ke jenis pasar yang tepat!',
      },
      visualIllustration: 'sd5-taste-price',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan contoh berikut ke Pasar Konkret atau Pasar Abstrak:',
        zones: [
          { id: 'konkret', title: 'Pasar Konkret (Nyata)', hint: 'Bertemu langsung & barang ada di tempat' },
          { id: 'abstrak', title: 'Pasar Abstrak (Daring/Tidak Nyata)', hint: 'Transaksi lewat aplikasi/perantara digital' },
        ],
        items: [
          { id: 'ps1', label: 'Pasar Beringharjo Yogyakarta tempat jual beli batik langsung', emoji: '🏪', targetZoneId: 'konkret' },
          { id: 'ps2', label: 'Supermarket swalayan di pusat perbelanjaan', emoji: '🛒', targetZoneId: 'konkret' },
          { id: 'ps3', label: 'Aplikasi e-commerce / marketplace belanja daring di ponsel', emoji: '📱', targetZoneId: 'abstrak' },
          { id: 'ps4', label: 'Transaksi saham secara elektronik di Bursa Efek', emoji: '📊', targetZoneId: 'abstrak' },
        ],
        feedbackCorrect: 'Hebat! Kamu membedakan pasar konkret dan pasar abstrak dengan tepat sekali!',
        feedbackIncorrect: 'Cek lagi ya: jika penjual-pembeli tatap muka langsung = Pasar Konkret; jika lewat aplikasi/sistem elektronik = Pasar Abstrak.',
        hint: 'Tatap muka langsung = Konkret; lewat layar/elektronik = Abstrak.',
      },
    },
    {
      id: 'sda-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Pasar, Harga Keseimbangan & Tantangan HOTS',
      title: 'Tantangan Bonus HOTS: Temukan Harga Keseimbangan!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Ini dia Tantangan Bonus HOTS dari Bubu! Di bazar sekolah, data penjualan es cokelat adalah: pada harga Rp5.000 diminta 40 gelas & ditawarkan 10 gelas; pada harga Rp7.000 diminta 25 gelas & ditawarkan 25 gelas; pada harga Rp9.000 diminta 10 gelas & ditawarkan 40 gelas. Berapakah Harga Keseimbangannya?',
      teacherPrompt:
        'Bimbing siswa mencari titik di mana Jumlah Diminta (Qd) tepat sama dengan Jumlah Ditawarkan (Qs) → 25 gelas pada harga Rp7.000.',
      mainContent: {
        heading: 'Tantangan HOTS: Analisis Tabel Harga Pasar',
        subheading: 'Temukan titik kesepakatan antara pembeli dan penjual!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Berdasarkan data bazar (Rp5.000: minta 40, tawar 10 | Rp7.000: minta 25, tawar 25 | Rp9.000: minta 10, tawar 40), harga keseimbangan es cokelat adalah...',
        options: [
          { id: 'a', label: 'Rp7.000 dengan jumlah keseimbangan 25 gelas', emoji: '⚖️' },
          { id: 'b', label: 'Rp5.000 dengan jumlah keseimbangan 40 gelas', emoji: '📉' },
          { id: 'c', label: 'Rp9.000 dengan jumlah keseimbangan 40 gelas', emoji: '📈' },
          { id: 'd', label: 'Rp14.000 dengan jumlah keseimbangan 50 gelas', emoji: '❓' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Brilian! Harga keseimbangan tercapai saat jumlah yang diminta tepat sama dengan jumlah yang ditawarkan, yaitu 25 gelas pada harga Rp7.000!',
        feedbackIncorrect: 'Ingat syarat harga keseimbangan: cari harga di mana jumlah diminta (pembeli) SAMA PERSIS dengan jumlah ditawarkan (penjual).',
        hint: 'Cari baris yang angka "minta" dan angka "tawar"-nya sama (25 dan 25).',
      },
    },
    {
      id: 'sda-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Pasar, Harga Keseimbangan & Tantangan HOTS',
      title: 'Rangkuman Pintar SDA & Aktivitas Ekonomi',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Keren banget! Sebelum menerima lencana Ekonom Muda Nusantara, yuk simpan peta rangkuman 4 babak hari ini!',
      teacherPrompt:
        'Minta 3 siswa masing-masing merangkum 1 topik: potensi SDA, rantai ekonomi, dan hukum permintaan–penawaran.',
      keyTakeaway: 'SDA Indonesia yang melimpah digerakkan melalui produksi–distribusi–konsumsi dan dipertemukan lewat permintaan–penawaran di pasar.',
      mainContent: {
        heading: 'Intisari SDA & Aktivitas Ekonomi',
        bulletPoints: [
          'Potensi SDA Indonesia meliputi Hutan (produksi, lindung, konservasi), Kemaritiman (ikan, mangrove, terumbu karang), dan Tambang (Golongan A, B, C).',
          'Kegiatan ekonomi terdiri dari Produksi (menambah nilai guna), Distribusi (menyalurkan), dan Konsumsi (menggunakan).',
          '4 Faktor Produksi: Alam, Tenaga Kerja, Modal, dan Kewirausahaan.',
          'Hukum Permintaan berbanding terbalik dengan harga; Hukum Penawaran berbanding lurus dengan harga.',
          'Pasar (konkret & abstrak) mempertemukan pembeli dan penjual hingga tercapai Harga Keseimbangan (Qd = Qs).',
        ],
      },
      visualIllustration: 'land-and-water',
    },
    {
      id: 'sda-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Pasar, Harga Keseimbangan & Tantangan HOTS',
      title: 'Ekspedisi SDA & Ekonomi Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay! Kamu resmi menuntaskan 18 halaman Potensi Sumber Daya Alam & Aktivitas Ekonomi bersama Bubu! Jadilah konsumen yang cerdas sekaligus penjaga kelestarian alam Indonesia!',
      teacherPrompt:
        'Apresiasi siswa dan ajak mereka mengamati produk UMKM lokal di sekitar rumah sebagai contoh nyata produksi & distribusi.',
      mainContent: {
        heading: 'Selamat! Kamu Ekonom Muda Nusantara!',
        subheading: '18 Halaman • 4 Babak IPS Kelas 7 Selesai',
        body: 'Kamu telah menguasai potensi SDA hutan, tambang, kemaritiman, rantai ekonomi, serta hukum permintaan, penawaran, dan harga keseimbangan pasar.',
        highlightFact: 'Kelola alam dengan bijak, gerakkan ekonomi bersama Bubu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
