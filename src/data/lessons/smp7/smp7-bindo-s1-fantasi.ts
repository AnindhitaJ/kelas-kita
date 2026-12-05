import type { Lesson } from '../../../types/lesson';

export const smp7BindoS1FantasiLesson: Lesson = {
  id: 'smp7-bindo-s1-fantasi',
  slug: 'smp7-bindo-s1-fantasi',
  title: 'Puisi Rakyat & Cerita Fantasi',
  subtitle: 'Menyelami kearifan pantun, gurindam, dan syair hingga merancang dunia magis cerita fantasi!',
  subject: 'Bahasa Indonesia',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Pantun, Gurindam & Syair', 'Unsur Intrinsik Cerita Fantasi', 'Menulis Cerita Imajinasi'],
  estimatedMinutes: 35,
  coverTheme: 'purple',
  coverIllustration: 'story-elements',
  summary:
    'Ayo masuk ke portal imajinasi bersama Bubu! Kita akan membedah rahasia rima pantun, gurindam, dan syair warisan Nusantara, lalu berpetualang merancang tokoh, latar, alur, dan keajaiban dalam cerita fantasi.',
  learningObjectives: [
    'Membandingkan ciri bentuk, jumlah baris, rima, dan isi pada pantun, gurindam, dan syair.',
    'Menyimpulkan nilai nasihat serta melengkapi sampiran dan isi puisi rakyat dengan rima tepat.',
    'Mengidentifikasi unsur intrinsik (tokoh, latar, alur, tema, amanat) dan jenis cerita fantasi.',
    'Merancang kerangka cerita fantasi (orientasi, komplikasi, resolusi) dengan kalimat langsung dan kata sambung penanda waktu.',
  ],
  tags: ['Puisi Rakyat', 'Pantun', 'Gurindam', 'Syair', 'Cerita Fantasi', 'Bahasa Indonesia SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    // ==================== BABAK 1 (Halaman 1–4) ====================
    {
      id: 'fant-s1',
      order: 1,
      type: 'intro',
      chapterTitle: 'Babak 1: Warisan Nusantara: Pantun, Gurindam & Syair',
      title: 'Buka Portal Sastra & Imajinasi!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Halo petualang kata Kelas 7! Hari ini Bubu punya dua kunci ajaib: kunci tradisi untuk membuka keindahan Puisi Rakyat Nusantara, dan kunci imajinasi untuk menjelajah Dunia Cerita Fantasi!',
      teacherPrompt:
        'Tanyakan ke siswa: siapa yang pernah mendengar pantun di acara pernikahan, televisi, atau media sosial? Minta 1 siswa membacakan pantun singkat.',
      mainContent: {
        heading: 'Puisi Rakyat & Cerita Fantasi',
        subheading: 'Bahasa Indonesia SMP Kelas 7 • Semester 1 • 18 Halaman (4 Babak)',
        body: 'Puisi rakyat adalah sastra lisan warisan nenek moyang yang terikat aturan baris dan rima, sedangkan cerita fantasi adalah kisah rekaan penuh keajaiban di luar batas dunia nyata.',
        highlightFact: 'Siap menuntaskan 4 Babak dari panggung berbalas pantun sampai menaklukkan portal dunia fantasi?',
      },
      visualIllustration: 'story-elements',
    },
    {
      id: 'fant-s2',
      order: 2,
      type: 'story',
      chapterTitle: 'Babak 1: Warisan Nusantara: Pantun, Gurindam & Syair',
      title: 'Panggung Berbalas Pantun di Desa Melayu',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'curious',
      dialogueText:
        'Dengar deh pantun pembuka dari Bubu: "Pergi ke pasar membeli duku / Jangan lupa membeli selasih / Rajinlah kamu membaca buku / Agar ilmu semakin bersih." Cakep nggak?',
      teacherPrompt:
        'Ajak seluruh kelas menjawab "Cakep!" di antara larik pantun untuk merasakan ritme lisan puisi rakyat.',
      keyTakeaway:
        'Puisi rakyat bersifat anonim (tidak diketahui pengarangnya), diwariskan turun-temurun, dan sarat nilai moral.',
      mainContent: {
        heading: 'Mengapa Puisi Rakyat Enak Didengar?',
        bulletPoints: [
          'Punya irama teratur karena jumlah suku kata tiap baris seimbang (sekitar 8–12 suku kata).',
          'Memiliki rima akhir yang berbunyi merdu (seperti u–ih–u–ih pada pantun).',
          'Menyampaikan nasihat, sindiran halus, atau hiburan dengan cara yang santun.',
        ],
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'fant-s3',
      order: 3,
      type: 'deep-dive',
      chapterTitle: 'Babak 1: Warisan Nusantara: Pantun, Gurindam & Syair',
      title: 'Tiga Serangkai Puisi Rakyat',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Yuk kenali perbedaan tiga jenis puisi rakyat utama: Pantun, Gurindam, dan Syair! Kuncinya ada di jumlah baris, pola rima, dan ada-tidaknya sampiran.',
      teacherPrompt:
        'Buat tabel singkat 3 kolom di papan tulis (Pantun, Gurindam, Syair) lalu isi jumlah baris dan pola rimanya bersama siswa.',
      keyTakeaway:
        'Pantun: 4 baris, a-b-a-b, 2 sampiran + 2 isi · Gurindam: 2 baris, a-a, sebab-akibat · Syair: 4 baris, a-a-a-a, semua baris isi.',
      mainContent: {
        heading: 'Perbandingan Pantun, Gurindam, dan Syair',
        bulletPoints: [
          '🎋 Pantun: 4 baris/bait, rima a-b-a-b, baris 1–2 sampiran, baris 3–4 isi.',
          '📜 Gurindam: 2 baris/bait, rima a-a, baris 1 syarat/sebab, baris 2 jawaban/akibat (semua isi).',
          '🎵 Syair: 4 baris/bait, rima a-a-a-a, tidak punya sampiran (keempat baris adalah rangkaian isi/cerita).',
        ],
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'fant-s4',
      order: 4,
      type: 'activity',
      chapterTitle: 'Babak 1: Warisan Nusantara: Pantun, Gurindam & Syair',
      title: 'Kelompokkan Bait Puisi Rakyat!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Bubu menemukan 3 gulungan puisi kuno tanpa label! Bantu Bubu menyeret masing-masing gulungan ke kategori Pantun, Gurindam, atau Syair.',
      teacherPrompt:
        'Ajak siswa menghitung jumlah baris dan mengecek bunyi akhir tiap baris sebelum memutuskan.',
      mainContent: {
        heading: 'Tantangan Klasifikasi Puisi Rakyat',
        subheading: 'Cocokkan setiap bait dengan jenis puisi rakyat yang tepat!',
      },
      visualIllustration: 'detective-kiki',
      interaction: {
        type: 'drag-drop',
        prompt: 'Seret setiap bait puisi ke kategori yang sesuai:',
        zones: [
          { id: 'pantun', title: 'Pantun (4 baris, a-b-a-b)', hint: 'Ada sampiran & isi' },
          { id: 'gurindam', title: 'Gurindam (2 baris, a-a)', hint: 'Hubungan sebab-akibat' },
          { id: 'syair', title: 'Syair (4 baris, a-a-a-a)', hint: 'Semua baris berupa isi' },
        ],
        items: [
          {
            id: 'p1',
            label: '"Barang siapa tiada memegang agama / Sekali-kali tiada boleh dibilangkan nama."',
            emoji: '📜',
            targetZoneId: 'gurindam',
          },
          {
            id: 'p2',
            label: '"Berakit-rakit ke hulu, berenang-renang ke tepian / Bersakit-sakit dahulu, bersenang-senang kemudian."',
            emoji: '🎋',
            targetZoneId: 'pantun',
          },
          {
            id: 'p3',
            label: '"Wahai ananda dengarlah pesan / Jadilah insan penuh keikhlasan / Ilmu dituntut jadi pedoman / Bekal hidup sepanjang zaman."',
            emoji: '🎵',
            targetZoneId: 'syair',
          },
        ],
        feedbackCorrect: 'Tepat 100%! Kamu sudah jago membedakan Pantun, Gurindam, dan Syair dari baris dan rimanya.',
        feedbackIncorrect: 'Cek jumlah baris dan huruf akhir tiap baris: 2 baris (a-a) = Gurindam, 4 baris (a-b-a-b) = Pantun, 4 baris (a-a-a-a) = Syair!',
        hint: 'Hitung jumlah barisnya dulu: yang 2 baris pasti Gurindam!',
      },
    },

    // ==================== BABAK 2 (Halaman 5–9) ====================
    {
      id: 'fant-s5',
      order: 5,
      type: 'explanation',
      chapterTitle: 'Babak 2: Rahasia Rima & Nilai Nasihat',
      title: 'Membedah Sampiran vs Isi pada Pantun',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Banyak yang salah kira sampiran itu nggak penting! Padahal sampiran bertugas menyiapkan irama dan rima agar bagian isi di baris 3 dan 4 terasa pas dan mudah diingat.',
      teacherPrompt:
        'Tanyakan siswa: mengapa baris 1 dan 2 pantun biasanya bercerita tentang alam atau kegiatan sehari-hari?',
      keyTakeaway:
        'Sampiran (baris 1–2) membangun bunyi/rima; Isi (baris 3–4) memuat pesan atau maksud utama pantun.',
      mainContent: {
        heading: 'Struktur Kebahasaan Puisi Rakyat',
        bulletPoints: [
          'Kalimat Perintah/Saran: "Jangan lupa...", "Tuntutlah ilmu...", "Hormatilah orang tua..."',
          'Konjungsi Syarat (Gurindam): "Barang siapa...", "Apabila...", "Jika..."',
          'Konjungsi Tujuan (Syair/Pantun): "Agar...", "Supaya...", "Untuk..."',
        ],
      },
      visualIllustration: 'fable-moral',
    },
    {
      id: 'fant-s6',
      order: 6,
      type: 'case-study',
      chapterTitle: 'Babak 2: Rahasia Rima & Nilai Nasihat',
      title: 'Menyelami Makna Gurindam Dua Belas',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Salah satu karya puisi rakyat paling terkenal adalah Gurindam Dua Belas karya Raja Ali Haji dari Kepulauan Riau! Pesannya tetap relevan banget buat pelajar zaman sekarang.',
      teacherPrompt:
        'Ajak siswa mengaitkan makna "pelihara lidah" dengan etika berkomentar di media sosial saat ini.',
      keyTakeaway:
        'Gurindam mengajarkan hubungan sebab-akibat moral: menjaga ucapan akan menghindarkan kita dari konflik.',
      mainContent: {
        heading: 'Contoh & Tafsir Gurindam',
        body: '"Apabila terpelihara lidah, niscaya dapat daripadanya faedah."',
        bulletPoints: [
          'Baris 1 (Sebab/Syarat): Jika kita mampu menjaga ucapan (tidak menyakiti atau menyebar gosip).',
          'Baris 2 (Akibat): Maka kita akan memperoleh banyak manfaat, kepercayaan, dan kedamaian.',
          'Relevansi Modern: Berpikir sebelum berbicara maupun mengetik komentar di internet!',
        ],
      },
      visualIllustration: 'fable-moral',
    },
    {
      id: 'fant-s7',
      order: 7,
      type: 'question',
      chapterTitle: 'Babak 2: Rahasia Rima & Nilai Nasihat',
      title: 'Lengkapi Rima Pantun Bubu!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'thinking',
      dialogueText:
        'Aduh, satu kata di akhir baris keempat pantun Bubu terhapus angin! Bantu Bubu mengisinya supaya rima a-b-a-b tetap sempurna.',
      teacherPrompt:
        'Minta siswa melihat akhiran baris ke-2 ("terbang") untuk menemukan kata yang berima sama di baris ke-4.',
      mainContent: {
        heading: 'Tantangan Melengkapi Pantun',
        subheading: 'Perhatikan rima baris ke-2 agar baris ke-4 berbunyi serasi!',
      },
      visualIllustration: 'story-book',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Burung merpati hinggap di dahan / Kepakkan sayap lalu terbang / Mari biasakan hidup sopan / Agar semua teman merasa ',
        sentenceAfter: '.',
        acceptedAnswers: ['senang', 'tenang'],
        wordBank: ['senang', 'gembira', 'bahagia', 'ramah'],
        placeholder: 'ketik kata berakhiran -ang...',
        feedbackCorrect: 'Cakep! "terbang" berima manis dengan "senang" (sama-sama bunyi -ang), dan maknanya sangat pas dengan hidup sopan.',
        feedbackIncorrect: 'Cek rima baris ke-2 ("terbang", akhiran -ang). Kata mana di bank kata yang juga berakhiran -ang?',
        hint: 'Cari kata yang bunyi akhirnya sama dengan "terbang" (-ang)!',
      },
    },
    {
      id: 'fant-s8',
      order: 8,
      type: 'question',
      chapterTitle: 'Babak 2: Rahasia Rima & Nilai Nasihat',
      title: 'Benar atau Salah: Aturan Syair',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Cek lagi ketelitianmu sebelum kita melompat ke dunia fantasi! Apakah pernyataan tentang Syair berikut ini benar?',
      teacherPrompt:
        'Minta siswa membandingkan kembali bagian sampiran pada Pantun dan Syair.',
      mainContent: {
        heading: 'Kuis Cepat Puisi Rakyat',
        subheading: 'Benar atau Salah pernyataan berikut?',
      },
      visualIllustration: 'sd5-majas-nonfiksi',
      interaction: {
        type: 'true-false',
        statement: 'Pada syair, baris pertama dan kedua berfungsi sebagai sampiran, sedangkan baris ketiga dan keempat adalah isi.',
        correctAnswer: false,
        feedbackCorrect: 'Tepat! Pernyataan itu SALAH karena yang punya sampiran dan isi adalah Pantun. Pada Syair, keempat baris seluruhnya adalah isi!',
        feedbackIncorrect: 'Hati-hati tertukar! Syair tidak memiliki sampiran—seluruh baris 1 sampai 4 pada syair adalah isi.',
        hint: 'Puisi rakyat mana yang punya 2 baris sampiran dan 2 baris isi?',
      },
    },
    {
      id: 'fant-s9',
      order: 9,
      type: 'content',
      chapterTitle: 'Babak 2: Rahasia Rima & Nilai Nasihat',
      title: 'Dari Tradisi Menuju Dunia Imajinasi',
      backgroundTheme: 'space-midnight',
      characterExpression: 'happy',
      dialogueText:
        'Keren! Babak Puisi Rakyat sudah tuntas. Sekarang pegangan yang erat—kita akan menyalakan portal menuju Babak 3: Dunia Cerita Fantasi!',
      teacherPrompt:
        'Tanyakan ke siswa: sebutkan 1 film, buku, atau komik fantasi favorit mereka dan apa unsur ajaib di dalamnya.',
      keyTakeaway:
        'Cerita fantasi memadukan dunia nyata atau dunia rekaan dengan keajaiban, kemisteriusan, dan tokoh berkekuatan unik.',
      mainContent: {
        heading: 'Apa yang Membuat Cerita Disebut Fantasi?',
        bulletPoints: [
          '✨ Ada keajaiban, keanehan, atau kemisteriusan yang tidak terjadi di dunia nyata.',
          '🌍 Ide cerita terbuka luas: bisa menembus ruang dan waktu (lintas dimensi).',
          '🧙 Tokoh memiliki watak dan kesaktian atau alat ajaib yang unik.',
          '📚 Bersifat fiksi (rekaan murni hasil daya imajinasi penulis).',
        ],
      },
      visualIllustration: 'astronaut-kiki',
    },

    // ==================== BABAK 3 (Halaman 10–13) ====================
    {
      id: 'fant-s10',
      order: 10,
      type: 'story',
      chapterTitle: 'Babak 3: Menjelajah Dunia Cerita Fantasi',
      title: 'Kompas Cahaya di Ruang Tamara',
      backgroundTheme: 'space-purple',
      characterExpression: 'curious',
      dialogueText:
        'Suatu sore di perpustakaan tua SMP Nusantara, Nata membuka buku bersampul perak. Tiba-tiba kompas di sampulnya berpendar biru, dan lantai perpustakaan berubah menjadi jembatan awan menuju Kota Jam Pasir!',
      teacherPrompt:
        'Tanyakan kepada siswa: apakah kisah Nata termasuk fantasi total atau fantasi irisan? Mengapa?',
      keyTakeaway:
        'Fantasi Irisan masih memakai nama tempat/objek dunia nyata, sedangkan Fantasi Total seluruh nama, latar, dan aturannya murni rekaan.',
      mainContent: {
        heading: '2 Jenis Cerita Fantasi Berdasarkan Kesesuaian Dunia Nyata',
        bulletPoints: [
          '🌉 Fantasi Irisan: Sebagian latar masih ada di dunia nyata (seperti sekolah atau kota nyata), lalu beririsan dengan dunia ajaib.',
          '🪐 Fantasi Total: Semua tokoh, kota, makhluk, dan hukum alamnya 100% ciptaan penulis (tidak ada di dunia nyata).',
          '⏳ Berdasarkan Latar Waktu: Fantasi Sezaman (1 masa) vs Fantasi Lintas Waktu (masa kini ke masa lalu/masa depan).',
        ],
      },
      visualIllustration: 'fable-forest',
    },
    {
      id: 'fant-s11',
      order: 11,
      type: 'deep-dive',
      chapterTitle: 'Babak 3: Menjelajah Dunia Cerita Fantasi',
      title: '6 Unsur Intrinsik Cerita Fantasi',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Seperti bangunan kastil yang kokoh, setiap cerita fantasi berdiri di atas 6 unsur intrinsik yang saling menguatkan. Yuk kenali semuanya!',
      teacherPrompt:
        'Ajak siswa mengidentifikasi tokoh protagonis, latar, dan konflik dari cuplikan kisah "Kompas Cahaya" di halaman sebelumnya.',
      keyTakeaway:
        'Unsur intrinsik cerita fantasi: Tema, Tokoh & Penokohan, Latar, Alur, Sudut Pandang, dan Amanat.',
      mainContent: {
        heading: '6 Unsur Pembangun Cerita Fantasi',
        bulletPoints: [
          '💡 Tema: Gagasan utama cerita (persahabatan, keberanian, penyelamatan alam).',
          '🦸 Tokoh & Penokohan: Protagonis (baik), Antagonis (penentang), dan wataknya.',
          '🏰 Latar: Tempat, waktu, dan suasana (menegangkan, magis, ceria).',
          '📈 Alur: Rangkaian peristiwa (maju, mundur, atau campuran).',
          '👁️ Sudut Pandang: Orang pertama ("aku") atau orang ketiga ("ia/Nata").',
          '🌟 Amanat: Pesan moral yang ingin disampaikan penulis.',
        ],
      },
      visualIllustration: 'story-elements',
    },
    {
      id: 'fant-s12',
      order: 12,
      type: 'question',
      chapterTitle: 'Babak 3: Menjelajah Dunia Cerita Fantasi',
      title: 'Identifikasi Jenis Cerita Fantasi!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'thinking',
      dialogueText:
        'Coba analisis sinopsis cerita berikut! Termasuk jenis cerita fantasi manakah kisah petualangan Dira?',
      teacherPrompt:
        'Minta siswa menyoroti petunjuk "Candi Borobudur" dan "abad ke-9" dalam soal.',
      mainContent: {
        heading: 'Kuis Jenis & Latar Cerita Fantasi',
        subheading: 'Analisis kesesuaian dunia nyata dan latar waktunya!',
      },
      visualIllustration: 'story-elements',
      interaction: {
        type: 'multiple-choice',
        prompt: 'Dira, siswa SMP di Yogyakarta, menyentuh relief Candi Borobudur dan mendadak terlempar ke kerajaan abad ke-9 untuk menyelamatkan seekor burung emas. Cerita ini termasuk...',
        options: [
          { id: 'a', label: 'Fantasi Irisan & Lintas Waktu', emoji: '⏳' },
          { id: 'b', label: 'Fantasi Total & Sezaman', emoji: '🪐' },
          { id: 'c', label: 'Teks Biografi Sejarah', emoji: '📜' },
          { id: 'd', label: 'Teks Laporan Hasil Observasi', emoji: '🔬' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Cerdas! Yogyakarta dan Candi Borobudur ada di dunia nyata (Irisan), dan Dira berpindah dari masa kini ke abad ke-9 (Lintas Waktu).',
        feedbackIncorrect: 'Perhatikan: Candi Borobudur adalah tempat nyata (bukan total rekaan), dan terjadi perpindahan zaman dari masa kini ke abad ke-9!',
        hint: 'Ada tempat nyata (Irisan) + perpindahan zaman (Lintas Waktu).',
      },
    },
    {
      id: 'fant-s13',
      order: 13,
      type: 'activity',
      chapterTitle: 'Babak 3: Menjelajah Dunia Cerita Fantasi',
      title: 'Susun Struktur Alur Cerita Fantasi!',
      backgroundTheme: 'mint-forest',
      characterExpression: 'thinking',
      dialogueText:
        'Setiap cerita fantasi yang seru punya 3 tahap struktur: Orientasi (pengenalan), Komplikasi (muncul konflik sampai klimaks), dan Resolusi (penyelesaian). Ayo pasang 3 adegan berikut!',
      teacherPrompt:
        'Jelaskan bahwa Komplikasi adalah jantung cerita—tanpa masalah/konflik, cerita terasa datar.',
      mainContent: {
        heading: 'Aktivitas Susun Struktur Cerita Fantasi',
        subheading: 'Seret setiap adegan ke kotak Orientasi, Komplikasi, atau Resolusi!',
      },
      visualIllustration: 'story-elements',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan potongan cerita "Penjaga Hutan Kristal" ke strukturnya:',
        zones: [
          { id: 'orientasi', title: 'Orientasi', hint: 'Pengenalan tokoh & latar' },
          { id: 'komplikasi', title: 'Komplikasi', hint: 'Masalah muncul hingga puncak konflik' },
          { id: 'resolusi', title: 'Resolusi', hint: 'Penyelesaian konflik & akhir cerita' },
        ],
        items: [
          {
            id: 'f1',
            label: '"Di tepi Lembah Awan, hiduplah Raka si perajin lentera bersama rubah bersayap miliknya."',
            emoji: '🏞️',
            targetZoneId: 'orientasi',
          },
          {
            id: 'f2',
            label: '"Tiba-tiba Naga Kabut mencuri kristal matahari, membuat seluruh lembah membeku gelap gulita!"',
            emoji: '⚡',
            targetZoneId: 'komplikasi',
          },
          {
            id: 'f3',
            label: '"Berkat kerja sama Raka dan penduduk lembah, kristal kembali bersinar dan musim semi pun pulih."',
            emoji: '🌈',
            targetZoneId: 'resolusi',
          },
        ],
        feedbackCorrect: 'Sempurna! Alur Orientasi → Komplikasi → Resolusi kini tersusun rapi dan menegangkan.',
        feedbackIncorrect: 'Ingat urutannya: Orientasi mengenalkan tokoh/tempat, Komplikasi memunculkan krisis, Resolusi menyelesaikan masalah.',
        hint: 'Cari kata "Tiba-tiba" untuk menandai awal Komplikasi!',
      },
    },

    // ==================== BABAK 4 (Halaman 14–18) ====================
    {
      id: 'fant-s14',
      order: 14,
      type: 'explanation',
      chapterTitle: 'Babak 4: Kaidah Bahasa & Menulis Cerita Imajinasi',
      title: 'Bumbu Bahasa Cerita Fantasi',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Mau cerita fantasimu terasa sinematik seperti film? Gunakan 4 ciri kebahasaan khas cerita fantasi: kata ganti tokoh, konjungsi waktu, ungkapan keterkejutan, dan kalimat langsung!',
      teacherPrompt:
        'Tulis satu kalimat langsung di papan tulis dan tunjukkan posisi tanda petik dua ("...") serta tanda koma sebelum nama tokoh.',
      keyTakeaway:
        'Ciri kebahasaan cerita fantasi: kata ganti orang, konjungsi penanda urutan waktu, kata/ungkapan keterkejutan ("tiba-tiba", "tanpa diduga"), dan dialog (kalimat langsung).',
      mainContent: {
        heading: '4 Senjata Bahasa Penulis Fantasi',
        bulletPoints: [
          '👤 Kata Ganti & Nama Tokoh: aku, mereka, Nata, sang penyihir.',
          '⏱️ Konjungsi Urutan Waktu: setelah itu, kemudian, sementara itu, dua tahun kemudian.',
          '😲 Ungkapan Keterkejutan: "Tiba-tiba...", "Tanpa diduga...", "Seketika itu juga..." (sering memulai komplikasi!).',
          '💬 Kalimat Langsung (Dialog): "Ayo kita masuk sebelum portalnya tertutup!" seru Nata.',
        ],
      },
      visualIllustration: 'sd5-majas-nonfiksi',
    },
    {
      id: 'fant-s15',
      order: 15,
      type: 'case-study',
      chapterTitle: 'Babak 4: Kaidah Bahasa & Menulis Cerita Imajinasi',
      title: 'Merancang Peta Cerita Fantasimu',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'curious',
      dialogueText:
        'Menulis cerita fantasi nggak perlu bingung mulai dari mana! Ikuti 4 langkah mudah dari Bubu untuk mengubah ide liar di kepalamu menjadi cerita utuh.',
      teacherPrompt:
        'Minta siswa memikirkan 1 benda biasa di kelas (penghapus, jam dinding, buku tulis) yang bisa berubah jadi benda ajaib.',
      keyTakeaway:
        'Mulai menulis fantasi dengan rumus: Benda/Dunia Ajaib + Tokoh Utama + Masalah Besar + Cara Mengatasinya.',
      mainContent: {
        heading: '4 Langkah Menulis Cerita Fantasi',
        bulletPoints: [
          '1. Temukan Ide Ajaib: Misal, penghapus yang bisa menghapus kesalahan masa lalu.',
          '2. Kembangkan Tokoh & Latar: Siapa pemiliknya? Apa kelemahan dan kelebihannya?',
          '3. Buat Kerangka 3 Bagian: Orientasi (penemuan), Komplikasi (efek samping berbahaya), Resolusi (keputusan bijak).',
          '4. Hidupkan dengan Dialog & Deskripsi: Tambahkan kalimat langsung dan indra agar pembaca ikut tegang.',
        ],
      },
      visualIllustration: 'story-book',
    },
    {
      id: 'fant-s16',
      order: 16,
      type: 'question',
      chapterTitle: 'Babak 4: Kaidah Bahasa & Menulis Cerita Imajinasi',
      title: 'Tantangan Bonus HOTS: Menilai Komplikasi & Dialog!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Saatnya Tantangan Bonus HOTS! Pilih cuplikan paragraf yang paling kuat memulai KOMPLIKASI cerita fantasi lengkap dengan ungkapan keterkejutan dan penulisan kalimat langsung yang tepat!',
      teacherPrompt:
        'Ajak siswa memeriksa tanda baca kalimat langsung ("...", seru/bisik ...) sekaligus kekuatan ketegangan konfliknya.',
      mainContent: {
        heading: 'Tantangan Bonus HOTS ⭐',
        subheading: 'Analisis komplikasi, ungkapan keterkejutan, dan tanda baca dialog!',
      },
      visualIllustration: 'astronaut-kiki',
      interaction: {
        type: 'multiple-choice',
        isBonus: true,
        prompt: 'Manakah cuplikan yang paling tepat sebagai awal KOMPLIKASI cerita fantasi sekaligus benar penulisan kalimat langsungnya?',
        options: [
          {
            id: 'a',
            label: 'Tiba-tiba langit di atas menara jam retak memancarkan cahaya ungu. "Jangan mendekat, gerbang bayangan telah terbuka!" teriak Kael sambil menarik lengan Nata.',
            emoji: '⚡',
          },
          {
            id: 'b',
            label: 'Di desa yang damai itu, Nata tinggal bersama kakeknya yang pandai membuat roti hangat setiap pagi.',
            emoji: '🥖',
          },
          {
            id: 'c',
            label: 'Akhirnya naga itu tertidur pulas dan semua penduduk desa bersorak merayakan kemenangan.',
            emoji: '🎉',
          },
          {
            id: 'd',
            label: 'Tiba-tiba pintu terbuka, lalu Kael berkata jangan masuk kesana nanti bahaya.',
            emoji: '🚪',
          },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Brilian! Pilihan A punya ungkapan keterkejutan ("Tiba-tiba"), konflik magis yang menegangkan, serta penulisan tanda petik kalimat langsung yang tepat.',
        feedbackIncorrect: 'Cek kembali: B adalah Orientasi, C adalah Resolusi, dan D tidak memakai tanda petik untuk kalimat langsung. Pilih yang memuat konflik + dialog bertanda petik!',
        hint: 'Cari yang ada kata "Tiba-tiba", masalah magis, dan tanda petik ("...") yang rapi!',
      },
    },
    {
      id: 'fant-s17',
      order: 17,
      type: 'recap',
      chapterTitle: 'Babak 4: Kaidah Bahasa & Menulis Cerita Imajinasi',
      title: 'Rangkuman Portal Sastra',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Hebat banget! Kamu baru saja menaklukkan dua dunia sastra sekaligus: Puisi Rakyat yang kaya tradisi dan Cerita Fantasi yang penuh imajinasi!',
      teacherPrompt:
        'Review cepat bersama kelas: sebutkan rima pantun, gurindam, syair, dan 3 struktur cerita fantasi secara serempak.',
      keyTakeaway:
        'Puisi Rakyat (Pantun a-b-a-b, Gurindam a-a, Syair a-a-a-a) & Cerita Fantasi (Orientasi–Komplikasi–Resolusi + 6 unsur intrinsik).',
      mainContent: {
        heading: 'Peta Ingatan Puisi Rakyat & Cerita Fantasi',
        bulletPoints: [
          '🎋 Pantun (4 baris, a-b-a-b, sampiran+isi), Gurindam (2 baris, a-a, sebab-akibat), Syair (4 baris, a-a-a-a, semua isi).',
          '🪐 Cerita Fantasi: Fantasi Irisan vs Total; Sezaman vs Lintas Waktu.',
          '📖 Struktur Cerita Fantasi: Orientasi → Komplikasi → Resolusi.',
          '✍️ Bahasa Fantasi: Kata ganti, konjungsi waktu, ungkapan keterkejutan, dan kalimat langsung.',
        ],
      },
      visualIllustration: 'story-elements',
    },
    {
      id: 'fant-s18',
      order: 18,
      type: 'completion',
      chapterTitle: 'Babak 4: Kaidah Bahasa & Menulis Cerita Imajinasi',
      title: 'Misi Pujangga & Penulis Fantasi Tuntas!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Selamat! Kamu resmi menyandang gelar Pujangga Imajinasi bersama Bubu! Jangan ragu tuangkan ide terliarmu menjadi pantun jenaka atau cerpen fantasi pertamamu!',
      teacherPrompt:
        'Tugas kreatif: siswa membuat 1 bait pantun nasihat bertema sekolah dan 1 kerangka cerita fantasi (Orientasi–Komplikasi–Resolusi).',
      mainContent: {
        heading: 'Selamat! Kamu Menguasai Puisi Rakyat & Cerita Fantasi! 🎉',
        subheading: '18 Halaman • 4 Babak Tuntas • Bahasa Indonesia Kelas 7',
        body: 'Kamu telah menguasai perbandingan pantun-gurindam-syair, unsur intrinsik, struktur alur, hingga kaidah bahasa cerita fantasi.',
        highlightFact: 'Lencana Terbuka: Penjaga Portal Imajinasi 🏆',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
