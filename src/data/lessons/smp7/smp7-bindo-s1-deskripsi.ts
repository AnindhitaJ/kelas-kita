import type { Lesson } from '../../../types/lesson';

export const smp7BindoS1DeskripsiLesson: Lesson = {
  id: 'smp7-bindo-s1-deskripsi',
  slug: 'smp7-bindo-s1-deskripsi',
  title: 'Teks Deskripsi: Melukis dengan Kata',
  subtitle: 'Menggambarkan objek secara hidup lewat pancaindra, struktur lengkap, kalimat perincian, dan majas personifikasi!',
  subject: 'Bahasa Indonesia',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Identifikasi & Deskripsi Bagian', 'Majas Personifikasi', 'Kata Konkret & Kalimat Perincian'],
  estimatedMinutes: 35,
  coverTheme: 'coral',
  coverIllustration: 'story-book',
  summary:
    'Ayo jelajahi keindahan Nusantara bersama Bubu sambil belajar melukis objek dengan kata! Kamu akan menguasai struktur teks deskripsi, kata konkret, kalimat perincian, majas personifikasi, hingga menyunting pamflet wisata.',
  learningObjectives: [
    'Mengidentifikasi tujuan, ciri objek, dan pelibatan pancaindra dalam teks deskripsi.',
    'Menganalisis struktur teks deskripsi: Identifikasi, Deskripsi Bagian, dan Simpulan/Kesan.',
    'Menggunakan kata konkret, kalimat perincian, serta majas personifikasi untuk menghidupkan tulisan.',
    'Menyunting penggunaan huruf kapital, tanda baca, dan kata depan (di-, ke-, dari) pada teks deskripsi.',
  ],
  tags: ['Teks Deskripsi', 'Majas Personifikasi', 'Kata Konkret', 'Kalimat Perincian', 'Bahasa Indonesia SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'desk-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Melukis Objek Lewat Pancaindra',
      title: 'Selamat Datang di Galeri Kata!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Halo sobat Kelas 7! Pernah nggak kamu membaca tulisan tentang suatu tempat, lalu merasa seolah-olah benar-benar berada di sana? Hari ini Bubu ajak kamu menguasai rahasia Teks Deskripsi!',
      teacherPrompt:
        'Minta 2 siswa mendeskripsikan tas sekolah atau kelas mereka dalam 1 kalimat singkat tanpa menyebut namanya, lalu minta teman lain menebaknya.',
      mainContent: {
        heading: 'Teks Deskripsi: Melukis dengan Kata',
        subheading: 'Bahasa Indonesia SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Teks deskripsi adalah teks yang menggambarkan objek, tempat, benda, atau peristiwa secara rinci sehingga pembaca seolah-olah melihat, mendengar, dan merasakannya sendiri.',
        highlightFact: 'Siapkan imajinasimu! Kita akan menuntaskan 4 Babak dari pantai Nusantara hingga menjadi editor pamflet wisata.',
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'desk-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Melukis Objek Lewat Pancaindra',
      title: 'Senja di Pantai Pantan Terong',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Coba bayangkan Bubu sedang berdiri di Bukit Pantan Terong, Aceh! Langit berubah jingga keemasan, angin pegunungan berembus dingin menyapa pipi, dan Danau Laut Tawar berkilau di kejauhan.',
      teacherPrompt:
        'Tanyakan kepada siswa: indra apa saja yang langsung bekerja saat mendengar kalimat Bubu tentang Bukit Pantan Terong?',
      keyTakeaway:
        'Objek teks deskripsi selalu bersifat khusus/personal (misalnya Pantai Parangtritis, bukan sekadar pantai pada umumnya).',
      mainContent: {
        heading: 'Mengapa Pembaca Bisa "Merasa Hadir"?',
        body: 'Penulis teks deskripsi memilih satu objek khusus dan menggambarkannya dari sudut pandang personal yang detail:',
        bulletPoints: [
          'Objek bersifat spesifik: Bukit Pantan Terong, Kucing Belangku, atau Museum Nasional.',
          'Tujuan utamanya membuat pembaca ikut merasakan suasana yang dialami penulis.',
          'Menggunakan kata-kata yang memancing imajinasi pancaindra.',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'desk-s3',
      order: 3,
      type: 'explanation',
      chapterTitle: 'Babak 1: Melukis Objek Lewat Pancaindra',
      title: '5 Lensa Pancaindra dalam Deskripsi',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Biar tulisanmu tidak terasa datar, aktifkan lensa pancaindra! Semakin banyak indra yang disentuh, semakin hidup lukisan katamu.',
      teacherPrompt:
        'Ajak siswa membuat 1 contoh kalimat untuk indra pendengaran dan 1 contoh untuk indra penciuman di sekitar sekolah.',
      keyTakeaway:
        'Citraan pancaindra meliputi penglihatan (visual), pendengaran (auditori), penciuman, pengecapan, dan perabaan (taktil).',
      mainContent: {
        heading: 'Contoh Citraan Pancaindra',
        bulletPoints: [
          '👁️ Penglihatan: "Air lautnya biru jernih menampakkan terumbu karang warna-warni."',
          '👂 Pendengaran: "Deburan ombak terdengar bersahut-sahutan memecah batu karang."',
          '👃 Penciuman: "Aroma kopi Gayo yang harum langsung menyambut dari kedai kayu."',
          '✋ Perabaan: "Pasir putihnya terasa lembut dan hangat di telapak kaki."',
        ],
      },
      visualIllustration: 'land-and-water',
    },
    {
      id: 'desk-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Melukis Objek Lewat Pancaindra',
      title: 'Deteksi Citraan Pancaindra!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk cek ketajaman indramu di akhir Babak 1! Baca kalimat berikut baik-baik, lalu tentukan indra mana yang paling dominan digambarkan.',
      teacherPrompt:
        'Minta siswa menunjuk kata kunci ("gemericik", "kicauan") yang menjadi bukti jawaban.',
      mainContent: {
        heading: 'Kuis Citraan Pancaindra',
        subheading: 'Temukan indra yang dilibatkan dalam kalimat deskripsi!',
      },
      visualIllustration: 'fable-forest',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Kalimat: "Dari balik rimbunnya pepohonan pinus, terdengar gemericik air sungai berpadu dengan kicauan burung pagi." Kalimat tersebut dominan melibatkan indra...',
        options: [
          { id: 'a', label: 'Indra pendengaran (auditori)', emoji: '👂' },
          { id: 'b', label: 'Indra pengecapan (gustatori)', emoji: '👅' },
          { id: 'c', label: 'Indra penciuman (olfaktori)', emoji: '👃' },
          { id: 'd', label: 'Indra perabaan (taktil)', emoji: '✋' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat sekali! Kata "terdengar", "gemericik", dan "kicauan" dengan kuat membangkitkan indra pendengaran.',
        feedbackIncorrect: 'Coba perhatikan kata "terdengar", "gemericik", dan "kicauan". Indra apa yang menangkap suara?',
        hint: 'Cari kata yang berhubungan dengan bunyi atau suara!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'desk-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Membongkar Struktur Teks Deskripsi',
      title: '3 Pilar Struktur Teks Deskripsi',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Supaya pembaca nggak bingung loncat sana-sini, teks deskripsi punya 3 bagian berurutan seperti tur wisata: perkenalan dulu, keliling detailnya, lalu kesan penutup!',
      teacherPrompt:
        'Gambarkan 3 kotak berurutan di papan tulis: Identifikasi → Deskripsi Bagian → Simpulan/Kesan, lalu jelaskan fungsi tiap kotak.',
      keyTakeaway:
        'Struktur teks deskripsi: 1) Identifikasi (gambaran umum), 2) Deskripsi Bagian (rincian objek), 3) Simpulan/Kesan (penutup).',
      mainContent: {
        heading: 'Anatomi Teks Deskripsi',
        bulletPoints: [
          '1. Identifikasi (Gambaran Umum): Nama objek, lokasi, sejarah singkat, atau pernyataan umum tentang objek.',
          '2. Deskripsi Bagian: Perincian bagian-bagian objek berdasarkan ruang, anggota tubuh, warna, suara, atau proses.',
          '3. Simpulan / Kesan: Kesan umum atau rasa kagum penulis terhadap objek yang dideskripsikan.',
        ],
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'desk-s6',
      order: 6,
      type: 'case-study',
      chapterTitle: 'Babak 2: Membongkar Struktur Teks Deskripsi',
      title: 'Bedah Teks: Rumah Tongkonan Toraja',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Mari kita bedah contoh nyata tentang Rumah Adat Tongkonan! Perhatikan bagaimana penulis memperkenalkan lokasi dulu sebelum merinci atap dan ukirannya.',
      teacherPrompt:
        'Ajak siswa membacakan tiap paragraf secara bergantian dan mencocokkannya dengan 3 bagian struktur.',
      keyTakeaway:
        'Deskripsi bagian bisa disusun menurut ruang (depan-tengah-belakang) atau menurut aspek (atap, dinding, halaman).',
      mainContent: {
        heading: 'Contoh Penerapan Struktur',
        bulletPoints: [
          'Identifikasi: "Tongkonan adalah rumah adat masyarakat Toraja di Sulawesi Selatan yang sarat nilai budaya."',
          'Deskripsi Bagian: "Atapnya melengkung menyerupai perahu terbalik. Dinding kayunya dipenuhi ukiran merah, kuning, hitam, dan putih yang rumit."',
          'Simpulan/Kesan: "Sungguh megah warisan arsitektur Nusantara ini; siapa pun yang berkunjung pasti terpukau."',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'desk-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Membongkar Struktur Teks Deskripsi',
      title: 'Sortir Paragraf ke Rak Struktur!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Bubu punya 3 potongan kalimat tentang Kucing Milo yang teracak! Bantu Bubu menyeret setiap kalimat ke kotak struktur yang benar, ya.',
      teacherPrompt:
        'Beri waktu siswa berdiskusi 1 menit untuk menentukan mana pengenalan umum, mana rincian fisik, dan mana kesan pribadi.',
      mainContent: {
        heading: 'Tantangan Susun Struktur',
        subheading: 'Pasangkan setiap kutipan dengan bagian struktur teks deskripsi!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'drag-drop',
        prompt: 'Seret setiap kutipan tentang Kucing Milo ke bagian struktur yang tepat:',
        zones: [
          { id: 'identifikasi', title: 'Identifikasi', hint: 'Pengenalan nama & gambaran umum' },
          { id: 'bagian', title: 'Deskripsi Bagian', hint: 'Rincian ciri fisik/sifat' },
          { id: 'simpulan', title: 'Simpulan / Kesan', hint: 'Kesan pribadi penutup' },
        ],
        items: [
          {
            id: 'i1',
            label: '"Milo adalah kucing kampung berbulu oranye yang kuadopsi dua tahun lalu."',
            emoji: '🐱',
            targetZoneId: 'identifikasi',
          },
          {
            id: 'i2',
            label: '"Ekornya melengkung panjang, matanya bulat kekuningan, dan bulunya sehalus kapas."',
            emoji: '🔍',
            targetZoneId: 'bagian',
          },
          {
            id: 'i3',
            label: '"Kehadiran Milo selalu membuat suasana rumah terasa hangat dan penuh tawa."',
            emoji: '💖',
            targetZoneId: 'simpulan',
          },
        ],
        feedbackCorrect: 'Mantap! Kamu berhasil membedakan Identifikasi, Deskripsi Bagian, dan Simpulan dengan akurat.',
        feedbackIncorrect: 'Ada yang tertukar! Ingat: Identifikasi mengenalkan objeknya, Deskripsi Bagian merinci fisiknya, Simpulan berisi kesan penutup.',
        hint: 'Perhatikan mana kalimat yang memperkenalkan siapa Milo, mana yang merinci ekor dan matanya.',
      },
    },
    {
      id: 'desk-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Membongkar Struktur Teks Deskripsi',
      title: 'Benar atau Salah: Ciri Teks Deskripsi',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Hati-hati jangan tertukar antara Teks Deskripsi dengan Teks Prosedur atau Cerita Fiksi! Cek pernyataan berikut bersama Bubu.',
      teacherPrompt:
        'Minta siswa menjelaskan alasan mengapa pernyataan tersebut benar atau salah.',
      mainContent: {
        heading: 'Uji Cepat Konsep Struktur',
        subheading: 'Tentukan apakah pernyataan berikut Benar atau Salah!',
      },
      visualIllustration: 'sd4-homonym-desc',
      interaction: {
        type: 'true-false',
        statement: 'Bagian Identifikasi pada teks deskripsi wajib berisi langkah-langkah berurutan untuk membuat atau menggunakan sebuah benda.',
        correctAnswer: false,
        feedbackCorrect: 'Benar sekali, pernyataan itu SALAH! Langkah-langkah berurutan adalah ciri Teks Prosedur, sedangkan Identifikasi berisi pengenalan umum objek.',
        feedbackIncorrect: 'Ups! Langkah-langkah membuat benda itu ciri Teks Prosedur, bukan Identifikasi pada Teks Deskripsi.',
        hint: 'Ingat beda Teks Deskripsi (menggambarkan objek) dan Teks Prosedur (langkah melakukan sesuatu).',
      },
    },
    {
      id: 'desk-s9',
      order: 9,
      type: 'explanation',
      chapterTitle: 'Babak 2: Membongkar Struktur Teks Deskripsi',
      title: 'Pola Pengembangan Deskripsi Bagian',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Saat menulis Deskripsi Bagian, kamu bisa memakai beberapa pola supaya alur ceritamu rapi seperti kamera yang bergerak perlahan!',
      teacherPrompt:
        'Tanyakan ke siswa: jika mendeskripsikan perpustakaan sekolah, pola mana yang paling mudah digunakan?',
      keyTakeaway:
        'Deskripsi bagian dapat dikembangkan berdasarkan ruang, anggota bagian objek, proses berlangsungnya sesuatu, atau pemfokusan bagian paling disukai.',
      mainContent: {
        heading: '4 Pola Pengembangan Deskripsi Bagian',
        bulletPoints: [
          '🗺️ Berdasarkan Ruang: pintu masuk → ruang tengah → halaman belakang.',
          '🧩 Berdasarkan Anggota Objek: atap → dinding → jendela → teras.',
          '🎬 Berdasarkan Proses: suasana pagi → siang → matahari terbenam.',
          '⭐ Berdasarkan Pemfokusan: menyorot bagian yang paling menarik perhatian penulis.',
        ],
      },
      visualIllustration: 'land-and-water',
    },

    // ==================== BABAK 3 (Halaman 10–13) ====================
    {
      id: 'desk-s10',
      order: 10,
      type: 'content',
      chapterTitle: 'Babak 3: Kata Konkret, Perincian & Personifikasi',
      title: 'Kata Konkret vs Kata Umum',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Kalau Bubu bilang "Ibu membawa bunga yang bagus", bayangan di kepalamu pasti masih kabur. Beda banget kalau Bubu bilang "Ibu memeluk seikat mawar merah yang masih berembun"!',
      teacherPrompt:
        'Minta siswa mengubah kalimat umum "Makanan di kantin enak" menjadi kalimat konkret yang lebih rinci.',
      keyTakeaway:
        'Kata konkret menunjuk benda/sifat nyata yang dapat ditangkap pancaindra, lalu diperjelas dengan kalimat perincian.',
      mainContent: {
        heading: 'Mengubah Kalimat Umum Menjadi Kalimat Perincian',
        bulletPoints: [
          'Kalimat Umum: "Ibuku orang yang sangat baik."',
          'Kalimat Perincian: "Ia selalu menyapa tetangga dengan senyum ramah, rajin membantu teman yang kesulitan, dan berbicara dengan nada lembut."',
          'Kata Umum → Kata Konkret: warna → merah marun; bunga → melati putih; melihat → menatap tajam.',
        ],
      },
      visualIllustration: 'sd4-homonym-desc',
    },
    {
      id: 'desk-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Kata Konkret, Perincian & Personifikasi',
      title: 'Sihir Majas Personifikasi!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Mau bikin benda mati terasa bernyawa di dalam tulisanmu? Pakai Majas Personifikasi! Majas ini memberi sifat atau tindakan manusia kepada benda mati atau alam.',
      teacherPrompt:
        'Minta siswa menebak tindakan manusia apa yang disematkan pada benda mati dalam setiap contoh di layar.',
      keyTakeaway:
        'Majas personifikasi mengumpamakan benda mati/alam seolah-olah hidup dan berperilaku seperti manusia.',
      mainContent: {
        heading: 'Contoh Majas Personifikasi dalam Deskripsi',
        bulletPoints: [
          '🌊 "Ombak berlarian mengejar langkah kaki kami di tepi pantai." (berlarian & mengejar = perilaku manusia)',
          '🌴 "Nyiur melambai-lambai menyambut kedatangan wisatawan." (melambai = perilaku manusia)',
          '☀️ "Mentari pagi mengintip malu-malu dari balik tirai awan." (mengintip malu = perilaku manusia)',
          '🌬️ "Angin malam berbisik pelan di antara dedaunan pinus."',
        ],
      },
      visualIllustration: 'sd4-infographic-majas',
    },
    {
      id: 'desk-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Kata Konkret, Perincian & Personifikasi',
      title: 'Lengkapi Kalimat Personifikasi!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Sekarang giliranmu menjadi penyihir kata! Isi bagian rumpang berikut agar tercipta majas personifikasi yang indah.',
      teacherPrompt:
        'Diskusikan mengapa kata yang dipilih membuat benda alam terasa seperti makhluk hidup.',
      mainContent: {
        heading: 'Latihan Merangkai Personifikasi',
        subheading: 'Pilih kata kerja bernuansa tindakan manusia untuk melengkapi kalimat!',
      },
      visualIllustration: 'sd4-infographic-majas',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Di tepi Pantai Parangtritis, deretan pohon kelapa tampak ',
        sentenceAfter: ' menyambut para pengunjung yang datang sore itu.',
        acceptedAnswers: ['melambai', 'melambai-lambai', 'menari', 'menari-nari'],
        wordBank: ['melambai', 'jatuh', 'tumbuh', 'berwarna'],
        placeholder: 'ketik kata kerja personifikasi...',
        feedbackCorrect: 'Indah sekali! Kata "melambai" memberi sifat manusia pada pohon kelapa sehingga tercipta majas personifikasi.',
        feedbackIncorrect: 'Pilih kata kerja yang biasanya dilakukan manusia untuk menyambut orang, seperti "melambai".',
        hint: 'Apa yang biasa dilakukan tangan manusia saat menyambut teman?',
      },
    },
    {
      id: 'desk-s13',
      order: 13,
      type: 'question',
      chapterTitle: 'Babak 3: Kata Konkret, Perincian & Personifikasi',
      title: 'Mana yang Termasuk Kalimat Perincian?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Bubu punya kalimat utama: "Taman sekolah kami tampak sangat asri." Pilih kalimat perincian yang paling konkret dan menghidupkan gambaran taman tersebut!',
      teacherPrompt:
        'Bandingkan pilihan yang masih abstrak ("bagus dan rapi") dengan pilihan yang memuat detail warna, jenis tanaman, dan suara.',
      mainContent: {
        heading: 'Kuis Kalimat Perincian Konkret',
        subheading: 'Pilih kalimat yang paling detail menggambarkan keasrian taman!',
      },
      visualIllustration: 'fable-forest',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Manakah kalimat perincian terbaik untuk menjelaskan "Taman sekolah kami tampak sangat asri"?',
        options: [
          {
            id: 'a',
            label: 'Rumpun melati putih mekar di sisi kolam ikan koi, sementara pohon ketapang rindang meneduhi bangku kayu.',
            emoji: '🌿',
          },
          { id: 'b', label: 'Taman sekolah kami sangat bagus, indah, dan menyenangkan sekali.', emoji: '✨' },
          { id: 'c', label: 'Semua siswa kelas 7 wajib menjaga kebersihan taman setiap hari.', emoji: '🧹' },
          { id: 'd', label: 'Taman itu dibangun pada tahun lalu oleh komite sekolah.', emoji: '🏗️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Juara! Pilihan A memakai kata konkret (melati putih, kolam ikan koi, ketapang rindang, bangku kayu) yang langsung terbayang di benak pembaca.',
        feedbackIncorrect: 'Cari kalimat yang menyebutkan detail nyata (warna, nama tanaman, benda) sehingga pembaca bisa membayangkannya secara visual!',
        hint: 'Hindari kalimat yang hanya mengulang kata sifat umum seperti "bagus" dan "indah".',
      },
    },

    // ==================== BABAK 4 (Halaman 14–18) ====================
    {
      id: 'desk-s14',
      order: 14,
      type: 'case-study',
      chapterTitle: 'Babak 4: Menyunting Ejaan & Tantangan Editor',
      title: 'Rahasia Kata Depan "di" vs Awalan "di-"',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Sebelum tulisan deskripsimu terbit di majalah sekolah atau pamflet wisata, wajib disunting dulu! Kesalahan paling sering di SMP Kelas 7 adalah penulisan "di" dan huruf kapital.',
      teacherPrompt:
        'Tulis 2 pasangan di papan tulis: "di pantai" vs "dipandang", lalu ajak siswa menyimpulkan rumusnya.',
      keyTakeaway:
        'Kata depan "di" (penunjuk tempat) ditulis TERPISAH (di pantai, di atas). Awalan "di-" (kata kerja pasif) ditulis SERANGKAI (dilihat, dihiasi).',
      mainContent: {
        heading: 'Aturan Emas Ejaan Teks Deskripsi',
        bulletPoints: [
          '📍 Kata Depan Tempat (dipisah): di puncak, di tepi danau, ke museum, dari Bandung.',
          '🔧 Awalan Kata Kerja Pasif (disambung): dikelilingi, dipenuhi, disambut, dilihat.',
          '🏛️ Huruf Kapital Geografi: Pantai Parangtritis, Gunung Bromo, Danau Toba (huruf besar jika diikuti nama tempatnya!).',
          '🚫 Tanpa Nama Tempat (huruf kecil): "Kami berjalan menyusuri pantai dan mendaki gunung."',
        ],
      },
      visualIllustration: 'punctuation-badges',
    },
    {
      id: 'desk-s15',
      order: 15,
      type: 'activity',
      chapterTitle: 'Babak 4: Menyunting Ejaan & Tantangan Editor',
      title: 'Klinik Sunting: Dipisah atau Disambung?',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Jadilah editor andalan Bubu! Pilah kata-kata berikut ke keranjang penulisan "di" yang benar sesuai kaidah EYD V.',
      teacherPrompt:
        'Ingatkan siswa trik cepat: jika bisa diubah menjadi kata kerja "me-" (melihat, menghiasi), berarti awalan "di-" disambung!',
      mainContent: {
        heading: 'Aktivitas Menyunting Penulisan "di"',
        subheading: 'Kelompokkan ke Kata Depan (Dipisah) atau Awalan Pasif (Disambung)!',
      },
      visualIllustration: 'punctuation-badges',
      interaction: {
        type: 'drag-drop',
        prompt: 'Seret setiap frasa/kata ke kategori penulisan yang tepat:',
        zones: [
          { id: 'pisah', title: 'Kata Depan (Ditulis Terpisah)', hint: 'Menunjukkan tempat/lokasi' },
          { id: 'sambung', title: 'Awalan Pasif (Ditulis Serangkai)', hint: 'Kata kerja pasif (bisa diubah jadi me-)' },
        ],
        items: [
          { id: 'd1', label: 'di tepi danau', emoji: '🏞️', targetZoneId: 'pisah' },
          { id: 'd2', label: 'dikelilingi bukit', emoji: '⛰️', targetZoneId: 'sambung' },
          { id: 'd3', label: 'di halaman museum', emoji: '🏛️', targetZoneId: 'pisah' },
          { id: 'd4', label: 'dihiasi ukiran', emoji: '🎨', targetZoneId: 'sambung' },
        ],
        feedbackCorrect: 'Keren banget, Editor! Semua penulisan "di" sudah akurat sesuai EYD V.',
        feedbackIncorrect: 'Cek lagi! Penunjuk lokasi seperti "tepi danau" dan "halaman museum" dipisah, sedangkan kata kerja pasif disambung.',
        hint: 'Tes dengan mengubah jadi "me-": mengelilingi, menghiasi → berarti disambung!',
      },
    },
    {
      id: 'desk-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Menyunting Ejaan & Tantangan Editor',
      title: 'Tantangan Bonus HOTS: Editor Pamflet Wisata!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Ini dia Tantangan Bonus HOTS! Sebuah pamflet wisata punya kalimat yang penuh kesalahan ejaan dan terasa kaku. Pilih hasil suntingan yang paling tepat ejaannya sekaligus kaya deskripsi!',
      teacherPrompt:
        'Minta siswa mengecek 3 hal pada tiap opsi: kapital nama geografi, penulisan kata depan "di", dan penggunaan kata konkret/personifikasi.',
      mainContent: {
        heading: 'Tantangan Bonus HOTS ⭐',
        subheading: 'Analisis ejaan EYD V + kekuatan deskripsi dalam satu kalimat!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Kalimat awal: "disore hari, pantai senggigi dikelilingi oleh angin yang bagus." Manakah hasil suntingan yang BENAR secara ejaan sekaligus efektif sebagai kalimat deskripsi?',
        options: [
          {
            id: 'a',
            label: 'Di sore hari, Pantai Senggigi disapa semilir angin laut yang lembut dan beraroma asin.',
            emoji: '🌅',
          },
          {
            id: 'b',
            label: 'Disore hari, Pantai senggigi di sapa angin yang sangat bagus sekali.',
            emoji: '❌',
          },
          {
            id: 'c',
            label: 'Di sore hari, pantai Senggigi disapa oleh angin yang cukup lumayan.',
            emoji: '⚠️',
          },
          {
            id: 'd',
            label: 'Di sore hari, Pantai Senggigi di kelilingi angin yang bagus.',
            emoji: '📝',
          },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Luar biasa! "Di sore hari" dipisah, "Pantai Senggigi" kapital, "disapa" serangkai + majas personifikasi, serta "lembut dan beraroma asin" melibatkan indra peraba & penciuman!',
        feedbackIncorrect: 'Periksa kembali 3 aturan: "Di" keterangan waktu dipisah, "Pantai Senggigi" huruf kapital keduanya, "disapa/dikelilingi" serangkai, dan hindari kata umum "bagus".',
        hint: 'Cek kapital "Pantai Senggigi" dan penulisan serangkai "disapa"!',
      },
    },
    {
      id: 'desk-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Menyunting Ejaan & Tantangan Editor',
      title: 'Rangkuman Galeri Kata',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Hebat! Sebelum kita tutup petualangan hari ini, yuk simpan 4 kunci utama Teks Deskripsi di sakumu supaya selalu siap saat menulis.',
      teacherPrompt:
        'Ajak siswa menyebutkan 1 hal baru yang paling mereka sukai dari materi Teks Deskripsi hari ini.',
      keyTakeaway:
        'Teks deskripsi = Objek khusus + 3 Struktur (Identifikasi, Deskripsi Bagian, Simpulan) + Pancaindra + Kata Konkret/Personifikasi + Ejaan EYD V.',
      mainContent: {
        heading: 'Peta Ingatan Teks Deskripsi',
        bulletPoints: [
          '🎯 Tujuan: Melukiskan objek khusus sehidup mungkin melalui citraan pancaindra.',
          '🏗️ Struktur: Identifikasi → Deskripsi Bagian → Simpulan/Kesan.',
          '✨ Bahasa: Gunakan kata konkret, kalimat perincian, dan majas personifikasi.',
          '✍️ Suntingan: Bedakan kata depan "di" (pisah) vs awalan "di-" (sambung) serta kapitalisasi nama geografi.',
        ],
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'desk-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Menyunting Ejaan & Tantangan Editor',
      title: 'Misi Pelukis Kata Selesai!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay! Selamat, kamu resmi lulus menjadi Pelukis Kata Muda bersama Bubu! Sekarang coba tulis 1 paragraf deskripsi tentang sudut favoritmu di rumah atau sekolah, ya!',
      teacherPrompt:
        'Berikan proyek mini: siswa menulis 1 paragraf deskripsi (minimal 4 kalimat) tentang benda atau tempat favorit dengan minimal 1 majas personifikasi.',
      mainContent: {
        heading: 'Selamat! Kamu Menguasai Teks Deskripsi! 🎉',
        subheading: '18 Halaman • 4 Babak Tuntas • Bahasa Indonesia Kelas 7',
        body: 'Kamu telah menyelesaikan seluruh tantangan dari identifikasi pancaindra, struktur teks, majas personifikasi, hingga menyunting pamflet wisata.',
        highlightFact: 'Lencana Terbuka: Pelukis Kata Nusantara 🏆',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
