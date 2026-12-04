import type { Lesson } from '../../../types/lesson';

export const smp7BindoS2ProsedurLesson: Lesson = {
  id: 'smp7-bindo-s2-prosedur',
  slug: 'kuasai-langkah-teks-prosedur-jitu',
  title: 'Kuasai Langkah: Teks Prosedur Jitu',
  subtitle: 'Menguasai struktur teks prosedur, kalimat imperatif, dan menyusun panduan kompos mini!',
  subject: 'Bahasa Indonesia',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Struktur Teks Prosedur', 'Kalimat Imperatif & Konjungsi Urutan', 'Menyusun Langkah Prosedur'],
  estimatedMinutes: 16,
  coverTheme: 'coral',
  coverIllustration: 'procedure-blueprint',
  summary:
    'Pernah gagal bikin kerajinan atau masak mi gara-gara salah urutan langkah? Yuk pelajari cara menulis dan membaca Teks Prosedur yang jitu, runtut, dan efektif bareng Bubu!',
  learningObjectives: [
    'Menjelaskan fungsi sosial teks prosedur dalam kehidupan sehari-hari.',
    'Mengidentifikasi 4 struktur teks prosedur (Tujuan, Alat/Bahan, Langkah-langkah, Penutup).',
    'Memilih kalimat imperatif (perintah) dan konjungsi urutan yang efektif.',
    'Menyusun urutan langkah pembuatan kompos mini secara logis dan sistematis.',
  ],
  tags: ['Teks Prosedur', 'Kalimat Imperatif', 'Struktur Teks', 'Bahasa Indonesia SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    {
      id: 'prs-s1',
      order: 1,
      type: 'intro',
      title: 'Kenapa Teks Prosedur Itu Penting?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Halo sobat Kelas 7! Dari tutorial bikin slime, resep camilan viral, sampai cara merakit meja lipat—semuanya pakai Teks Prosedur! Yuk kuasai rahasia menyusunnya biar anti-gagal.',
      teacherPrompt:
        'Tanyakan ke siswa: "Tutorial atau teks prosedur apa yang paling sering kalian baca atau tonton minggu ini?"',
      mainContent: {
        heading: 'Kuasai Langkah: Teks Prosedur Jitu',
        subheading: 'Bahasa Indonesia SMP Kelas 7 • Semester 2 • Fase D',
        body: 'Teks Prosedur adalah teks yang berisi panduan langkah-langkah sistematis untuk melakukan suatu aktivitas atau membuat sesuatu agar hasilnya tepat guna.',
        highlightFact:
          'Ciri utama teks prosedur yang baik: urutannya logis, kalimatnya ringkas, dan tidak membingungkan pembaca!',
      },
      visualIllustration: 'procedure-blueprint',
    },
    {
      id: 'prs-s2',
      order: 2,
      type: 'story',
      title: 'Kisah Kerajinan Botol yang Gagal Total!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Kemarin Bima bikin pot tanaman dari botol bekas, tapi ia langsung mengecat botol SEBELUM mencuci dan memotongnya! Alhasil catnya luntur dan tangannya belepotan. Salah urutan bikin repot, kan?',
      teacherPrompt:
        'Tanyakan ke kelas: "Seharusnya langkah mana yang dilakukan Bima lebih dulu sebelum mengecat botol bekas?"',
      mainContent: {
        heading: 'Pentingnya Urutan yang Logis',
        body: 'Satu langkah yang tertukar bisa mengubah hasil akhir secara total. Karena itu, teks prosedur wajib disusun dari awal hingga akhir secara berurutan:',
        bulletPoints: [
          'Tahap persiapan (cuci bersih & keringkan bahan) harus di awal.',
          'Tahap pengerjaan inti (potong, rangkai, susun) di tengah.',
          'Tahap penyelesaian (hias/cat & jemur) di akhir.',
        ],
      },
      visualIllustration: 'compost-steps',
    },
    {
      id: 'prs-s3',
      order: 3,
      type: 'content',
      title: '4 Struktur & Ciri Kebahasaan Teks Prosedur',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Cek cetak biru (blueprint) di samping! Teks prosedur yang lengkap punya 4 bagian struktur plus bahasa khas yang tegas dan jelas.',
      teacherPrompt:
        'Minta siswa menyebutkan 3 contoh kata kerja perintah (imperatif) yang sering dipakai: Potonglah, Aduklah, Masukkan, Campurkan.',
      mainContent: {
        heading: 'Struktur & Bahasa Teks Prosedur',
        bulletPoints: [
          '1. Tujuan → pengantar apa yang akan dibuat atau dilakukan.',
          '2. Alat & Bahan → daftar perlengkapan lengkap dengan takaran.',
          '3. Langkah-langkah → urutan instruksi menggunakan kalimat imperatif (perintah) & konjungsi urutan (pertama, kemudian, selanjutnya, akhirnya).',
          '4. Penutup → kesimpulan singkat atau tips tambahan (opsional).',
        ],
      },
      visualIllustration: 'procedure-blueprint',
    },
    {
      id: 'prs-s4',
      order: 4,
      type: 'question',
      title: 'Cek Bahasa: Pilih Kalimat Imperatif Efektif!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Kalimat dalam langkah prosedur harus singkat, jelas, dan langsung menyuruh bertindak. Dari 4 kalimat ini, mana kalimat imperatif yang paling efektif?',
      teacherPrompt:
        'Ajak siswa membandingkan keempat pilihan dan mengidentifikasi mana yang diawali kata kerja perintah yang lugas.',
      mainContent: {
        heading: 'Kuis Kalimat Imperatif Teks Prosedur',
        subheading: 'Pilih kalimat perintah yang paling jelas dan efektif!',
      },
      visualIllustration: 'procedure-blueprint',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Manakah contoh kalimat imperatif yang paling efektif untuk langkah teks prosedur?',
        options: [
          { id: 'a', label: 'Aduklah campuran tanah dan daun kering hingga merata!', emoji: '✅' },
          { id: 'b', label: 'Kemarin saya melihat kompos di kebun sekolah.', emoji: '👀' },
          { id: 'c', label: 'Apakah kamu suka membuat pupuk kompos?', emoji: '❓' },
          { id: 'd', label: 'Kompos mini itu warnanya sangat cokelat sekali.', emoji: '🟤' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat! "Aduklah..." diawali kata kerja perintah (imperatif) yang langsung memberi instruksi jelas kepada pembaca.',
        feedbackIncorrect:
          'Belum tepat nih! Kalimat imperatif berisi perintah/ajakan melakukan tindakan (biasanya berakhiran -lah atau -kan).',
        hint: 'Cari kalimat yang menggunakan kata kerja perintah seperti "Aduklah..."!',
      },
    },
    {
      id: 'prs-s5',
      order: 5,
      type: 'explanation',
      title: 'Bedanya Tips vs Panduan Langkah Berurutan',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Fun fact! Nggak semua teks prosedur harus kaku banget. Ada prosedur bertahap (resep/kerajinan) yang urutannya HARUS runtut, ada juga berupa tips yang boleh dilakukan secara fleksibel!',
      teacherPrompt:
        'Beri perbandingan: "Cara Memasak Nasi Goreng" (wajib urut) vs "5 Tips Menjaga Kesehatan Mata" (urutan fleksibel).',
      mainContent: {
        heading: 'Panduan Bertahap vs Tips Fleksibel',
        bulletPoints: [
          'Panduan Langkah Berurutan: Urutan wajib diikuti dari 1 ke akhir (contoh: resep masakan, cara membuat kompos mini, instalasi alat).',
          'Tips / Kiat: Berisi saran praktis yang tidak selalu bergantung pada urutan ketat (contoh: tips hemat listrik, kiat belajar efektif).',
        ],
        highlightFact: 'Untuk proyek pembuatan kompos mini, urutan langkah wajib logis agar proses penguraian berhasil!',
      },
      visualIllustration: 'compost-steps',
    },
    {
      id: 'prs-s6',
      order: 6,
      type: 'activity',
      title: 'Proyek Kelas: Susun Langkah Kompos Mini!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Langkah-langkah membuat kompos mini Bubu teracak! Bantu kelompokkan mana yang masuk Tahap Awal (Langkah 1–2) dan mana Tahap Akhir (Langkah 3–4)!',
      teacherPrompt:
        'Ajak kelas membaca ke-4 langkah yang acak lalu menentukan mana langkah persiapan awal dan mana tahap fermentasi akhir.',
      mainContent: {
        heading: 'Urutkan Prosedur Pembuatan Kompos Mini',
        subheading: 'Kelompokkan ke Tahap Awal (Langkah 1–2) dan Tahap Akhir (Langkah 3–4)!',
      },
      visualIllustration: 'compost-steps',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 4 langkah pembuatan kompos mini berikut ke Tahap Awal atau Tahap Akhir:',
        zones: [
          { id: 'awal', title: '1️⃣ Tahap Awal (Langkah 1–2)', hint: 'Persiapan wadah & memasukkan bahan' },
          { id: 'akhir', title: '2️⃣ Tahap Akhir (Langkah 3–4)', hint: 'Penyiraman, penutupan & pemanenan' },
        ],
        items: [
          { id: 'siapkan-ember', label: 'Siapkan ember berlubang kecil sebagai wadah', emoji: '🪣', targetZoneId: 'awal' },
          { id: 'masukkan-sampah', label: 'Masukkan lapisan tanah dan potongan sampah organik', emoji: '🍂', targetZoneId: 'awal' },
          { id: 'tutup-aduk', label: 'Percikkan air secukupnya, tutup rapat, dan aduk tiap 3 hari', emoji: '💧', targetZoneId: 'akhir' },
          { id: 'panen-kompos', label: 'Panen kompos setelah 3–4 minggu saat berwarna cokelat gelap', emoji: '🌱', targetZoneId: 'akhir' },
        ],
        feedbackCorrect:
          'Super runtut! Persiapan ember & pengisian lapisan organik dilakukan di awal, lalu pengadukan berkala hingga panen di tahap akhir!',
        feedbackIncorrect:
          'Cek lagi alur logisnya ya! Kita tentu harus menyiapkan ember & memasukkan bahan dulu sebelum menutup, mengaduk, dan memanen kompos.',
        hint: 'Siapkan ember & masukkan bahan = Tahap Awal; Percikkan air/tutup & panen = Tahap Akhir!',
      },
    },
    {
      id: 'prs-s7',
      order: 7,
      type: 'recap',
      title: 'Ringkasan Teks Prosedur Jitu',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Mantap! Sekarang kamu sudah siap nulis tutorial atau panduan apa pun dengan super rapi dan gampang diikuti!',
      teacherPrompt:
        'Minta siswa menyebutkan kembali 4 bagian struktur teks prosedur secara berurutan.',
      mainContent: {
        heading: 'Bekal Menulis Teks Prosedur',
        bulletPoints: [
          'Struktur lengkap: Tujuan → Alat & Bahan → Langkah-langkah → Penutup.',
          'Gunakan kalimat imperatif (kata kerja perintah) yang singkat dan tegas.',
          'Pakai konjungsi urutan (pertama, lalu, kemudian, terakhir) agar alur runtut.',
        ],
      },
      visualIllustration: 'procedure-blueprint',
    },
    {
      id: 'prs-s8',
      order: 8,
      type: 'completion',
      title: 'Prosedur Mastered! Anti-Gagal!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Keren abis! Kamu baru saja menuntaskan materi Teks Prosedur Jitu Kelas 7. Siap bikin proyek seru berikutnya?',
      teacherPrompt:
        'Beri apresiasi tepuk tangan untuk kelas! Ajak siswa menulis teks prosedur 5 langkah tentang hobi favorit mereka.',
      mainContent: {
        heading: 'Selamat! Bab Teks Prosedur Selesai!',
        subheading: 'Kompetensi Bahasa Indonesia Fase D yang kamu kuasai:',
        bulletPoints: [
          'Mengidentifikasi struktur 4 bagian teks prosedur.',
          'Memilih kalimat imperatif dan konjungsi urutan yang efektif.',
          'Menyusun langkah prosedur pembuatan kompos mini secara sistematis.',
        ],
        highlightFact: 'Lencana "Procedure Architect Fase D" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
