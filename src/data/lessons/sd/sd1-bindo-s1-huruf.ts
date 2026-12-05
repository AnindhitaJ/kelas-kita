import type { Lesson } from '../../../types/lesson';

export const sd1BindoS1HurufLesson: Lesson = {
  "id": "sd1-bindo-s1-huruf",
  "slug": "sd1-bindo-s1-huruf",
  "title": "Taman Huruf, Suku Kata & Sapaan Sopan",
  "subtitle": "Kenali huruf vokal-konsonan, gabungkan suku kata ba-bi-bu-be-bo, dan kata ajaib!",
  "subject": "Bahasa Indonesia",
  "level": "SD",
  "grade": 1,
  "semester": 1,
  "phase": "Fase A",
  "topics": [
    "Huruf Vokal",
    "Suku Kata",
    "4 Kata Ajaib"
  ],
  "estimatedMinutes": 25,
  "coverTheme": "coral",
  "coverIllustration": "sd1-syllables",
  "summary": "Kenali huruf vokal-konsonan, gabungkan suku kata ba-bi-bu-be-bo, dan kata ajaib!",
  "learningObjectives": [
    "Membedakan huruf vokal (a, i, u, e, o) dan huruf konsonan.",
    "Merangkai suku kata sederhana (ba-bi-bu-be-bo, ka-ki-ku-ke-ko) menjadi kata bermakna.",
    "Menggunakan 4 kata ajaib kesopanan: Tolong, Terima Kasih, Maaf, dan Permisi."
  ],
  "tags": [
    "Huruf Vokal",
    "Suku Kata",
    "4 Kata Ajaib"
  ],
  "isFeatured": false,
  "scenes": [
    {
      "id": "bh1-1",
      "order": 1,
      "type": "intro",
      "title": "Selamat Datang di Taman Huruf! 🔤",
      "chapterTitle": "Babak 1: Taman Huruf",
      "backgroundTheme": "coral-sunset",
      "characterExpression": "happy",
      "dialogueText": "Halo anak hebat! Hari ini Bubu mau mengajakmu bermain di Taman Huruf. Siap merangkai kata sambil belajar sapaan sopan?",
      "teacherPrompt": "Ajak siswa menyanyikan lagu A-B-C bersama sebelum masuk ke huruf vokal.",
      "mainContent": {
        "heading": "Selamat Datang di Taman Huruf! 🔤",
        "body": "Halo anak hebat! Hari ini Bubu mau mengajakmu bermain di Taman Huruf. Siap merangkai kata sambil belajar sapaan sopan?",
        "subheading": "Bahasa Indonesia Kelas 1 SD • 18 Halaman Seru"
      },
      "visualIllustration": "sd1-syllables"
    },
    {
      "id": "bh1-2",
      "order": 2,
      "type": "content",
      "title": "5 Sahabat Huruf Vokal!",
      "chapterTitle": "Babak 1: Taman Huruf",
      "keyTakeaway": "🎵 5 Huruf Vokal: A · I · U · E · O (Selain itu disebut huruf konsonan, seperti B, C, D, K, M, S).",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "celebrate",
      "dialogueText": "Dari 26 huruf abjad A sampai Z, ada 5 huruf yang disebut HURUF VOKAL atau huruf hidup: A, I, U, E, O!",
      "mainContent": {
        "heading": "5 Sahabat Huruf Vokal!",
        "body": "Dari 26 huruf abjad A sampai Z, ada 5 huruf yang disebut HURUF VOKAL atau huruf hidup: A, I, U, E, O!"
      },
      "visualIllustration": "sd1-syllables"
    },
    {
      "id": "bh1-3",
      "order": 3,
      "type": "story",
      "title": "Huruf Besar & Huruf Kecil",
      "chapterTitle": "Babak 1: Taman Huruf",
      "backgroundTheme": "lavender-book",
      "characterExpression": "happy",
      "dialogueText": "Setiap huruf punya kakak dan adik! Huruf besar (A, B, C) dipakai di awal kalimat dan nama orang, sedangkan huruf kecil (a, b, c) dipakai di tengah kata.",
      "mainContent": {
        "heading": "Huruf Besar & Huruf Kecil",
        "body": "Setiap huruf punya kakak dan adik! Huruf besar (A, B, C) dipakai di awal kalimat dan nama orang, sedangkan huruf kecil (a, b, c) dipakai di tengah kata.",
        "bulletPoints": [
          "✨ Nama orang pakai huruf besar: Bubu, Rina, Dito.",
          "✨ Awal kalimat pakai huruf besar: Ini bola merah."
        ]
      },
      "visualIllustration": "punctuation-badges"
    },
    {
      "id": "bh1-4",
      "order": 4,
      "type": "question",
      "title": "Temukan Huruf Vokal!",
      "chapterTitle": "Babak 1: Taman Huruf",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Di antara pilihan huruf berikut, manakah yang termasuk HURUF VOKAL?",
      "mainContent": {
        "heading": "Temukan Huruf Vokal!",
        "body": "Di antara pilihan huruf berikut, manakah yang termasuk HURUF VOKAL?"
      },
      "visualIllustration": "sd1-syllables",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Manakah yang termasuk huruf vokal?",
        "options": [
          {
            "id": "a",
            "label": "Huruf B",
            "emoji": "🅱️"
          },
          {
            "id": "b",
            "label": "Huruf A",
            "emoji": "🅰️"
          },
          {
            "id": "c",
            "label": "Huruf M",
            "emoji": "Ⓜ️"
          }
        ],
        "correctOptionId": "b",
        "feedbackCorrect": "Benar! A adalah salah satu dari 5 huruf vokal (a, i, u, e, o)!",
        "feedbackIncorrect": "Ingat 5 huruf vokal ya: A, I, U, E, O!",
        "hint": "Ucapkan a - i - u - e - o!"
      }
    },
    {
      "id": "bh1-5",
      "order": 5,
      "type": "deep-dive",
      "title": "Keluarga Suku Kata ba-bi-bu-be-bo!",
      "chapterTitle": "Babak 2: Suku Kata Ajaib",
      "keyTakeaway": "🗣️ Gabung Suku Kata: bo + la = BOLA · bu + ku = BUKU · ba + ju = BAJU!",
      "backgroundTheme": "coral-sunset",
      "characterExpression": "celebrate",
      "dialogueText": "Kalau huruf konsonan B bergandengan dengan vokal a-i-u-e-o, muncullah bunyi: ba, bi, bu, be, bo! Yuk ucapkan bersama!",
      "mainContent": {
        "heading": "Keluarga Suku Kata ba-bi-bu-be-bo!",
        "body": "Kalau huruf konsonan B bergandengan dengan vokal a-i-u-e-o, muncullah bunyi: ba, bi, bu, be, bo! Yuk ucapkan bersama!"
      },
      "visualIllustration": "sd1-syllables"
    },
    {
      "id": "bh1-6",
      "order": 6,
      "type": "content",
      "title": "Tepuk Suku Kata!",
      "chapterTitle": "Babak 2: Suku Kata Ajaib",
      "backgroundTheme": "mint-forest",
      "characterExpression": "happy",
      "dialogueText": "Kita bisa menghitung suku kata dengan bertepuk tangan! Contoh: BO-LA (2 tepukan), MA-TA-HA-RI (4 tepukan).",
      "mainContent": {
        "heading": "Tepuk Suku Kata!",
        "body": "Kita bisa menghitung suku kata dengan bertepuk tangan! Contoh: BO-LA (2 tepukan), MA-TA-HA-RI (4 tepukan).",
        "bulletPoints": [
          "👏 bu - ku → 2 suku kata",
          "👏 se - pa - tu → 3 suku kata"
        ]
      },
      "visualIllustration": "sd1-syllables"
    },
    {
      "id": "bh1-7",
      "order": 7,
      "type": "activity",
      "title": "Rangkai Nama Benda!",
      "chapterTitle": "Babak 2: Suku Kata Ajaib",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Bubu mau membaca cerita dari sebuah benda berisi halaman kertas. Suku kata apa yang melengkapi kata ini?",
      "mainContent": {
        "heading": "Rangkai Nama Benda!",
        "body": "Bubu mau membaca cerita dari sebuah benda berisi halaman kertas. Suku kata apa yang melengkapi kata ini?"
      },
      "visualIllustration": "sd1-syllables",
      "interaction": {
        "type": "fill-blank",
        "sentenceBefore": "bu +",
        "sentenceAfter": "= BUKU 📖",
        "acceptedAnswers": [
          "ku"
        ],
        "wordBank": [
          "ku",
          "la",
          "ju"
        ],
        "placeholder": "Pilih kata...",
        "feedbackCorrect": "Hebat! bu + ku = BUKU!",
        "feedbackIncorrect": "Coba eja pelan-pelan ya: bu + ku = buku!"
      }
    },
    {
      "id": "bh1-8",
      "order": 8,
      "type": "question",
      "title": "Berapa Suku Kata \"BOLA\"?",
      "chapterTitle": "Babak 2: Suku Kata Ajaib",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "thinking",
      "dialogueText": "Yuk tepuk tangan sambil mengucap kata BO-LA! Apakah kata BOLA terdiri dari 2 suku kata?",
      "mainContent": {
        "heading": "Berapa Suku Kata \"BOLA\"?",
        "body": "Yuk tepuk tangan sambil mengucap kata BO-LA! Apakah kata BOLA terdiri dari 2 suku kata?"
      },
      "visualIllustration": "sd1-syllables",
      "interaction": {
        "type": "true-false",
        "statement": "Kata \"BO-LA\" terdiri dari 2 suku kata.",
        "correctAnswer": true,
        "feedbackCorrect": "Tepat! BO (1) — LA (2). Jadi ada 2 suku kata!",
        "feedbackIncorrect": "Coba tepuk lagi ya: BO (tepuk 1) - LA (tepuk 2)!",
        "hint": "Hitung jumlah tepukan saat menyebut BO-LA."
      }
    },
    {
      "id": "bh1-9",
      "order": 9,
      "type": "activity",
      "title": "Kelompokkan Awalan B dan K!",
      "chapterTitle": "Babak 2: Suku Kata Ajaib",
      "backgroundTheme": "lavender-book",
      "characterExpression": "celebrate",
      "dialogueText": "Ayo masukkan kata yang berawalan huruf B ke kotak kiri, dan berawalan huruf K ke kotak kanan!",
      "mainContent": {
        "heading": "Kelompokkan Awalan B dan K!",
        "body": "Ayo masukkan kata yang berawalan huruf B ke kotak kiri, dan berawalan huruf K ke kotak kanan!"
      },
      "visualIllustration": "sd1-syllables",
      "interaction": {
        "type": "drag-drop",
        "prompt": "Kelompokkan kata sesuai huruf awalnya!",
        "zones": [
          {
            "id": "huruf-b",
            "title": "🅱️ Awalan B"
          },
          {
            "id": "huruf-k",
            "title": "🔑 Awalan K"
          }
        ],
        "items": [
          {
            "id": "bola",
            "label": "Bola",
            "emoji": "⚽",
            "targetZoneId": "huruf-b"
          },
          {
            "id": "kucing",
            "label": "Kucing",
            "emoji": "🐱",
            "targetZoneId": "huruf-k"
          },
          {
            "id": "baju",
            "label": "Baju",
            "emoji": "👕",
            "targetZoneId": "huruf-b"
          },
          {
            "id": "kue",
            "label": "Kue",
            "emoji": "🍰",
            "targetZoneId": "huruf-k"
          }
        ],
        "feedbackCorrect": "Keren banget! Semua kata sudah masuk kotak huruf awal yang benar!",
        "feedbackIncorrect": "Perhatikan huruf paling depan dari setiap kata ya!"
      }
    },
    {
      "id": "bh1-10",
      "order": 10,
      "type": "story",
      "title": "Perkenalan di Hari Pertama Sekolah",
      "chapterTitle": "Babak 3: 4 Kata Ajaib",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Saat bertemu teman baru, kita menyapa dengan ramah: \"Halo, selamat pagi! Namaku Bubu. Siapa namamu?\"",
      "teacherPrompt": "Ajak 2 siswa praktik berkenalan sopan di depan kelas.",
      "mainContent": {
        "heading": "Perkenalan di Hari Pertama Sekolah",
        "body": "Saat bertemu teman baru, kita menyapa dengan ramah: \"Halo, selamat pagi! Namaku Bubu. Siapa namamu?\""
      },
      "visualIllustration": "go-to-school"
    },
    {
      "id": "bh1-11",
      "order": 11,
      "type": "content",
      "title": "4 Kata Ajaib Kesopanan!",
      "chapterTitle": "Babak 3: 4 Kata Ajaib",
      "keyTakeaway": "✨ 4 Kata Ajaib: TOLONG (minta bantuan) · TERIMA KASIH (diberi sesuatu) · MAAF (berbuat salah) · PERMISI (lewat/bertanya).",
      "backgroundTheme": "mint-forest",
      "characterExpression": "celebrate",
      "dialogueText": "Anak hebat selalu memakai 4 Kata Ajaib setiap hari supaya semua orang merasa senang dan dihargai!",
      "mainContent": {
        "heading": "4 Kata Ajaib Kesopanan!",
        "body": "Anak hebat selalu memakai 4 Kata Ajaib setiap hari supaya semua orang merasa senang dan dihargai!"
      },
      "visualIllustration": "story-book"
    },
    {
      "id": "bh1-12",
      "order": 12,
      "type": "question",
      "title": "Kata Ajaib Apa yang Tepat?",
      "chapterTitle": "Babak 3: 4 Kata Ajaib",
      "backgroundTheme": "coral-sunset",
      "characterExpression": "thinking",
      "dialogueText": "Dito tidak sengaja menyenggol kotak pensil Rina hingga jatuh. Kata ajaib apa yang harus diucapkan Dito?",
      "mainContent": {
        "heading": "Kata Ajaib Apa yang Tepat?",
        "body": "Dito tidak sengaja menyenggol kotak pensil Rina hingga jatuh. Kata ajaib apa yang harus diucapkan Dito?"
      },
      "visualIllustration": "story-book",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Jika tidak sengaja menjatuhkan barang teman, kita mengucapkan...",
        "options": [
          {
            "id": "a",
            "label": "Maaf ya, aku tidak sengaja",
            "emoji": "🙏"
          },
          {
            "id": "b",
            "label": "Terima kasih banyak",
            "emoji": "🎁"
          },
          {
            "id": "c",
            "label": "Selamat pagi",
            "emoji": "☀️"
          }
        ],
        "correctOptionId": "a",
        "feedbackCorrect": "Benar! Mengucapkan maaf dan membantu merapikan adalah sikap anak hebat!",
        "feedbackIncorrect": "Kalau kita berbuat salah atau tidak sengaja, kata ajaibnya adalah Maaf ya!",
        "hint": "Kata ajaib saat melakukan kesalahan."
      }
    },
    {
      "id": "bh1-13",
      "order": 13,
      "type": "case-study",
      "title": "Saat Meminta Bantuan Ibu",
      "chapterTitle": "Babak 3: 4 Kata Ajaib",
      "backgroundTheme": "lavender-book",
      "characterExpression": "happy",
      "dialogueText": "Kalau ingin minta diambilkan minum, jangan bilang \"Ambilin minum!\" tapi katakan: \"Ibu, TOLONG ambilkan minum ya.\" Lalu ucapkan \"TERIMA KASIH, Ibu!\"",
      "mainContent": {
        "heading": "Saat Meminta Bantuan Ibu",
        "body": "Kalau ingin minta diambilkan minum, jangan bilang \"Ambilin minum!\" tapi katakan: \"Ibu, TOLONG ambilkan minum ya.\" Lalu ucapkan \"TERIMA KASIH, Ibu!\""
      },
      "visualIllustration": "story-book"
    },
    {
      "id": "bh1-14",
      "order": 14,
      "type": "activity",
      "title": "Lengkapi Kalimat Sopan!",
      "chapterTitle": "Babak 3: 4 Kata Ajaib",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "happy",
      "dialogueText": "Temanmu baru saja meminjamkan pensil warna kepadamu. Ayo lengkapi ucapanmu!",
      "mainContent": {
        "heading": "Lengkapi Kalimat Sopan!",
        "body": "Temanmu baru saja meminjamkan pensil warna kepadamu. Ayo lengkapi ucapanmu!"
      },
      "visualIllustration": "story-book",
      "interaction": {
        "type": "fill-blank",
        "sentenceBefore": "Wah, pensilnya bagus sekali!",
        "sentenceAfter": "sudah meminjamkanku ya.",
        "acceptedAnswers": [
          "Terima kasih"
        ],
        "wordBank": [
          "Terima kasih",
          "Maaf",
          "Permisi"
        ],
        "placeholder": "Pilih kata...",
        "feedbackCorrect": "Bagus sekali! Saat dibantu atau diberi sesuatu, kita ucapkan Terima kasih!",
        "feedbackIncorrect": "Saat teman berbuat baik atau meminjamkan barang, kita bilang Terima kasih ya!"
      }
    },
    {
      "id": "bh1-15",
      "order": 15,
      "type": "content",
      "title": "Siap Menuju Soal Bonus?",
      "chapterTitle": "Babak 4: Misi Penjaga Kata",
      "backgroundTheme": "mint-forest",
      "characterExpression": "celebrate",
      "dialogueText": "Kamu sudah kenal huruf vokal, suku kata, dan 4 kata ajaib. Ayo buktikan di tantangan bonus terakhir!",
      "mainContent": {
        "heading": "Siap Menuju Soal Bonus?",
        "body": "Kamu sudah kenal huruf vokal, suku kata, dan 4 kata ajaib. Ayo buktikan di tantangan bonus terakhir!"
      },
      "visualIllustration": "sd1-syllables"
    },
    {
      "id": "bh1-16",
      "order": 16,
      "type": "question",
      "title": "⭐ Tantangan Bonus (+15 XP)!",
      "chapterTitle": "Babak 4: Misi Penjaga Kata",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Manakah kata yang tersusun dari suku kata \"ba\" + \"ju\"?",
      "mainContent": {
        "heading": "⭐ Tantangan Bonus (+15 XP)!",
        "body": "Manakah kata yang tersusun dari suku kata \"ba\" + \"ju\"?"
      },
      "visualIllustration": "sd1-syllables",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Gabungan suku kata \"ba\" + \"ju\" dibaca...",
        "options": [
          {
            "id": "a",
            "label": "BUKU",
            "emoji": "📖"
          },
          {
            "id": "b",
            "label": "BAJU",
            "emoji": "👕"
          },
          {
            "id": "c",
            "label": "BOLA",
            "emoji": "⚽"
          }
        ],
        "correctOptionId": "b",
        "feedbackCorrect": "LUAR BIASA! ba + ju = BAJU!",
        "feedbackIncorrect": "Eja pelan-pelan ya: ba - ju!",
        "hint": "Pakaian yang kita pakai sehari-hari.",
        "isBonus": true
      }
    },
    {
      "id": "bh1-17",
      "order": 17,
      "type": "recap",
      "title": "Rangkuman Taman Huruf",
      "chapterTitle": "Babak 4: Misi Penjaga Kata",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Ini dia 3 hal keren yang sudah kamu pelajari hari ini:",
      "mainContent": {
        "heading": "Rangkuman Taman Huruf",
        "body": "Ini dia 3 hal keren yang sudah kamu pelajari hari ini:",
        "bulletPoints": [
          "🎵 5 Huruf Vokal adalah A, I, U, E, O.",
          "🗣️ Suku kata bisa digabung jadi kata bermakna (bo-la, bu-ku, ba-ju).",
          "✨ Biasakan 4 Kata Ajaib: Tolong, Terima Kasih, Maaf, dan Permisi."
        ]
      },
      "visualIllustration": "sd1-syllables"
    },
    {
      "id": "bh1-18",
      "order": 18,
      "type": "completion",
      "title": "Juara Taman Huruf! 🏆",
      "chapterTitle": "Babak 4: Misi Penjaga Kata",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Yeay! Kamu resmi jadi Sahabat Huruf & Anak Sopan Kelas 1 SD!",
      "mainContent": {
        "heading": "Juara Taman Huruf! 🏆",
        "body": "Yeay! Kamu resmi jadi Sahabat Huruf & Anak Sopan Kelas 1 SD!"
      },
      "visualIllustration": "trophy-celebration"
    }
  ]
};
