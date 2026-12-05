import type { Lesson } from '../../../types/lesson';

export const smp7IpsS2FinansialLesson: Lesson = {
  id: 'smp7-ips-s2-finansial',
  slug: 'smp7-ips-s2-finansial',
  title: 'Literasi Finansial & Pemberdayaan Masyarakat',
  subtitle: 'Dari mengelola uang saku & skala prioritas, menabung dan investasi pemula, hingga aksi pemberdayaan komunitas!',
  subject: 'IPS',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Pengelolaan Keuangan Pribadi', 'Tabungan & Investasi Pemula', 'Pemberdayaan Komunitas'],
  estimatedMinutes: 35,
  coverTheme: 'yellow',
  coverIllustration: 'map-symbols',
  summary:
    'Siap jadi pelajar SMP yang melek finansial dan peduli lingkungan sosial bersama Bubu? Kamu akan belajar membedakan kebutuhan vs keinginan, menyusun anggaran uang saku, mengenal tabungan, bunga, & investasi aman, serta merancang ide pemberdayaan komunitas di sekitar kita!',
  learningObjectives: [
    'Membedakan kebutuhan dan keinginan serta menyusun skala prioritas dalam pengelolaan keuangan pribadi.',
    'Membuat rencana anggaran sederhana (pemasukan, pengeluaran, dana darurat, dan tabungan).',
    'Membedakan menabung dan berinvestasi serta mewaspadai risiko penipuan investasi ilegal (bodong).',
    'Menjelaskan konsep pemberdayaan masyarakat dan peran komunitas lokal (UMKM, karang taruna, bank sampah) dalam meningkatkan kesejahteraan.',
  ],
  tags: ['Literasi Finansial', 'Pengelolaan Keuangan', 'Tabungan & Investasi', 'Pemberdayaan Masyarakat', 'IPS SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'fin-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Mengelola Keuangan Pribadi & Skala Prioritas',
      title: 'Uang Saku Cepat Habis? Yuk Atur Bareng Bubu!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Halo manajer keuangan muda Kelas 7! Pernah nggak uang jajanmu baru hari Rabu sudah menipis, padahal rasanya nggak beli apa-apa? Hari ini Bubu ajak kamu menguasai jurus Literasi Finansial sekaligus cara memberdayakan masyarakat!',
      teacherPrompt:
        'Tanyakan pada siswa: "Jika hari ini kamu diberi uang Rp50.000, apa hal pertama yang akan kamu lakukan dengannya?"',
      mainContent: {
        heading: 'Literasi Finansial & Pemberdayaan Masyarakat',
        subheading: 'IPS SMP Kelas 7 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Literasi finansial membantumu mengambil keputusan keuangan yang cerdas, sementara pemberdayaan masyarakat mengajak kita maju dan sejahtera bersama.',
        highlightFact: 'Selesaikan 4 Babak misi finansial & sosial untuk menjadi Pelajar Cerdas Finansial!',
      },
      visualIllustration: 'map-symbols',
    },
    {
      id: 'fin-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Mengelola Keuangan Pribadi & Skala Prioritas',
      title: 'Kebutuhan vs Keinginan: Kunci Anti-Boros!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Dina punya uang Rp40.000. Buku tulisnya habis, tapi di toko ada gantungan kunci lucu edisi terbatas seharga Rp35.000! Mana yang Kebutuhan dan mana yang Keinginan? Jangan sampai tertukar ya!',
      teacherPrompt:
        'Minta siswa menyebutkan 2 contoh kebutuhan pelajar SMP dan 2 contoh keinginan yang bisa ditunda.',
      keyTakeaway: 'Kebutuhan wajib dipenuhi agar hidup/belajar berjalan baik; Keinginan boleh dipenuhi setelah kebutuhan dan tabungan aman.',
      mainContent: {
        heading: 'Membedakan Kebutuhan vs Keinginan',
        bulletPoints: [
          'Kebutuhan (Needs): hal penting yang jika tidak dipenuhi akan mengganggu kesehatan, pendidikan, atau kehidupan (makanan bergizi, buku pelajaran, ongkos sekolah).',
          'Keinginan (Wants): hal tambahan untuk kesenangan atau gengsi yang masih bisa ditunda (skin game, jajan tren mahal, koleksi aksesoris).',
          'Skala Prioritas: mengurutkan pengeluaran dari yang paling penting & mendesak terlebih dahulu!',
        ],
      },
      visualIllustration: 'sd2-rupiah-fraction',
    },
    {
      id: 'fin-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Mengelola Keuangan Pribadi & Skala Prioritas',
      title: 'Rumus Anggaran Uang Saku Pelajar',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Rahasia orang sukses mengatur uang bukan "menabung dari sisa belanja", melainkan "menyisihkan tabungan di awal" sebelum belanja! Coba pakai pola anggaran praktis ini!',
      teacherPrompt:
        'Contohkan pembagian sederhana untuk uang saku Rp100.000/minggu: 50% kebutuhan pokok/ongkos, 20% tabungan/tujuan masa depan, 20% jajan/hiburan, 10% sosial/berbagi.',
      keyTakeaway: 'Susun anggaran dengan mencatat pemasukan, menyisihkan tabungan di awal, lalu membatasi pengeluaran sesuai posnya.',
      mainContent: {
        heading: '4 Langkah Mengatur Keuangan Pribadi',
        bulletPoints: [
          '1. Catat seluruh pemasukan (uang saku, hadiah prestasi, hasil usaha kecil).',
          '2. Sisihkan tabungan di awal minimal 20% sebelum mulai jajan (prinsip Pay Yourself First).',
          '3. Alokasikan untuk kebutuhan utama sekolah (ongkos, alat tulis, makan siang) dan sisihkan sedikit untuk berbagi/sosial.',
          '4. Evaluasi catatan pengeluaran setiap akhir minggu agar tidak bocor halus!',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'fin-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Mengelola Keuangan Pribadi & Skala Prioritas',
      title: 'Tentukan Skala Prioritas Pelajar!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Uji kecerdasan finansialmu di Babak 1! Rafa mendapat uang Rp100.000. Sepatu sekolahnya robek parah, kuota belajarnya habis, dan teman-temannya mengajak membeli jersey edisi terbatas Rp95.000. Keputusan manakah yang paling bijak?',
      teacherPrompt:
        'Ajak siswa mengevaluasi setiap pilihan berdasarkan urgensi dan manfaat jangka panjang.',
      mainContent: {
        heading: 'Kuis Skala Prioritas',
        subheading: 'Pilih keputusan keuangan yang paling bertanggung jawab!',
      },
      visualIllustration: 'sd2-rupiah-fraction',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Dengan uang Rp100.000, keputusan skala prioritas terbaik bagi Rafa adalah...',
        options: [
          { id: 'a', label: 'Memperbaiki/mengganti sepatu sekolah & membeli kuota belajar dulu, lalu menabung sisanya', emoji: '👟' },
          { id: 'b', label: 'Membeli jersey Rp95.000 agar tidak ketinggalan tren teman', emoji: '👕' },
          { id: 'c', label: 'Menghabiskan seluruh uang untuk traktir jajan di hari pertama', emoji: '🧋' },
          { id: 'd', label: 'Meminjam uang tambahan agar bisa membeli semuanya sekaligus', emoji: '💳' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Cerdas banget! Sepatu sekolah dan kuota belajar adalah kebutuhan mendesak, sedangkan jersey adalah keinginan yang bisa ditunda lewat menabung.',
        feedbackIncorrect: 'Hati-hati terjebak gaya hidup konsumtif! Dahulukan kebutuhan mendesak untuk sekolah sebelum memenuhi keinginan.',
        hint: 'Pilih yang mendahulukan kebutuhan sekolah dan menghindari utang konsumtif.',
      },
    },

    // ==================== BABAK 2 (Halaman 5–8) ====================
    {
      id: 'fin-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: Tabungan, Perbankan, & Investasi Pemula',
      title: 'Menabung vs Berinvestasi: Apa Bedanya?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Menabung dan berinvestasi sama-sama keren, tapi fungsinya beda lho! Menabung fokus menjaga keamanan uang untuk kebutuhan dekat & dana darurat, sedangkan Investasi bertujuan mengembangkan nilai uang untuk jangka panjang agar tidak kalah oleh inflasi!',
      teacherPrompt:
        'Jelaskan secara sederhana apa itu inflasi: kenaikan harga barang dari tahun ke tahun (misal harga bakso 10 tahun lalu vs sekarang).',
      keyTakeaway: 'Tabungan = aman, mudah diambil, risiko rendah; Investasi = mengembangkan nilai kekayaan jangka panjang dengan potensi untung & risiko tertentu.',
      mainContent: {
        heading: 'Perbandingan Menabung & Berinvestasi',
        bulletPoints: [
          'Tabungan (celengan / Simpanan Pelajar di bank): sangat aman, likuid (mudah dicairkan kapan saja), cocok untuk tujuan jangka pendek & dana darurat.',
          'Investasi (emas logam mulia, reksa dana, obligasi, saham): uang "bekerja" menghasilkan pertumbuhan nilai jangka panjang untuk melawan inflasi.',
          'Prinsip emas investasi: High Return, High Risk — semakin tinggi imbal hasil yang dijanjikan, semakin tinggi pula risikonya!',
        ],
      },
      visualIllustration: 'monetary-vs-fiscal',
    },
    {
      id: 'fin-s6',
      order: 6,
      type: 'case-study',
      chapterTitle: 'Babak 2: Tabungan, Perbankan, & Investasi Pemula',
      title: 'Waspada Investasi Bodong & Prinsip 2L!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Kalau ada iklan di media sosial yang menjanjikan "Titip Rp100.000, besok pasti balik Rp500.000 tanpa risiko!"—STOP! Itu ciri khas investasi bodong! OJK (Otoritas Jasa Keuangan) mengajarkan jurus anti-tipu: prinsip 2L (Legal dan Logis)!',
      teacherPrompt:
        'Tegaskan peran OJK sebagai pengawas lembaga jasa keuangan resmi di Indonesia serta pentingnya menjaga kerahasiaan PIN dan kode OTP.',
      keyTakeaway: 'Selalu terapkan prinsip 2L: Legal (berizin resmi OJK) dan Logis (keuntungan masuk akal, tidak menjanjikan kaya instan tanpa risiko).',
      mainContent: {
        heading: 'Jurus 2L Anti-Penipuan Finansial',
        bulletPoints: [
          'Legal: pastikan lembaga keuangan/aplikasi terdaftar dan diawasi resmi oleh OJK (Otoritas Jasa Keuangan).',
          'Logis: curigai tawaran keuntungan fantastis dalam waktu singkat tanpa risiko—itu pasti tidak masuk akal!',
          'Keamanan digital: jangan pernah membagikan PIN, password, atau kode OTP kepada siapa pun.',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'fin-s7',
      order: 7,
      type: 'question',
      chapterTitle: 'Babak 2: Tabungan, Perbankan, & Investasi Pemula',
      title: 'Deteksi Tawaran Investasi Aman atau Bodong!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Ayo praktikkan jurus 2L dari OJK! Tentukan apakah pernyataan berikut Benar atau Salah.',
      teacherPrompt:
        'Minta siswa menjelaskan mengapa keuntungan besar yang "dijamin 100% tanpa risiko" melanggar prinsip logis.',
      mainContent: {
        heading: 'Benar atau Salah: Keamanan Investasi',
        subheading: 'Gunakan prinsip Legal & Logis!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'true-false',
        statement: 'Sebuah aplikasi yang tidak terdaftar di OJK namun menjanjikan keuntungan 100% dalam 3 hari tanpa risiko adalah investasi yang aman dan layak diikuti.',
        correctAnswer: false,
        feedbackCorrect: 'Jeli banget! Pernyataan itu SALAH—tidak berizin OJK (tidak legal) dan untung instan tanpa risiko (tidak logis) adalah ciri mutlak investasi bodong!',
        feedbackIncorrect: 'Waspada! Tawaran tanpa izin OJK dan keuntungan instan tanpa risiko melanggar prinsip 2L (Legal & Logis) dan sangat berisiko penipuan.',
        hint: 'Cek dua syarat 2L: apakah legal (ada izin OJK) dan logis (masuk akal)?',
      },
    },
    {
      id: 'fin-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Tabungan, Perbankan, & Investasi Pemula',
      title: 'Lengkapi Lembaga Pengawas Keuangan Indonesia!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Supaya aman saat menabung atau berinvestasi, kita harus memastikan lembaga keuangannya terdaftar dan diawasi oleh lembaga resmi negara. Apa singkatan lembaga tersebut?',
      teacherPrompt:
        'Sebutkan kepanjangan OJK (Otoritas Jasa Keuangan) dan perbedaannya singkat dengan Bank Indonesia (bank sentral).',
      mainContent: {
        heading: 'Lengkapi Nama Lembaga Pengawas',
        subheading: 'Pilih singkatan lembaga pengawas jasa keuangan di Indonesia!',
      },
      visualIllustration: 'monetary-vs-fiscal',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Lembaga negara yang bertugas mengatur dan mengawasi bank, asuransi, serta pasar modal agar legal dan aman bagi masyarakat adalah',
        sentenceAfter: '(Otoritas Jasa Keuangan).',
        acceptedAnswers: ['OJK', 'ojk'],
        wordBank: ['OJK', 'BMKG', 'BPOM', 'KPK'],
        placeholder: 'Ketik singkatan...',
        feedbackCorrect: 'Benar sekali! OJK (Otoritas Jasa Keuangan) mengawasi seluruh kegiatan sektor jasa keuangan agar aman dan melindungi konsumen.',
        feedbackIncorrect: 'Belum tepat. Lihat kepanjangannya di akhir kalimat: Otoritas Jasa Keuangan!',
        hint: 'Ambil huruf pertama dari Otoritas Jasa Keuangan.',
      },
    },

    // ==================== BABAK 3 (Halaman 9–12) ====================
    {
      id: 'fin-s9',
      order: 9,
      type: 'content',
      chapterTitle: 'Babak 3: Pemberdayaan Masyarakat & Komunitas',
      title: 'Apa Itu Pemberdayaan Masyarakat?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Pernah dengar pepatah "Jangan hanya beri ikan, tapi berikan kail dan ajari cara memancing"? Nah, itulah inti dari Pemberdayaan Masyarakat—membantu warga agar mampu mandiri, berdaya, dan meningkatkan kesejahteraannya sendiri!',
      teacherPrompt:
        'Bandingkan bantuan konsumtif sesaat (sekali habis) dengan program pemberdayaan (pelatihan keterampilan, modal usaha bergulir, pendampingan pemasaran).',
      keyTakeaway: 'Pemberdayaan masyarakat bertujuan meningkatkan kemampuan, kemandirian, dan kesejahteraan warga secara berkelanjutan.',
      mainContent: {
        heading: 'Prinsip Utama Pemberdayaan Masyarakat',
        bulletPoints: [
          'Menggali potensi lokal yang sudah dimiliki masyarakat (alam, budaya, keterampilan).',
          'Memberikan pelatihan, pendampingan, dan akses permodalan agar warga mandiri secara ekonomi.',
          'Mendorong partisipasi aktif seluruh warga (bukan sekadar menerima bantuan pasif).',
          'Menghasilkan dampak positif jangka panjang bagi ekonomi dan lingkungan.',
        ],
      },
      visualIllustration: 'map-symbols',
    },
    {
      id: 'fin-s10',
      order: 10,
      type: 'case-study',
      chapterTitle: 'Babak 3: Pemberdayaan Masyarakat & Komunitas',
      title: 'Aksi Nyata Komunitas: Bank Sampah, UMKM, & Desa Wisata',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Di banyak daerah di Indonesia, warga berkumpul membentuk komunitas kreatif yang sukses mengubah masalah menjadi berkah! Contohnya Bank Sampah yang mengubah plastik bekas jadi tabungan rupiah, dan Desa Wisata yang mengangkat budaya lokal!',
      teacherPrompt:
        'Ajak siswa menyebutkan komunitas positif yang ada di sekitar rumah atau sekolah mereka (Karang Taruna, koperasi, UMKM kuliner, bank sampah).',
      keyTakeaway: 'Komunitas lokal seperti Bank Sampah, UMKM, Koperasi, dan Karang Taruna menjadi motor pemberdayaan ekonomi dan sosial masyarakat.',
      mainContent: {
        heading: 'Contoh Nyata Pemberdayaan Komunitas',
        bulletPoints: [
          'Bank Sampah: warga memilah sampah anorganik lalu "menabungnya" menjadi saldo uang—lingkungan bersih, ekonomi terbantu!',
          'Kelompok UMKM & Koperasi: ibu-ibu dan pemuda mengolah hasil kebun lokal (keripik, kerajinan anyaman) lalu memasarkannya lewat media digital.',
          'Karang Taruna & Desa Wisata: pemuda desa mengelola ekowisata dan konten promosi sehingga membuka lapangan kerja baru.',
        ],
      },
      visualIllustration: 'sd5-taste-price',
    },
    {
      id: 'fin-s11',
      order: 11,
      type: 'activity',
      chapterTitle: 'Babak 3: Pemberdayaan Masyarakat & Komunitas',
      title: 'Pilahkan Program Pemberdayaan vs Bantuan Sesaat!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu Bubu membedakan mana kegiatan yang termasuk Pemberdayaan Masyarakat (membangun kemandirian jangka panjang) dan mana yang hanya Bantuan Konsumtif Sesaat!',
      teacherPrompt:
        'Tekankan bahwa bantuan sesaat tetap berguna saat darurat bencana, tetapi untuk kesejahteraan jangka panjang dibutuhkan pemberdayaan.',
      mainContent: {
        heading: 'Aktivitas Analisis Program Sosial',
        subheading: 'Seret setiap program ke kategori yang sesuai!',
      },
      visualIllustration: 'map-symbols',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan kegiatan berikut ke Pemberdayaan Masyarakat atau Bantuan Konsumtif Sesaat:',
        zones: [
          { id: 'daya', title: 'Pemberdayaan Masyarakat', hint: 'Meningkatkan keterampilan & kemandirian' },
          { id: 'sesaat', title: 'Bantuan Konsumtif Sesaat', hint: 'Langsung habis pakai sekali waktu' },
        ],
        items: [
          { id: 'pm1', label: 'Pelatihan pemasaran daring bagi pengrajin anyaman desa', emoji: '💻', targetZoneId: 'daya' },
          { id: 'pm2', label: 'Pendirian Bank Sampah warga untuk daur ulang bernilai jual', emoji: '♻️', targetZoneId: 'daya' },
          { id: 'pm3', label: 'Pembagian mi instan gratis satu kali tanpa tindak lanjut', emoji: '🍜', targetZoneId: 'sesaat' },
          { id: 'pm4', label: 'Pembagian kupon jajan sekali pakai pada acara ulang tahun', emoji: '🎟️', targetZoneId: 'sesaat' },
        ],
        feedbackCorrect: 'Tepat banget! Pemberdayaan membekali warga dengan keterampilan dan sistem mandiri, bukan sekadar bantuan habis pakai.',
        feedbackIncorrect: 'Yuk cek lagi! Pikirkan mana yang membuat warga makin terampil & mandiri jangka panjang (Pemberdayaan).',
        hint: 'Pelatihan dan Bank Sampah berdampak jangka panjang; makanan/kupon sekali pakai bersifat sesaat.',
      },
    },
    {
      id: 'fin-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Pemberdayaan Masyarakat & Komunitas',
      title: 'Dampak Ganda Bank Sampah Komunitas!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Mengapa program Bank Sampah di lingkungan RT/RW atau sekolah dianggap sebagai contoh ideal pemberdayaan masyarakat modern?',
      teacherPrompt:
        'Soroti dua manfaat sekaligus: manfaat lingkungan (mengurangi sampah) dan manfaat finansial (tabungan dari daur ulang).',
      mainContent: {
        heading: 'Kuis Pemberdayaan Komunitas',
        subheading: 'Pilih jawaban yang paling komprehensif!',
      },
      visualIllustration: 'sd5-taste-price',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Keunggulan utama program Bank Sampah sebagai wujud pemberdayaan masyarakat adalah...',
        options: [
          { id: 'a', label: 'Mengurangi pencemaran sampah sekaligus menambah tabungan ekonomi warga secara mandiri', emoji: '♻️' },
          { id: 'b', label: 'Membuat warga semakin banyak menghasilkan sampah plastik', emoji: '🗑️' },
          { id: 'c', label: 'Menggantikan seluruh fungsi bank sentral di Indonesia', emoji: '🏛️' },
          { id: 'd', label: 'Menghilangkan kebutuhan belajar di sekolah', emoji: '📚' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Benar sekali! Bank Sampah menggabungkan kepedulian lingkungan dengan literasi menabung bagi warga.',
        feedbackIncorrect: 'Cari jawaban yang menunjukkan manfaat ganda bagi lingkungan sekaligus ekonomi masyarakat.',
        hint: 'Bank Sampah menyelesaikan masalah kebersihan sekaligus memberi nilai ekonomi.',
      },
    },

    // ==================== BABAK 4 (Halaman 13–18) ====================
    {
      id: 'fin-s13',
      order: 13,
      type: 'explanation',
      chapterTitle: 'Babak 4: Aksi Pelajar & Tantangan HOTS',
      title: 'Peran Pelajar SMP dalam Keuangan & Komunitas',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Walau masih duduk di kelas 7 SMP, kamu sudah bisa jadi agen perubahan lho! Mulai dari rutin menabung di SimPel (Simpanan Pelajar), mendukung produk UMKM tetangga, sampai membuat proyek kewirausahaan sosial di kelas!',
      teacherPrompt:
        'Ajak siswa berdiskusi ide proyek kecil kelas: bazar makanan sehat buatan siswa atau pengumpulan botol plastik kelas untuk kas sosial.',
      keyTakeaway: 'Pelajar SMP dapat berperan lewat kebiasaan menabung, belanja produk UMKM lokal, dan kegiatan sosial komunitas sekolah.',
      mainContent: {
        heading: '3 Aksi Nyata Pelajar Kelas 7',
        bulletPoints: [
          'Cerdas Keuangan Pribadi: punya target tabungan (misal untuk beli buku/sepeda) dan disiplin mencatat pengeluaran.',
          'Bangga Produk Lokal: membeli jajanan atau kerajinan UMKM sekitar berarti ikut memutar roda ekonomi warga lokal.',
          'Komunitas Sekolah: ikut koperasi siswa, bank sampah sekolah, atau bakti sosial terencana.',
        ],
      },
      visualIllustration: 'sd2-rupiah-fraction',
    },
    {
      id: 'fin-s14',
      order: 14,
      type: 'case-study',
      chapterTitle: 'Babak 4: Aksi Pelajar & Tantangan HOTS',
      title: 'Menghitung Target Tabungan Secara Realistis!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Bubu mau beli kamus dan tas sekolah baru seharga Rp180.000 dalam 6 minggu! Berapa uang yang harus Bubu sisihkan setiap minggu? Tinggal bagi Rp180.000 ÷ 6 = Rp30.000 per minggu! Gampang dan terukur, kan?',
      teacherPrompt:
        'Kenalkan konsep tujuan keuangan SMART sederhana: jelas barangnya, jelas harganya, dan jelas jangka waktunya.',
      keyTakeaway: 'Target tabungan per periode = Total Harga Tujuan ÷ Jumlah Periode Waktu menabung.',
      mainContent: {
        heading: 'Strategi Mencapai Target Tabungan',
        bulletPoints: [
          'Tentukan tujuan yang spesifik (contoh: beli tas sekolah Rp180.000).',
          'Tentukan jangka waktu yang realistis (contoh: 6 minggu).',
          'Hitung setoran rutin: Rp180.000 ÷ 6 minggu = Rp30.000/minggu (atau Rp5.000/hari selama 6 hari sekolah).',
          'Evaluasi setiap akhir pekan agar target tercapai tepat waktu tanpa utang!',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'fin-s15',
      order: 15,
      type: 'activity',
      chapterTitle: 'Babak 4: Aksi Pelajar & Tantangan HOTS',
      title: 'Susun Pos Anggaran Pelajar yang Sehat!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu Bubu mengelompokkan empat pos pengeluaran pelajar ini ke kelompok Kebutuhan Pokok, Tabungan/Masa Depan, atau Keinginan/Hiburan!',
      teacherPrompt:
        'Minta siswa membandingkan anggaran ideal ini dengan kebiasaan belanja mereka sehari-hari.',
      mainContent: {
        heading: 'Aktivitas Pengelompokan Pos Anggaran',
        subheading: 'Seret setiap pengeluaran ke pos keuangan yang tepat!',
      },
      visualIllustration: 'algebra-balance',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan pengeluaran berikut ke pos anggaran yang tepat:',
        zones: [
          { id: 'butuh', title: 'Kebutuhan Pokok', hint: 'Wajib untuk sekolah & kesehatan' },
          { id: 'tabung', title: 'Tabungan & Masa Depan', hint: 'Disisihkan di awal' },
          { id: 'ingin', title: 'Keinginan & Hiburan', hint: 'Boleh jika anggaran cukup' },
        ],
        items: [
          { id: 'ag1', label: 'Ongkos transportasi dan makan siang bergizi', emoji: '🍱', targetZoneId: 'butuh' },
          { id: 'ag2', label: 'Setoran rutin Simpanan Pelajar (SimPel)', emoji: '🏦', targetZoneId: 'tabung' },
          { id: 'ag3', label: 'Membeli aksesoris karakter game daring', emoji: '🎮', targetZoneId: 'ingin' },
        ],
        feedbackCorrect: 'Keren! Pengelompokan pos anggaranmu sangat rapi dan mencerminkan literasi finansial yang matang.',
        feedbackIncorrect: 'Cek lagi ya: ongkos & makan bergizi = Kebutuhan, SimPel = Tabungan, aksesoris game = Keinginan.',
        hint: 'Bedakan mana yang wajib harian, mana yang disimpan, dan mana yang sekadar hiburan.',
      },
    },
    {
      id: 'fin-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Aksi Pelajar & Tantangan HOTS',
      title: 'Tantangan Bonus HOTS: Perencanaan Keuangan & Pemberdayaan!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Ini dia Tantangan Bonus HOTS dari Bubu! Nabila menerima uang saku Rp100.000 per minggu. Ia wajib mengeluarkan Rp60.000 untuk ongkos & makan, menyisihkan 20% uang sakunya untuk tabungan tetap, dan sisanya boleh dipakai jajan. Jika Nabila ingin menabung Rp200.000 untuk membeli alat lukis, berapa minggu minimal ia harus menabung dari pos tabungan tetapnya?',
      teacherPrompt:
        'Bimbing siswa menghitung 2 langkah: (1) tabungan tetap = 20% × Rp100.000 = Rp20.000/minggu, (2) waktu = Rp200.000 ÷ Rp20.000 = 10 minggu.',
      mainContent: {
        heading: 'Tantangan HOTS: Kalkulasi Target Tabungan',
        subheading: 'Hitung setoran 20% per minggu lalu tentukan jumlah minggunya!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Dengan uang saku Rp100.000/minggu dan pos tabungan tetap 20% per minggu, berapa minggu yang dibutuhkan Nabila untuk mengumpulkan Rp200.000?',
        options: [
          { id: 'a', label: '10 minggu (tabungan Rp20.000/minggu)', emoji: '🎯' },
          { id: 'b', label: '5 minggu (tabungan Rp40.000/minggu)', emoji: '⚡' },
          { id: 'c', label: '20 minggu (tabungan Rp10.000/minggu)', emoji: '📅' },
          { id: 'd', label: '2 minggu (tabungan Rp100.000/minggu)', emoji: '💰' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Luar biasa! 20% dari Rp100.000 adalah Rp20.000/minggu. Untuk mencapai Rp200.000 dibutuhkan Rp200.000 ÷ Rp20.000 = 10 minggu!',
        feedbackIncorrect: 'Hitung dulu 20% × Rp100.000 = Rp20.000 per minggu, lalu bagi target Rp200.000 dengan Rp20.000.',
        hint: '20% × Rp100.000 = Rp20.000. Sekarang hitung Rp200.000 dibagi Rp20.000!',
      },
    },
    {
      id: 'fin-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Aksi Pelajar & Tantangan HOTS',
      title: 'Rangkuman Pintar Literasi Finansial & Pemberdayaan',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Keren sekali! Sebelum kita merayakan kelulusan misi hari ini, yuk simpan intisari dari 4 babak Literasi Finansial & Pemberdayaan Masyarakat!',
      teacherPrompt:
        'Ajak siswa menuliskan 1 target tabungan pribadi mereka selama 1 bulan ke depan beserta jumlah yang disisihkan tiap minggu.',
      keyTakeaway: 'Atur keuangan dengan skala prioritas & tabungan di awal, lindungi diri dengan prinsip 2L OJK, dan majukan lingkungan lewat pemberdayaan komunitas.',
      mainContent: {
        heading: 'Intisari Literasi Finansial & Pemberdayaan',
        bulletPoints: [
          'Dahulukan Kebutuhan dibanding Keinginan melalui Skala Prioritas dan sisihkan tabungan di awal.',
          'Menabung menjaga keamanan & dana darurat; Berinvestasi mengembangkan nilai uang jangka panjang melawan inflasi.',
          'Waspadai penipuan keuangan dengan prinsip 2L: Legal (berizin OJK) dan Logis (imbal hasil masuk akal).',
          'Pemberdayaan masyarakat membangun kemandirian warga lewat pelatihan, UMKM, koperasi, dan Bank Sampah.',
          'Hitung target tabungan secara terukur: Total Target ÷ Tabungan Rutin per Periode.',
        ],
      },
      visualIllustration: 'map-symbols',
    },
    {
      id: 'fin-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Aksi Pelajar & Tantangan HOTS',
      title: 'Misi Pelajar Cerdas Finansial Tuntas!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay! Kamu resmi menjadi Pelajar Cerdas Finansial & Penggerak Komunitas bersama Bubu! Mulai hari ini, yuk catat uang sakumu dengan rapi dan ikut dukung produk lokal di sekitarmu!',
      teacherPrompt:
        'Berikan apresiasi kepada siswa dan dorong mereka memulai jurnal pengeluaran sederhana selama 7 hari ke depan.',
      mainContent: {
        heading: 'Selamat! Kamu Pelajar Cerdas Finansial!',
        subheading: '18 Halaman • 4 Babak IPS Kelas 7 Selesai',
        body: 'Kamu telah menguasai pengelolaan keuangan pribadi, skala prioritas, tabungan vs investasi aman (2L OJK), serta pemberdayaan masyarakat.',
        highlightFact: 'Cerdas mengelola keuangan, peduli memberdayakan sesama bersama Bubu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
