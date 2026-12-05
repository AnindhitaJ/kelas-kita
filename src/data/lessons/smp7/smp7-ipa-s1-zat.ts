import type { Lesson } from '../../../types/lesson';

export const smp7IpaS1ZatLesson: Lesson = {
  id: 'smp7-ipa-s1-zat',
  slug: 'misi-mikroskopis-zat-partikel-dan-perubahannya',
  title: 'Misi Mikroskopis: Zat, Partikel & Perubahannya',
  subtitle: 'Dari gerak partikel padat-cair-gas, peta perubahan wujud, 4 ciri reaksi kimia, hingga massa jenis!',
  subject: 'IPA',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Partikel Padat, Cair & Gas', 'Perubahan Wujud & Kalor', 'Fisika vs Kimia & Massa Jenis'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'matter-states',
  summary:
    'Ayo kecilkan ukuran tubuh seukuran atom bersama Bubu! Kita akan menelusuri rahasia parfum di pojok kelas, segitiga perubahan wujud, 4 ciri reaksi kimia, sampai mengapa kapal besi raksasa bisa mengapung!',
  learningObjectives: [
    'Membandingkan susunan, jarak, dan gerak partikel pada zat padat, cair, dan gas.',
    'Menjelaskan 6 perubahan wujud zat beserta proses menyerap atau melepas kalor.',
    'Membedakan Perubahan Fisika dan Perubahan Kimia serta mengenali 4 ciri reaksi kimia.',
    'Menerapkan konsep Massa Jenis (ρ = m/V) untuk memprediksi benda terapung atau tenggelam.',
  ],
  tags: ['Zat & Partikel', 'Perubahan Wujud', 'Fisika vs Kimia', 'Massa Jenis', 'IPA SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'zat-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Dunia Partikel Tak Kasat Mata',
      title: 'Kecilkan Tubuh Seukuran Atom!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yo, tim sains Kelas 7! Pakai kacamata mikroskop imajinasimu—hari ini Bubu ajak kamu mengecil seukuran atom untuk mengintip dunia partikel di dalam segala benda!',
      teacherPrompt:
        'Ajak siswa menyebutkan 1 benda padat, 1 benda cair, dan 1 gas yang ada di ruang kelas saat ini.',
      mainContent: {
        heading: 'Misi Mikroskopis: Zat, Partikel & Perubahannya',
        subheading: 'IPA SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Semua materi di alam semesta tersusun atas partikel super kecil yang terus bergerak tanpa henti!',
        highlightFact: 'Bersiaplah menyelesaikan 4 Babak eksplorasi sains dari skala atom hingga kapal laut!',
      },
      visualIllustration: 'matter-states',
    },
    {
      id: 'zat-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Dunia Partikel Tak Kasat Mata',
      title: 'Misteri Bau Parfum di Pojok Kelas!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Pernah nggak ada teman menyemprot parfum di pojok depan kelas, eh 10 detik kemudian wanginya langsung tercium sampai bangku paling belakang? Kok bisa ya?',
      teacherPrompt:
        'Jelaskan singkat bahwa partikel gas parfum bergerak acak sangat cepat ke segala arah (difusi) memenuhi ruang kelas!',
      mainContent: {
        heading: 'Bukti Nyata Partikel Bergerak',
        bulletPoints: [
          'Cairan parfum berubah menjadi partikel gas super kecil di udara.',
          'Partikel gas bergerak bebas sangat cepat ke segala arah (proses difusi).',
          'Akhirnya partikel wangi sampai ke hidung kita di belakang kelas!',
        ],
      },
      visualIllustration: 'matter-states',
    },
    {
      id: 'zat-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Dunia Partikel Tak Kasat Mata',
      title: '3 Tabung Partikel: Padat, Cair, & Gas',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Lihat 3 tabung mikroskopis di samping! Kerapatan dan kebebasan gerak partikel menentukan apakah sebuah zat punya bentuk tetap atau berubah-ubah.',
      teacherPrompt:
        'Bandingkan ketiga tabung: Padat (rapat, bergetar), Cair (agak renggang, mengalir), Gas (sangat renggang, bebas).',
      keyTakeaway:
        'Padat: bentuk & volume tetap · Cair: bentuk ikut wadah, volume tetap · Gas: bentuk & volume berubah.',
      mainContent: {
        heading: 'Perbandingan Susunan Partikel',
        bulletPoints: [
          'Padat: sangat rapat & teratur, hanya bergetar di tempat.',
          'Cair: agak renggang, bisa saling bergeser mengikuti wadah.',
          'Gas: sangat renggang, bergerak bebas mengisi seluruh ruangan.',
        ],
      },
      visualIllustration: 'matter-states',
    },
    {
      id: 'zat-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Dunia Partikel Tak Kasat Mata',
      title: 'Analisis Sifat Zat Cair & Gas!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Cek pemahaman Babak 1! Mengapa udara di dalam pompa sepeda bisa dimampatkan (ditekan jadi lebih kecil), sedangkan air di dalam botol penuh sangat sulit ditekan?',
      teacherPrompt:
        'Ajak siswa mengaitkan jawabannya dengan jarak antarpartikel gas vs cair.',
      mainContent: {
        heading: 'Kuis Gerak & Jarak Partikel',
        subheading: 'Pilih penjelasan ilmiah yang paling tepat!',
      },
      visualIllustration: 'matter-states',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Mengapa zat gas mudah dimampatkan (dikompresi) dibandingkan zat padat dan cair?',
        options: [
          { id: 'a', label: 'Jarak antarpartikel gas sangat renggang sehingga masih banyak ruang kosong', emoji: '💨' },
          { id: 'b', label: 'Partikel gas tersusun sangat rapat dan kaku', emoji: '🧱' },
          { id: 'c', label: 'Gas tidak memiliki massa dan tidak menempati ruang', emoji: '❓' },
          { id: 'd', label: 'Partikel gas diam dan tidak bisa bergerak', emoji: '🧊' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Spot on! Karena jarak antarpartikel gas sangat renggang, masih banyak ruang kosong di antaranya untuk ditekan lebih rapat.',
        feedbackIncorrect:
          'Cek lagi diagram 3 tabung partikel! Tabung Gas memiliki ruang kosong paling luas di antara partikelnya.',
        hint: 'Ingat ruang kosong yang luas di antara partikel-partikel gas!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'zat-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Peta Perubahan Wujud & Kalor',
      title: 'Diagram Segitiga Perubahan Wujud Zat',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 2! Ini dia peta segitiga legendaris yang menghubungkan 6 perubahan wujud antara Padat, Cair, dan Gas!',
      teacherPrompt:
        'Ulangi ke-6 istilah bersama kelas sambil menunjuk tiap sisi segitiga.',
      keyTakeaway:
        'Mencair ⇄ Membeku (Padat–Cair) · Menguap ⇄ Mengembun (Cair–Gas) · Menyublim ⇄ Mengkristal (Padat–Gas).',
      mainContent: {
        heading: '6 Jalur Perubahan Wujud',
        bulletPoints: [
          'Padat → Cair: Mencair  |  Cair → Padat: Membeku.',
          'Cair → Gas: Menguap  |  Gas → Cair: Mengembun.',
          'Padat → Gas: Menyublim  |  Gas → Padat: Mengkristal (Deposisi).',
        ],
      },
      visualIllustration: 'phase-triangle',
    },
    {
      id: 'zat-s6',
      order: 6,
      type: 'explanation',
      chapterTitle: 'Babak 2: Peta Perubahan Wujud & Kalor',
      title: 'Menyerap Kalor vs Melepaskan Kalor',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Kapan zat butuh panas (menyerap kalor) dan kapan zat membuang panas (melepaskan kalor)? Gampang banget diingat: menuju wujud lebih bebas = serap panas!',
      teacherPrompt:
        'Beri contoh nyata: kapur barus mengecil (menyerap kalor → menyublim) dan embun pagi di daun (melepaskan kalor → mengembun).',
      keyTakeaway:
        'Menyerap Kalor (butuh panas): Mencair, Menguap, Menyublim.  |  Melepas Kalor (didinginkan): Membeku, Mengembun, Mengkristal.',
      mainContent: {
        heading: 'Arah Energi Kalor',
        bulletPoints: [
          'Menyerap kalor: es mencair, air mendidih menguap, kapur barus menyublim.',
          'Melepaskan kalor: air membeku jadi es, uap jadi embun pagi, uap jadi kristal salju.',
        ],
      },
      visualIllustration: 'phase-changes',
    },
    {
      id: 'zat-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Peta Perubahan Wujud & Kalor',
      title: 'Cocokkan 6 Fenomena Perubahan Wujud!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Waktunya uji insting sains! Kelompokkan 6 kejadian sehari-hari berikut ke perubahan yang Menyerap Kalor atau Melepaskan Kalor!',
      teacherPrompt:
        'Ajak siswa menyebutkan nama perubahan wujudnya sekaligus apakah menyerap atau melepaskan kalor.',
      mainContent: {
        heading: 'Pilah 6 Fenomena Perubahan Wujud',
        subheading: 'Kelompokkan ke Menyerap Kalor vs Melepaskan Kalor!',
      },
      visualIllustration: 'phase-triangle',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 fenomena perubahan wujud berikut ke Menyerap Kalor atau Melepaskan Kalor:',
        zones: [
          { id: 'serap', title: '🔥 Menyerap Kalor', hint: 'Mencair, Menguap, Menyublim' },
          { id: 'lepas', title: '❄️ Melepaskan Kalor', hint: 'Membeku, Mengembun, Mengkristal' },
        ],
        items: [
          { id: 'f1', label: 'Es batu mencair', emoji: '🧊', targetZoneId: 'serap' },
          { id: 'f2', label: 'Kamper/kapur barus mengecil', emoji: '✨', targetZoneId: 'serap' },
          { id: 'f3', label: 'Baju basah mengering', emoji: '👕', targetZoneId: 'serap' },
          { id: 'f4', label: 'Titik air di luar gelas dingin', emoji: '💧', targetZoneId: 'lepas' },
          { id: 'f5', label: 'Air jadi es di freezer', emoji: '❄️', targetZoneId: 'lepas' },
          { id: 'f6', label: 'Terbentuknya bunga es/salju', emoji: '🌨️', targetZoneId: 'lepas' },
        ],
        feedbackCorrect:
          'Mantap! Mencair, menyublim, dan menguap menyerap kalor; sedangkan mengembun, membeku, dan mengkristal melepaskan kalor!',
        feedbackIncorrect:
          'Cek lagi prosesnya ya: yang butuh panas/hangat masuk Menyerap Kalor, yang terjadi saat dingin masuk Melepaskan Kalor.',
        hint: 'Es mencair, kamper, baju kering = Menyerap Kalor; Embun gelas, freezer, salju = Melepaskan Kalor.',
      },
    },
    {
      id: 'zat-s8',
      order: 8,
      type: 'case-study',
      chapterTitle: 'Babak 2: Peta Perubahan Wujud & Kalor',
      title: 'Studi Kasus: Kenapa Air Cepat Mendidih di Puncak Gunung?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Fun fact pendaki gunung! Di pantai, air mendidih di 100°C. Tapi di puncak gunung yang tinggi, air bisa mendidih di sekitar 85°C–90°C! Kok bisa?',
      teacherPrompt:
        'Jelaskan hubungan tekanan udara dan titik didih: makin tinggi tempat, tekanan udara makin rendah, sehingga partikel air lebih mudah lepas menjadi uap.',
      mainContent: {
        heading: 'Pengaruh Tekanan Udara pada Titik Didih',
        bulletPoints: [
          'Di pantai, tekanan udara tinggi (1 atm) menekan permukaan air → butuh 100°C untuk mendidih.',
          'Di puncak gunung, tekanan udara lebih rendah → partikel air lebih mudah menguap pada suhu < 100°C.',
        ],
      },
      visualIllustration: 'land-and-water',
    },
    {
      id: 'zat-s9',
      order: 9,
      type: 'question',
      chapterTitle: 'Babak 2: Peta Perubahan Wujud & Kalor',
      title: 'True or False: Menyublim & Mengkristal!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Cek cepat Babak 2! Baca pernyataan tentang menyublim dan mengkristal di bawah ini—BENAR atau SALAH?',
      teacherPrompt:
        'Minta kelas menjawab serempak BENAR atau SALAH.',
      mainContent: {
        heading: 'Uji Pemahaman Menyublim & Mengkristal',
        subheading: 'Perhatikan arah perubahannya: Padat ↔ Gas!',
      },
      visualIllustration: 'phase-triangle',
      interaction: {
        type: 'true-false',
        statement:
          'Menyublim adalah perubahan wujud langsung dari Padat menjadi Gas, sedangkan Mengkristal (Deposisi) adalah kebalikannya dari Gas menjadi Padat.',
        correctAnswer: true,
        feedbackCorrect:
          '100% Benar! Keduanya melompati fase cair: Menyublim (Padat → Gas) dan Mengkristal (Gas → Padat).',
        feedbackIncorrect:
          'Cek lagi segitiga perubahan wujudnya! Menyublim (Padat → Gas) dan Mengkristal (Gas → Padat) saling berkebalikan.',
        hint: 'Menyublim = Padat → Gas; Mengkristal = Gas → Padat!',
      },
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'zat-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Fisika vs Kimia & Massa Jenis',
      title: 'Perubahan Fisika vs Perubahan Kimia',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Masuk Babak 3! Bedanya perubahan Fisika dan Kimia cuma satu pertanyaan inti: "Apakah terbentuk ZAT BARU?"',
      teacherPrompt:
        'Bandingkan kertas digunting (tetap kertas = Fisika) vs kertas dibakar jadi abu (zat baru = Kimia).',
      keyTakeaway:
        'Perubahan Fisika: tidak membentuk zat baru & dapat kembali.  |  Perubahan Kimia: membentuk zat baru & irreversible.',
      mainContent: {
        heading: 'Perbedaan Mendasar Fisika & Kimia',
        bulletPoints: [
          'Fisika: hanya berubah wujud, ukuran, atau larut (es mencair, kayu diukir, gula larut).',
          'Kimia: struktur zat berubah membentuk zat baru permanen (kertas dibakar, nasi basi, besi berkarat).',
        ],
      },
      visualIllustration: 'physical-vs-chemical',
    },
    {
      id: 'zat-s11',
      order: 11,
      type: 'content',
      chapterTitle: 'Babak 3: Fisika vs Kimia & Massa Jenis',
      title: '4 Ciri Utama Reaksi Kimia',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Gimana ilmuwan di lab tahu kalau reaksi kimia sedang terjadi? Cari 4 tanda deteksi ini!',
      teacherPrompt:
        'Ajak siswa menghafal 4 ciri reaksi kimia: Warna, Suhu, Gas, Endapan (Wa-Su-Ga-En)!',
      keyTakeaway:
        '4 Ciri Reaksi Kimia: (1) Perubahan Warna · (2) Perubahan Suhu · (3) Terbentuk Gas · (4) Terbentuk Endapan.',
      mainContent: {
        heading: '4 Sinyal Terjadinya Perubahan Kimia',
        bulletPoints: [
          '🎨 Perubahan warna (contoh: apel yang dipotong berubah kecokelatan).',
          '🌡️ Perubahan suhu (contoh: kayu terbakar menghasilkan panas).',
          '🫧 Terbentuk gas/gelembung (contoh: soda kue dicampur cuka).',
          '🧪 Terbentuk endapan (contoh: susu basi menggumpal).',
        ],
      },
      visualIllustration: 'physical-vs-chemical',
    },
    {
      id: 'zat-s12',
      order: 12,
      type: 'activity',
      chapterTitle: 'Babak 3: Fisika vs Kimia & Massa Jenis',
      title: 'Pilah 6 Kejadian: Fisika vs Kimia!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Saatnya uji insting ilmuwan! Kelompokkan 6 kejadian sehari-hari berikut ke kotak Perubahan Fisika atau Perubahan Kimia!',
      teacherPrompt:
        'Diskusikan ke-6 kartu bersama kelas sambil menanyakan: "Apakah muncul zat baru?"',
      mainContent: {
        heading: 'Klasifikasi 6 Kejadian Materi',
        subheading: 'Masukkan ke Perubahan Fisika atau Perubahan Kimia!',
      },
      visualIllustration: 'physical-vs-chemical',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 6 kejadian berikut ke Perubahan Fisika atau Perubahan Kimia:',
        zones: [
          { id: 'fisika', title: '🧊 Perubahan Fisika', hint: 'Tidak terbentuk zat baru' },
          { id: 'kimia', title: '🔥 Perubahan Kimia', hint: 'Terbentuk zat baru' },
        ],
        items: [
          { id: 'kertas-bakar', label: 'Kertas dibakar', emoji: '🔥', targetZoneId: 'kimia' },
          { id: 'kayu-ukir', label: 'Kayu diukir jadi kursi', emoji: '🪑', targetZoneId: 'fisika' },
          { id: 'nasi-basi', label: 'Nasi menjadi basi', emoji: '🍚', targetZoneId: 'kimia' },
          { id: 'gula-larut', label: 'Gula larut dalam air', emoji: '🥤', targetZoneId: 'fisika' },
          { id: 'pagar-karat', label: 'Pagar besi berkarat', emoji: '🔩', targetZoneId: 'kimia' },
          { id: 'lilin-leleh', label: 'Batang lilin meleleh', emoji: '🕯️', targetZoneId: 'fisika' },
        ],
        feedbackCorrect:
          'Sempurna! Kayu diukir, gula larut, dan lilin meleleh tetap zat asal (Fisika); kertas dibakar, nasi basi, dan besi berkarat menghasilkan zat baru (Kimia)!',
        feedbackIncorrect:
          'Cek lagi ya: lilin meleleh masih tetap lilin (Fisika), sedangkan kertas dibakar berubah menjadi abu (Kimia).',
        hint: 'Fisika = Kayu diukir, Gula larut, Lilin meleleh. Kimia = Kertas dibakar, Nasi basi, Pagar berkarat.',
      },
    },
    {
      id: 'zat-s13',
      order: 13,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Fisika vs Kimia & Massa Jenis',
      title: 'Massa Jenis (ρ = m / V): Kenapa Kapal Besi Mengapung?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Misteri terbesar di laut: kerikil kecil langsung tenggelam, tapi kapal pesiar besi raksasa justru mengapung! Rahasianya bukan beratnya, tapi Massa Jenis (ρ)!',
      teacherPrompt:
        'Jelaskan: lambung kapal berongga berisi udara sehingga volume totalnya (V) sangat besar → massa jenis rata-rata kapal < 1 g/cm³ (lebih kecil dari air)!',
      keyTakeaway:
        'Massa Jenis: ρ = m / V.  Jika ρ benda < ρ air (1 g/cm³) → TERAPUNG; jika ρ benda > 1 g/cm³ → TENGGELAM.',
      mainContent: {
        heading: 'Rahasia Terapung vs Tenggelam',
        bulletPoints: [
          'ρ (rho) = Massa (m) dibagi Volume (V).',
          'Massa jenis air murni adalah 1 g/cm³.',
          'Kapal besi punya rongga udara luas sehingga massa jenis rata-ratanya < 1 g/cm³ → Terapung!',
        ],
      },
      visualIllustration: 'density-float-sink',
    },
    {
      id: 'zat-s14',
      order: 14,
      type: 'question',
      chapterTitle: 'Babak 3: Fisika vs Kimia & Massa Jenis',
      title: 'Prediksi: Terapung atau Tenggelam?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Sebuah balok kayu memiliki massa jenis 0,6 g/cm³ dimasukkan ke dalam air (massa jenis air = 1 g/cm³). Apa yang akan terjadi pada balok itu?',
      teacherPrompt:
        'Bandingkan 0,6 g/cm³ dengan 1 g/cm³!',
      mainContent: {
        heading: 'Uji Massa Jenis 0,6 g/cm³ di Dalam Air',
        subheading: 'Bandingkan ρ benda (0,6) dengan ρ air (1,0)!',
      },
      visualIllustration: 'density-float-sink',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Karena massa jenis balok kayu (0,6 g/cm³) lebih kecil dari massa jenis air (1 g/cm³), maka balok kayu akan ',
        sentenceAfter: ' di permukaan air.',
        acceptedAnswers: ['terapung', 'mengapung'],
        wordBank: ['terapung', 'tenggelam', 'menyublim', 'membeku'],
        placeholder: 'Pilih kondisi...',
        feedbackCorrect:
          'Tepat sekali! Benda dengan massa jenis lebih kecil daripada air (< 1 g/cm³) akan selalu TERAPUNG!',
        feedbackIncorrect:
          'Ingat aturannya: lebih ringan/kecil dari 1 g/cm³ → Terapung; lebih besar dari 1 g/cm³ → Tenggelam.',
        hint: '0,6 < 1 artinya balok kayu lebih ringan per cm³ dibanding air → Terapung!',
      },
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'zat-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Misi Lab & Rangkuman',
      title: 'Misi Lab: Memisahkan Campuran Air Garam & Pasir!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Di meja lab ada gelas berisi campuran air, garam, dan pasir. Gimana cara mendapatkan pasir bersih DAN kristal garam kembali memakai perubahan fisika?',
      teacherPrompt:
        'Ajak siswa menebak 2 tahap: (1) Saring / Filtrasi untuk memisahkan pasir, lalu (2) Uapkan / Kristalisasi air garamnya!',
      mainContent: {
        heading: '2 Tahap Pemisahan Fisika',
        bulletPoints: [
          'Tahap 1 — Filtrasi (Penyaringan): pasir tertahan di kertas saring, air garam lolos.',
          'Tahap 2 — Evaporasi (Penguapan): panaskan air garam → air menguap, kristal garam tertinggal murni!',
        ],
      },
      visualIllustration: 'phase-changes',
    },
    {
      id: 'zat-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Misi Lab & Rangkuman',
      title: 'Soal Bonus (+15 XP): Misteri Lilin Menyala!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus +15 XP! Saat lilin menyala, terjadi DUA proses sekaligus: batang lilin meleleh DAN sumbu lilin terbakar menjadi arang hitam. Mana yang Fisika dan mana yang Kimia?',
      teacherPrompt:
        'Diskusikan singkat: meleleh hanya ganti wujud (Fisika), terbakar menjadi arang & asap menghasilkan zat baru (Kimia)!',
      mainContent: {
        heading: 'Analisis Dua Proses pada Lilin (+15 XP!)',
        subheading: 'Pilih pasangan analisis yang paling tepat!',
      },
      visualIllustration: 'physical-vs-chemical',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Pada lilin yang sedang menyala, pernyataan manakah yang BENAR?',
        options: [
          { id: 'a', label: 'Batang lilin meleleh = Fisika; Sumbu terbakar jadi arang = Kimia', emoji: '🕯️' },
          { id: 'b', label: 'Batang lilin meleleh = Kimia; Sumbu terbakar jadi arang = Fisika', emoji: '🔄' },
          { id: 'c', label: 'Keduanya merupakan Perubahan Fisika', emoji: '🧊' },
          { id: 'd', label: 'Keduanya merupakan Perubahan Kimia', emoji: '🔥' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Brilian! Batang lilin meleleh hanya berubah wujud (Fisika), sedangkan sumbu terbakar menghasilkan arang & gas baru (Kimia)!',
        feedbackIncorrect:
          'Ingat bedanya: lelehan lilin masih bisa mengeras jadi lilin lagi (Fisika), sedangkan arang tidak bisa kembali jadi sumbu benang (Kimia).',
        hint: 'Meleleh = Fisika, Terbakar jadi arang = Kimia!',
        isBonus: true,
      },
    },
    {
      id: 'zat-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Misi Lab & Rangkuman',
      title: 'Rangkuman Visual Zat & Perubahannya',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene mikroskopis tuntas! Ini 4 konsep inti yang resmi masuk ke koleksi ilmu sainsmu.',
      teacherPrompt:
        'Minta siswa menyebutkan kembali 4 ciri reaksi kimia dan rumus massa jenis.',
      mainContent: {
        heading: '4 Kunci Materi Zat & Perubahannya',
        bulletPoints: [
          'Partikel Padat (rapat), Cair (mengalir), Gas (bebas & mudah dimampatkan).',
          '6 Perubahan Wujud: Serap kalor (cair, uap, sublim) vs Lepas kalor (beku, embun, kristal).',
          'Fisika (tanpa zat baru) vs Kimia (zat baru: warna, suhu, gas, endapan).',
          'Massa Jenis ρ = m / V → ρ < 1 g/cm³ terapung, ρ > 1 g/cm³ tenggelam.',
        ],
      },
      visualIllustration: 'matter-states',
    },
    {
      id: 'zat-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Misi Lab & Rangkuman',
      title: 'Young Scientist! 18 Halaman Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Luar biasa!! Kamu baru saja menuntaskan Misi Mikroskopis 18 scene penuh bersama Bubu! Siap menaklukkan bab IPA berikutnya?',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh ilmuwan muda di kelas!',
      mainContent: {
        heading: 'Selamat! Misi Mikroskopis Tuntas!',
        subheading: 'Seluruh 4 Babak IPA Kelas 7 Semester 1 berhasil dikuasai:',
        bulletPoints: [
          'Model partikel zat padat, cair, dan gas.',
          'Segitiga perubahan wujud & pengaruh kalor.',
          'Perubahan Fisika vs Kimia, 4 ciri reaksi kimia, & Massa Jenis.',
        ],
        highlightFact: 'Lencana "Microscopic Explorer Kelas 7" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
