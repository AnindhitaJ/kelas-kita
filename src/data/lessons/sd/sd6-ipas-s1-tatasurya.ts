import type { Lesson } from '../../../types/lesson';

export const sd6IpasS1TataSuryaLesson: Lesson = {
  id: 'sd6-ipas-s1-tatasurya',
  slug: 'ekspedisi-antariksa-sistem-tata-surya',
  title: 'Ekspedisi Antariksa: Sistem Tata Surya',
  subtitle: 'Menjelajahi Matahari, 8 planet, rotasi & revolusi Bumi, gerhana, hingga komet & meteor!',
  subject: 'IPAS',
  level: 'SD',
  grade: 6,
  semester: 1,
  phase: 'Fase C',
  topics: ['Matahari & 8 Planet', 'Planet Dalam vs Luar', 'Rotasi, Revolusi, Gerhana & Benda Langit'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'solar-system-overview',
  summary:
    'Siapkan helm astronotmu! Bersama Kapten Bubu, kita akan terbang menjelajahi 8 planet Tata Surya, membedakan rotasi & revolusi Bumi, menyaksikan gerhana, hingga mengenal komet dan meteor dalam 18 scene seru!',
  learningObjectives: [
    'Mengidentifikasi Matahari sebagai pusat Tata Surya dan mengurutkan 8 planet dari yang terdekat.',
    'Membedakan ciri-ciri Planet Dalam (Terestrial) dan Planet Luar (Raksasa Gas) serta Sabuk Asteroid.',
    'Membedakan dampak Rotasi Bumi (siang-malam) vs Revolusi Bumi (musim & kalender) serta proses Gerhana.',
    'Membedakan komet, meteoroid, meteor, dan meteorit.',
  ],
  tags: ['Tata Surya', 'Planet', 'Rotasi Revolusi', 'Gerhana', 'IPAS SD Kelas 6'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Scene 1–4) ====================
    {
      id: 'sd6-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Matahari & Urutan 8 Planet',
      title: 'Hitung Mundur 3-2-1! Meluncur ke Antariksa!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Halo astronot hebat Kelas 6! Aku Kapten Bubu! Pakai helm antariksamu, hari ini kita terbang menjelajahi seluruh Sistem Tata Surya!',
      teacherPrompt:
        'Ajak seluruh kelas menghitung mundur 3-2-1 bersama-sama sebelum lanjut ke slide berikutnya!',
      mainContent: {
        heading: 'Ekspedisi Antariksa: Sistem Tata Surya',
        subheading: 'IPAS Kelas 6 SD • 18 Halaman (4 Babak)',
        body: 'Tata Surya adalah keluarga besar benda langit yang berputar mengelilingi satu bintang raksasa bernama Matahari!',
      },
      visualIllustration: 'astronaut-kiki',
    },
    {
      id: 'sd6-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Matahari & Urutan 8 Planet',
      title: 'Matahari: Sang Bintang Pusat Tata Surya',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Whoa, terang sekali! Matahari bukan planet, melainkan Bintang yang menghasilkan cahaya dan panas sendiri. Gaya gravitasinya menjaga 8 planet tetap di jalurnya!',
      teacherPrompt:
        'Tanyakan ke kelas: "Apa yang terjadi di Bumi jika tidak ada cahaya Matahari?"',
      keyTakeaway:
        'Matahari adalah bintang pusat Tata Surya yang memancarkan cahaya sendiri dan menarik planet tetap pada orbitnya.',
      mainContent: {
        heading: 'Kehebatan Matahari',
        bulletPoints: [
          'Sumber energi cahaya dan panas utama bagi kehidupan di Bumi.',
          'Cahaya Matahari menempuh perjalanan ±8 menit untuk sampai ke Bumi!',
        ],
      },
      visualIllustration: 'sun-core',
    },
    {
      id: 'sd6-s3',
      order: 3,
      type: 'content',
      chapterTitle: 'Babak 1: Matahari & Urutan 8 Planet',
      title: 'Urutan 8 Planet dari Terdekat ke Terjauh',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Yuk hafalkan urutan 8 planet dari yang paling dekat ke Matahari: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus!',
      teacherPrompt:
        'Ajak siswa menghafal dengan jembatan keledai: "Me-Ve-Bu-Ma-Ju-Sa-U-Nep!" bersama-sama.',
      keyTakeaway: 'Urutan 8 Planet: Merkurius · Venus · Bumi · Mars · Jupiter · Saturnus · Uranus · Neptunus.',
      mainContent: {
        heading: 'Keluarga 8 Planet Tata Surya',
        bulletPoints: [
          '1–4 (Dekat Matahari): Merkurius, Venus, Bumi, Mars.',
          '5–8 (Jauh dari Matahari): Jupiter, Saturnus, Uranus, Neptunus.',
        ],
      },
      visualIllustration: 'solar-system-overview',
    },
    {
      id: 'sd6-s4',
      order: 4,
      type: 'activity',
      chapterTitle: 'Babak 1: Matahari & Urutan 8 Planet',
      title: 'Urutkan Planet Dekat vs Jauh dari Matahari!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Peta roket Bubu tercampur! Bantu kelompokkan planet-planet ini ke kelompok 4 Planet Terdekat atau 4 Planet Terjauh!',
      teacherPrompt:
        'Ajak kelas menyebut urutan Me-Ve-Bu-Ma-Ju-Sa-U-Nep sambil menyortir!',
      mainContent: {
        heading: 'Posisikan Planet di Peta Orbit',
        subheading: 'Kelompokkan ke 4 Planet Terdekat atau 4 Planet Terjauh!',
      },
      visualIllustration: 'solar-system-overview',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 4 planet berikut ke urutan Dekat Matahari (1–4) atau Jauh dari Matahari (5–8):',
        zones: [
          { id: 'dekat', title: '☀️ Urutan 1–4 (Dekat)', hint: 'Merkurius, Venus, Bumi, Mars' },
          { id: 'jauh', title: '🌌 Urutan 5–8 (Jauh)', hint: 'Jupiter, Saturnus, Uranus, Neptunus' },
        ],
        items: [
          { id: 'merkurius', label: '1. Merkurius', emoji: '🪨', targetZoneId: 'dekat' },
          { id: 'mars', label: '4. Mars', emoji: '🔴', targetZoneId: 'dekat' },
          { id: 'saturnus', label: '6. Saturnus', emoji: '🪐', targetZoneId: 'jauh' },
          { id: 'neptunus', label: '8. Neptunus', emoji: '🔵', targetZoneId: 'jauh' },
        ],
        feedbackCorrect: 'Mantap, Astronot! Merkurius & Mars ada di urutan 1–4, sedangkan Saturnus & Neptunus di urutan 5–8!',
        feedbackIncorrect: 'Ingat urutannya: Me-Ve-Bu-Ma (1–4) dan Ju-Sa-U-Nep (5–8)!',
        hint: 'Merkurius & Mars → 1–4; Saturnus & Neptunus → 5–8!',
      },
    },

    // ==================== BABAK 2 (Scene 5–9) ====================
    {
      id: 'sd6-s5',
      order: 5,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Planet Dalam, Planet Luar & Ciri Unik',
      title: 'Planet Dalam (Terestrial) vs Sabuk Asteroid',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Masuk Babak 2! Keempat planet terdekat (Merkurius, Venus, Bumi, Mars) disebut Planet Dalam (Terestrial) karena permukaannya padat dari batuan!',
      teacherPrompt:
        'Jelaskan bahwa antara Mars dan Jupiter terdapat Sabuk Asteroid (kumpulan batuan ruang angkasa) sebagai pembatas Planet Dalam dan Luar!',
      keyTakeaway:
        'Planet Dalam (Batuan/Terestrial): Merkurius, Venus, Bumi, Mars — dipisahkan oleh Sabuk Asteroid dari Planet Luar.',
      mainContent: {
        heading: 'Ciri Unik 4 Planet Dalam',
        bulletPoints: [
          'Merkurius: terkecil & terdekat dari Matahari.',
          'Venus: planet TERPANAS (efek rumah kaca tebal) & dijuluki Bintang Fajar.',
          'Bumi: satu-satunya planet berpenghuni; Mars: Planet Merah.',
        ],
      },
      visualIllustration: 'inner-planets',
    },
    {
      id: 'sd6-s6',
      order: 6,
      type: 'deep-dive',
      chapterTitle: 'Babak 2: Planet Dalam, Planet Luar & Ciri Unik',
      title: 'Planet Luar: Para Raksasa Gas & Es!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Melewati Sabuk Asteroid, kita bertemu 4 Planet Luar berukuran super raksasa yang tersusun dari gas dan es!',
      teacherPrompt:
        'Soroti ciri ikonik masing-masing: Jupiter (terbesar + Bintik Merah), Saturnus (cincin es megah), Uranus (miring), Neptunus (terjauh & berangin kencang).',
      keyTakeaway:
        'Planet Luar (Raksasa Gas & Es): Jupiter (terbesar), Saturnus (cincin megah), Uranus (rotasi miring), Neptunus (terjauh).',
      mainContent: {
        heading: 'Ciri Unik 4 Planet Luar',
        bulletPoints: [
          'Jupiter: planet TERBESAR di Tata Surya dengan badai Bintik Merah Raksasa.',
          'Saturnus: terkenal dengan cincin megah dari es dan debu.',
          'Uranus: berputar miring; Neptunus: planet terjauh berwarna biru tua.',
        ],
      },
      visualIllustration: 'outer-planets',
    },
    {
      id: 'sd6-s7',
      order: 7,
      type: 'explanation',
      chapterTitle: 'Babak 2: Planet Dalam, Planet Luar & Ciri Unik',
      title: 'Kenapa Venus Lebih Panas dari Merkurius?',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Meskipun Merkurius paling dekat Matahari, planet TERPANAS justru Venus! Karena atmosfer Venus super tebal penuh CO₂ yang memerangkap panas!',
      teacherPrompt:
        'Jelaskan analogi mobil yang diparkir di bawah terik matahari dengan kaca tertutup rapat!',
      mainContent: {
        heading: 'Fakta Mengejutkan Planet Venus',
        body: 'Atmosfer tebal Venus menahan panas Matahari seperti selimut raksasa hingga suhu permukaannya > 460°C!',
      },
      visualIllustration: 'inner-planets',
    },
    {
      id: 'sd6-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Planet Dalam, Planet Luar & Ciri Unik',
      title: 'Tebak Planet Berdasarkan Ciri Uniknya!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Waktunya kuis astronot! Planet manakah yang dijuluki "Bintang Fajar" dan merupakan planet terpanas di Tata Surya?',
      teacherPrompt:
        'Ajak siswa mengingat penjelasan tentang atmosfer tebal planet terpanas!',
      mainContent: {
        heading: 'Kuis Ciri Khas Planet',
        subheading: 'Pilih planet yang tepat!',
      },
      visualIllustration: 'inner-planets',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Planet terpanas di Tata Surya yang dijuluki "Bintang Fajar" adalah...',
        options: [
          { id: 'a', label: 'Venus', emoji: '🌕' },
          { id: 'b', label: 'Merkurius', emoji: '🪨' },
          { id: 'c', label: 'Mars', emoji: '🔴' },
          { id: 'd', label: 'Saturnus', emoji: '🪐' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Tepat sekali! Venus adalah planet terpanas sekaligus Bintang Fajar karena atmosfer CO₂-nya sangat tebal!',
        feedbackIncorrect: 'Hati-hati, Merkurius memang terdekat, tapi yang TERPANAS dan dijuluki Bintang Fajar adalah Venus!',
        hint: 'Planet urutan ke-2 yang atmosfernya sangat tebal!',
      },
    },
    {
      id: 'sd6-s9',
      order: 9,
      type: 'content',
      chapterTitle: 'Babak 2: Planet Dalam, Planet Luar & Ciri Unik',
      title: 'Keindahan Cincin Es Saturnus',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Cincin Saturnus bukan benda padat tunggal lho, melainkan miliaran bongkahan es dan batu yang berputar mengelilingi Saturnus!',
      teacherPrompt:
        'Ceritakan fakta seru: massa jenis Saturnus lebih kecil dari air sehingga secara teori bisa mengapung di bak air raksasa!',
      mainContent: {
        heading: 'Fakta Seru Planet Saturnus',
        body: 'Saturnus adalah planet terbesar kedua setelah Jupiter dengan cincin es paling terang dan indah!',
      },
      visualIllustration: 'saturn-rings',
    },

    // ==================== BABAK 3 (Scene 10–14) ====================
    {
      id: 'sd6-s10',
      order: 10,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Rotasi, Revolusi & Gerhana',
      title: 'Rotasi Bumi (24 Jam) vs Revolusi Bumi (365¼ Hari)',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Masuk Babak 3! Bumi kita melakukan dua gerakan sekaligus: berputar pada porosnya (Rotasi) dan mengelilingi Matahari (Revolusi)!',
      teacherPrompt:
        'Peragakan dengan memutar badan di tempat (Rotasi = 24 jam) sambil berjalan mengelilingi meja (Revolusi = 1 tahun)!',
      keyTakeaway:
        'Rotasi Bumi (24 jam) → Siang-Malam & Perbedaan Waktu (WIB/WITA/WIT).  |  Revolusi Bumi (1 tahun) → Perubahan Musim & Kalender Masehi.',
      mainContent: {
        heading: 'Dampak Rotasi & Revolusi Bumi',
        bulletPoints: [
          '🔄 Rotasi (berputar di porosnya, 24 jam): terjadinya siang-malam, gerak semu harian Matahari, & perbedaan zona waktu.',
          '🌍 Revolusi (mengelilingi Matahari, 365¼ hari): pergantian musim, perubahan rasi bintang, & dasar Kalender Masehi.',
        ],
      },
      visualIllustration: 'earth-orbit',
    },
    {
      id: 'sd6-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Rotasi, Revolusi & Gerhana',
      title: 'Gerhana Matahari vs Gerhana Bulan!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Saat Matahari, Bulan, dan Bumi berada dalam satu garis lurus, terjadilah Gerhana! Cukup lihat siapa yang berada DI TENGAH!',
      teacherPrompt:
        'Trik mudah ingat: Bulan di tengah (M-B-Bu) = Gerhana Matahari; Bumi di tengah (M-Bu-B) = Gerhana Bulan!',
      keyTakeaway:
        'Gerhana Matahari: Matahari – BULAN – Bumi (siang hari)  |  Gerhana Bulan: Matahari – BUMI – Bulan (malam hari).',
      mainContent: {
        heading: 'Cara Mudah Membedakan Gerhana',
        bulletPoints: [
          '🌑 Gerhana Matahari: Bulan berada di antara Matahari dan Bumi (bayangan Bulan jatuh ke Bumi).',
          '🌕 Gerhana Bulan: Bumi berada di antara Matahari dan Bulan (bayangan Bumi menutupi Bulan).',
        ],
      },
      visualIllustration: 'eclipse-and-rotation',
    },
    {
      id: 'sd6-s12',
      order: 12,
      type: 'explanation',
      chapterTitle: 'Babak 3: Rotasi, Revolusi & Gerhana',
      title: 'Kenapa Indonesia Punya WIB, WITA, dan WIT?',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Karena Bumi berotasi dari Barat ke Timur, wilayah Papua (WIT) melihat matahari terbit lebih dulu 2 jam dibanding Jakarta (WIB)!',
      teacherPrompt:
        'Ajak siswa menyebut 3 zona waktu Indonesia: WIB, WITA (+1 jam), dan WIT (+2 jam).',
      mainContent: {
        heading: 'Rotasi Bumi & 3 Zona Waktu Indonesia',
        body: 'Perbedaan waktu WIB, WITA, dan WIT adalah bukti nyata bahwa Bumi terus berotasi pada porosnya!',
      },
      visualIllustration: 'indonesia-map',
    },
    {
      id: 'sd6-s13',
      order: 13,
      type: 'question',
      chapterTitle: 'Babak 3: Rotasi, Revolusi & Gerhana',
      title: 'True or False: Dampak Rotasi & Revolusi!',
      backgroundTheme: 'lavender-book',
      characterExpression: 'thinking',
      dialogueText:
        'Cek pemahaman Babak 3! Baca pernyataan tentang Rotasi Bumi dan pergantian siang-malam berikut—BENAR atau SALAH?',
      teacherPrompt:
        'Minta kelas menjawab serempak BENAR atau SALAH!',
      mainContent: {
        heading: 'Uji Fakta Rotasi & Revolusi Bumi',
        subheading: 'Pilih BENAR atau SALAH ya!',
      },
      visualIllustration: 'eclipse-and-rotation',
      interaction: {
        type: 'true-false',
        statement:
          'Terjadinya siang dan malam serta perbedaan waktu WIB, WITA, dan WIT disebabkan oleh Rotasi Bumi pada porosnya.',
        correctAnswer: true,
        feedbackCorrect: '100% Benar! Rotasi Bumi (24 jam) menyebabkan siang-malam dan perbedaan zona waktu!',
        feedbackIncorrect: 'Ingat: Rotasi = 24 jam → siang-malam & zona waktu; Revolusi = 1 tahun → pergantian musim!',
        hint: 'Siang-malam terjadi setiap 24 jam akibat Rotasi Bumi!',
      },
    },
    {
      id: 'sd6-s14',
      order: 14,
      type: 'content',
      chapterTitle: 'Babak 3: Rotasi, Revolusi & Gerhana',
      title: 'Kalender Masehi vs Kalender Hijriah',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Kalender Masehi (Januari–Desember) dihitung dari Revolusi Bumi mengelilingi Matahari, sedangkan Kalender Hijriah dihitung dari Revolusi Bulan mengelilingi Bumi!',
      teacherPrompt:
        'Ingatkan tahun kabisat (Februari 29 hari tiap 4 tahun) berasal dari sisa ¼ hari revolusi Bumi!',
      mainContent: {
        heading: '2 Sistem Penanggalan',
        bulletPoints: [
          'Kalender Masehi (Syamsiah): berdasarkan revolusi Bumi (365 / 366 hari).',
          'Kalender Hijriah (Komariah): berdasarkan revolusi Bulan (354 / 355 hari).',
        ],
      },
      visualIllustration: 'earth-orbit',
    },

    // ==================== BABAK 4 (Scene 15–18) ====================
    {
      id: 'sd6-s15',
      order: 15,
      type: 'deep-dive',
      chapterTitle: 'Babak 4: Komet, Meteor & Misi Pulang',
      title: 'Bedanya Komet, Meteoroid, Meteor, & Meteorit!',
      backgroundTheme: 'space-midnight',
      characterExpression: 'curious',
      dialogueText:
        'Babak Final! Selain planet, di antariksa juga ada "bintang berekor" (Komet) dan "bintang jatuh" (Meteor). Yuk bedakan istilahnya biar nggak tertukar!',
      teacherPrompt:
        'Tunjukkan urutan batuan luar angkasa: di angkasa = Meteoroid → terbakar di atmosfer = Meteor → jatuh sampai tanah = Meteorit!',
      keyTakeaway:
        'Komet = es & debu berekor · Meteoroid (di angkasa) → Meteor (terbakar di atmosfer) → Meteorit (jatuh ke permukaan Bumi).',
      mainContent: {
        heading: 'Benda Langit Kecil Tata Surya',
        bulletPoints: [
          '☄️ Komet: bongkahan es & debu yang ekornya selalu menjauhi Matahari.',
          '🌠 Meteoroid → Meteor (habis terbakar di atmosfer) → Meteorit (sampai ke tanah Bumi).',
        ],
      },
      visualIllustration: 'solar-system-overview',
    },
    {
      id: 'sd6-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Komet, Meteor & Misi Pulang',
      title: 'Soal Bonus (+15 XP): Bintang Jatuh & Gerhana!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Tantangan Bonus +15 XP sebelum roket mendarat di Bumi! Batu luar angkasa yang berhasil menembus atmosfer hingga jatuh ke permukaan tanah Bumi disebut apa?',
      teacherPrompt:
        'Ingatkan urutan: Meteoroid (angkasa) → Meteor (terbakar di langit) → Meteorit (di tanah)!',
      mainContent: {
        heading: 'Soal Bonus Antariksa (+15 XP!)',
        subheading: 'Pilih istilah yang tepat untuk batuan yang jatuh sampai tanah!',
      },
      visualIllustration: 'solar-system-overview',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Batuan luar angkasa yang tidak habis terbakar di atmosfer dan jatuh hingga permukaan Bumi disebut...',
        options: [
          { id: 'a', label: 'Meteorit', emoji: '🪨' },
          { id: 'b', label: 'Komet', emoji: '☄️' },
          { id: 'c', label: 'Planet Dalam', emoji: '🌍' },
          { id: 'd', label: 'Satelit Buatan', emoji: '🛰️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Brilian, Astronot! Meteorit adalah batuan antariksa yang berhasil sampai ke permukaan Bumi!',
        feedbackIncorrect: 'Ingat akhirannya: Meteoroid (angkasa), Meteor (terbakar di atmosfer), Meteorit (jatuh ke tanah Bumi)!',
        hint: 'Berakhiran "-it" seperti kata "batu/granit" di tanah → Meteorit!',
        isBonus: true,
      },
    },
    {
      id: 'sd6-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Komet, Meteor & Misi Pulang',
      title: 'Rangkuman Ekspedisi Tata Surya Kelas 6',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Roket kita hampir mendarat di Bumi! Ini 4 catatan emas ekspedisi 18 scene hari ini!',
      teacherPrompt:
        'Minta 4 siswa membacakan masing-masing 1 poin rangkuman.',
      mainContent: {
        heading: '4 Kunci Ekspedisi Antariksa',
        bulletPoints: [
          'Matahari pusat Tata Surya; urutan 8 planet: Me-Ve-Bu-Ma-Ju-Sa-U-Nep.',
          'Planet Dalam (batuan) dipisahkan Sabuk Asteroid dari Planet Luar (raksasa gas).',
          'Rotasi Bumi (siang-malam, WIB/WITA/WIT) vs Revolusi Bumi (musim, Masehi) & Gerhana.',
          'Komet (es berekor) & Meteoroid → Meteor → Meteorit.',
        ],
      },
      visualIllustration: 'solar-system-overview',
    },
    {
      id: 'sd6-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Komet, Meteor & Misi Pulang',
      title: 'Misi Tuntas! Kapten Antariksa Kelas 6!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay!! Roket mendarat sempurna di Bumi! Kamu baru saja menuntaskan 18 scene Ekspedisi Sistem Tata Surya bersama Kapten Bubu!',
      teacherPrompt:
        'Berikan tepuk tangan meriah untuk seluruh astronot hebat di kelas!',
      mainContent: {
        heading: 'Selamat! Ekspedisi Tata Surya Tuntas!',
        subheading: 'Seluruh 4 Babak IPAS Kelas 6 berhasil dikuasai:',
        bulletPoints: [
          'Urutan 8 planet & ciri Planet Dalam vs Planet Luar.',
          'Dampak Rotasi, Revolusi Bumi, & terjadinya Gerhana.',
          'Mengenal Komet, Meteoroid, Meteor, dan Meteorit.',
        ],
        highlightFact: 'Lencana "Kapten Antariksa Kelas 6" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
