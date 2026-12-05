import type { Lesson } from '../../types/lesson';

export const membacaPetaLesson: Lesson = {
  id: 'ips-5-membaca-peta',
  slug: 'membaca-peta-dan-lingkungan-sekitar',
  title: 'Membaca Peta & Lingkungan Sekitar',
  subtitle: 'Mengenal arah mata angin, simbol peta, serta kenampakan alam daratan dan perairan!',
  subject: 'IPS',
  level: 'SD',
  grade: 5,
  semester: 1,
  phase: 'Fase C',
  topics: ['Arah Mata Angin', 'Simbol & Legenda Peta', 'Kenampakan Daratan & Perairan'],
  estimatedMinutes: 15,
  coverTheme: 'mint',
  coverIllustration: 'compass-rose',
  summary:
    'Ayo jadi navigator handal bersama Bubu! Pelajari cara membaca arah mata angin pada kompas, mengenali simbol peta (gunung, sungai, danau), dan membedakan kenampakan alam daratan serta perairan.',
  learningObjectives: [
    'Menunjukkan 4 arah mata angin utama (Utara, Selatan, Timur, Barat) pada peta.',
    'Mengidentifikasi simbol-simbol umum pada legenda peta (gunung, sungai, danau, ibu kota).',
    'Membedakan kenampakan alam wilayah daratan dan wilayah perairan.',
    'Menghargai kekayaan alam kepulauan Indonesia dari peta Nusantara.',
  ],
  tags: ['Peta', 'Mata Angin', 'Simbol Peta', 'Kenampakan Alam', 'IPS Kelas 5'],
  isFeatured: false,
  scenes: [
    {
      id: 'mp-scene-1',
      order: 1,
      type: 'intro',
      title: 'Selamat Datang, Navigator Nusantara!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Halo penjelajah Nusantara! Bubu membawa kompas dan peta Indonesia. Yuk belajar membaca peta agar kita tidak pernah tersesat!',
      teacherPrompt:
        'Tanyakan ke siswa: "Pernahkah kalian melihat peta Indonesia di dinding kelas atau Google Maps di HP? Gambar apa saja yang ada di sana?"',
      mainContent: {
        heading: 'Membaca Peta & Lingkungan Sekitar',
        subheading: 'IPS Kelas 5 • 8 Halaman Penjelajahan',
        body: 'Peta adalah gambaran permukaan bumi pada bidang datar yang diperkecil. Dengan peta, kita bisa melihat letak pulau, gunung, sungai, dan lautan!',
        highlightFact:
          'Indonesia adalah negara kepulauan dengan lebih dari 17.000 pulau yang indah!',
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'mp-scene-2',
      order: 2,
      type: 'story',
      title: 'Kompas Ajaib & 4 Arah Mata Angin',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Sebelum melangkah, kita harus tahu arah! Pada hampir semua peta, panah huruf "U" selalu menunjuk ke arah atas, yaitu UTARA!',
      teacherPrompt:
        'Minta siswa menunjuk arah atas (Utara), bawah (Selatan), kanan (Timur), dan kiri (Barat) sambil melihat kompas di layar.',
      mainContent: {
        heading: '4 Arah Mata Angin Utama',
        body: 'Kompas atau penunjuk arah pada peta membantu kita mengetahui posisi suatu tempat:',
        bulletPoints: [
          '⬆️ Utara (U) — biasanya berada di bagian atas peta.',
          '⬇️ Selatan (S) — berlawanan dengan Utara (bagian bawah).',
          '➡️ Timur (T) — arah matahari terbit (bagian kanan peta).',
          '⬅️ Barat (B) — arah matahari terbenam (bagian kiri peta).',
        ],
      },
      visualIllustration: 'compass-rose',
    },
    {
      id: 'mp-scene-3',
      order: 3,
      type: 'content',
      title: 'Membaca Rahasia Simbol Peta',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Di peta tidak mungkin kita menggambar gunung sungguhan, makanya kita pakai tanda kecil bernama Simbol Peta! Keterangannya ada di kotak Legenda.',
      teacherPrompt:
        'Tunjuk setiap simbol di layar dan tanyakan mengapa sungai digambar garis biru bergelombang dan gunung berbentuk segitiga.',
      mainContent: {
        heading: 'Simbol-Simbol Penting pada Peta',
        bulletPoints: [
          '🔺 Segitiga Merah/Hitam → melambangkan Gunung (merah = gunung berapi aktif).',
          '〰️ Garis Biru Berkelok → melambangkan Sungai.',
          '🟦 Bulatan/Bentuk Biru → melambangkan Danau atau waduk.',
          '🟥 Kotak dengan Titik → melambangkan Ibu Kota negara atau provinsi.',
        ],
        highlightFact: 'Warna biru pada peta selalu melambangkan perairan (laut, sungai, danau)!',
      },
      visualIllustration: 'map-symbols',
    },
    {
      id: 'mp-scene-4',
      order: 4,
      type: 'question',
      title: 'Uji Navigator: Benar atau Salah?',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Coba cek pernyataan navigasi berikut ini! Apakah BENAR atau SALAH menurut aturan membaca peta?',
      teacherPrompt:
        'Beri aba-aba 1-2-3 agar siswa menjawab serempak BENAR atau SALAH sebelum guru menampilkan kunci jawaban.',
      mainContent: {
        heading: 'Kuis Cepat Arah Mata Angin & Simbol',
        subheading: 'Tentukan apakah pernyataan di bawah ini Benar atau Salah!',
      },
      visualIllustration: 'compass-rose',
      interaction: {
        type: 'true-false',
        statement:
          'Pada peta, arah Timur (arah matahari terbit) berada di sebelah kanan jika arah Utara berada di atas.',
        correctAnswer: true,
        feedbackCorrect:
          'Tepat sekali! Jika Utara di atas dan Selatan di bawah, maka Timur di sebelah kanan dan Barat di sebelah kiri.',
        feedbackIncorrect:
          'Coba lihat gambar kompas lagi! Utara di atas, Selatan di bawah—di sebelah manakah huruf T (Timur)?',
        hint: 'Perhatikan posisi huruf "T (Timur)" pada gambar kompas di samping!',
      },
    },
    {
      id: 'mp-scene-5',
      order: 5,
      type: 'content',
      title: 'Kenampakan Alam: Daratan & Perairan',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Permukaan bumi yang tergambar di peta terbagi menjadi dua wilayah besar: Daratan yang bisa kita pijak, dan Perairan yang tergenang air!',
      teacherPrompt:
        'Tanyakan ke siswa: "Kenampakan alam apa yang paling dekat dengan daerah tempat tinggal kita? Gunung, dataran rendah, sungai, atau pantai?"',
      mainContent: {
        heading: 'Mengenal Wilayah Daratan & Perairan',
        bulletPoints: [
          '⛰️ Kenampakan Daratan: Gunung, Pegunungan, Dataran Tinggi, Dataran Rendah, dan Lembah.',
          '🌊 Kenampakan Perairan: Sungai, Danau, Laut, Selat, dan Teluk.',
        ],
        highlightFact: 'Gunung tertinggi di Indonesia adalah Puncak Jaya di Papua, sedangkan danau terbesarnya adalah Danau Toba!',
      },
      visualIllustration: 'land-and-water',
    },
    {
      id: 'mp-scene-6',
      order: 6,
      type: 'activity',
      title: 'Misi Navigator: Pilah Kenampakan Alam!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Bantu Bubu merapikan catatan peta! Kelompokkan setiap kenampakan alam ini ke wilayah Daratan atau Perairan ya!',
      teacherPrompt:
        'Ajak siswa bergantian menyebutkan kategori tiap kartu sebelum guru atau siswa menempatkannya.',
      mainContent: {
        heading: 'Kelompokkan Daratan & Perairan',
        subheading: 'Ketuk atau seret setiap kartu ke wilayah yang tepat!',
      },
      visualIllustration: 'land-and-water',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 4 kenampakan alam berikut ke kelompok Daratan atau Perairan:',
        zones: [
          { id: 'daratan', title: '⛰️ Wilayah Daratan', hint: 'Permukaan tanah yang tidak tergenang air' },
          { id: 'perairan', title: '🌊 Wilayah Perairan', hint: 'Wilayah yang digenangi air' },
        ],
        items: [
          { id: 'gunung', label: 'Gunung', emoji: '🌋', targetZoneId: 'daratan' },
          { id: 'sungai', label: 'Sungai', emoji: '🏞️', targetZoneId: 'perairan' },
          { id: 'dataran', label: 'Dataran Tinggi', emoji: '⛰️', targetZoneId: 'daratan' },
          { id: 'danau', label: 'Danau', emoji: '💧', targetZoneId: 'perairan' },
        ],
        feedbackCorrect:
          'Mantap, Navigator! Gunung & Dataran Tinggi adalah wilayah daratan, sedangkan Sungai & Danau adalah wilayah perairan!',
        feedbackIncorrect:
          'Ada yang tertukar nih! Coba cek lagi mana yang berupa tanah tinggi dan mana yang berupa aliran atau genangan air.',
        hint: 'Sungai dan Danau berisi air (Perairan), sedangkan Gunung dan Dataran Tinggi berupa tanah (Daratan)!',
      },
    },
    {
      id: 'mp-scene-7',
      order: 7,
      type: 'recap',
      title: 'Rangkuman Ilmu Navigator Peta',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Hebat sekali! Sekarang kamu sudah bisa membaca peta seperti penjelajah sungguhan. Yuk ingat kembali 3 kuncinya!',
      teacherPrompt:
        'Ajak siswa menyebutkan satu contoh kenampakan daratan dan satu contoh perairan di Indonesia.',
      mainContent: {
        heading: 'Ringkasan Membaca Peta',
        bulletPoints: [
          '4 arah mata angin utama: Utara (atas), Selatan (bawah), Timur (kanan), Barat (kiri).',
          'Simbol peta (segitiga gunung, garis biru sungai, kotak ibu kota) dijelaskan pada Legenda.',
          'Kenampakan alam terdiri dari Daratan (gunung, dataran) dan Perairan (sungai, danau, laut).',
        ],
        highlightFact: 'Menjaga kebersihan sungai, gunung, dan laut adalah tugas kita semua!',
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'mp-scene-8',
      order: 8,
      type: 'completion',
      title: 'Misi Tuntas! Kamu Navigator Hebat!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay!! Ekspedisi membaca peta selesai dengan gemilang! Kamu resmi meraih gelar Navigator Nusantara bersama Bubu!',
      teacherPrompt:
        'Beri tepuk tangan meriah untuk seluruh kelas! Ajak siswa mengamati peta Indonesia di kelas saat jam istirahat.',
      mainContent: {
        heading: 'Selamat! Penjelajahan Peta Selesai!',
        subheading: 'Keahlian IPS Kelas 5 yang sudah kamu kuasai:',
        bulletPoints: [
          'Menentukan arah mata angin Utara, Selatan, Timur, dan Barat.',
          'Membaca simbol-simbol utama pada peta.',
          'Membedakan kenampakan alam daratan dan perairan.',
        ],
        highlightFact: 'Lencana "Navigator Nusantara" resmi menjadi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
