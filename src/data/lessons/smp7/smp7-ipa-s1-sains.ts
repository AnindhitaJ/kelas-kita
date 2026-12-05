import type { Lesson } from '../../../types/lesson';

export const smp7IpaS1SainsLesson: Lesson = {
  id: 'smp7-ipa-s1-sains',
  slug: 'smp7-ipa-s1-sains',
  title: 'Hakikat Ilmu Sains & Pengukuran',
  subtitle: 'Dari cabang ilmu sains & metode ilmiah, besaran pokok SI, hingga membaca jangka sorong dan mikrometer sekrup!',
  subject: 'IPA',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Metode Ilmiah & Lab IPA', 'Besaran Pokok & Satuan SI', 'Jangka Sorong & Mikrometer'],
  estimatedMinutes: 35,
  coverTheme: 'cyan',
  coverIllustration: 'detective-kiki',
  summary:
    'Bagaimana cara ilmuwan bekerja di laboratorium dan mengukur ketebalan sehelai kertas secara super akurat? Yuk kuasai Hakikat Ilmu Sains, Metode Ilmiah, Besaran SI, dan Alat Ukur Presisi dalam 4 Babak (18 Halaman) bareng Bubu!',
  learningObjectives: [
    'Mengenal cabang-cabang ilmu sains, keselamatan kerja di lab, dan tahapan metode ilmiah (termasuk variabel percobaan).',
    'Membedakan besaran pokok beserta satuan SI-nya dengan besaran turunan.',
    'Membaca hasil pengukuran mistar, jangka sorong, dan mikrometer sekrup dengan teliti.',
    'Menerapkan prinsip pengukuran dan metode ilmiah untuk menyelesaikan masalah eksperimen HOTS.',
  ],
  tags: ['Hakikat Sains', 'Metode Ilmiah', 'Besaran Pokok', 'Satuan SI', 'Jangka Sorong', 'IPA SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'sai-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Dunia Ilmuwan & Metode Ilmiah',
      title: 'Selamat Datang di Laboratorium Sains SMP!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Halo ilmuwan muda Kelas 7! Bubu di sini. Sains bukan cuma hafalan buku—sains adalah cara kita menyelidiki rahasia alam lewat pengamatan dan eksperimen yang teliti!',
      teacherPrompt:
        'Tanyakan ke kelas: "Menurut kalian, apa bedanya menebak secara asal dengan melakukan penyelidikan ilmiah?"',
      mainContent: {
        heading: 'Hakikat Ilmu Sains & Pengukuran',
        subheading: 'IPA SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Di bab pembuka IPA SMP ini, kamu akan belajar cara berpikir ilmuwan, aturan aman di lab, besaran standar dunia (SI), hingga alat ukur super teliti!',
        highlightFact: 'Siap menyelesaikan 4 Babak eksperimen seru bersama Bubu?',
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'sai-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Dunia Ilmuwan & Metode Ilmiah',
      title: '6 Cabang Sains & Aturan Aman Lab IPA',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Ilmu Sains itu luas banget! Ada Biologi (makhluk hidup), Fisika (gerak & energi), Kimia (zat & reaksi), Geologi (bumi), Astronomi (antariksa), dan Ekologi (lingkungan).',
      teacherPrompt:
        'Ingatkan 3 aturan emas Lab IPA: pakai jas lab, dilarang makan/minum di lab, dan jangan mencium/mencicipi bahan kimia sembarangan!',
      keyTakeaway:
        'Cabang utama Sains: Biologi, Fisika, Kimia, Geologi, Astronomi, dan Ekologi. Keselamatan lab adalah prioritas nomor satu!',
      mainContent: {
        heading: 'Cabang Sains & Keselamatan Laboratorium',
        bulletPoints: [
          'Biologi: makhluk hidup · Fisika: energi & gaya · Kimia: materi & reaksi.',
          'Geologi: lapisan bumi · Astronomi: benda langit · Ekologi: interaksi ekosistem.',
          'Lab IPA: pahami simbol bahaya (mudah terbakar, korosif, beracun) sebelum praktikum!',
        ],
      },
      visualIllustration: 'matter-states',
    },
    {
      id: 'sai-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Dunia Ilmuwan & Metode Ilmiah',
      title: '6 Langkah Metode Ilmiah & 3 Variabel',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Ilmuwan selalu bekerja runtut mengikuti Metode Ilmiah: Observasi → Hipotesis → Rancang Percobaan → Eksperimen → Analisis Data → Kesimpulan!',
      teacherPrompt:
        'Beri contoh variabel pada percobaan pertumbuhan tanaman: Variabel Bebas = intensitas cahaya, Variabel Terikat = tinggi tanaman, Variabel Kontrol = jenis tanah & volume air.',
      keyTakeaway:
        '3 Variabel Eksperimen: Bebas (yang sengaja diubah), Terikat (yang diukur sebagai hasil), dan Kontrol (yang dibuat sama persis agar adil).',
      mainContent: {
        heading: 'Tahapan Metode Ilmiah & Variabel',
        bulletPoints: [
          'Hipotesis: dugaan sementara yang dapat diuji lewat eksperimen.',
          'Variabel Bebas: faktor yang sengaja dibedakan/diubah peneliti.',
          'Variabel Terikat: hasil yang diamati atau diukur.',
          'Variabel Kontrol: faktor lain yang dijaga tetap sama.',
        ],
      },
      visualIllustration: 'procedure-blueprint',
    },
    {
      id: 'sai-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Dunia Ilmuwan & Metode Ilmiah',
      title: 'Cek Cepat: Tentukan Variabel Bebasnya!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Uji pemahaman Babak 1! Rina meneliti pengaruh jenis pupuk (kompos vs NPK) terhadap tinggi tanaman cabai, dengan pot, tanah, dan penyiraman yang sama. Apa Variabel Bebasnya?',
      teacherPrompt:
        'Ingatkan siswa: Variabel Bebas = hal yang SENGAJA DIBEDAKAN oleh peneliti.',
      mainContent: {
        heading: 'Identifikasi Variabel Percobaan',
        subheading: 'Pupuk dibedakan (kompos vs NPK), tinggi cabai diukur, pot & air dibuat sama!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Pada percobaan Rina tersebut, yang merupakan Variabel Bebas adalah...',
        options: [
          { id: 'a', label: 'Jenis pupuk (kompos vs NPK)', emoji: '🧪' },
          { id: 'b', label: 'Tinggi tanaman cabai', emoji: '🌱' },
          { id: 'c', label: 'Ukuran pot dan jenis tanah', emoji: '🪴' },
          { id: 'd', label: 'Jumlah air penyiraman', emoji: '💧' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat sekali! Jenis pupuk sengaja dibedakan oleh Rina → Variabel Bebas. Tinggi tanaman = Terikat, pot/tanah/air = Kontrol!',
        feedbackIncorrect:
          'Ingat: Variabel Bebas adalah faktor yang sengaja diubah/dibedakan peneliti. Tinggi tanaman adalah hasil (Terikat), sedangkan pot/air adalah Kontrol.',
        hint: 'Cari faktor yang sengaja dibedakan antara pot A dan pot B!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'sai-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Besaran Pokok, Turunan, & Satuan SI',
      title: 'Kenapa Dunia Butuh Satuan Baku (SI)?',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Dulu orang mengukur pakai jengkal atau depa—tapi jengkal tiap orang beda-beda! Maka ilmuwan sepakat memakai Satuan Internasional (SI) yang sama di seluruh dunia.',
      teacherPrompt:
        'Minta 2 siswa membandingkan panjang meja dengan jengkal tangan masing-masing untuk membuktikan satuan tak baku tidak konsisten.',
      keyTakeaway:
        'Besaran adalah segala sesuatu yang dapat diukur dan dinyatakan dengan angka serta satuan. Satuan SI bersifat universal dan mudah dikonversi.',
      mainContent: {
        heading: 'Satuan Baku (SI) vs Satuan Tak Baku',
        bulletPoints: [
          'Satuan Tak Baku: jengkal, hasta, depa, langkah (hasil berbeda tiap orang).',
          'Satuan Baku (SI): meter (m), kilogram (kg), sekon (s), kelvin (K).',
          'Dengan SI, hasil penelitian ilmuwan Indonesia langsung dipahami ilmuwan Jepang atau Jerman!',
        ],
      },
      visualIllustration: 'sd1-measure',
    },
    {
      id: 'sai-s6',
      order: 6,
      type: 'content',
      chapterTitle: 'Babak 2: Besaran Pokok, Turunan, & Satuan SI',
      title: '7 Besaran Pokok & Satuan SI Wajib Hafal!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Ada tepat 7 Besaran Pokok yang menjadi induk semua besaran fisika! Ingat jembatan keledai Bubu: "PaMaWa SuKu InJu" (Panjang, Massa, Waktu, Suhu, Kuat Arus, Intensitas Cahaya, Jumlah Zat)!',
      teacherPrompt:
        'Tekankan satuan SI Suhu adalah Kelvin (K), bukan Celcius, dan satuan SI Massa adalah kilogram (kg), bukan gram!',
      keyTakeaway:
        '7 Besaran Pokok (SI): Panjang (m), Massa (kg), Waktu (s), Suhu (K), Kuat Arus (A), Intensitas Cahaya (cd), Jumlah Zat (mol).',
      mainContent: {
        heading: 'Daftar 7 Besaran Pokok (SI)',
        bulletPoints: [
          'Panjang → meter (m) · Massa → kilogram (kg) · Waktu → sekon (s).',
          'Suhu → kelvin (K) · Kuat Arus Listrik → ampere (A).',
          'Intensitas Cahaya → kandela (cd) · Jumlah Zat → mol.',
          'Selain 7 ini (luas, volume, kecepatan, massa jenis) = Besaran Turunan!',
        ],
      },
      visualIllustration: 'sd2-shapes-ruler',
    },
    {
      id: 'sai-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Besaran Pokok, Turunan, & Satuan SI',
      title: 'Sortir 6 Besaran: Pokok atau Turunan?',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yuk uji hafalanmu! Sortir 6 kartu besaran ini ke keranjang Besaran Pokok atau Besaran Turunan ya!',
      teacherPrompt:
        'Ingatkan siswa: jika besaran tersebut berasal dari gabungan perkalian/pembagian besaran pokok (seperti m/s atau m²), berarti Besaran Turunan!',
      mainContent: {
        heading: 'Kelompokkan Besaran Pokok & Besaran Turunan',
        subheading: 'Ingat 7 Besaran Pokok: PaMaWa SuKu InJu!',
      },
      visualIllustration: 'sd1-measure',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 besaran fisika berikut ke kelompok yang tepat:',
        zones: [
          { id: 'pokok', title: '🟣 Besaran Pokok', hint: 'Termasuk dalam 7 besaran induk SI' },
          { id: 'turunan', title: '🟡 Besaran Turunan', hint: 'Diturunkan dari besaran pokok' },
        ],
        items: [
          { id: 'b1', label: 'Massa (kg)', emoji: '⚖️', targetZoneId: 'pokok' },
          { id: 'b2', label: 'Kecepatan (m/s)', emoji: '🏎️', targetZoneId: 'turunan' },
          { id: 'b3', label: 'Suhu (K)', emoji: '🌡️', targetZoneId: 'pokok' },
          { id: 'b4', label: 'Volume (m³)', emoji: '📦', targetZoneId: 'turunan' },
          { id: 'b5', label: 'Kuat Arus Listrik (A)', emoji: '⚡', targetZoneId: 'pokok' },
          { id: 'b6', label: 'Massa Jenis (kg/m³)', emoji: '🪨', targetZoneId: 'turunan' },
        ],
        feedbackCorrect:
          'Sempurna! Massa, Suhu, dan Kuat Arus adalah Besaran Pokok; sedangkan Kecepatan, Volume, dan Massa Jenis adalah Besaran Turunan!',
        feedbackIncorrect:
          'Cek lagi 7 Besaran Pokok (Panjang, Massa, Waktu, Suhu, Kuat Arus, Intensitas Cahaya, Jumlah Zat). Yang punya satuan gabungan (m/s, m³, kg/m³) adalah Turunan!',
        hint: 'Massa, Suhu, Kuat Arus → Pokok · Kecepatan, Volume, Massa Jenis → Turunan!',
      },
    },
    {
      id: 'sai-s8',
      order: 8,
      type: 'explanation',
      chapterTitle: 'Babak 2: Besaran Pokok, Turunan, & Satuan SI',
      title: 'Konversi Satuan & Mengukur Volume Benda Tak Beraturan',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Gimana cara mengukur volume sebongkah batu yang bentuknya tidak beraturan? Celupkan ke gelas ukur berisi air! Selisih tinggi air (V akhir - V awal) adalah volume batu tersebut!',
      teacherPrompt:
        'Tunjukkan contoh: air awal 50 mL, setelah batu dimasukkan naik jadi 75 mL → volume batu = 75 - 50 = 25 mL (atau 25 cm³).',
      mainContent: {
        heading: 'Trik Gelas Ukur & Tangga Konversi',
        bulletPoints: [
          'Volume benda tak beraturan = V akhir - V awal (1 mL = 1 cm³).',
          'Konversi panjang: 1 km = 1.000 m · 1 m = 100 cm · 1 cm = 10 mm.',
          'Konversi massa: 1 kg = 1.000 g · Konversi waktu: 1 jam = 3.600 s.',
        ],
      },
      visualIllustration: 'density-float-sink',
    },
    {
      id: 'sai-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Besaran Pokok, Turunan, & Satuan SI',
      title: 'Hitung Volume Batu di Gelas Ukur!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Giliranmu praktik! Air di gelas ukur awalnya menunjukkan 40 mL. Setelah sebuah batu dimasukkan, permukaannya naik menjadi 65 mL. Berapa cm³ volume batu itu?',
      teacherPrompt:
        'Ingatkan siswa bahwa 1 mL sama persis dengan 1 cm³.',
      mainContent: {
        heading: 'Mengukur Volume Benda Tak Beraturan',
        subheading: 'V awal = 40 mL · V akhir = 65 mL (1 mL = 1 cm³)!',
      },
      visualIllustration: 'density-float-sink',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Volume batu tersebut adalah 65 - 40 = ',
        sentenceAfter: ' cm³.',
        acceptedAnswers: ['25'],
        wordBank: ['25', '105', '35', '15'],
        placeholder: 'Volume...',
        feedbackCorrect:
          'Sip! V batu = 65 mL - 40 mL = 25 mL = 25 cm³!',
        feedbackIncorrect:
          'Kurangkan volume akhir dengan volume awal: 65 - 40!',
        hint: '65 - 40 = 25 cm³!',
      },
    },

    // ==================== BABAK 3 (Halaman 10–14) ====================
    {
      id: 'sai-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Jangka Sorong & Mikrometer Sekrup',
      title: 'Alat Ukur Panjang Super Teliti!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Penggaris biasa cuma teliti sampai 0,1 cm (1 mm). Untuk mengukur diameter kelereng atau ketebalan kertas, ilmuwan pakai Jangka Sorong dan Mikrometer Sekrup!',
      teacherPrompt:
        'Bandingkan tingkat ketelitian ketiganya di papan: Mistar (0,1 cm / 1 mm), Jangka Sorong (0,01 cm / 0,1 mm), Mikrometer Sekrup (0,001 cm / 0,01 mm).',
      keyTakeaway:
        'Ketelitian alat ukur panjang: Mistar = 1 mm (0,1 cm) · Jangka Sorong = 0,1 mm (0,01 cm) · Mikrometer Sekrup = 0,01 mm (0,001 cm).',
      mainContent: {
        heading: 'Perbandingan 3 Alat Ukur Panjang',
        bulletPoints: [
          'Mistar (penggaris): ketelitian 0,1 cm — untuk buku, meja.',
          'Jangka Sorong: ketelitian 0,01 cm — untuk diameter dalam/luar pipa & kelereng.',
          'Mikrometer Sekrup: ketelitian 0,01 mm — untuk ketebalan kertas, kawat, pelat tipis.',
        ],
      },
      visualIllustration: 'sd2-shapes-ruler',
    },
    {
      id: 'sai-s11',
      order: 11,
      type: 'explanation',
      chapterTitle: 'Babak 3: Jangka Sorong & Mikrometer Sekrup',
      title: 'Cara Membaca Jangka Sorong & Mikrometer',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Kunci membaca keduanya cuma 2 langkah: baca Skala Utama (SU) + baca Skala Nonius/Putar (SN) yang berimpit lurus, lalu jumlahkan!',
      teacherPrompt:
        'Tulis contoh di papan: Jangka Sorong → SU = 2,3 cm, SN berimpit di garis ke-4 (4 × 0,01 = 0,04 cm) → Total = 2,34 cm!',
      keyTakeaway:
        'Jangka Sorong (cm): Hasil = SU + (SN × 0,01 cm). Mikrometer Sekrup (mm): Hasil = SU + (SP × 0,01 mm).',
      mainContent: {
        heading: 'Rumus Baca 2 Langkah',
        bulletPoints: [
          'Jangka Sorong: SU (sebelum angka 0 nonius) + (garis nonius berimpit × 0,01 cm).',
          'Contoh Jangka Sorong: 2,3 cm + (4 × 0,01 cm) = 2,34 cm.',
          'Mikrometer Sekrup: SU (mm, termasuk garis 0,5 mm di bawah) + (skala putar × 0,01 mm).',
          'Contoh Mikrometer: 3,5 mm + (12 × 0,01 mm) = 3,62 mm.',
        ],
      },
      visualIllustration: 'sd1-measure',
    },
    {
      id: 'sai-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Jangka Sorong & Mikrometer Sekrup',
      title: 'Benar atau Salah: Uji Ketelitian Alat Ukur!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Cek pemahamanmu tentang ketelitian alat ukur panjang! Benar atau salah pernyataan berikut ini?',
      teacherPrompt:
        'Tanyakan ke kelas alat mana yang paling teliti di antara mistar, jangka sorong, dan mikrometer sekrup.',
      mainContent: {
        heading: 'Uji Ketelitian Alat Ukur Panjang',
        subheading: 'Bandingkan 0,01 cm (0,1 mm) vs 0,01 mm!',
      },
      visualIllustration: 'sd2-shapes-ruler',
      interaction: {
        type: 'true-false',
        statement: 'Mikrometer sekrup memiliki tingkat ketelitian yang lebih tinggi (0,01 mm) dibandingkan jangka sorong (0,1 mm).',
        correctAnswer: true,
        feedbackCorrect:
          'Tepat sekali! Mikrometer sekrup teliti hingga 0,01 mm (10 kali lebih teliti daripada jangka sorong yang 0,1 mm)!',
        feedbackIncorrect:
          'Cek lagi nilainya: 0,01 mm jauh lebih kecil/halus daripada 0,1 mm, sehingga mikrometer sekrup LEBIH teliti (Benar)!',
        hint: '0,01 mm lebih halus/teliti daripada 0,1 mm!',
      },
    },
    {
      id: 'sai-s13',
      order: 13,
      type: 'case-study',
      chapterTitle: 'Babak 3: Jangka Sorong & Mikrometer Sekrup',
      title: 'Menghindari Kesalahan Paralaks Saat Mengukur',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Pernah baca penggaris atau gelas ukur dari samping? Hasilnya bisa meleset! Kesalahan akibat posisi mata tidak tegak lurus skala disebut Kesalahan Paralaks.',
      teacherPrompt:
        'Tekankan posisi mata yang benar: selalu TEGAK LURUS terhadap garis skala (dan pada gelas ukur air, baca dasar meniskus cekung!).',
      mainContent: {
        heading: 'Tips Pengukuran Akurat di Lab',
        bulletPoints: [
          'Posisikan mata tegak lurus tepat di depan garis skala.',
          'Pastikan titik nol alat ukur tepat di ujung benda.',
          'Ulangi pengukuran 2–3 kali lalu ambil rata-ratanya untuk hasil terbaik.',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'sai-s14',
      order: 14,
      type: 'activity',
      chapterTitle: 'Babak 3: Jangka Sorong & Mikrometer Sekrup',
      title: 'Baca Hasil Pengukuran Jangka Sorong!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Saat mengukur diameter kelereng dengan jangka sorong, Skala Utama menunjukkan 1,4 cm dan garis Skala Nonius yang tepat berimpit adalah garis ke-6. Berapa cm diameternya?',
      teacherPrompt:
        'Bimbing siswa menghitung: 1,4 cm + (6 × 0,01 cm) = 1,4 + 0,06 = 1,46 cm.',
      mainContent: {
        heading: 'Menghitung Pembacaan Jangka Sorong',
        subheading: 'SU = 1,4 cm · SN berimpit di garis ke-6 (× 0,01 cm)!',
      },
      visualIllustration: 'sd1-measure',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Hasil pengukuran diameter kelereng tersebut adalah ',
        sentenceAfter: ' cm.',
        acceptedAnswers: ['1,46', '1.46'],
        wordBank: ['1,46', '1,64', '2,0', '1,406'],
        placeholder: 'Hasil cm...',
        feedbackCorrect:
          'Brilian! 1,4 cm + (6 × 0,01 cm) = 1,4 + 0,06 = 1,46 cm!',
        feedbackIncorrect:
          'Ingat: skala nonius dikali 0,01 cm → 6 × 0,01 = 0,06 cm. Lalu tambahkan ke 1,4 cm!',
        hint: '1,4 + 0,06 = 1,46 cm!',
      },
    },

    // ==================== BABAK 4 (Halaman 15–18) ====================
    {
      id: 'sai-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Studi Kasus: Mengukur Massa dengan Neraca Ohauss',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Di lab IPA, kita mengukur massa benda dengan Neraca Ohauss 3 lengan. Caranya gampang: tinggal jumlahkan angka pada ketiga lengan (ratusan + puluhan + satuan)!',
      teacherPrompt:
        'Beri contoh cepat: Lengan belakang 200 g + lengan tengah 40 g + lengan depan 5,5 g = 245,5 g.',
      mainContent: {
        heading: 'Membaca Neraca Ohauss Tiga Lengan',
        bulletPoints: [
          'Lengan 1 (ratusan): 200 gram.',
          'Lengan 2 (puluhan): 40 gram.',
          'Lengan 3 (satuan & desimal): 5,5 gram.',
          'Total massa benda = 200 + 40 + 5,5 = 245,5 gram!',
        ],
      },
      visualIllustration: 'procedure-blueprint',
    },
    {
      id: 'sai-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Tantangan HOTS Bonus (+15 XP)!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan HOTS Bonus +15 XP! Pengukuran tebal pelat logam dengan mikrometer sekrup menunjukkan Skala Utama = 4,5 mm dan Skala Putar tepat di angka 23. Berapakah tebal pelat logam tersebut?',
      teacherPrompt:
        'Bimbing siswa: SU = 4,5 mm + (23 × 0,01 mm) = 4,5 + 0,23 = 4,73 mm!',
      mainContent: {
        heading: 'Pembacaan Mikrometer Sekrup HOTS (+15 XP Bonus!)',
        subheading: 'SU = 4,5 mm · Skala Putar = 23 (ketelitian 0,01 mm)!',
      },
      visualIllustration: 'sd2-shapes-ruler',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Skala utama mikrometer sekrup menunjukkan 4,5 mm dan skala putar di angka 23. Tebal pelat logam tersebut adalah...',
        options: [
          { id: 'a', label: '4,73 mm', emoji: '🔬' },
          { id: 'b', label: '4,23 mm', emoji: '📏' },
          { id: 'c', label: '6,80 mm', emoji: '⚙️' },
          { id: 'd', label: '4,523 mm', emoji: '🧪' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Luar biasa teliti! 4,5 mm + (23 × 0,01 mm) = 4,50 + 0,23 = 4,73 mm!',
        feedbackIncorrect:
          'Hati-hati menjumlahkan desimalnya! 4,50 + 0,23 = 4,73 mm (jangan lupa angka 5 di belakang koma)!',
        hint: '4,50 + 0,23 = 4,73 mm!',
        isBonus: true,
      },
    },
    {
      id: 'sai-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Peta Konsep 4 Kunci Sains & Pengukuran',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 Halaman hampir selesai! Ini 4 poin inti Hakikat Ilmu Sains & Pengukuran buat bekal praktikum IPA-mu.',
      teacherPrompt:
        'Minta siswa menyebutkan kembali 7 Besaran Pokok beserta satuan SI-nya secara bersama-sama.',
      mainContent: {
        heading: '4 Kunci Menguasai Sains & Pengukuran',
        bulletPoints: [
          'Metode Ilmiah: Observasi → Hipotesis → Eksperimen (Variabel Bebas, Terikat, Kontrol) → Kesimpulan.',
          '7 Besaran Pokok SI: Panjang (m), Massa (kg), Waktu (s), Suhu (K), Kuat Arus (A), Intensitas Cahaya (cd), Jumlah Zat (mol).',
          'Jangka Sorong teliti 0,01 cm; Mikrometer Sekrup teliti 0,01 mm.',
          'Hindari kesalahan paralaks dengan melihat skala secara tegak lurus!',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'sai-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Misi Akhir & Rangkuman',
      title: 'Ilmuwan Muda! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Selamat!! Kamu baru saja menuntaskan seluruh 18 Halaman Hakikat Ilmu Sains & Pengukuran! Bubu yakin kamu siap jadi ilmuwan keren di lab IPA!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Bab Hakikat Sains & Pengukuran Dikuasai!',
        subheading: 'Seluruh 4 Babak IPA Kelas 7 Semester 1 selesai:',
        bulletPoints: [
          'Cabang ilmu sains, keselamatan lab, metode ilmiah, dan 3 jenis variabel.',
          '7 Besaran Pokok SI, Besaran Turunan, dan pengukuran volume.',
          'Pembacaan jangka sorong, mikrometer sekrup, neraca, & tantangan HOTS.',
        ],
        highlightFact: 'Lencana "Ilmuwan Muda Fase D" resmi menjadi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
