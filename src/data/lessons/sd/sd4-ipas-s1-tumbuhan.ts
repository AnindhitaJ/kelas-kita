import type { Lesson } from '../../../types/lesson';

export const sd4IpasS1TumbuhanLesson: Lesson = {
  id: 'sd4-ipas-s1-tumbuhan',
  slug: 'dapur-rahasia-tumbuhan-dan-fotosintesis',
  title: 'Dapur Rahasia Tumbuhan & Fotosintesis',
  subtitle: 'Mengenal bagian tumbuhan, bahan & hasil fotosintesis, penyerbukan lebah, hingga eksperimen gelap!',
  subject: 'IPAS',
  level: 'SD',
  grade: 4,
  semester: 1,
  phase: 'Fase B',
  topics: ['Bagian Tubuh Tumbuhan', 'Proses Fotosintesis', 'Penyerbukan & Peran Tumbuhan'],
  estimatedMinutes: 30,
  coverTheme: 'mint',
  coverIllustration: 'plant-anatomy',
  summary:
    'Tumbuhan tidak bisa jalan ke dapur untuk makan, tapi mereka punya "dapur rahasia" di daun hijau! Yuk bongkar fungsi akar–batang–daun, proses fotosintesis, dan kerja sama bunga dengan lebah dalam 18 scene seru!',
  learningObjectives: [
    'Menjelaskan fungsi bagian tumbuhan: Akar, Batang, Daun, Bunga, dan Buah.',
    'Menyebutkan 4 bahan utama dan 2 hasil proses Fotosintesis.',
    'Menjelaskan pentingnya tumbuhan sebagai penghasil oksigen dan proses penyerbukan bunga.',
    'Menganalisis dampak kurangnya cahaya matahari pada pertumbuhan tanaman.',
  ],
  tags: ['Tumbuhan', 'Fotosintesis', 'Klorofil', 'Penyerbukan', 'IPAS SD Kelas 4'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'sd4-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Mengenal Bagian Tumbuhan',
      title: 'Selamat Datang di Taman Rahasia Bubu!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Halo penjelajah alam Kelas 4! Pernah bingung gimana caranya pohon mangga bisa makan padahal nggak punya mulut? Yuk kita intip dapur rahasianya!',
      teacherPrompt:
        'Tanyakan ke kelas: "Tanaman apa yang paling sering kalian lihat di halaman sekolah atau rumah?"',
      mainContent: {
        heading: 'Dapur Rahasia Tumbuhan & Fotosintesis',
        subheading: 'IPAS Kelas 4 SD • 18 Halaman (4 Babak)',
        body: 'Setiap bagian tumbuhan—dari akar di dalam tanah sampai bunga di atas—punya tugas hebat masing-masing!',
      },
      visualIllustration: 'plant-anatomy',
    },
    {
      id: 'sd4-s2',
      order: 2,
      type: 'content',
      chapterTitle: 'Babak 1: Mengenal Bagian Tumbuhan',
      title: 'Akar & Batang: Pondasi dan Pipa Air!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Di bawah tanah ada Akar yang bertugas menyerap air dan memperkokoh tumbuhan. Lalu Batang bekerja seperti pipa yang mengangkut air ke daun!',
      teacherPrompt:
        'Ajak siswa mengingat dua fungsi akar: menyerap air/mineral dan menopang tumbuhan agar tidak roboh.',
      mainContent: {
        heading: 'Tugas Hebat Akar & Batang',
        bulletPoints: [
          '🌱 Akar: menyerap air & mineral dari tanah serta mengokohkan tumbuhan.',
          '🌿 Batang: mengangkut air ke daun & mengedarkan makanan ke seluruh bagian.',
        ],
      },
      visualIllustration: 'plant-anatomy',
    },
    {
      id: 'sd4-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Mengenal Bagian Tumbuhan',
      title: 'Daun, Bunga, & Buah!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Daun adalah dapur memasak makanan, Bunga adalah alat perkembangbiakan, dan Buah melindungi biji calon tumbuhan baru!',
      teacherPrompt:
        'Tanyakan buah favorit siswa dan tunjukkan bahwa biji di dalam buah bisa tumbuh jadi pohon baru.',
      keyTakeaway:
        'Akar (serap air) · Batang (angkut) · Daun (fotosintesis) · Bunga (perkembangbiakan) · Buah (pelindung biji).',
      mainContent: {
        heading: 'Tugas Daun, Bunga, & Buah',
        bulletPoints: [
          '🍃 Daun: tempat memasak makanan (fotosintesis).',
          '🌸 Bunga: alat perkembangbiakan tumbuhan.',
          '🍎 Buah: melindungi biji dan menyimpan cadangan makanan.',
        ],
      },
      visualIllustration: 'plant-anatomy',
    },
    {
      id: 'sd4-s4',
      order: 4,
      type: 'activity',
      chapterTitle: 'Babak 1: Mengenal Bagian Tumbuhan',
      title: 'Cocokkan Bagian Tumbuhan & Fungsinya!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yuk uji ingatan Babak 1! Pasangkan Akar, Batang, Daun, dan Bunga ke kelompok fungsinya masing-masing!',
      teacherPrompt:
        'Ajak siswa menyebutkan fungsi masing-masing bagian saat mengelompokkannya.',
      mainContent: {
        heading: 'Pasangkan Bagian Tumbuhan',
        subheading: 'Ketuk atau seret ke kotak fungsi yang sesuai!',
      },
      visualIllustration: 'plant-anatomy',
      interaction: {
        type: 'drag-drop',
        prompt: 'Kelompokkan 4 bagian tumbuhan ke Tugas Air & Pengangkut atau Tugas Memasak & Berkembang Biak:',
        zones: [
          { id: 'air', title: '💧 Serap & Angkut Air', hint: 'Akar dan Batang' },
          { id: 'masak', title: '☀️ Memasak & Berkembang Biak', hint: 'Daun dan Bunga' },
        ],
        items: [
          { id: 'akar', label: 'Akar (Menyerap air)', emoji: '🌱', targetZoneId: 'air' },
          { id: 'batang', label: 'Batang (Mengangkut air)', emoji: '🌿', targetZoneId: 'air' },
          { id: 'daun', label: 'Daun (Tempat fotosintesis)', emoji: '🍃', targetZoneId: 'masak' },
          { id: 'bunga', label: 'Bunga (Perkembangbiakan)', emoji: '🌸', targetZoneId: 'masak' },
        ],
        feedbackCorrect: 'Pintar banget! Akar & Batang mengurus air, sedangkan Daun memasak makanan dan Bunga untuk berkembang biak!',
        feedbackIncorrect: 'Cek lagi ya: Akar & Batang bertugas menyerap/mengangkut air; Daun & Bunga untuk fotosintesis/berkembang biak.',
        hint: 'Akar & Batang → kotak kiri; Daun & Bunga → kotak kanan!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'sd4-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Rahasia Dapur Fotosintesis',
      title: 'Klorofil: Zat Hijau Daun Ajaib!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Masuk Babak 2! Kenapa mayoritas daun berwarna hijau? Karena daun mengandung zat hijau bernama Klorofil yang bertugas menangkap cahaya matahari!',
      teacherPrompt:
        'Jelaskan bahwa klorofil bekerja seperti panel surya kecil di dalam daun!',
      keyTakeaway:
        'Klorofil adalah zat hijau daun yang berfungsi menangkap energi cahaya matahari untuk fotosintesis.',
      mainContent: {
        heading: 'Apa Itu Klorofil?',
        body: 'Tanpa klorofil dan cahaya matahari, daun tidak bisa memasak makanannya sendiri!',
      },
      visualIllustration: 'photosynthesis-kitchen',
    },
    {
      id: 'sd4-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Rahasia Dapur Fotosintesis',
      title: '4 Bahan Utama Memasak (Fotosintesis)',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Untuk memasak di dapur daun, tumbuhan membutuhkan 4 bahan utama! Yuk hafalkan resep fotosintesisnya!',
      teacherPrompt:
        'Ajak siswa menghitung 4 bahan dengan 4 jari: 1. Cahaya Matahari, 2. Air, 3. Karbon Dioksida (CO₂), 4. Klorofil!',
      keyTakeaway:
        '4 Bahan Fotosintesis: Cahaya Matahari + Air (dari akar) + Karbon Dioksida / CO₂ (dari udara) + Klorofil (di daun).',
      mainContent: {
        heading: 'Resep 4 Bahan Fotosintesis',
        bulletPoints: [
          '☀️ Cahaya Matahari (sumber energi).',
          '💧 Air (diserap akar dari tanah).',
          '🌬️ Karbon Dioksida / CO₂ (diserap daun dari udara).',
          '🍃 Klorofil (zat hijau di dalam daun).',
        ],
      },
      visualIllustration: 'photosynthesis-kitchen',
    },
    {
      id: 'sd4-s7',
      order: 7,
      type: 'content',
      chapterTitle: 'Babak 2: Rahasia Dapur Fotosintesis',
      title: '2 Hasil Hebat Fotosintesis!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Setelah dimasak di daun, lahirlah 2 hasil super bermanfaat: Karbohidrat (Gula/makanan tumbuhan) dan gas Oksigen (O₂) untuk kita bernapas!',
      teacherPrompt:
        'Ajak siswa menarik napas dalam-dalam dan berterima kasih pada tumbuhan yang menghasilkan Oksigen!',
      keyTakeaway: 'Hasil Fotosintesis = Karbohidrat (Gula/Makanan) + Gas Oksigen (O₂).',
      mainContent: {
        heading: 'Apa yang Dihasilkan Daun?',
        bulletPoints: [
          '🍬 Karbohidrat / Gula: makanan agar tumbuhan tumbuh subur & berbuah.',
          '💨 Oksigen (O₂): dilepas ke udara agar manusia dan hewan bisa bernapas!',
        ],
      },
      visualIllustration: 'photosynthesis-kitchen',
    },
    {
      id: 'sd4-s8',
      order: 8,
      type: 'activity',
      chapterTitle: 'Babak 2: Rahasia Dapur Fotosintesis',
      title: 'Lengkapi Bagan Proses Fotosintesis!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yuk lengkapi bagan fotosintesis Bubu! Gas apa yang dihasilkan tumbuhan saat berfotosintesis untuk kita hirup?',
      teacherPrompt:
        'Minta kelas menyebutkan gas hasil fotosintesis secara serempak!',
      mainContent: {
        heading: 'Lengkapi Hasil Fotosintesis',
        subheading: 'Air + CO₂ + Cahaya + Klorofil → Gula + ...',
      },
      visualIllustration: 'photosynthesis-kitchen',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Proses fotosintesis pada daun menghasilkan karbohidrat (gula) dan gas ',
        sentenceAfter: ' yang kita hirup untuk bernapas.',
        acceptedAnswers: ['oksigen'],
        wordBank: ['oksigen', 'asap', 'karbon dioksida', 'garam'],
        placeholder: 'Pilih gas...',
        feedbackCorrect: 'Benar sekali! Fotosintesis menghasilkan gula dan gas Oksigen (O₂)!',
        feedbackIncorrect: 'Karbon dioksida adalah BAHAN yang diserap, sedangkan HASIL yang kita hirup adalah Oksigen!',
        hint: 'Gas segar yang kita hirup setiap detik berawal huruf "O"!',
      },
    },
    {
      id: 'sd4-s9',
      order: 9,
      type: 'explanation',
      chapterTitle: 'Babak 2: Rahasia Dapur Fotosintesis',
      title: 'Kapan Fotosintesis Terjadi?',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Karena butuh cahaya matahari, fotosintesis terjadi terutama pada SIANG HARI! Itu sebabnya duduk di bawah pohon rindang saat siang terasa sejuk dan segar!',
      teacherPrompt:
        'Tanyakan ke siswa: "Pernah merasa sejuk saat berteduh di bawah pohon besar di siang hari?"',
      mainContent: {
        heading: 'Pohon Rindang = Penghasil Udara Segar',
        body: 'Di siang hari, pohon menyerap CO₂ dan melepaskan Oksigen segar di sekitar kita!',
      },
      visualIllustration: 'photosynthesis-kitchen',
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'sd4-s10',
      order: 10,
      type: 'content',
      chapterTitle: 'Babak 3: Penyerbukan & Peran Tumbuhan',
      title: 'Mengapa Tumbuhan Sangat Penting bagi Bumi?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Tanpa tumbuhan, tidak ada oksigen untuk bernapas dan tidak ada buah, sayur, atau nasi untuk dimakan!',
      teacherPrompt:
        'Sebutkan bahwa tumbuhan adalah Produsen (penghasil makanan pertama) di seluruh ekosistem Bumi.',
      mainContent: {
        heading: '3 Jasa Besar Tumbuhan',
        bulletPoints: [
          'Menghasilkan oksigen untuk seluruh manusia dan hewan.',
          'Menjadi sumber makanan (buah, sayur, padi, umbi).',
          'Akarnya menahan air hujan agar tidak terjadi banjir & longsor.',
        ],
      },
      visualIllustration: 'fable-forest',
    },
    {
      id: 'sd4-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Penyerbukan & Peran Tumbuhan',
      title: 'Kerja Sama Seru: Lebah & Penyerbukan Bunga!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Lihat lebah lucu di samping! Saat lebah mengisap nektar manis di bunga, serbuk sari menempel di kakinya lalu jatuh ke kepala putik—itulah Penyerbukan!',
      teacherPrompt:
        'Jelaskan bahwa selain lebah/kupu-kupu, penyerbukan juga bisa dibantu oleh angin (contoh: padi & jagung)!',
      keyTakeaway:
        'Penyerbukan adalah jatuhnya serbuk sari ke kepala putik bunga (dibantu lebah, kupu-kupu, burung, atau angin).',
      mainContent: {
        heading: 'Bagaimana Bunga Berubah Jadi Buah?',
        bulletPoints: [
          'Warna bunga cerah & wangi menarik lebah datang mengisap nektar.',
          'Serbuk sari berpindah ke kepala putik → terjadi penyerbukan.',
          'Setelah pembuahan, bunga berkembang menjadi buah dan biji!',
        ],
      },
      visualIllustration: 'bee-pollination',
    },
    {
      id: 'sd4-s12',
      order: 12,
      type: 'explanation',
      chapterTitle: 'Babak 3: Penyerbukan & Peran Tumbuhan',
      title: 'Bagian Penting Bunga: Benang Sari & Putik',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Di dalam bunga ada Benang Sari (penghasil serbuk sari) dan Putik (penerima serbuk sari). Keduanya bekerja sama menghasilkan biji baru!',
      teacherPrompt:
        'Ajak siswa menyebut ulang: Benang Sari menghasilkan serbuk sari, Putik menerimanya.',
      mainContent: {
        heading: 'Bagian Perkembangbiakan Bunga',
        bulletPoints: [
          'Mahkota bunga: berwarna cerah untuk menarik serangga.',
          'Benang sari: menghasilkan serbuk sari.',
          'Putik: tempat jatuhnya serbuk sari saat penyerbukan.',
        ],
      },
      visualIllustration: 'bee-pollination',
    },
    {
      id: 'sd4-s13',
      order: 13,
      type: 'question',
      chapterTitle: 'Babak 3: Penyerbukan & Peran Tumbuhan',
      title: 'Mitos atau Fakta Seputar Tumbuhan!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk cek fakta! Baca pernyataan tentang lebah dan penyerbukan ini—BENAR atau SALAH?',
      teacherPrompt:
        'Minta kelas menjawab serempak BENAR atau SALAH!',
      mainContent: {
        heading: 'True or False: Fakta Penyerbukan',
        subheading: 'Pilih BENAR atau SALAH ya!',
      },
      visualIllustration: 'bee-pollination',
      interaction: {
        type: 'true-false',
        statement:
          'Lebah membantu proses penyerbukan bunga karena memindahkan serbuk sari menuju kepala putik saat mengisap nektar.',
        correctAnswer: true,
        feedbackCorrect: '100% Benar! Lebah mendapat nektar, bunga terbantu penyerbukannya—saling menguntungkan!',
        feedbackIncorrect: 'Ingat gambar lebah tadi ya! Lebah memindahkan serbuk sari ke kepala putik sehingga terjadi penyerbukan.',
        hint: 'Lebah + bunga saling menguntungkan dalam penyerbukan!',
      },
    },
    {
      id: 'sd4-s14',
      order: 14,
      type: 'content',
      chapterTitle: 'Babak 3: Penyerbukan & Peran Tumbuhan',
      title: 'Cara Merawat Tanaman di Rumah',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Supaya tanamanmu subur, siram secukupnya pagi atau sore, beri sinar matahari, dan jangan mencabut daunnya sembarangan!',
      teacherPrompt:
        'Tanyakan siapa yang punya tanaman pot di rumah dan rajin menyiramnya.',
      mainContent: {
        heading: '3 Tips Merawat Tanaman',
        bulletPoints: [
          'Letakkan di tempat yang cukup sinar matahari.',
          'Siram air secukupnya (jangan sampai tergenang banjir).',
          'Beri pupuk kompos agar tanah kaya nutrisi.',
        ],
      },
      visualIllustration: 'plant-anatomy',
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'sd4-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Eksperimen Gelap & Misi Akhir',
      title: 'Studi Kasus: Tanaman di Ruangan Gelap Total!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Apa yang terjadi jika kita menaruh tanaman pot di dalam lemari gelap total selama 1 minggu penuh tanpa cahaya matahari?',
      teacherPrompt:
        'Ajak siswa memprediksi: daunnya akan menguning, pucat, layu, dan tidak bisa berfotosintesis!',
      mainContent: {
        heading: 'Hasil Eksperimen Tempat Gelap',
        bulletPoints: [
          'Tanpa cahaya matahari, klorofil tidak dapat berfotosintesis.',
          'Tanaman kekurangan makanan sehingga daun menguning, pucat, dan layu.',
          'Kesimpulan: Cahaya matahari adalah bahan wajib kehidupan tumbuhan!',
        ],
      },
      visualIllustration: 'photosynthesis-kitchen',
    },
    {
      id: 'sd4-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Eksperimen Gelap & Misi Akhir',
      title: 'Soal Bonus (+15 XP): Analisis Eksperimen!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus +15 XP! Mengapa tanaman yang disimpan di ruangan gelap total selama seminggu daunnya menjadi kuning dan layu?',
      teacherPrompt:
        'Ajak siswa memilih penjelasan ilmiah yang tepat.',
      mainContent: {
        heading: 'Soal Bonus IPAS (+15 XP!)',
        subheading: 'Hubungkan cahaya matahari dengan fotosintesis!',
      },
      visualIllustration: 'photosynthesis-kitchen',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Alasan daun tanaman menjadi pucat, menguning, dan layu di tempat gelap total adalah...',
        options: [
          { id: 'a', label: 'Tidak mendapat cahaya matahari untuk melakukan fotosintesis', emoji: '☀️' },
          { id: 'b', label: 'Tanaman merasa takut dengan ruangan gelap', emoji: '👻' },
          { id: 'c', label: 'Akar tanaman berubah menjadi batu', emoji: '🪨' },
          { id: 'd', label: 'Tanaman terlalu banyak menghasilkan oksigen', emoji: '💨' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Hebat! Tanpa cahaya matahari, tanaman tidak dapat berfotosintesis membuat makanan sehingga layu!',
        feedbackIncorrect: 'Ingat 4 bahan fotosintesis: salah satunya adalah CAHAYA MATAHARI!',
        hint: 'Fotosintesis membutuhkan cahaya matahari!',
        isBonus: true,
      },
    },
    {
      id: 'sd4-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Eksperimen Gelap & Misi Akhir',
      title: 'Rangkuman Dapur Rahasia Tumbuhan',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        '18 scene selesai dengan luar biasa! Yuk ingat lagi 3 ilmu hebat tentang tumbuhan!',
      teacherPrompt:
        'Ulangi bersama 4 bahan dan 2 hasil fotosintesis!',
      mainContent: {
        heading: 'Ringkasan IPAS Kelas 4',
        bulletPoints: [
          'Bagian tumbuhan: Akar, Batang, Daun, Bunga, dan Buah.',
          'Fotosintesis: Cahaya + Air + CO₂ + Klorofil → Gula + Oksigen.',
          'Penyerbukan bunga dibantu serangga (lebah) dan angin untuk menghasilkan buah & biji.',
        ],
      },
      visualIllustration: 'plant-anatomy',
    },
    {
      id: 'sd4-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Eksperimen Gelap & Misi Akhir',
      title: 'Sahabat Alam! Misi Kelas 4 Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay!! Kamu baru saja menuntaskan 18 scene Dapur Rahasia Tumbuhan & Fotosintesis! Terus rawat tanaman di sekitarmu ya!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh kelas!',
      mainContent: {
        heading: 'Selamat! Misi IPAS Kelas 4 Selesai!',
        subheading: 'Ilmu baru yang sudah kamu kuasai:',
        bulletPoints: [
          'Fungsi Akar, Batang, Daun, Bunga, dan Buah.',
          'Proses, bahan, dan hasil Fotosintesis.',
          'Penyerbukan bunga & pentingnya cahaya matahari.',
        ],
        highlightFact: 'Lencana "Sahabat Tumbuhan Kelas 4" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
