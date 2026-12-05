import type { Lesson } from '../../../types/lesson';

export const smp7IpaS2GerakLesson: Lesson = {
  id: 'smp7-ipa-s2-gerak',
  slug: 'smp7-ipa-s2-gerak',
  title: 'Gerak, Gaya, & Hukum Newton',
  subtitle: 'Dari jarak vs perpindahan, resultan gaya dan gesekan, hingga aksi-reaksi 3 Hukum Newton!',
  subject: 'IPA',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Jarak, Perpindahan & Kelajuan', 'Resultan Gaya & Gaya Gesek', 'Hukum I, II, III Newton'],
  estimatedMinutes: 35,
  coverTheme: 'cyan',
  coverIllustration: 'algebra-balance',
  summary:
    'Ikuti petualangan sains bersama Bubu di lintasan lari, tarik tambang, dan peluncuran roket! Kamu akan membedakan jarak vs perpindahan, menghitung kelajuan & resultan gaya, serta membuktikan Hukum I, II, dan III Newton dalam kehidupan sehari-hari.',
  learningObjectives: [
    'Membedakan konsep gerak relatif, jarak, perpindahan, kelajuan, dan kecepatan secara tepat.',
    'Menghitung kelajuan rata-rata serta resultan gaya searah dan berlawanan arah.',
    'Menganalisis peran gaya gesek yang menguntungkan dan merugikan dalam kehidupan sehari-hari.',
    'Menerapkan Hukum I, II, dan III Newton (F = m × a) untuk menjelaskan fenomena gerak dan gaya.',
  ],
  tags: ['Gerak', 'Gaya', 'Hukum Newton', 'Kelajuan', 'Resultan Gaya', 'IPA SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'gerak-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Gerak, Jarak, & Perpindahan',
      title: 'Siap Mengungkap Rahasia Gerak & Gaya?',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Halo detektif fisika Kelas 7! Pernahkah kamu merasa pepohonan ikut berlari saat naik kereta? Hari ini Bubu ajak kamu membongkar rahasia gerak, gaya, dan tiga hukum legendaris Sir Isaac Newton!',
      teacherPrompt:
        'Tanyakan pada siswa: "Apakah kamu sedang bergerak sekarang?" Ajak mereka membandingkan terhadap kursi kelas dan terhadap Matahari.',
      mainContent: {
        heading: 'Gerak, Gaya, & Hukum Newton',
        subheading: 'IPA SMP Kelas 7 • Semester 2 • 18 Halaman (4 Babak)',
        body: 'Setiap langkah, kayuhan sepeda, hingga roket luar angkasa tunduk pada aturan fisika tentang gerak dan gaya.',
        highlightFact: 'Selesaikan 4 Babak eksplorasi untuk menjadi Master Mekanika bersama Bubu!',
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'gerak-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Gerak, Jarak, & Perpindahan',
      title: 'Mengapa Pohon Terlihat Berlari di Kereta?',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Saat Bubu duduk tenang di dalam kereta yang melaju kencang, teman di sebelah bilang Bubu diam. Tapi orang di stasiun bilang Bubu melesat cepat! Siapa yang benar ya?',
      teacherPrompt:
        'Tekankan bahwa benda disebut bergerak hanya jika kedudukannya berubah terhadap titik acuan tertentu (gerak bersifat relatif).',
      keyTakeaway: 'Gerak bersifat relatif karena selalu bergantung pada titik acuan yang dipilih.',
      mainContent: {
        heading: 'Gerak Bersifat Relatif',
        bulletPoints: [
          'Benda dikatakan bergerak jika posisinya berubah terhadap titik acuan.',
          'Terhadap kursi kereta, penumpang dianggap diam.',
          'Terhadap stasiun atau pohon di luar, penumpang bergerak cepat.',
          'Pohon yang tampak mundur dari jendela kereta disebut gerak semu.',
        ],
      },
      visualIllustration: 'coordinate-distance',
    },
    {
      id: 'gerak-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Gerak, Jarak, & Perpindahan',
      title: 'Jarak vs Perpindahan & Rumus Kelajuan',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Bayangkan kamu berlari 40 meter ke timur lalu balik lagi 10 meter ke barat! Total lintasanmu 50 meter—itulah Jarak. Tapi jarak lurus dari start ke finis cuma 30 meter ke timur—itulah Perpindahan!',
      teacherPrompt:
        'Gambarkan garis lurus di papan tulis: A → B (40 m timur) lalu B → C (10 m barat). Tunjukkan Jarak = 50 m (skalar), Perpindahan = 30 m ke timur (vektor).',
      keyTakeaway: 'Jarak = panjang seluruh lintasan; Perpindahan = perubahan posisi lurus dari awal ke akhir; Kelajuan v = s / t.',
      mainContent: {
        heading: 'Peta Konsep Jarak, Perpindahan & Kelajuan',
        bulletPoints: [
          'Jarak (s): total panjang lintasan yang ditempuh (selalu positif, tanpa arah).',
          'Perpindahan (Δx): jarak lurus dari posisi awal ke posisi akhir (memiliki arah).',
          'Kelajuan rata-rata: v = s / t (satuan SI: m/s).',
          'Jika kamu berlari 1 putaran penuh dan kembali ke titik start, perpindahanmu = 0 meter!',
        ],
      },
      visualIllustration: 'coordinate-distance',
    },
    {
      id: 'gerak-s4',
      order: 4,
      type: 'question',
      chapterTitle: 'Babak 1: Gerak, Jarak, & Perpindahan',
      title: 'Tantangan Lintasan Lari Lapangan!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Ayo uji logikamu di Babak 1! Dita berlari ke utara sejauh 60 meter, lalu berbalik arah ke selatan sejauh 20 meter. Berapakah jarak dan perpindahan Dita?',
      teacherPrompt:
        'Bimbing siswa memisahkan penjumlahan lintasan (60 + 20) dengan selisih posisi (60 - 20 ke arah utara).',
      mainContent: {
        heading: 'Kuis Jarak & Perpindahan',
        subheading: 'Pilih jawaban yang paling tepat!',
      },
      visualIllustration: 'coordinate-distance',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Dita berjalan 60 m ke utara, kemudian berbalik 20 m ke selatan. Berapa jarak dan perpindahan Dita?',
        options: [
          { id: 'a', label: 'Jarak 80 m, perpindahan 40 m ke utara', emoji: '🧭' },
          { id: 'b', label: 'Jarak 40 m, perpindahan 80 m ke utara', emoji: '📏' },
          { id: 'c', label: 'Jarak 80 m, perpindahan 80 m ke selatan', emoji: '🏃' },
          { id: 'd', label: 'Jarak 40 m, perpindahan 0 m', emoji: '🔄' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat sekali! Total lintasan 60 + 20 = 80 m, sedangkan posisi akhirnya 60 - 20 = 40 m ke utara dari titik awal.',
        feedbackIncorrect: 'Hati-hati! Jarak menjumlahkan seluruh lintasan (60 + 20), sedangkan perpindahan menghitung selisih posisi awal ke akhir.',
        hint: 'Jika berbalik arah, perpindahan dikurangkan (60 m - 20 m), tetapi jarak tetap dijumlahkan.',
      },
    },

    // ==================== BABAK 2 (Halaman 5–8) ====================
    {
      id: 'gerak-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: Gaya, Resultan, & Gaya Gesek',
      title: 'Apa Itu Gaya dan Resultan Gaya?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Dalam IPA, gaya bukan soal gaya rambut, ya! Gaya adalah tarikan atau dorongan yang bisa mengubah kecepatan, arah gerak, atau bentuk suatu benda. Satuannya adalah Newton (N)!',
      teacherPrompt:
        'Minta dua siswa mencontohkan dorongan searah vs berlawanan arah pada sebuah meja ringan untuk memvisualisasikan resultan gaya.',
      keyTakeaway: 'Resultan gaya (ΣF): gaya searah dijumlahkan, gaya berlawanan arah dikurangkan.',
      mainContent: {
        heading: 'Menghitung Resultan Gaya (ΣF)',
        bulletPoints: [
          'Gaya searah: ΣF = F₁ + F₂ (saling menguatkan).',
          'Gaya berlawanan arah: ΣF = F₁ - F₂ (arah mengikuti gaya yang lebih besar).',
          'Jika ΣF = 0, gaya disebut seimbang (benda tetap diam atau bergerak lurus beraturan).',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'gerak-s6',
      order: 6,
      type: 'case-study',
      chapterTitle: 'Babak 2: Gaya, Resultan, & Gaya Gesek',
      title: 'Gaya Gesek: Sahabat Sekaligus Tantangan!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Kenapa ban sepeda dibuat beralur kasar, sedangkan rantai sepeda justru diberi oli agar licin? Semuanya berkaitan dengan gaya gesek yang arahnya selalu melawan arah gerak benda!',
      teacherPrompt:
        'Ajak siswa menyebutkan contoh gaya gesek yang diperbesar (sol sepatu, kampas rem) dan yang diperkecil (pelumas mesin, bentuk aerodinamis).',
      keyTakeaway: 'Gaya gesek selalu berlawanan dengan arah gerak benda; bisa menguntungkan atau merugikan tergantung kebutuhan.',
      mainContent: {
        heading: 'Dua Wajah Gaya Gesek',
        bulletPoints: [
          'Menguntungkan (diperbesar): alur ban mobil mencegah selip, rem menghentikan sepeda, gesekan sepatu membantu kita berjalan.',
          'Merugikan (diperkecil): gesekan komponen mesin menimbulkan panas & aus sehingga diberi oli pelumas.',
          'Semakin kasar permukaan dan semakin berat benda, semakin besar gaya geseknya.',
        ],
      },
      visualIllustration: 'sd4-force-culture',
    },
    {
      id: 'gerak-s7',
      order: 7,
      type: 'activity',
      chapterTitle: 'Babak 2: Gaya, Resultan, & Gaya Gesek',
      title: 'Sortir Kasus Gaya Gesek!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Bantu Bubu mengelompokkan empat peristiwa sehari-hari ini: mana yang termasuk gaya gesek menguntungkan dan mana yang merugikan?',
      teacherPrompt:
        'Diskusikan hasil pengelompokan siswa dan tanyakan cara manusia merekayasa setiap kasus tersebut.',
      mainContent: {
        heading: 'Aktivitas Klasifikasi Gaya Gesek',
        subheading: 'Seret setiap contoh ke kelompok yang sesuai!',
      },
      visualIllustration: 'sd4-force-culture',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan contoh berikut ke dalam Gaya Gesek Menguntungkan atau Merugikan:',
        zones: [
          { id: 'untung', title: 'Gaya Gesek Menguntungkan', hint: 'Membantu gerak aman atau pengereman' },
          { id: 'rugi', title: 'Gaya Gesek Merugikan', hint: 'Membuat aus, panas, atau menghambat laju' },
        ],
        items: [
          { id: 'i1', label: 'Alur kasar pada sol sepatu olahraga', emoji: '👟', targetZoneId: 'untung' },
          { id: 'i2', label: 'Kampas rem menjepit cakram sepeda', emoji: '🚲', targetZoneId: 'untung' },
          { id: 'i3', label: 'Gesekan gir rantai sepeda yang kering karatan', emoji: '⚙️', targetZoneId: 'rugi' },
          { id: 'i4', label: 'Hambatan udara pada bodi mobil balap', emoji: '🏎️', targetZoneId: 'rugi' },
        ],
        feedbackCorrect: 'Mantap! Kamu berhasil membedakan gaya gesek yang perlu diperbesar dan yang perlu diperkecil.',
        feedbackIncorrect: 'Yuk cek lagi! Pikirkan apakah gesekan itu membantu keselamatan atau malah bikin komponen aus/lambat.',
        hint: 'Rem dan sol sepatu butuh gesekan besar; gir kering dan hambatan udara menghambat gerak.',
      },
    },
    {
      id: 'gerak-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Gaya, Resultan, & Gaya Gesek',
      title: 'Hitung Resultan Lomba Tarik Tambang!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Seru banget nih! Tim Biru menarik tali ke kiri dengan total gaya 180 N. Tim Merah menarik ke kanan dengan gaya 250 N. Berapakah besar resultan gayanya?',
      teacherPrompt:
        'Ingatkan siswa bahwa gaya berlawanan arah dikurangkan: 250 N - 180 N, arahnya ke kanan.',
      mainContent: {
        heading: 'Isi Angka Resultan Gaya',
        subheading: 'Lengkapi hasil perhitungan dengan angka yang tepat!',
      },
      visualIllustration: 'algebra-balance',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Jika Tim Biru menarik 180 N ke kiri dan Tim Merah menarik 250 N ke kanan, maka besar resultan gayanya adalah',
        sentenceAfter: 'Newton ke arah kanan.',
        acceptedAnswers: ['70', '70 N'],
        wordBank: ['70', '130', '430', '80'],
        placeholder: 'Ketik angka...',
        feedbackCorrect: 'Benar! Karena berlawanan arah, ΣF = 250 N - 180 N = 70 N ke arah kanan (Tim Merah menang!).',
        feedbackIncorrect: 'Belum tepat. Karena kedua tim menarik berlawanan arah, kurangkan gaya besar dengan gaya kecil.',
        hint: 'Hitung 250 dikurangi 180.',
      },
    },

    // ==================== BABAK 3 (Halaman 9–12) ====================
    {
      id: 'gerak-s9',
      order: 9,
      type: 'content',
      chapterTitle: 'Babak 3: Hukum I & II Newton',
      title: 'Hukum I Newton: Sifat "Mager" Benda (Inersia)',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Pernah nggak kamu terdorong ke depan saat bus direm mendadak? Itu bukan karena ada yang mendorongmu, melainkan karena tubuhmu ingin mempertahankan keadaan geraknya! Inilah Hukum I Newton atau Hukum Kelembaman (Inersia).',
      teacherPrompt:
        'Tanyakan mengapa sabuk pengaman (seatbelt) di mobil wajib dipakai berdasarkan Hukum I Newton.',
      keyTakeaway: 'Hukum I Newton (ΣF = 0): benda diam cenderung tetap diam, benda bergerak lurus beraturan cenderung terus bergerak.',
      mainContent: {
        heading: 'Hukum I Newton (Kelembaman / Inersia)',
        bulletPoints: [
          'Persamaan: ΣF = 0.',
          'Benda yang diam akan tetap diam jika tidak ada resultan gaya yang bekerja padanya.',
          'Benda yang bergerak akan terus bergerak lurus beraturan dengan kecepatan tetap.',
          'Contoh nyata: penumpang terdorong ke depan saat mobil direm mendadak; koin di atas kertas tetap jatuh ke gelas saat kertas ditarik super cepat.',
        ],
      },
      visualIllustration: 'lever-types',
    },
    {
      id: 'gerak-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Hukum I & II Newton',
      title: 'Hukum II Newton: Rahasia F = m × a',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Coba bandingkan mendorong troli belanja kosong dengan troli penuh beras! Dengan tenaga yang sama, troli kosong melaju jauh lebih cepat. Kenapa? Karena percepatan berbanding terbalik dengan massa!',
      teacherPrompt:
        'Tuliskan segitiga rumus F = m × a di papan tulis dan latih siswa mencari a = F / m.',
      keyTakeaway: 'Hukum II Newton: a = ΣF / m atau ΣF = m × a (F dalam N, m dalam kg, a dalam m/s²).',
      mainContent: {
        heading: 'Hukum II Newton tentang Percepatan',
        bulletPoints: [
          'Rumus utama: ΣF = m × a atau a = ΣF / m.',
          'Semakin besar gaya (F), semakin besar percepatan (a) benda.',
          'Semakin besar massa (m), semakin kecil percepatan (a) untuk gaya yang sama.',
          'Contoh: 1 kg benda didorong gaya 10 N akan mengalami percepatan 10 m/s².',
        ],
      },
      visualIllustration: 'pulley-inclined',
    },
    {
      id: 'gerak-s11',
      order: 11,
      type: 'question',
      chapterTitle: 'Babak 3: Hukum I & II Newton',
      title: 'Cek Fakta Hukum I & II Newton!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Bubu punya satu pernyataan fisika nih. Tentukan apakah pernyataan tentang Hukum II Newton ini Benar atau Salah ya!',
      teacherPrompt:
        'Minta siswa membuktikan pernyataan menggunakan rumus a = F / m.',
      mainContent: {
        heading: 'Benar atau Salah?',
        subheading: 'Analisis hubungan antara massa, gaya, dan percepatan!',
      },
      visualIllustration: 'pulley-inclined',
      interaction: {
        type: 'true-false',
        statement: 'Jika dua kotak diberi gaya dorong yang sama besar, kotak bermassa lebih besar akan mengalami percepatan yang lebih kecil.',
        correctAnswer: true,
        feedbackCorrect: 'Benar banget! Karena a = F / m, massa yang lebih besar (penyebut lebih besar) menghasilkan percepatan yang lebih kecil.',
        feedbackIncorrect: 'Coba ingat pengalaman mendorong troli kosong vs troli penuh! Troli yang lebih berat lebih sulit dipercepat.',
        hint: 'Lihat rumus a = F / m: jika m makin besar sementara F tetap, nilai a makin kecil.',
      },
    },
    {
      id: 'gerak-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Hukum I & II Newton',
      title: 'Hitung Percepatan Gerobak Sains!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Sebuah gerobak bermassa 5 kg didorong dengan resultan gaya 20 Newton. Berapakah percepatan yang dialami gerobak tersebut?',
      teacherPrompt:
        'Ajak siswa substitusi langsung ke a = ΣF / m = 20 / 5.',
      mainContent: {
        heading: 'Kuis Hitung Hukum II Newton',
        subheading: 'Gunakan rumus a = ΣF / m!',
      },
      visualIllustration: 'algebra-balance',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Resultan gaya sebesar 20 N bekerja pada benda bermassa 5 kg. Berapakah percepatan benda tersebut?',
        options: [
          { id: 'a', label: '4 m/s²', emoji: '🚀' },
          { id: 'b', label: '15 m/s²', emoji: '📦' },
          { id: 'c', label: '25 m/s²', emoji: '⚡' },
          { id: 'd', label: '100 m/s²', emoji: '💥' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Cerdas! a = ΣF / m = 20 N / 5 kg = 4 m/s².',
        feedbackIncorrect: 'Ingat rumus percepatan adalah a = F / m (gaya dibagi massa), bukan dikali atau ditambah.',
        hint: 'Bagi 20 dengan 5.',
      },
    },

    // ==================== BABAK 4 (Halaman 13–18) ====================
    {
      id: 'gerak-s13',
      order: 13,
      type: 'story',
      chapterTitle: 'Babak 4: Hukum III Newton & Tantangan HOTS',
      title: 'Roket Meluncur & Aksi-Reaksi!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Pernah meniup balon lalu melepaskannya tanpa diikat? Udara menyembur ke belakang, balon malah melesat ke depan! Persis seperti itulah cara roket luar angkasa meluncur menggunakan Hukum III Newton!',
      teacherPrompt:
        'Minta siswa menyebutkan contoh lain aksi-reaksi: tangan mendorong dinding saat berenang, dayung perahu mendorong air ke belakang.',
      keyTakeaway: 'Hukum III Newton (F_aksi = -F_reaksi): setiap gaya aksi selalu menimbulkan gaya reaksi yang sama besar dan berlawanan arah pada dua benda berbeda.',
      mainContent: {
        heading: 'Hukum III Newton (Aksi–Reaksi)',
        bulletPoints: [
          'Persamaan: F_aksi = −F_reaksi.',
          'Besar gaya aksi dan reaksi selalu sama, tetapi arahnya berlawanan.',
          'Bekerja pada DUA benda yang berbeda (contoh: roket mendorong gas ke bawah, gas mendorong roket ke atas).',
          'Saat berenang, tangan mendorong air ke belakang (aksi), air mendorong tubuhmu ke depan (reaksi).',
        ],
      },
      visualIllustration: 'human-arm-lever',
    },
    {
      id: 'gerak-s14',
      order: 14,
      type: 'case-study',
      chapterTitle: 'Babak 4: Hukum III Newton & Tantangan HOTS',
      title: 'Membedakan 3 Hukum Newton Sekaligus!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Biar nggak tertukar saat ulangan, lihat kunci cepat dari Bubu untuk membedakan Hukum I, II, dan III Newton dalam sekejap mata!',
      teacherPrompt:
        'Tanyakan satu contoh olahraga (misal sepak bola) dan identifikasi ketiga hukum Newton di dalamnya bersama kelas.',
      keyTakeaway: 'Hukum I = mempertahankan keadaan (ΣF = 0); Hukum II = percepatan (F = m·a); Hukum III = pasangan aksi-reaksi (dua benda).',
      mainContent: {
        heading: 'Kunci Cepat 3 Hukum Newton',
        bulletPoints: [
          'Hukum I (Inersia): Kata kunci "diam tetap diam", "rem mendadak", "terdorong ke depan/belakang".',
          'Hukum II (Percepatan): Kata kunci "massa", "gaya dorong lebih besar", "melaju makin cepat".',
          'Hukum III (Aksi-Reaksi): Kata kunci "mendorong ke belakang → melaju ke depan", "pantulan", "roket/dayung/renang".',
        ],
      },
      visualIllustration: 'detective-kiki',
    },
    {
      id: 'gerak-s15',
      order: 15,
      type: 'activity',
      chapterTitle: 'Babak 4: Hukum III Newton & Tantangan HOTS',
      title: 'Cocokkan Fenomena dengan Hukum Newton!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Saatnya latihan detektif fisika! Pasangkan setiap kejadian nyata di bawah ini ke Hukum Newton yang tepat.',
      teacherPrompt:
        'Bahas setiap item setelah siswa selesai mencocokkan agar tidak ada miskonsepsi antara Hukum I dan III.',
      mainContent: {
        heading: 'Aktivitas Pencocokan Hukum Newton',
        subheading: 'Seret setiap peristiwa ke Hukum Newton yang sesuai!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan peristiwa berikut ke Hukum I, II, atau III Newton:',
        zones: [
          { id: 'n1', title: 'Hukum I Newton', hint: 'Kelembaman / Inersia' },
          { id: 'n2', title: 'Hukum II Newton', hint: 'F = m × a' },
          { id: 'n3', title: 'Hukum III Newton', hint: 'Aksi = -Reaksi' },
        ],
        items: [
          { id: 'p1', label: 'Tubuh terdorong ke belakang saat bus tiba-tiba digas', emoji: '🚌', targetZoneId: 'n1' },
          { id: 'p2', label: 'Mobil bermuatan ringan lebih cepat berakselerasi daripada truk penuh', emoji: '🚚', targetZoneId: 'n2' },
          { id: 'p3', label: 'Pendayung mendorong air ke belakang agar perahu melaju ke depan', emoji: '🚣', targetZoneId: 'n3' },
        ],
        feedbackCorrect: 'Sempurna! Ketiga Hukum Newton sudah kamu kuasai dengan sangat tajam!',
        feedbackIncorrect: 'Masih ada yang tertukar nih. Cek lagi kata kunci: inersia (I), massa-percepatan (II), dan dorong-balas (III).',
        hint: 'Bus digas mendadak = inersia; truk vs mobil = massa & percepatan; dayung perahu = aksi-reaksi.',
      },
    },
    {
      id: 'gerak-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Hukum III Newton & Tantangan HOTS',
      title: 'Tantangan Bonus HOTS: Kombinasi Gaya & Newton!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Ini dia soal Bonus HOTS dari Bubu! Sebuah peti bermassa 10 kg didorong dua anak ke kanan dengan gaya masing-masing 35 N dan 25 N, sementara lantai menahan dengan gaya gesek 20 N ke kiri. Berapa percepatan peti?',
      teacherPrompt:
        'Ajak siswa menyelesaikan dalam 2 tahap: (1) hitung resultan gaya ΣF = 35 + 25 - 20 = 40 N, (2) hitung a = 40 / 10 = 4 m/s².',
      mainContent: {
        heading: 'Tantangan HOTS: Resultan + Hukum II Newton',
        subheading: 'Gabungkan dua konsep sekaligus untuk menemukan jawabannya!',
      },
      visualIllustration: 'algebra-balance',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Peti 10 kg didorong ke kanan oleh gaya 35 N dan 25 N, dengan gaya gesek 20 N ke kiri. Berapakah percepatan peti?',
        options: [
          { id: 'a', label: '4 m/s² ke kanan', emoji: '🏆' },
          { id: 'b', label: '6 m/s² ke kanan', emoji: '📦' },
          { id: 'c', label: '8 m/s² ke kanan', emoji: '💨' },
          { id: 'd', label: '2 m/s² ke kiri', emoji: '⬅️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Luar biasa! ΣF = (35 + 25) - 20 = 40 N ke kanan. Maka a = ΣF / m = 40 / 10 = 4 m/s² ke kanan!',
        feedbackIncorrect: 'Jangan lupa mengurangkan gaya gesek 20 N yang berlawanan arah sebelum membagi dengan massa 10 kg!',
        hint: 'Langkah 1: ΣF = 35 + 25 - 20. Langkah 2: bagi hasilnya dengan massa 10 kg.',
      },
    },
    {
      id: 'gerak-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Hukum III Newton & Tantangan HOTS',
      title: 'Rangkuman Pintar Gerak & Hukum Newton',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Keren! Sebelum menerima lencana Master Mekanika, yuk simpan peta rangkuman penting dari perjalanan 4 babak hari ini!',
      teacherPrompt:
        'Minta 3 siswa secara bergantian membacakan 1 poin rangkuman dan memberi contoh nyatanya masing-masing.',
      keyTakeaway: 'Gerak relatif, v = s/t, resultan gaya ΣF, gaya gesek, dan Hukum I-II-III Newton adalah fondasi mekanika.',
      mainContent: {
        heading: 'Intisari Materi Gerak, Gaya & Hukum Newton',
        bulletPoints: [
          'Gerak bersifat relatif terhadap titik acuan; Jarak = total lintasan, Perpindahan = posisi awal ke akhir, v = s / t.',
          'Resultan gaya searah dijumlahkan, berlawanan dikurangkan; gaya gesek selalu melawan arah gerak.',
          'Hukum I Newton (ΣF = 0): kelembaman/inersia mempertahankan keadaan gerak.',
          'Hukum II Newton (ΣF = m × a): percepatan sebanding dengan gaya dan berbanding terbalik dengan massa.',
          'Hukum III Newton (F_aksi = −F_reaksi): gaya berpasangan sama besar, berlawanan arah pada dua benda berbeda.',
        ],
      },
      visualIllustration: 'algebra-balance',
    },
    {
      id: 'gerak-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Hukum III Newton & Tantangan HOTS',
      title: 'Misi Mekanika Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay! Selamat, kamu resmi menaklukkan Gerak, Gaya, dan 3 Hukum Newton bersama Bubu! Lain kali saat naik bus, bersepeda, atau berenang, kamu bisa langsung mengenali fisika yang sedang bekerja!',
      teacherPrompt:
        'Berikan apresiasi kepada kelas dan tantang mereka mengamati 1 penerapan Hukum Newton dalam perjalanan pulang sekolah.',
      mainContent: {
        heading: 'Selamat! Kamu Master Gerak & Hukum Newton!',
        subheading: '18 Halaman • 4 Babak IPA Kelas 7 Selesai',
        body: 'Kamu telah menguasai konsep jarak, perpindahan, kelajuan, resultan gaya, gaya gesek, serta Hukum I, II, dan III Newton.',
        highlightFact: 'Terus eksplorasi sains di sekitarmu bersama Bubu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
