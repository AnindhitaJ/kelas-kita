import type { Lesson } from '../../../types/lesson';

export const smp7IpaS2EkologiLesson: Lesson = {
  id: 'smp7-ipa-s2-ekologi',
  slug: 'jejaring-kehidupan-ekologi-dan-rantai-makanan',
  title: 'Jejaring Kehidupan: Ekologi & Rantai Makanan',
  subtitle: 'Membedah ekosistem sawah, piramida energi, dan dampak hilangnya satu spesies!',
  subject: 'IPA',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Komponen Biotik & Abiotik', 'Rantai & Jaring Makanan', 'Piramida Energi & Keseimbangan'],
  estimatedMinutes: 18,
  coverTheme: 'mint',
  coverIllustration: 'ricefield-foodchain',
  summary:
    'Apa yang terjadi jika seluruh katak di sawah tiba-tiba menghilang? Yuk telusuri keseimbangan ekosistem, peran produsen-konsumen-dekomposer, dan piramida aliran energi bersama Bubu!',
  learningObjectives: [
    'Membedakan komponen biotik (makhluk hidup) dan abiotik (tak hidup) dalam ekosistem.',
    'Menjelaskan peran Produsen, Konsumen, dan Dekomposer dalam rantai makanan.',
    'Menganalisis dampak kepunahan satu spesies terhadap keseimbangan ekosistem.',
    'Menyusun urutan rantai makanan ekosistem sawah dengan tepat.',
  ],
  tags: ['Ekologi', 'Rantai Makanan', 'Ekosistem', 'Piramida Energi', 'IPA SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    {
      id: 'eko-s1',
      order: 1,
      type: 'intro',
      title: 'Selamat Datang di Ekosistem Sawah!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Halo sobat sains Kelas 7! Pernah jalan melewati sawah hijau? Di sana bukan cuma ada padi, tapi ada "jejaring kehidupan" raksasa di mana setiap makhluk saling bergantung!',
      teacherPrompt:
        'Tanyakan ke siswa: "Makhluk hidup apa saja yang pernah kalian lihat hidup bersama di area sawah atau taman sekolah?"',
      mainContent: {
        heading: 'Jejaring Kehidupan: Ekologi & Rantai Makanan',
        subheading: 'IPA SMP Kelas 7 • Semester 2 • Fase D',
        body: 'Ekologi adalah ilmu yang mempelajari interaksi antara makhluk hidup dengan lingkungannya. Kesatuan hubungan timbal balik ini disebut Ekosistem.',
        highlightFact:
          'Di alam, tidak ada satu pun makhluk hidup yang bisa bertahan hidup sendirian tanpa ekosistemnya!',
      },
      visualIllustration: 'ricefield-foodchain',
    },
    {
      id: 'eko-s2',
      order: 2,
      type: 'story',
      title: 'Kasus Sawah: Ke Mana Hilangnya Para Katak?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Suatu musim, katak di sebuah sawah diburu besar-besaran hingga nyaris punah. Anehnya, beberapa minggu kemudian hama belalang justru meledak dan merusak panen padi! Kok bisa?',
      teacherPrompt:
        'Diskusikan cepat: "Kalau katak berkurang drastis, apa yang terjadi pada populasi belalang (mangsanya) dan ular (pemangsanya)?"',
      mainContent: {
        heading: 'Efek Domino di Dalam Ekosistem',
        body: 'Saat satu mata rantai terputus, seluruh ekosistem ikut terguncang:',
        bulletPoints: [
          'Populasi katak turun → belalang kehilangan pemangsa alami → jumlah belalang meledak!',
          'Belalang terlalu banyak → tanaman padi habis dimakan → petani gagal panen.',
          'Ular sawah kehilangan makanan (katak) → populasi ular ikut terancam turun.',
        ],
      },
      visualIllustration: 'ricefield-foodchain',
    },
    {
      id: 'eko-s3',
      order: 3,
      type: 'content',
      title: 'Biotik vs Abiotik & 3 Peran Utama',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Setiap ekosistem dibangun oleh dua tim besar: Biotik (hidup) dan Abiotik (tak hidup). Di dalam tim Biotik, ada 3 peran utama yang saling melengkapi!',
      teacherPrompt:
        'Minta siswa menyebutkan 2 contoh komponen abiotik (cahaya matahari, air, tanah, suhu) dan mengapa tumbuhan disebut Produsen.',
      mainContent: {
        heading: 'Struktur Penyusun Ekosistem',
        bulletPoints: [
          'Komponen Abiotik (tak hidup): cahaya matahari, air, tanah, udara, suhu.',
          'Produsen (tumbuhan hijau/padi): membuat makanan sendiri lewat fotosintesis.',
          'Konsumen (hewan): memakan produsen atau hewan lain (Konsumen I, II, III, IV).',
          'Dekomposer / Pengurai (jamur & bakteri): menguraikan sisa makhluk mati menjadi nutrisi tanah.',
        ],
      },
      visualIllustration: 'energy-pyramid',
    },
    {
      id: 'eko-s4',
      order: 4,
      type: 'question',
      title: 'Cek Fakta Ekologi: Predator Puncak!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Coba analisis skenario ini! Kalau predator puncak seperti Elang punah di suatu ekosistem, apakah ekosistem malah jadi lebih damai atau justru tidak seimbang?',
      teacherPrompt:
        'Minta siswa memilih BENAR atau SALAH sambil menjelaskan alasannya secara singkat.',
      mainContent: {
        heading: 'True or False: Dampak Kepunahan Predator Puncak',
        subheading: 'Pikirkan hubungan mangsa dan pemangsa di rantai makanan!',
      },
      visualIllustration: 'energy-pyramid',
      interaction: {
        type: 'true-false',
        statement:
          'Jika predator puncak (seperti Elang) punah, populasi mangsa di bawahnya bisa meningkat tak terkendali dan mengganggu keseimbangan seluruh ekosistem.',
        correctAnswer: true,
        feedbackCorrect:
          'Tepat sekali! Predator puncak berfungsi mengendalikan populasi hewan di bawahnya agar keseimbangan rantai makanan tetap terjaga.',
        feedbackIncorrect:
          'Coba pikirkan lagi! Tanpa pemangsa alami (Elang), jumlah ular atau tikus bisa melonjak drastis dan merusak keseimbangan ekosistem.',
        hint: 'Predator puncak menjaga agar jumlah mangsanya tidak membludak tak terkendali!',
      },
    },
    {
      id: 'eko-s5',
      order: 5,
      type: 'explanation',
      title: 'Aliran Energi & Piramida Makanan',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Kenapa jumlah tanaman padi di sawah jauh lebih banyak dibanding jumlah elang di langit? Jawabannya ada di Piramida Energi ini!',
      teacherPrompt:
        'Jelaskan aturan ~10% energi: setiap naik satu tingkat trofik, sebagian besar energi dipakai bernapas/bergerak sehingga energi yang berpindah makin sedikit.',
      mainContent: {
        heading: 'Mengapa Bentuknya Piramida?',
        body: 'Energi matahari masuk pertama kali ke Produsen (dasar piramida), lalu mengalir naik ke Konsumen I, II, dan seterusnya:',
        bulletPoints: [
          'Dasar piramida (Produsen) memiliki energi & jumlah individu paling besar.',
          'Setiap naik satu tingkat, sebagian besar energi terpakai untuk aktivitas hidup dan dilepas sebagai panas.',
          'Akibatnya, puncak piramida (Elang) menerima energi paling sedikit sehingga jumlah populasinya paling sedikit.',
        ],
      },
      visualIllustration: 'energy-pyramid',
    },
    {
      id: 'eko-s6',
      order: 6,
      type: 'activity',
      title: 'Misi Susun Rantai Makanan Sawah!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Ayo lengkapi aliran energi ekosistem sawah! Pasangkan makhluk hidup berikut ke peran Produsen, Konsumen Awal, atau Predator Puncak!',
      teacherPrompt:
        'Ajak seluruh kelas mencocokkan urutan Padi → Belalang → Katak → Ular → Elang ke tingkatan trofiknya.',
      mainContent: {
        heading: 'Posisikan Tingkat Rantai Makanan',
        subheading: 'Kelompokkan ke-5 organisme sawah sesuai tingkatannya!',
      },
      visualIllustration: 'ricefield-foodchain',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan organisme rantai makanan sawah (Padi → Belalang → Katak → Ular → Elang) ke tingkat trofik yang tepat:',
        zones: [
          { id: 'produsen', title: '🌾 Produsen & Konsumen I', hint: 'Penghasil makanan & pemakan tumbuhan' },
          { id: 'predator', title: '🦅 Konsumen II, III, & Puncak', hint: 'Pemangsa hewan lain (karnivora)' },
        ],
        items: [
          { id: 'padi', label: '1. Padi (Produsen)', emoji: '🌾', targetZoneId: 'produsen' },
          { id: 'belalang', label: '2. Belalang (Konsumen I)', emoji: '🦗', targetZoneId: 'produsen' },
          { id: 'katak', label: '3. Katak (Konsumen II)', emoji: '🐸', targetZoneId: 'predator' },
          { id: 'ular', label: '4. Ular (Konsumen III)', emoji: '🐍', targetZoneId: 'predator' },
          { id: 'elang', label: '5. Elang (Predator Puncak)', emoji: '🦅', targetZoneId: 'predator' },
        ],
        feedbackCorrect:
          'Luar biasa! Urutan lengkapnya: Padi (Produsen) → Belalang (Konsumen I) → Katak (Konsumen II) → Ular (Konsumen III) → Elang (Predator Puncak)!',
        feedbackIncorrect:
          'Cek lagi perannya ya! Padi (tumbuhan) dan Belalang (pemakan padi) di kotak pertama, sedangkan Katak, Ular, dan Elang adalah pemangsa hewan lain.',
        hint: 'Padi & Belalang masuk kotak kiri; Katak, Ular, & Elang masuk kotak kanan!',
      },
    },
    {
      id: 'eko-s7',
      order: 7,
      type: 'recap',
      title: 'Rangkuman Penjaga Ekosistem',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Keren! Sekarang kamu paham betapa berharganya setiap makhluk hidup—bahkan seekor katak kecil di sawah!',
      teacherPrompt:
        'Tanyakan 1 aksi nyata yang bisa dilakukan siswa SMP untuk menjaga keseimbangan lingkungan di sekitar sekolah.',
      mainContent: {
        heading: 'Ringkasan Ekologi & Rantai Makanan',
        bulletPoints: [
          'Ekosistem terdiri dari komponen Biotik (hidup) dan Abiotik (tak hidup).',
          'Aliran energi bergerak dari Produsen → Konsumen I → II → III → Puncak, lalu diurai Dekomposer.',
          'Hilangnya satu spesies dapat memicu efek domino yang merusak keseimbangan alam.',
        ],
      },
      visualIllustration: 'ricefield-foodchain',
    },
    {
      id: 'eko-s8',
      order: 8,
      type: 'completion',
      title: 'Eco Guardian! Misi Ekologi Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Mantap banget! Kamu sukses menuntaskan Jejaring Kehidupan: Ekologi & Rantai Makanan. Yuk terus jaga alam sekitar kita!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk kelas!',
      mainContent: {
        heading: 'Selamat! Bab Ekologi Kelas 7 Selesai!',
        subheading: 'Kompetensi Fase D yang kamu kuasai:',
        bulletPoints: [
          'Membedakan komponen biotik, abiotik, produsen, konsumen, dan dekomposer.',
          'Menganalisis aliran energi pada piramida makanan.',
          'Menyusun rantai makanan ekosistem sawah secara tepat.',
        ],
        highlightFact: 'Lencana "Eco Guardian Fase D" resmi kamu dapatkan!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
