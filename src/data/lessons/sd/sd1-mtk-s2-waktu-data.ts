import type { Lesson } from '../../../types/lesson';

export const sd1MtkS2WaktuDataLesson: Lesson = {
  "id": "sd1-mtk-s2-waktu-data",
  "slug": "sd1-mtk-s2-waktu-data",
  "title": "Petualangan Jam, Hari, & Diagram Gambar",
  "subtitle": "Belajar membaca jam tepat, urutan 7 hari, dan membaca diagram buah seru!",
  "subject": "Matematika",
  "level": "SD",
  "grade": 1,
  "semester": 2,
  "phase": "Fase A",
  "topics": [
    "Membaca Jam",
    "7 Hari",
    "Diagram Gambar"
  ],
  "estimatedMinutes": 25,
  "coverTheme": "purple",
  "coverIllustration": "sd1-clock-chart",
  "summary": "Belajar membaca jam tepat, urutan 7 hari, dan membaca diagram buah seru!",
  "learningObjectives": [
    "Mengenal waktu pagi, siang, sore, malam, dan urutan 7 hari dalam seminggu.",
    "Membaca jam dinding analog pada waktu tepat (misal pukul 07.00).",
    "Membaca data sederhana menggunakan diagram gambar (piktogram)."
  ],
  "tags": [
    "Membaca Jam",
    "7 Hari",
    "Diagram Gambar"
  ],
  "isFeatured": false,
  "scenes": [
    {
      "id": "wd1-1",
      "order": 1,
      "type": "intro",
      "title": "Tik-Tok, Jam Berapa Sekarang? ⏰",
      "chapterTitle": "Babak 1: Waktu & 7 Hari",
      "backgroundTheme": "lavender-book",
      "characterExpression": "happy",
      "dialogueText": "Halo sahabat Bubu! Pernah penasaran cara membaca jam dinding dan menghitung data buah favorit teman sekelas? Yuk kita pelajari!",
      "teacherPrompt": "Tanyakan ke siswa: jam berapa mereka bangun tidur pagi ini?",
      "mainContent": {
        "heading": "Tik-Tok, Jam Berapa Sekarang? ⏰",
        "body": "Halo sahabat Bubu! Pernah penasaran cara membaca jam dinding dan menghitung data buah favorit teman sekelas? Yuk kita pelajari!",
        "subheading": "Matematika Kelas 1 SD • 18 Halaman Seru"
      },
      "visualIllustration": "sd1-clock-chart"
    },
    {
      "id": "wd1-2",
      "order": 2,
      "type": "story",
      "title": "Perjalanan Matahari Seharian",
      "chapterTitle": "Babak 1: Waktu & 7 Hari",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Pagi hari matahari terbit dan kita berangkat sekolah. Siang hari terasa terik. Sore hari kita bermain, lalu malam hari bulan bersinar dan kita tidur!",
      "mainContent": {
        "heading": "Perjalanan Matahari Seharian",
        "body": "Pagi hari matahari terbit dan kita berangkat sekolah. Siang hari terasa terik. Sore hari kita bermain, lalu malam hari bulan bersinar dan kita tidur!",
        "bulletPoints": [
          "🌅 Pagi · ☀️ Siang · 🌇 Sore · 🌙 Malam"
        ]
      },
      "visualIllustration": "morning-wakeup"
    },
    {
      "id": "wd1-3",
      "order": 3,
      "type": "content",
      "title": "7 Hari dalam Seminggu",
      "chapterTitle": "Babak 1: Waktu & 7 Hari",
      "keyTakeaway": "📅 1 Minggu = 7 Hari: Senin → Selasa → Rabu → Kamis → Jumat → Sabtu → Minggu.",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "celebrate",
      "dialogueText": "Dalam satu minggu ada 7 hari yang berputar terus: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, dan Minggu!",
      "mainContent": {
        "heading": "7 Hari dalam Seminggu",
        "body": "Dalam satu minggu ada 7 hari yang berputar terus: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, dan Minggu!"
      },
      "visualIllustration": "sd1-clock-chart"
    },
    {
      "id": "wd1-4",
      "order": 4,
      "type": "question",
      "title": "Hari Setelah Rabu?",
      "chapterTitle": "Babak 1: Waktu & 7 Hari",
      "backgroundTheme": "lavender-book",
      "characterExpression": "thinking",
      "dialogueText": "Kalau hari ini hari Rabu, besok hari apa ya?",
      "mainContent": {
        "heading": "Hari Setelah Rabu?",
        "body": "Kalau hari ini hari Rabu, besok hari apa ya?"
      },
      "visualIllustration": "sd1-clock-chart",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Jika hari ini Rabu, maka besok adalah hari...",
        "options": [
          {
            "id": "a",
            "label": "Selasa",
            "emoji": "📅"
          },
          {
            "id": "b",
            "label": "Kamis",
            "emoji": "⭐"
          },
          {
            "id": "c",
            "label": "Sabtu",
            "emoji": "🎉"
          }
        ],
        "correctOptionId": "b",
        "feedbackCorrect": "Benar! Senin, Selasa, Rabu, lalu Kamis!",
        "feedbackIncorrect": "Yuk urutkan lagi: Senin, Selasa, Rabu, lalu...",
        "hint": "Ingat lagu nama-nama hari!"
      }
    },
    {
      "id": "wd1-5",
      "order": 5,
      "type": "deep-dive",
      "title": "Dua Jarum Penting pada Jam!",
      "chapterTitle": "Babak 2: Membaca Jam Dinding",
      "keyTakeaway": "⏰ Jam Tepat: Jarum PANJANG di angka 12, Jarum PENDEK menunjuk angka jamnya (misal di 7 = pukul 07.00)!",
      "backgroundTheme": "lavender-book",
      "characterExpression": "celebrate",
      "dialogueText": "Lihat jam dinding di sebelah kiri! Ada dua jarum utama: Jarum PENDEK menunjuk JAM, dan Jarum PANJANG menunjuk MENIT.",
      "mainContent": {
        "heading": "Dua Jarum Penting pada Jam!",
        "body": "Lihat jam dinding di sebelah kiri! Ada dua jarum utama: Jarum PENDEK menunjuk JAM, dan Jarum PANJANG menunjuk MENIT."
      },
      "visualIllustration": "sd1-clock-chart"
    },
    {
      "id": "wd1-6",
      "order": 6,
      "type": "content",
      "title": "Contoh Membaca Jam Tepat",
      "chapterTitle": "Babak 2: Membaca Jam Dinding",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Kalau jarum pendek di angka 3 dan jarum panjang di angka 12, berarti pukul 3 tepat (03.00). Mudah sekali kan?",
      "mainContent": {
        "heading": "Contoh Membaca Jam Tepat",
        "body": "Kalau jarum pendek di angka 3 dan jarum panjang di angka 12, berarti pukul 3 tepat (03.00). Mudah sekali kan?",
        "bulletPoints": [
          "🕖 Jarum pendek di 7, panjang di 12 → Pukul 07.00",
          "🕘 Jarum pendek di 9, panjang di 12 → Pukul 09.00"
        ]
      },
      "visualIllustration": "sd1-clock-chart"
    },
    {
      "id": "wd1-7",
      "order": 7,
      "type": "question",
      "title": "Baca Jam Tidur Bubu!",
      "chapterTitle": "Babak 2: Membaca Jam Dinding",
      "backgroundTheme": "space-midnight",
      "characterExpression": "thinking",
      "dialogueText": "Malam hari Bubu tidur saat jarum pendek menunjuk angka 9 dan jarum panjang di angka 12. Pukul berapakah itu?",
      "mainContent": {
        "heading": "Baca Jam Tidur Bubu!",
        "body": "Malam hari Bubu tidur saat jarum pendek menunjuk angka 9 dan jarum panjang di angka 12. Pukul berapakah itu?"
      },
      "visualIllustration": "night-sleep",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Jarum pendek di 9 dan jarum panjang di 12 menunjukkan pukul...",
        "options": [
          {
            "id": "a",
            "label": "Pukul 09.00",
            "emoji": "🕘"
          },
          {
            "id": "b",
            "label": "Pukul 12.00",
            "emoji": "🕛"
          },
          {
            "id": "c",
            "label": "Pukul 06.00",
            "emoji": "🕕"
          }
        ],
        "correctOptionId": "a",
        "feedbackCorrect": "Tepat! Jarum pendek menunjuk jamnya, yaitu pukul 09.00 malam!",
        "feedbackIncorrect": "Ingat ya, jarum PENDEK yang menunjuk angka jam!",
        "hint": "Lihat angka yang ditunjuk jarum pendek."
      }
    },
    {
      "id": "wd1-8",
      "order": 8,
      "type": "question",
      "title": "Benar atau Salah?",
      "chapterTitle": "Babak 2: Membaca Jam Dinding",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Bubu mencuci tangan cuma sebentar, sedangkan tidur malam itu lama. Cek pernyataan berikut ya!",
      "mainContent": {
        "heading": "Benar atau Salah?",
        "body": "Bubu mencuci tangan cuma sebentar, sedangkan tidur malam itu lama. Cek pernyataan berikut ya!"
      },
      "visualIllustration": "sd1-clock-chart",
      "interaction": {
        "type": "true-false",
        "statement": "Waktu untuk tidur malam lebih LAMA daripada waktu untuk mencuci tangan.",
        "correctAnswer": true,
        "feedbackCorrect": "Benar banget! Tidur malam butuh berjam-jam, cuci tangan cuma sebentar.",
        "feedbackIncorrect": "Coba bandingkan lagi ya, tidur malam jauh lebih lama dari cuci tangan!",
        "hint": "Mana kegiatan yang memakan waktu berjam-jam?"
      }
    },
    {
      "id": "wd1-9",
      "order": 9,
      "type": "activity",
      "title": "Lengkapi Aturan Jam!",
      "chapterTitle": "Babak 2: Membaca Jam Dinding",
      "backgroundTheme": "lavender-book",
      "characterExpression": "happy",
      "dialogueText": "Yuk lengkapi kalimat penting tentang jarum jam berikut ini!",
      "mainContent": {
        "heading": "Lengkapi Aturan Jam!",
        "body": "Yuk lengkapi kalimat penting tentang jarum jam berikut ini!"
      },
      "visualIllustration": "sd1-clock-chart",
      "interaction": {
        "type": "fill-blank",
        "sentenceBefore": "Pada jam dinding, jarum yang menunjuk angka jam adalah jarum",
        "sentenceAfter": ".",
        "acceptedAnswers": [
          "pendek"
        ],
        "wordBank": [
          "pendek",
          "panjang",
          "detik"
        ],
        "placeholder": "Pilih kata...",
        "feedbackCorrect": "Sip! Jarum pendek menunjuk jam, jarum panjang menunjuk menit.",
        "feedbackIncorrect": "Ingat ya: jarum PENDEK = jam!"
      }
    },
    {
      "id": "wd1-10",
      "order": 10,
      "type": "story",
      "title": "Survei Buah Favorit Kelas 1!",
      "chapterTitle": "Babak 3: Diagram Gambar",
      "backgroundTheme": "mint-forest",
      "characterExpression": "celebrate",
      "dialogueText": "Bubu bertanya buah kesukaan teman-teman kelas 1. Supaya mudah dibaca, Bubu menggambar buahnya berbaris rapi!",
      "mainContent": {
        "heading": "Survei Buah Favorit Kelas 1!",
        "body": "Bubu bertanya buah kesukaan teman-teman kelas 1. Supaya mudah dibaca, Bubu menggambar buahnya berbaris rapi!",
        "bulletPoints": [
          "🍎 Apel disukai 4 anak.",
          "🍌 Pisang disukai 3 anak.",
          "🍇 Anggur disukai 2 anak."
        ]
      },
      "visualIllustration": "sd1-clock-chart"
    },
    {
      "id": "wd1-11",
      "order": 11,
      "type": "content",
      "title": "Apa Itu Diagram Gambar?",
      "chapterTitle": "Babak 3: Diagram Gambar",
      "keyTakeaway": "📊 Diagram Gambar: 1 gambar mewakili 1 benda/anak. Baris terpanjang = paling banyak disukai!",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Diagram gambar memakai gambar kecil untuk mewakili jumlah benda atau orang. Makin banyak gambarnya, makin banyak jumlahnya!",
      "mainContent": {
        "heading": "Apa Itu Diagram Gambar?",
        "body": "Diagram gambar memakai gambar kecil untuk mewakili jumlah benda atau orang. Makin banyak gambarnya, makin banyak jumlahnya!"
      },
      "visualIllustration": "sd1-clock-chart"
    },
    {
      "id": "wd1-12",
      "order": 12,
      "type": "question",
      "title": "Buah Paling Disukai?",
      "chapterTitle": "Babak 3: Diagram Gambar",
      "backgroundTheme": "mint-forest",
      "characterExpression": "thinking",
      "dialogueText": "Lihat diagram buah favorit di gambar: Apel (4), Pisang (3), Anggur (2). Buah apa yang PALING BANYAK disukai?",
      "mainContent": {
        "heading": "Buah Paling Disukai?",
        "body": "Lihat diagram buah favorit di gambar: Apel (4), Pisang (3), Anggur (2). Buah apa yang PALING BANYAK disukai?"
      },
      "visualIllustration": "sd1-clock-chart",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Buah manakah yang paling banyak disukai teman-teman?",
        "options": [
          {
            "id": "a",
            "label": "Apel (4 anak)",
            "emoji": "🍎"
          },
          {
            "id": "b",
            "label": "Pisang (3 anak)",
            "emoji": "🍌"
          },
          {
            "id": "c",
            "label": "Anggur (2 anak)",
            "emoji": "🍇"
          }
        ],
        "correctOptionId": "a",
        "feedbackCorrect": "Cerdas! Apel paling banyak dengan 4 gambar apel.",
        "feedbackIncorrect": "Hitung baris buah yang jumlah gambarnya paling banyak ya!",
        "hint": "4 lebih besar dari 3 dan 2."
      }
    },
    {
      "id": "wd1-13",
      "order": 13,
      "type": "case-study",
      "title": "Menghitung Total & Selisih",
      "chapterTitle": "Babak 3: Diagram Gambar",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "celebrate",
      "dialogueText": "Berapa anak yang suka Apel dan Anggur? Tinggal jumlahkan: 4 + 2 = 6 anak! Sedangkan selisih Apel dan Anggur adalah 4 − 2 = 2 anak.",
      "mainContent": {
        "heading": "Menghitung Total & Selisih",
        "body": "Berapa anak yang suka Apel dan Anggur? Tinggal jumlahkan: 4 + 2 = 6 anak! Sedangkan selisih Apel dan Anggur adalah 4 − 2 = 2 anak."
      },
      "visualIllustration": "sd1-clock-chart"
    },
    {
      "id": "wd1-14",
      "order": 14,
      "type": "activity",
      "title": "Kelompokkan Waktu Kegiatan!",
      "chapterTitle": "Babak 3: Diagram Gambar",
      "backgroundTheme": "lavender-book",
      "characterExpression": "happy",
      "dialogueText": "Sebelum ke babak akhir, yuk kelompokkan kegiatan mana yang dilakukan SIANG/PAGI dan mana yang MALAM!",
      "mainContent": {
        "heading": "Kelompokkan Waktu Kegiatan!",
        "body": "Sebelum ke babak akhir, yuk kelompokkan kegiatan mana yang dilakukan SIANG/PAGI dan mana yang MALAM!"
      },
      "visualIllustration": "sd1-clock-chart",
      "interaction": {
        "type": "drag-drop",
        "prompt": "Pindahkan kegiatan ke waktu yang tepat!",
        "zones": [
          {
            "id": "pagi",
            "title": "☀️ Pagi / Siang"
          },
          {
            "id": "malam",
            "title": "🌙 Malam Hari"
          }
        ],
        "items": [
          {
            "id": "upacara",
            "label": "Berangkat Sekolah",
            "emoji": "🏫",
            "targetZoneId": "pagi"
          },
          {
            "id": "tidur",
            "label": "Tidur Malam",
            "emoji": "🛌",
            "targetZoneId": "malam"
          },
          {
            "id": "sarapan",
            "label": "Sarapan Pagi",
            "emoji": "🍳",
            "targetZoneId": "pagi"
          },
          {
            "id": "bintang",
            "label": "Melihat Bintang",
            "emoji": "⭐",
            "targetZoneId": "malam"
          }
        ],
        "feedbackCorrect": "Hebat! Semua kegiatan cocok dengan waktunya!",
        "feedbackIncorrect": "Cek lagi ya, mana kegiatan saat matahari bersinar dan mana saat malam!"
      }
    },
    {
      "id": "wd1-15",
      "order": 15,
      "type": "content",
      "title": "Siap untuk Soal Bonus?",
      "chapterTitle": "Babak 4: Misi Penjaga Waktu",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Keren banget! Kamu sudah bisa baca jam, hafal 7 hari, dan baca diagram gambar. Ayo selesaikan tantangan bonus!",
      "mainContent": {
        "heading": "Siap untuk Soal Bonus?",
        "body": "Keren banget! Kamu sudah bisa baca jam, hafal 7 hari, dan baca diagram gambar. Ayo selesaikan tantangan bonus!"
      },
      "visualIllustration": "sd1-clock-chart"
    },
    {
      "id": "wd1-16",
      "order": 16,
      "type": "question",
      "title": "⭐ Tantangan Bonus (+15 XP)!",
      "chapterTitle": "Babak 4: Misi Penjaga Waktu",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Dalam diagram buah tadi: Apel = 4, Pisang = 3, Anggur = 2. Berapa JUMLAH SEMUA anak yang ikut survei?",
      "mainContent": {
        "heading": "⭐ Tantangan Bonus (+15 XP)!",
        "body": "Dalam diagram buah tadi: Apel = 4, Pisang = 3, Anggur = 2. Berapa JUMLAH SEMUA anak yang ikut survei?"
      },
      "visualIllustration": "sd1-clock-chart",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Jumlah semua anak (4 + 3 + 2) adalah...",
        "options": [
          {
            "id": "a",
            "label": "7 anak",
            "emoji": "👧"
          },
          {
            "id": "b",
            "label": "9 anak",
            "emoji": "🌟"
          },
          {
            "id": "c",
            "label": "10 anak",
            "emoji": "🎈"
          }
        ],
        "correctOptionId": "b",
        "feedbackCorrect": "LUAR BIASA! 4 + 3 = 7, lalu 7 + 2 = 9 anak!",
        "feedbackIncorrect": "Yuk jumlahkan pelan-pelan: 4 + 3 = 7, lalu ditambah 2 lagi!",
        "hint": "4 + 3 + 2 = ...",
        "isBonus": true
      }
    },
    {
      "id": "wd1-17",
      "order": 17,
      "type": "recap",
      "title": "Rangkuman Waktu & Diagram",
      "chapterTitle": "Babak 4: Misi Penjaga Waktu",
      "backgroundTheme": "mint-forest",
      "characterExpression": "happy",
      "dialogueText": "Hebat sekali hari ini! Ini ringkasan yang sudah kamu kuasai:",
      "mainContent": {
        "heading": "Rangkuman Waktu & Diagram",
        "body": "Hebat sekali hari ini! Ini ringkasan yang sudah kamu kuasai:",
        "bulletPoints": [
          "📅 Seminggu ada 7 hari: Senin sampai Minggu.",
          "⏰ Jam tepat: jarum pendek ke jam, jarum panjang ke 12.",
          "📊 Diagram gambar memudahkan kita melihat data terbanyak dan tersedikit."
        ]
      },
      "visualIllustration": "sd1-clock-chart"
    },
    {
      "id": "wd1-18",
      "order": 18,
      "type": "completion",
      "title": "Yeay! Penjaga Waktu & Data! 🏆",
      "chapterTitle": "Babak 4: Misi Penjaga Waktu",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Selamat! Kamu sudah jago membaca jam dan diagram gambar!",
      "mainContent": {
        "heading": "Yeay! Penjaga Waktu & Data! 🏆",
        "body": "Selamat! Kamu sudah jago membaca jam dan diagram gambar!"
      },
      "visualIllustration": "trophy-celebration"
    }
  ]
};
