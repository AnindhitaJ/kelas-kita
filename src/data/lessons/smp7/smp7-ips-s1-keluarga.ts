import type { Lesson } from '../../../types/lesson';

export const smp7IpsS1KeluargaLesson: Lesson = {
  id: 'smp7-ips-s1-keluarga',
  slug: 'smp7-ips-s1-keluarga',
  title: 'Keluarga Awal Kehidupan & Lokasi Peta',
  subtitle: 'Dari silsilah keluarga & agen sosialisasi, letak astronomis-geografis Indonesia, hingga membaca skala peta!',
  subject: 'IPS',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Peran Keluarga & Sosialisasi', 'Letak Geografis Indonesia', 'Membaca Skala & Legenda Peta'],
  estimatedMinutes: 35,
  coverTheme: 'mint',
  coverIllustration: 'compass-rose',
  summary:
    'Mulai petualangan IPS Kelas 7 bersama Bubu dari rumah sendiri hingga seluruh Nusantara! Kamu akan menelusuri sejarah silsilah keluarga, proses sosialisasi dan nilai-norma, memahami letak strategis Indonesia, serta mahir menghitung skala dan membaca legenda peta.',
  learningObjectives: [
    'Menjelaskan peran keluarga sebagai lingkungan sosialisasi pertama dan sejarah asal-usul keluarga.',
    'Membedakan lokasi absolut dan lokasi relatif serta menganalisis letak astronomis dan geografis Indonesia.',
    'Mengidentifikasi komponen-komponen utama peta (judul, skala, orientasi, simbol, legenda, inset).',
    'Menghitung jarak sebenarnya dan jarak pada peta menggunakan rumus skala peta secara akurat.',
  ],
  tags: ['Keluarga', 'Sosialisasi', 'Letak Geografis', 'Skala Peta', 'IPS SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'kel-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Keluarga Awal Kehidupan & Sosialisasi',
      title: 'Dari Rumah Sendiri Menuju Peta Nusantara!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Halo penjelajah sosial Kelas 7! Sebelum menjelajahi luasnya Indonesia dan dunia, perjalanan kita dimulai dari tempat paling dekat dengan hatimu: keluarga! Yuk bertualang bersama Bubu!',
      teacherPrompt:
        'Ajak siswa menyebutkan 1 kebiasaan baik (sopan santun, salam, atau gotong royong) yang pertama kali mereka pelajari dari keluarga di rumah.',
      mainContent: {
        heading: 'Keluarga Awal Kehidupan & Lokasi Peta',
        subheading: 'IPS SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Keluarga membentuk jati diri kita melalui sejarah silsilah dan sosialisasi, sedangkan peta membantu kita memahami ruang dan lokasi tempat kita hidup.',
        highlightFact: 'Selesaikan 4 Babak eksplorasi sejarah keluarga dan navigasi peta bersama Bubu!',
      },
      visualIllustration: 'compass-rose',
    },
    {
      id: 'kel-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Keluarga Awal Kehidupan & Sosialisasi',
      title: 'Silsilah Keluarga: Sejarah Pribadi yang Berharga',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Tahukah kamu bahwa setiap keluarga punya cerita sejarahnya sendiri? Mulai dari asal daerah kakek-nenek, pekerjaan orang tua, sampai tradisi keluarga saat hari raya—semua itu adalah sumber sejarah lisan!',
      teacherPrompt:
        'Jelaskan 3 unsur penting sejarah melalui contoh keluarga: Manusia (anggota keluarga), Ruang (kota/desa asal), dan Waktu (tahun lahir/peristiwa).',
      keyTakeaway: 'Keluarga adalah unit sosial terkecil yang memiliki sejarah (manusia, ruang, waktu) dan membentuk identitas diri.',
      mainContent: {
        heading: 'Mengenal Sejarah & Silsilah Keluarga',
        bulletPoints: [
          'Sejarah selalu memuat 3 unsur utama: Manusia (pelaku), Ruang (tempat), dan Waktu (kapan terjadi).',
          'Pohon silsilah keluarga membantu kita mengenal asal-usul generasi kakek-nenek, orang tua, hingga diri sendiri.',
          'Cerita dari kakek/nenek merupakan sumber sejarah lisan yang memperkaya wawasan budaya kita.',
        ],
      },
      visualIllustration: 'sd1-en-colors-family',
    },
    {
      id: 'kel-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Keluarga Awal Kehidupan & Sosialisasi',
      title: 'Sosialisasi, Nilai, dan Norma dalam Keluarga',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Mengapa kita tahu harus mengucap terima kasih, antre dengan tertib, dan menghormati orang tua? Itu hasil proses sosialisasi! Dan keluarga adalah agen sosialisasi primer (pertama dan utama).',
      teacherPrompt:
        'Bedakan 4 agen sosialisasi utama: keluarga (primer), teman sebaya, sekolah, dan media massa/digital.',
      keyTakeaway: 'Keluarga adalah agen sosialisasi primer yang menanamkan nilai (apa yang dianggap baik) dan norma (aturan perilaku).',
      mainContent: {
        heading: 'Agen Sosialisasi & Aturan Hidup Bersama',
        bulletPoints: [
          'Sosialisasi: proses belajar individu untuk mengenal dan menghayati nilai serta norma masyarakat.',
          'Agen sosialisasi utama: Keluarga (primer), Kelompok Bermain/Teman Sebaya, Sekolah, dan Media Massa.',
          'Jenis norma di masyarakat: Norma Agama, Kesusilaan, Kesopanan, dan Hukum (bersifat mengikat & bersanksi tegas).',
        ],
      },
      visualIllustration: 'sd2-animals-home',
    },
    {
      id: 'kel-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Keluarga Awal Kehidupan & Sosialisasi',
      title: 'Cek Pemahaman Agen Sosialisasi!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Uji pemahaman Babak 1! Mengapa keluarga disebut sebagai agen sosialisasi primer bagi seorang anak?',
      teacherPrompt:
        'Ajak siswa mengaitkan makna kata "primer" dengan lingkungan pertama yang membentuk karakter sejak lahir.',
      mainContent: {
        heading: 'Kuis Peran Keluarga',
        subheading: 'Pilih jawaban yang paling tepat!',
      },
      visualIllustration: 'sd1-en-colors-family',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Mengapa keluarga disebut sebagai agen sosialisasi primer?',
        options: [
          { id: 'a', label: 'Karena keluarga adalah lingkungan pertama dan utama tempat anak belajar nilai serta norma', emoji: '🏠' },
          { id: 'b', label: 'Karena keluarga selalu memberi ijazah kelulusan resmi', emoji: '🎓' },
          { id: 'c', label: 'Karena anak hanya boleh berinteraksi dengan keluarga seumur hidup', emoji: '🔒' },
          { id: 'd', label: 'Karena keluarga menentukan letak geografis suatu negara', emoji: '🗺️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat sekali! Sejak lahir, anak pertama kali belajar berbicara, bersikap, dan memahami nilai-norma dari keluarganya.',
        feedbackIncorrect: 'Kurang tepat nih. Kata "primer" berarti yang pertama dan paling mendasar dalam kehidupan seorang anak.',
        hint: 'Cari jawaban yang menyebut lingkungan pertama tempat anak belajar nilai dan norma.',
      },
    },

    // ==================== BABAK 2 (Halaman 5–8) ====================
    {
      id: 'kel-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: Lokasi Absolut, Relatif & Letak Indonesia',
      title: 'Lokasi Absolut vs Lokasi Relatif',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Kalau temanmu bertanya "Rumahmu di mana?", kamu bisa menjawab dengan koordinat GPS yang tidak pernah berubah (Lokasi Absolut), atau bilang "Di sebelah barat taman kota" (Lokasi Relatif)!',
      teacherPrompt:
        'Minta siswa menyebutkan contoh lokasi relatif sekolah mereka terhadap bangunan sekitar (pasar, jalan raya, masjid, dll.).',
      keyTakeaway: 'Lokasi absolut tetap berdasarkan lintang-bujur; lokasi relatif berubah tergantung kondisi wilayah di sekitarnya.',
      mainContent: {
        heading: 'Membedakan Dua Jenis Lokasi',
        bulletPoints: [
          'Lokasi Absolut: letak tetap berdasarkan sistem koordinat garis lintang dan garis bujur (contoh: Indonesia di 6° LU – 11° LS dan 95° BT – 141° BT).',
          'Lokasi Relatif: letak suatu tempat dilihat dari wilayah lain di sekitarnya, nilainya dapat berubah seiring pembangunan (contoh: rumah dekat stasiun baru harganya naik).',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'kel-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Lokasi Absolut, Relatif & Letak Indonesia',
      title: 'Letak Astronomis, Geografis, & Geologis Indonesia',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Indonesia itu negara yang super istimewa! Letaknya berada di persimpangan dua benua dan dua samudra, dilalui garis khatulistiwa, serta berada di pertemuan tiga lempeng tektonik dunia!',
      teacherPrompt:
        'Tunjukkan pada peta Indonesia: Benua Asia & Australia, Samudra Hindia & Pasifik, serta garis Khatulistiwa yang melintasi Pontianak.',
      keyTakeaway: 'Letak astronomis → iklim tropis & 3 zona waktu; Letak geografis → jalur perdagangan dunia & 2 musim; Letak geologis → tanah subur & rawan gempa/gunung api.',
      mainContent: {
        heading: '3 Sudut Pandang Letak Indonesia',
        bulletPoints: [
          'Letak Astronomis (6° LU–11° LS, 95° BT–141° BT): beriklim tropis, kaya keanekaragaman hayati, terbagi 3 zona waktu (WIB, WITA, WIT).',
          'Letak Geografis (antara Benua Asia & Australia, Samudra Hindia & Pasifik): posisi silang strategis perdagangan internasional & memiliki musim hujan–kemarau.',
          'Letak Geologis (pertemuan Lempeng Eurasia, Indo-Australia, & Pasifik): banyak gunung api (tanah vulkanik subur) namun rawan gempa bumi dan tsunami.',
        ],
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'kel-s7',
      order: 7,
      type: 'question',
      chapterTitle: 'Babak 2: Lokasi Absolut, Relatif & Letak Indonesia',
      title: 'Cek Fakta Lokasi Absolut & Geografis!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Ayo uji ketelitianmu! Tentukan apakah pernyataan tentang lokasi geografis dan absolut ini Benar atau Salah.',
      teacherPrompt:
        'Ingatkan siswa kembali ciri lokasi absolut (koordinat tetap) vs lokasi relatif.',
      mainContent: {
        heading: 'Benar atau Salah?',
        subheading: 'Analisis pengaruh letak Indonesia!',
      },
      visualIllustration: 'indonesia-map',
      interaction: {
        type: 'true-false',
        statement: 'Letak Indonesia di antara 6° LU – 11° LS dan 95° BT – 141° BT merupakan contoh lokasi absolut (letak astronomis) yang menyebabkan Indonesia beriklim tropis.',
        correctAnswer: true,
        feedbackCorrect: 'Benar banget! Koordinat lintang dan bujur adalah lokasi absolut (letak astronomis) yang membuat Indonesia beriklim tropis.',
        feedbackIncorrect: 'Pernyataan tersebut BENAR! Letak berdasarkan garis lintang dan bujur disebut lokasi absolut / letak astronomis.',
        hint: 'Ingat: koordinat garis lintang dan bujur bersifat tetap = lokasi absolut.',
      },
    },
    {
      id: 'kel-s8',
      order: 8,
      type: 'activity',
      chapterTitle: 'Babak 2: Lokasi Absolut, Relatif & Letak Indonesia',
      title: 'Pasangkan Dampak Letak Indonesia!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu Bubu mengelompokkan empat dampak nyata bagi Indonesia ini ke penyebab letaknya: Astronomis, Geografis, atau Geologis!',
      teacherPrompt:
        'Diskusikan mengapa Indonesia disebut "zamrud khatulistiwa" sekaligus bagian dari "Ring of Fire".',
      mainContent: {
        heading: 'Aktivitas Klasifikasi Dampak Letak Indonesia',
        subheading: 'Seret setiap dampak ke jenis letak yang sesuai!',
      },
      visualIllustration: 'land-and-water',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan dampak berikut ke Letak Astronomis, Geografis, atau Geologis:',
        zones: [
          { id: 'astro', title: 'Letak Astronomis', hint: 'Lintang & bujur' },
          { id: 'geo', title: 'Letak Geografis', hint: 'Antara 2 benua & 2 samudra' },
          { id: 'geol', title: 'Letak Geologis', hint: 'Pertemuan lempeng bumi' },
        ],
        items: [
          { id: 'l1', label: 'Indonesia terbagi menjadi 3 zona waktu: WIB, WITA, WIT', emoji: '🕒', targetZoneId: 'astro' },
          { id: 'l2', label: 'Menjadi jalur persimpangan pelayaran perdagangan dunia', emoji: '🚢', targetZoneId: 'geo' },
          { id: 'l3', label: 'Memiliki banyak gunung berapi aktif dan tanah vulkanik subur', emoji: '🌋', targetZoneId: 'geol' },
        ],
        feedbackCorrect: 'Mantap! Kamu membedakan pengaruh astronomis, geografis, dan geologis dengan sangat akurat.',
        feedbackIncorrect: 'Yuk periksa lagi! Zona waktu = bujur (astronomis), jalur dagang 2 benua = geografis, gunung berapi = lempeng (geologis).',
        hint: 'Bujur → astronomis; perdagangan 2 samudra → geografis; gunung api → geologis.',
      },
    },

    // ==================== BABAK 3 (Halaman 9–12) ====================
    {
      id: 'kel-s9',
      order: 9,
      type: 'content',
      chapterTitle: 'Babak 3: Komponen & Simbol Peta',
      title: 'Anatomi Peta yang Baik dan Benar',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Peta bukan sekadar gambar pulau, lho! Supaya peta bisa dibaca dengan akurat oleh siapa saja, peta harus dilengkapi komponen wajib seperti judul, skala, arah mata angin (orientasi), simbol, legenda, dan garis astronomis.',
      teacherPrompt:
        'Tunjukkan peta dinding di kelas (jika ada) dan minta siswa menunjuk lokasi judul, orientasi utara, legenda, dan inset.',
      keyTakeaway: 'Komponen utama peta: Judul, Skala, Orientasi (arah utara), Simbol, Legenda, Garis Astronomis, Inset, dan Sumber/Tahun.',
      mainContent: {
        heading: 'Komponen Wajib pada Peta',
        bulletPoints: [
          'Judul Peta: menjelaskan isi dan wilayah yang digambarkan.',
          'Orientasi (Arah Mata Angin): biasanya panah bertanda U menunjuk ke Utara.',
          'Simbol & Legenda: simbol mewakili objek nyata (kota, sungai, gunung), sedangkan Legenda adalah kotak keterangan arti simbol.',
          'Inset: peta kecil tambahan untuk menunjukkan posisi wilayah utama pada cakupan yang lebih luas.',
        ],
      },
      visualIllustration: 'map-symbols',
    },
    {
      id: 'kel-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Komponen & Simbol Peta',
      title: 'Membaca Simbol Titik, Garis, Area, & Warna Peta',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Pernah lihat warna hijau, kuning, cokelat, dan biru di peta rupa bumi? Warna di peta itu bukan hiasan, melainkan kode ketinggian daratan dan kedalaman laut!',
      teacherPrompt:
        'Tekankan kode warna peta: hijau (dataran rendah), kuning (dataran tinggi), cokelat (pegunungan), biru muda–tua (laut dangkal hingga dalam).',
      keyTakeaway: 'Simbol peta terdiri dari simbol titik (kota/gunung), garis (jalan/sungai), area (danau/hutan), dan warna (ketinggian/kedalaman).',
      mainContent: {
        heading: 'Bahasa Visual pada Peta',
        bulletPoints: [
          'Simbol Titik: kotak merah (ibu kota negara), segitiga merah (gunung berapi aktif), jangkar (pelabuhan).',
          'Simbol Garis: garis biru bercabang (sungai), garis merah (jalan raya), garis putus-putus (batas wilayah).',
          'Simbol Warna: hijau = dataran rendah (0–200 m), kuning = dataran tinggi, cokelat = pegunungan, biru tua = laut dalam.',
        ],
      },
      visualIllustration: 'land-and-water',
    },
    {
      id: 'kel-s11',
      order: 11,
      type: 'question',
      chapterTitle: 'Babak 3: Komponen & Simbol Peta',
      title: 'Tebak Fungsi Komponen Peta!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Kalau kamu melihat simbol segitiga hitam atau garis putus-putus di peta lalu bingung artinya, bagian peta manakah yang harus kamu lihat?',
      teacherPrompt:
        'Pastikan siswa tidak tertukar antara "Legenda" (daftar arti simbol) dan "Inset" (peta sisipan).',
      mainContent: {
        heading: 'Lengkapi Komponen Peta',
        subheading: 'Isi nama komponen peta yang menjelaskan arti simbol!',
      },
      visualIllustration: 'map-symbols',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Komponen peta berupa kotak keterangan yang menjelaskan arti seluruh simbol pada peta disebut',
        sentenceAfter: 'peta.',
        acceptedAnswers: ['Legenda', 'legenda'],
        wordBank: ['Legenda', 'Inset', 'Orientasi', 'Skala'],
        placeholder: 'Ketik komponen peta...',
        feedbackCorrect: 'Tepat sekali! Legenda berfungsi sebagai "kamus" yang menerjemahkan semua simbol pada peta.',
        feedbackIncorrect: 'Belum tepat. Bagian yang berisi daftar keterangan arti simbol adalah Legenda.',
        hint: 'Dimulai dengan huruf L, mirip kata "cerita rakyat" tetapi dalam peta artinya daftar keterangan simbol!',
      },
    },
    {
      id: 'kel-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Komponen & Simbol Peta',
      title: 'Baca Kode Warna Topografi Peta!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Seorang navigator melihat area berwarna hijau luas di tepi pantai dan area berwarna cokelat tua di tengah pulau pada peta topografi. Apa artinya?',
      teacherPrompt:
        'Minta siswa mengaitkan warna hijau dengan dataran rendah dan cokelat tua dengan pegunungan tinggi.',
      mainContent: {
        heading: 'Kuis Simbol Warna Peta',
        subheading: 'Pilih interpretasi warna peta yang paling tepat!',
      },
      visualIllustration: 'land-and-water',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Pada peta umum/topografi, warna hijau dan warna cokelat tua berturut-turut melambangkan...',
        options: [
          { id: 'a', label: 'Dataran rendah dan pegunungan tinggi', emoji: '⛰️' },
          { id: 'b', label: 'Laut dangkal dan gurun pasir', emoji: '🌊' },
          { id: 'c', label: 'Hutan lindung dan daerah perkotaan', emoji: '🏙️' },
          { id: 'd', label: 'Danau dalam dan jalan tol', emoji: '🛣️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Akurat! Pada peta topografi, hijau menandakan dataran rendah dan cokelat tua menandakan pegunungan tinggi.',
        feedbackIncorrect: 'Ingat kode ketinggian peta: hijau = dataran rendah (bukan sekadar hutan!), kuning = dataran tinggi, cokelat = pegunungan.',
        hint: 'Warna peta daratan menunjukkan tingkat ketinggian wilayah.',
      },
    },

    // ==================== BABAK 4 (Halaman 13–18) ====================
    {
      id: 'kel-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 4: Menghitung Skala Peta & Tantangan HOTS',
      title: 'Rahasia Rumus Skala Peta (1 : 100.000)',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Skala peta menunjukkan perbandingan jarak di peta dengan jarak sebenarnya di permukaan Bumi! Misalnya skala 1 : 200.000 artinya setiap 1 cm di peta mewakili 200.000 cm (atau 2 km) di lapangan!',
      teacherPrompt:
        'Ingatkan konversi satuan wajib: 1 km = 100.000 cm (tinggal coret 5 angka nol untuk mengubah cm ke km!).',
      keyTakeaway: 'Skala = Jarak Peta / Jarak Sebenarnya; Jarak Sebenarnya = Jarak Peta × Penyebut Skala; 1 km = 100.000 cm.',
      mainContent: {
        heading: 'Trik Cepat Menghitung Skala Peta',
        bulletPoints: [
          'Konversi emas: 1 km = 100.000 cm (hapus 5 angka nol untuk ubah cm → km).',
          'Jarak Sebenarnya (JS) = Jarak pada Peta (JP) × Penyebut Skala.',
          'Contoh: Skala 1 : 500.000 dan JP = 4 cm → JS = 4 × 500.000 cm = 2.000.000 cm = 20 km!',
          'Semakin kecil angka penyebut skala (misal 1 : 10.000), peta disebut skala besar dan tampilannya makin detail.',
        ],
      },
      visualIllustration: 'compass-rose',
    },
    {
      id: 'kel-s14',
      order: 14,
      type: 'case-study',
      chapterTitle: 'Babak 4: Menghitung Skala Peta & Tantangan HOTS',
      title: 'Peta Skala Besar vs Peta Skala Kecil',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Hati-hati istilah yang sering bikin terkecoh! Peta berskala 1 : 25.000 disebut Peta Skala Besar (karena pecahannya 1/25.000 lebih besar daripada 1/1.000.000), sehingga jalan dan bangunan terlihat jauh lebih detail!',
      teacherPrompt:
        'Bandingkan pecahan 1/25.000 vs 1/1.000.000 agar siswa paham mengapa penyebut kecil disebut skala besar.',
      keyTakeaway: 'Skala besar (penyebut kecil) → wilayah sempit, detail tinggi; Skala kecil (penyebut besar) → wilayah luas, detail rendah.',
      mainContent: {
        heading: 'Memilih Skala Peta Sesuai Kebutuhan',
        bulletPoints: [
          'Peta Skala Besar (contoh 1 : 5.000 – 1 : 250.000): cocok untuk peta desa, kelurahan, atau perencanaan tata kota.',
          'Peta Skala Kecil (contoh 1 : 1.000.000 ke atas): cocok untuk peta negara, benua, atau peta dunia.',
          'Aturan praktis: makin besar penyebutnya, makin luas wilayahnya, tetapi makin sedikit detail objeknya.',
        ],
      },
      visualIllustration: 'map-symbols',
    },
    {
      id: 'kel-s15',
      order: 15,
      type: 'activity',
      chapterTitle: 'Babak 4: Menghitung Skala Peta & Tantangan HOTS',
      title: 'Cocokkan Kebutuhan Peta dengan Skalanya!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu tim surveyor Bubu memilih jenis skala peta yang tepat untuk empat proyek pemetaan ini!',
      teacherPrompt:
        'Minta siswa menjelaskan alasan pemilihan skala besar vs skala kecil untuk setiap proyek.',
      mainContent: {
        heading: 'Aktivitas Pemilihan Skala Peta',
        subheading: 'Seret setiap jenis peta ke kategori skalanya!',
      },
      visualIllustration: 'compass-rose',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan peta berikut ke Peta Skala Besar (detail tinggi) atau Peta Skala Kecil (cakupan luas):',
        zones: [
          { id: 'besar', title: 'Peta Skala Besar', hint: 'Wilayah sempit, sangat detail' },
          { id: 'kecil', title: 'Peta Skala Kecil', hint: 'Wilayah luas (negara/dunia)' },
        ],
        items: [
          { id: 'sk1', label: 'Denah jalur evakuasi desa (1 : 10.000)', emoji: '🏘️', targetZoneId: 'besar' },
          { id: 'sk2', label: 'Peta sertifikat tanah kelurahan (1 : 5.000)', emoji: '📐', targetZoneId: 'besar' },
          { id: 'sk3', label: 'Peta wilayah negara Indonesia (1 : 5.000.000)', emoji: '🇮🇩', targetZoneId: 'kecil' },
          { id: 'sk4', label: 'Peta persebaran benua dunia (1 : 50.000.000)', emoji: '🌍', targetZoneId: 'kecil' },
        ],
        feedbackCorrect: 'Hebat! Kamu sudah paham kapan harus menggunakan peta skala besar dan peta skala kecil.',
        feedbackIncorrect: 'Ingat! Penyebut kecil (5.000 / 10.000) = skala besar untuk wilayah sempit; penyebut jutaan = skala kecil untuk negara/dunia.',
        hint: 'Cek angka penyebutnya: ribuan = skala besar, jutaan = skala kecil.',
      },
    },
    {
      id: 'kel-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Menghitung Skala Peta & Tantangan HOTS',
      title: 'Tantangan Bonus HOTS: Hitung Jarak Perjalanan Peta!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Ini dia Tantangan Bonus HOTS dari Bubu! Pada sebuah peta berskala 1 : 250.000, jarak lurus dari rumah nenek di Kota A ke rumah paman di Kota B adalah 6 cm. Berapakah jarak sebenarnya kedua kota tersebut dalam kilometer?',
      teacherPrompt:
        'Bimbing siswa menghitung: JS = 6 × 250.000 cm = 1.500.000 cm, lalu coret 5 nol untuk konversi ke km → 15 km.',
      mainContent: {
        heading: 'Tantangan HOTS: Kalkulasi Skala Peta',
        subheading: 'Hitung jarak sebenarnya dan konversikan ke kilometer!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Jarak Kota A ke Kota B pada peta berskala 1 : 250.000 adalah 6 cm. Berapakah jarak sebenarnya kedua kota itu?',
        options: [
          { id: 'a', label: '15 km', emoji: '🚗' },
          { id: 'b', label: '150 km', emoji: '🛣️' },
          { id: 'c', label: '1,5 km', emoji: '🚶' },
          { id: 'd', label: '25 km', emoji: '🗺️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat banget! 6 cm × 250.000 = 1.500.000 cm. Bagi 100.000 (coret 5 nol) = 15 km!',
        feedbackIncorrect: 'Cek lagi konversi nol-nya! 6 × 250.000 = 1.500.000 cm, lalu dibagi 100.000 untuk jadi kilometer.',
        hint: '6 × 250.000 = 1.500.000 cm. Ingat 1 km = 100.000 cm (hapus 5 nol).',
      },
    },
    {
      id: 'kel-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Menghitung Skala Peta & Tantangan HOTS',
      title: 'Rangkuman Pintar Keluarga & Lokasi Peta',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Keren sekali! Sebelum kita menutup ekspedisi IPS ini, yuk simpan intisari dari 4 babak yang baru kita pelajari bersama!',
      teacherPrompt:
        'Minta siswa menuliskan 1 hal baru yang mereka pahami tentang keluarganya dan 1 hal baru tentang peta di buku catatan.',
      keyTakeaway: 'Keluarga membentuk jati diri melalui sosialisasi; letak Indonesia sangat strategis; peta dan skala menerjemahkan ruang nyata secara akurat.',
      mainContent: {
        heading: 'Intisari Keluarga Awal Kehidupan & Lokasi Peta',
        bulletPoints: [
          'Keluarga adalah agen sosialisasi primer yang menanamkan nilai, norma, dan sejarah silsilah (manusia, ruang, waktu).',
          'Lokasi absolut tetap (koordinat lintang–bujur), sedangkan lokasi relatif bergantung pada wilayah sekitar.',
          'Letak astronomis (6° LU–11° LS, 95°–141° BT), geografis (2 benua & 2 samudra), dan geologis (3 lempeng) membentuk kekayaan alam & iklim Indonesia.',
          'Komponen peta meliputi judul, orientasi, skala, simbol, legenda, garis astronomis, dan inset.',
          'Rumus skala: JS = JP × Penyebut Skala, dengan konversi 1 km = 100.000 cm.',
        ],
      },
      visualIllustration: 'compass-rose',
    },
    {
      id: 'kel-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Menghitung Skala Peta & Tantangan HOTS',
      title: 'Misi Navigator Sosial Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay! Selamat menuntaskan 18 halaman IPS Kelas 7 bersama Bubu! Pulang nanti, coba tanyakan satu cerita masa kecil kakek-nenekmu dan cek lokasi kota kelahiran mereka di peta ya!',
      teacherPrompt:
        'Berikan tugas mini menyenangkan: siswa menggambar pohon silsilah 3 generasi keluarganya beserta kota asal mereka.',
      mainContent: {
        heading: 'Selamat! Kamu Navigator Keluarga & Peta!',
        subheading: '18 Halaman • 4 Babak IPS Kelas 7 Selesai',
        body: 'Kamu telah menguasai peran keluarga dalam sosialisasi, letak strategis Indonesia, komponen peta, serta perhitungan skala peta.',
        highlightFact: 'Kenali akar keluargamu, pahami ruang Nusantara bersama Bubu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
