import type { Lesson } from '../../types/lesson';

export const zatDanPerubahannyaLesson: Lesson = {
  id: 'smp-ipa-7-zat-perubahan',
  slug: 'zat-wujud-dan-perubahannya',
  title: 'Zat, Wujud, dan Perubahannya',
  subtitle: 'Membedah susunan partikel padat-cair-gas serta perubahan fisika vs kimia!',
  subject: 'IPA',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Susunan Partikel Zat', 'Perubahan Wujud Zat', 'Perubahan Fisika vs Kimia'],
  estimatedMinutes: 18,
  coverTheme: 'purple',
  coverIllustration: 'matter-states',
  summary:
    'Pernah penasaran kenapa es batu bisa mencair lalu menguap, sedangkan kayu yang dibakar tidak bisa kembali jadi kayu? Yuk bedah rahasia partikel materi dan perubahannya bareng Bubu!',
  learningObjectives: [
    'Membandingkan susunan dan pergerakan partikel pada zat padat, cair, dan gas.',
    'Menjelaskan proses perubahan wujud zat (mencair, membeku, menguap, mengembun, menyublim).',
    'Membedakan ciri-ciri Perubahan Fisika dan Perubahan Kimia dalam kehidupan sehari-hari.',
    'Mengelompokkan fenomena sehari-hari ke dalam perubahan fisika atau kimia secara tepat.',
  ],
  tags: ['Zat & Materi', 'Partikel', 'Perubahan Fisika', 'Perubahan Kimia', 'IPA SMP Kelas 7'],
  isFeatured: true,
  scenes: [
    {
      id: 'zp-scene-1',
      order: 1,
      type: 'intro',
      title: 'Selamat Datang di Lab Mini Bubu!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Yo, tim sains Kelas 7! Bubu di sini. Hari ini kita bakal mengintip dunia mikroskopis di balik es teh, asap dapur, sampai besi berkarat. Siap eksplorasi?',
      teacherPrompt:
        'Ajak siswa mengamati 3 benda di dalam kelas (meja, air minum, udara) lalu tanyakan apa perbedaan utama ketiganya.',
      mainContent: {
        heading: 'Zat, Wujud, dan Perubahannya',
        subheading: 'IPA SMP Kelas 7 • Semester 1 • Fase D',
        body: 'Segala sesuatu yang memiliki massa dan menempati ruang disebut materi (zat). Di balik wujud yang kita lihat, ada jutaan partikel kecil yang terus bergerak!',
        highlightFact:
          'Wujud zat (Padat, Cair, atau Gas) sangat ditentukan oleh seberapa rapat partikel-partikelnya tersusun.',
      },
      visualIllustration: 'matter-states',
    },
    {
      id: 'zp-scene-2',
      order: 2,
      type: 'story',
      title: 'Misteri Es Batu di Siang Terik',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Bayangin kamu taruh es batu di gelas saat siang panas. Lama-lama es berubah jadi air, lalu kalau dipanaskan jadi uap! Kenapa bisa gitu ya?',
      teacherPrompt:
        'Tanyakan ke kelas: "Apakah molekul air di dalam es, air minum, dan uap air itu zat yang sama atau zat yang berbeda?"',
      mainContent: {
        heading: 'Kalor Mengubah Gerak Partikel',
        body: 'Saat zat menyerap panas (kalor), partikel di dalamnya mendapat energi tambahan sehingga bergerak makin cepat dan renggang:',
        bulletPoints: [
          'Es (Padat) menyerap kalor → partikel mulai melonggar → Mencair menjadi Air.',
          'Air (Cair) terus dipanaskan → partikel terlepas bebas → Menguap menjadi Uap Air (Gas).',
          'Sebaliknya, saat melepas kalor, uap mengembun menjadi air lalu membeku menjadi es.',
        ],
      },
      visualIllustration: 'phase-changes',
    },
    {
      id: 'zp-scene-3',
      order: 3,
      type: 'content',
      title: 'Model Partikel: Padat, Cair, & Gas',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Kalau kita zoom sejuta kali pakai mikroskop imajinasi, begini nih perbandingan susunan partikel ketiga wujud zat!',
      teacherPrompt:
        'Minta siswa membandingkan bentuk & volume tetap/berubah dari ketiga wujud zat berdasarkan diagram partikel.',
      mainContent: {
        heading: 'Karakteristik 3 Wujud Zat',
        bulletPoints: [
          'Padat: Partikel tersusun sangat rapat dan teratur, hanya bergetar di tempat → bentuk & volume tetap.',
          'Cair: Partikel agak renggang dan bisa saling bergeser → bentuk mengikuti wadah, volume tetap.',
          'Gas: Partikel sangat renggang dan bergerak super cepat ke segala arah → bentuk & volume berubah.',
        ],
        highlightFact: 'Karena partikel gas sangat renggang, gas mudah dimampatkan (contoh: tabung LPG & ban sepeda).',
      },
      visualIllustration: 'matter-states',
    },
    {
      id: 'zp-scene-4',
      order: 4,
      type: 'question',
      title: 'Cek Logika Sains #1',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      dialogueText:
        'Yuk cek pemahaman dulu! Berdasarkan sifat partikel tadi, pernyataan mana yang paling tepat tentang zat cair?',
      teacherPrompt:
        'Ajak siswa berdiskusi 10 detik dengan teman sebangku sebelum menyebutkan pilihan A, B, C, atau D.',
      mainContent: {
        heading: 'Kuis Model Partikel Zat',
        subheading: 'Pilih satu jawaban yang paling akurat!',
      },
      visualIllustration: 'matter-states',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Mengapa air (zat cair) selalu mengikuti bentuk wadahnya, tetapi volumenya tetap?',
        options: [
          { id: 'a', label: 'Partikelnya terkunci kaku dan tidak bergerak', emoji: '🧱' },
          { id: 'b', label: 'Partikelnya agak renggang sehingga dapat saling bergeser', emoji: '💧' },
          { id: 'c', label: 'Partikelnya terpisah sangat jauh seperti gas', emoji: '💨' },
          { id: 'd', label: 'Air tidak tersusun dari partikel sama sekali', emoji: '❓' },
        ],
        correctOptionId: 'b',
        feedbackCorrect:
          'Spot on! Gaya tarik antarpartikel zat cair cukup kuat menjaga volumenya tetap, tapi cukup longgar agar partikel bisa mengalir mengikuti wadah.',
        feedbackIncorrect:
          'Belum tepat nih. Ingat perbedaan utama zat cair dengan padat (kaku) dan gas (terpisah jauh).',
        hint: 'Cari opsi yang menyebut partikelnya agak renggang dan dapat bergeser mengalir!',
      },
    },
    {
      id: 'zp-scene-5',
      order: 5,
      type: 'content',
      title: 'Perubahan Fisika vs Perubahan Kimia',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Nah, ini bagian paling seru di bab ini! Beda banget lho antara kertas digunting dan kertas dibakar. Yuk kenali ciri khas keduanya!',
      teacherPrompt:
        'Beri contoh cepat: "Nasi menjadi basi itu fisika atau kimia?" Minta siswa menjelaskan alasannya (ada bau/zat baru).',
      mainContent: {
        heading: 'Bedanya Perubahan Fisika & Kimia',
        bulletPoints: [
          'Perubahan Fisika: Tidak menghasilkan zat baru, sifat zat tetap sama, umumnya bisa kembali ke bentuk semula (contoh: es mencair, gula larut, kertas dipotong).',
          'Perubahan Kimia: Menghasilkan zat baru yang sifatnya berbeda dan sulit kembali ke wujud asal (contoh: kayu terbakar jadi abu, besi berkarat, fermentasi tape).',
        ],
        highlightFact: 'Ciri khas reaksi kimia: muncul warna baru, bau baru, gas/gelembung, endapan, atau perubahan suhu!',
      },
      visualIllustration: 'physical-vs-chemical',
    },
    {
      id: 'zp-scene-6',
      order: 6,
      type: 'activity',
      title: 'Lab Challenge: Sortir Fisika vs Kimia!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      dialogueText:
        'Saatnya uji insting ilmuwanmu! Kelompokkan 4 kejadian sehari-hari ini ke Perubahan Fisika atau Perubahan Kimia!',
      teacherPrompt:
        'Tanyakan ke kelas satu per satu tiap fenomena: "Apakah terbentuk zat baru? Jika ya, masuk Perubahan Kimia!"',
      mainContent: {
        heading: 'Klasifikasi Perubahan Materi',
        subheading: 'Ketuk atau seret tiap fenomena ke kategori yang tepat!',
      },
      visualIllustration: 'physical-vs-chemical',
      interaction: {
        type: 'drag-drop',
        prompt: 'Pasangkan 4 fenomena berikut ke Perubahan Fisika atau Perubahan Kimia:',
        zones: [
          { id: 'fisika', title: '🧊 Perubahan Fisika', hint: 'Tidak terbentuk zat baru' },
          { id: 'kimia', title: '🔥 Perubahan Kimia', hint: 'Terbentuk zat baru' },
        ],
        items: [
          { id: 'es-cair', label: 'Es Batu Mencair', emoji: '🧊', targetZoneId: 'fisika' },
          { id: 'kayu-bakar', label: 'Kayu Dibakar Jadi Abu', emoji: '🔥', targetZoneId: 'kimia' },
          { id: 'kertas-gunting', label: 'Kertas Digunting', emoji: '✂️', targetZoneId: 'fisika' },
          { id: 'besi-karat', label: 'Paku Besi Berkarat', emoji: '🔩', targetZoneId: 'kimia' },
        ],
        feedbackCorrect:
          'Keren! Es mencair & kertas digunting tetap zat yang sama (Fisika), sedangkan kayu terbakar & besi berkarat menghasilkan zat baru (Kimia).',
        feedbackIncorrect:
          'Cek lagi yuk! Tanyakan pada dirimu: "Apakah hasil akhirnya menjadi zat baru yang tidak bisa balik seperti semula?"',
        hint: 'Abu dan karat adalah zat baru (Kimia). Air lelehan es dan potongan kertas tetap zat asal (Fisika).',
      },
    },
    {
      id: 'zp-scene-7',
      order: 7,
      type: 'recap',
      title: 'Cheat-Sheet Sains Kelas 7',
      backgroundTheme: 'mint-forest',
      characterExpression: 'happy',
      dialogueText:
        'Nice work! Sebelum menutup sesi lab hari ini, simpan 3 poin kunci ini di memorimu ya!',
      teacherPrompt:
        'Minta 1–2 siswa menyimpulkan dengan kata-kata sendiri perbedaan perubahan fisika dan kimia.',
      mainContent: {
        heading: 'Ringkasan Zat & Perubahannya',
        bulletPoints: [
          'Zat padat, cair, dan gas dibedakan oleh kerapatan dan gerak partikelnya.',
          'Penyerapan atau pelepasan kalor menyebabkan perubahan wujud zat.',
          'Perubahan Fisika tidak menghasilkan zat baru; Perubahan Kimia menghasilkan zat baru.',
        ],
        highlightFact: 'Konsep ini adalah fondasi penting untuk belajar Kimia & Fisika di jenjang berikutnya!',
      },
      visualIllustration: 'phase-changes',
    },
    {
      id: 'zp-scene-8',
      order: 8,
      type: 'completion',
      title: 'Misi Lab Tuntas! Great Job!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Mantap banget! Kamu baru saja menuntaskan bab Zat, Wujud, dan Perubahannya dengan keren. Siap lanjut ke tantangan sains berikutnya?',
      teacherPrompt:
        'Apresiasi partisipasi kelas hari ini! Berikan tantangan ringan: minta siswa mencatat 2 perubahan kimia yang mereka temui di dapur rumah.',
      mainContent: {
        heading: 'Selamat! Eksplorasi IPA Kelas 7 Selesai!',
        subheading: 'Kompetensi Fase D yang sudah kamu kuasai:',
        bulletPoints: [
          'Memahami model partikel zat padat, cair, dan gas.',
          'Menganalisis pengaruh kalor pada perubahan wujud.',
          'Membedakan perubahan fisika dan perubahan kimia secara akurat.',
        ],
        highlightFact: 'Lencana "Young Scientist Fase D" berhasil kamu raih!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
