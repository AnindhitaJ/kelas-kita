import type { Lesson } from '../../../types/lesson';

export const sd1MtkS1PengukuranLesson: Lesson = {
  "id": "sd1-mtk-s1-pengukuran",
  "slug": "sd1-mtk-s1-pengukuran",
  "title": "Detektif Ukuran: Panjang, Pendek, Berat & Ringan",
  "subtitle": "Bandingkan panjang pensil, tinggi benda, dan berat buah bersama Bubu!",
  "subject": "Matematika",
  "level": "SD",
  "grade": 1,
  "semester": 1,
  "phase": "Fase A",
  "topics": [
    "Panjang & Pendek",
    "Jengkal",
    "Berat & Ringan"
  ],
  "estimatedMinutes": 25,
  "coverTheme": "cyan",
  "coverIllustration": "sd1-measure",
  "summary": "Bandingkan panjang pensil, tinggi benda, dan berat buah bersama Bubu!",
  "learningObjectives": [
    "Membandingkan benda yang lebih panjang, lebih pendek, lebih tinggi, dan lebih rendah.",
    "Mengukur panjang benda memakai satuan tidak baku seperti jengkal dan klip kertas.",
    "Membandingkan benda yang lebih berat dan lebih ringan menggunakan timbangan."
  ],
  "tags": [
    "Panjang & Pendek",
    "Jengkal",
    "Berat & Ringan"
  ],
  "isFeatured": false,
  "scenes": [
    {
      "id": "m1-1",
      "order": 1,
      "type": "intro",
      "title": "Halo, Detektif Ukuran! 📏",
      "chapterTitle": "Babak 1: Panjang & Pendek",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "happy",
      "dialogueText": "Halo teman-teman! Hari ini Bubu mau mengajakmu jadi Detektif Ukuran. Yuk kita bandingkan benda di sekitar kita!",
      "teacherPrompt": "Minta siswa mengangkat pensil dan penghapusnya untuk dibandingkan bersama.",
      "mainContent": {
        "heading": "Halo, Detektif Ukuran! 📏",
        "body": "Halo teman-teman! Hari ini Bubu mau mengajakmu jadi Detektif Ukuran. Yuk kita bandingkan benda di sekitar kita!",
        "subheading": "Matematika Kelas 1 SD • 18 Halaman Seru"
      },
      "visualIllustration": "sd1-measure"
    },
    {
      "id": "m1-2",
      "order": 2,
      "type": "story",
      "title": "Pensil Baru vs Pensil Lama",
      "chapterTitle": "Babak 1: Panjang & Pendek",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "thinking",
      "dialogueText": "Lihat tempat pensil Bubu! Pensil kuning masih baru, sedangkan pensil merah sudah sering diraut jadi lebih pendek.",
      "mainContent": {
        "heading": "Pensil Baru vs Pensil Lama",
        "body": "Lihat tempat pensil Bubu! Pensil kuning masih baru, sedangkan pensil merah sudah sering diraut jadi lebih pendek.",
        "bulletPoints": [
          "✏️ Pensil kuning lebih PANJANG.",
          "🖍️ Pensil merah lebih PENDEK."
        ]
      },
      "visualIllustration": "sd1-measure"
    },
    {
      "id": "m1-3",
      "order": 3,
      "type": "content",
      "title": "Cara Membandingkan Panjang",
      "chapterTitle": "Babak 1: Panjang & Pendek",
      "keyTakeaway": "📏 Cara Adil Membandingkan Panjang: Sejajarkan ujung awal kedua benda, lalu lihat mana yang lebih menonjol!",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "happy",
      "dialogueText": "Supaya adil, sejajarkan dulu salah satu ujung kedua benda di garis yang sama. Baru kita lihat ujung satunya!",
      "mainContent": {
        "heading": "Cara Membandingkan Panjang",
        "body": "Supaya adil, sejajarkan dulu salah satu ujung kedua benda di garis yang sama. Baru kita lihat ujung satunya!"
      },
      "visualIllustration": "sd1-measure"
    },
    {
      "id": "m1-4",
      "order": 4,
      "type": "question",
      "title": "Tebak yang Lebih Panjang!",
      "chapterTitle": "Babak 1: Panjang & Pendek",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Di antara penggaris kayu di papan tulis dan penghapus kecil, benda mana yang lebih PANJANG?",
      "mainContent": {
        "heading": "Tebak yang Lebih Panjang!",
        "body": "Di antara penggaris kayu di papan tulis dan penghapus kecil, benda mana yang lebih PANJANG?"
      },
      "visualIllustration": "sd1-measure",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Manakah benda yang lebih PANJANG?",
        "options": [
          {
            "id": "a",
            "label": "Penggaris kayu",
            "emoji": "📏"
          },
          {
            "id": "b",
            "label": "Penghapus kecil",
            "emoji": "🧽"
          },
          {
            "id": "c",
            "label": "Klip kertas",
            "emoji": "📎"
          }
        ],
        "correctOptionId": "a",
        "feedbackCorrect": "Benar! Penggaris kayu jauh lebih panjang daripada penghapus dan klip kertas.",
        "feedbackIncorrect": "Coba bayangkan ukurannya ya, penggaris kayu jauh lebih panjang!",
        "hint": "Benda ini biasa dipakai guru menggaris di papan tulis."
      }
    },
    {
      "id": "m1-5",
      "order": 5,
      "type": "content",
      "title": "Tinggi dan Rendah",
      "chapterTitle": "Babak 2: Tinggi & Ukur Pakai Jengkal",
      "backgroundTheme": "mint-forest",
      "characterExpression": "happy",
      "dialogueText": "Kalau benda berdiri ke atas seperti pohon, jerapah, atau pintu, kita membandingkannya dengan kata TINGGI dan RENDAH.",
      "mainContent": {
        "heading": "Tinggi dan Rendah",
        "body": "Kalau benda berdiri ke atas seperti pohon, jerapah, atau pintu, kita membandingkannya dengan kata TINGGI dan RENDAH.",
        "bulletPoints": [
          "🦒 Jerapah lebih TINGGI daripada kelinci.",
          "🐇 Kelinci lebih RENDAH daripada jerapah."
        ]
      },
      "visualIllustration": "fable-forest"
    },
    {
      "id": "m1-6",
      "order": 6,
      "type": "deep-dive",
      "title": "Mengukur Pakai Anggota Tubuh!",
      "chapterTitle": "Babak 2: Tinggi & Ukur Pakai Jengkal",
      "keyTakeaway": "🖐️ Satuan Tidak Baku: Jengkal (rentangan jari tangan), Hasta (siku ke ujung jari), Depa, dan Klip Kertas!",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "celebrate",
      "dialogueText": "Belum punya penggaris? Tenang! Kita bisa mengukur meja memakai JENGKAL tangan atau LANGKAH kaki.",
      "mainContent": {
        "heading": "Mengukur Pakai Anggota Tubuh!",
        "body": "Belum punya penggaris? Tenang! Kita bisa mengukur meja memakai JENGKAL tangan atau LANGKAH kaki.",
        "bulletPoints": [
          "🖐️ Jengkal: ujung ibu jari sampai ujung kelingking.",
          "📎 Benda kecil seperti klip kertas atau korek api juga bisa dipakai mengukur buku."
        ]
      },
      "visualIllustration": "sd1-measure"
    },
    {
      "id": "m1-7",
      "order": 7,
      "type": "question",
      "title": "Benar atau Salah?",
      "chapterTitle": "Babak 2: Tinggi & Ukur Pakai Jengkal",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Panjang buku tulis Bubu sama dengan 5 klip kertas. Panjang kotak pensil sama dengan 3 klip kertas. Mana yang lebih panjang?",
      "mainContent": {
        "heading": "Benar atau Salah?",
        "body": "Panjang buku tulis Bubu sama dengan 5 klip kertas. Panjang kotak pensil sama dengan 3 klip kertas. Mana yang lebih panjang?"
      },
      "visualIllustration": "sd1-measure",
      "interaction": {
        "type": "true-false",
        "statement": "Buku tulis (5 klip kertas) lebih panjang daripada kotak pensil (3 klip kertas).",
        "correctAnswer": true,
        "feedbackCorrect": "Tepat sekali! 5 klip kertas lebih banyak dari 3 klip kertas, jadi buku tulis lebih panjang.",
        "feedbackIncorrect": "Ingat, 5 lebih besar dari 3, jadi buku tulis lebih panjang!",
        "hint": "Bandingkan angka 5 dan angka 3."
      }
    },
    {
      "id": "m1-8",
      "order": 8,
      "type": "case-study",
      "title": "Eksperimen Meja Kelas!",
      "chapterTitle": "Babak 2: Tinggi & Ukur Pakai Jengkal",
      "backgroundTheme": "lavender-book",
      "characterExpression": "happy",
      "dialogueText": "Coba rentangkan tanganmu di atas meja! Berapa jengkal panjang mejamu? Jengkal orang dewasa lebih besar dari jengkal anak-anak, makanya disebut satuan tidak baku.",
      "teacherPrompt": "Ajak 2 siswa mengukur lebar mejanya dengan jengkal lalu bandingkan hasilnya.",
      "mainContent": {
        "heading": "Eksperimen Meja Kelas!",
        "body": "Coba rentangkan tanganmu di atas meja! Berapa jengkal panjang mejamu? Jengkal orang dewasa lebih besar dari jengkal anak-anak, makanya disebut satuan tidak baku."
      },
      "visualIllustration": "sd1-measure"
    },
    {
      "id": "m1-9",
      "order": 9,
      "type": "activity",
      "title": "Lengkapi Kalimat Pengukuran!",
      "chapterTitle": "Babak 2: Tinggi & Ukur Pakai Jengkal",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "celebrate",
      "dialogueText": "Ayo lengkapi kalimat tentang mengukur panjang meja memakai tangan berikut ini!",
      "mainContent": {
        "heading": "Lengkapi Kalimat Pengukuran!",
        "body": "Ayo lengkapi kalimat tentang mengukur panjang meja memakai tangan berikut ini!"
      },
      "visualIllustration": "sd1-measure",
      "interaction": {
        "type": "fill-blank",
        "sentenceBefore": "Mengukur panjang meja dari ujung ibu jari ke ujung kelingking disebut satu",
        "sentenceAfter": "tangan.",
        "acceptedAnswers": [
          "jengkal"
        ],
        "wordBank": [
          "jengkal",
          "langkah",
          "kilogram"
        ],
        "placeholder": "Pilih kata...",
        "feedbackCorrect": "Hebat! Rentangan dari ujung ibu jari ke kelingking disebut satu jengkal.",
        "feedbackIncorrect": "Coba ingat lagi ya, rentangan jari tangan disebut jengkal."
      }
    },
    {
      "id": "m1-10",
      "order": 10,
      "type": "story",
      "title": "Mengangkat Semangka dan Stroberi",
      "chapterTitle": "Babak 3: Berat & Ringan",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "thinking",
      "dialogueText": "Bubu pulang dari pasar membawa semangka besar dan stroberi mungil. Wah, tangan kiri Bubu yang memegang semangka terasa pegal!",
      "mainContent": {
        "heading": "Mengangkat Semangka dan Stroberi",
        "body": "Bubu pulang dari pasar membawa semangka besar dan stroberi mungil. Wah, tangan kiri Bubu yang memegang semangka terasa pegal!",
        "bulletPoints": [
          "🍉 Semangka terasa BERAT.",
          "🍓 Stroberi terasa RINGAN."
        ]
      },
      "visualIllustration": "sd1-measure"
    },
    {
      "id": "m1-11",
      "order": 11,
      "type": "content",
      "title": "Rahasia Timbangan Jungkat-Jungkit",
      "chapterTitle": "Babak 3: Berat & Ringan",
      "keyTakeaway": "⚖️ Aturan Timbangan: Benda BERAT turun ke bawah ↓ · Benda RINGAN naik ke atas ↑ · Jika sejajar berarti SAMA BERAT!",
      "backgroundTheme": "mint-forest",
      "characterExpression": "happy",
      "dialogueText": "Kalau dua benda diletakkan di timbangan, benda yang LEBIH BERAT akan turun ke bawah, sedangkan benda yang LEBIH RINGAN naik ke atas!",
      "mainContent": {
        "heading": "Rahasia Timbangan Jungkat-Jungkit",
        "body": "Kalau dua benda diletakkan di timbangan, benda yang LEBIH BERAT akan turun ke bawah, sedangkan benda yang LEBIH RINGAN naik ke atas!"
      },
      "visualIllustration": "sd1-measure"
    },
    {
      "id": "m1-12",
      "order": 12,
      "type": "question",
      "title": "Cek Timbangan Bubu!",
      "chapterTitle": "Babak 3: Berat & Ringan",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Di timbangan, sisi yang ada bola basket turun ke bawah, sedangkan sisi yang ada balon naik ke atas. Artinya...",
      "mainContent": {
        "heading": "Cek Timbangan Bubu!",
        "body": "Di timbangan, sisi yang ada bola basket turun ke bawah, sedangkan sisi yang ada balon naik ke atas. Artinya..."
      },
      "visualIllustration": "sd1-measure",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Jika sisi bola basket turun ke bawah, maka...",
        "options": [
          {
            "id": "a",
            "label": "Bola basket lebih berat dari balon",
            "emoji": "🏀"
          },
          {
            "id": "b",
            "label": "Balon lebih berat dari bola basket",
            "emoji": "🎈"
          },
          {
            "id": "c",
            "label": "Keduanya sama berat",
            "emoji": "⚖️"
          }
        ],
        "correctOptionId": "a",
        "feedbackCorrect": "Cerdas! Sisi yang turun selalu berisi benda yang lebih berat.",
        "feedbackIncorrect": "Ingat aturan timbangan ya: benda lebih berat selalu turun ke bawah!",
        "hint": "Yang turun ke bawah adalah yang lebih berat."
      }
    },
    {
      "id": "m1-13",
      "order": 13,
      "type": "content",
      "title": "Mengukur Berat Pakai Kelereng",
      "chapterTitle": "Babak 3: Berat & Ringan",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "celebrate",
      "dialogueText": "Kita bisa menimbang apel memakai kelereng! Jika 1 apel sejajar dengan 6 kelereng, berarti berat 1 apel sama dengan 6 kelereng.",
      "mainContent": {
        "heading": "Mengukur Berat Pakai Kelereng",
        "body": "Kita bisa menimbang apel memakai kelereng! Jika 1 apel sejajar dengan 6 kelereng, berarti berat 1 apel sama dengan 6 kelereng.",
        "bulletPoints": [
          "🍎 1 apel = 6 kelereng.",
          "🍌 1 pisang = 4 kelereng.",
          "✨ Jadi apel lebih berat daripada pisang!"
        ]
      },
      "visualIllustration": "counting-fruits"
    },
    {
      "id": "m1-14",
      "order": 14,
      "type": "activity",
      "title": "Kelompokkan Benda Berat & Ringan!",
      "chapterTitle": "Babak 3: Berat & Ringan",
      "backgroundTheme": "lavender-book",
      "characterExpression": "happy",
      "dialogueText": "Yuk masukkan setiap benda ke kotak yang sesuai: mana yang BERAT dan mana yang RINGAN!",
      "mainContent": {
        "heading": "Kelompokkan Benda Berat & Ringan!",
        "body": "Yuk masukkan setiap benda ke kotak yang sesuai: mana yang BERAT dan mana yang RINGAN!"
      },
      "visualIllustration": "sd1-measure",
      "interaction": {
        "type": "drag-drop",
        "prompt": "Kelompokkan benda ke kotak Lebih Berat atau Lebih Ringan!",
        "zones": [
          {
            "id": "berat",
            "title": "⬇️ Lebih Berat"
          },
          {
            "id": "ringan",
            "title": "⬆️ Lebih Ringan"
          }
        ],
        "items": [
          {
            "id": "semangka",
            "label": "Semangka",
            "emoji": "🍉",
            "targetZoneId": "berat"
          },
          {
            "id": "bulu",
            "label": "Bulu Ayam",
            "emoji": "🪶",
            "targetZoneId": "ringan"
          },
          {
            "id": "tas",
            "label": "Tas Penuh Buku",
            "emoji": "🎒",
            "targetZoneId": "berat"
          },
          {
            "id": "kapas",
            "label": "Kapas",
            "emoji": "☁️",
            "targetZoneId": "ringan"
          }
        ],
        "feedbackCorrect": "Keren banget! Semua benda berat dan ringan sudah masuk kotak yang tepat!",
        "feedbackIncorrect": "Masih ada yang tertukar, coba bayangkan rasanya saat mengangkat benda itu ya!"
      }
    },
    {
      "id": "m1-15",
      "order": 15,
      "type": "case-study",
      "title": "Mengurutkan 3 Benda!",
      "chapterTitle": "Babak 4: Misi Detektif Ukuran",
      "keyTakeaway": "🔢 Mengurutkan Ukuran: Bandingkan angkanya dari terkecil ke terbesar (3 → 5 → 7) atau sebaliknya!",
      "backgroundTheme": "mint-forest",
      "characterExpression": "celebrate",
      "dialogueText": "Pita merah = 3 jengkal, pita biru = 7 jengkal, pita hijau = 5 jengkal. Urutan dari yang paling pendek ke paling panjang adalah Merah → Hijau → Biru!",
      "mainContent": {
        "heading": "Mengurutkan 3 Benda!",
        "body": "Pita merah = 3 jengkal, pita biru = 7 jengkal, pita hijau = 5 jengkal. Urutan dari yang paling pendek ke paling panjang adalah Merah → Hijau → Biru!"
      },
      "visualIllustration": "sd1-measure"
    },
    {
      "id": "m1-16",
      "order": 16,
      "type": "question",
      "title": "⭐ Tantangan Bonus (+15 XP)!",
      "chapterTitle": "Babak 4: Misi Detektif Ukuran",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Tantangan terakhir! Berat 1 mangga = 5 kelereng. Berat 1 jeruk = 3 kelereng. Berat 1 nanas = 9 kelereng. Buah mana yang PALING BERAT?",
      "mainContent": {
        "heading": "⭐ Tantangan Bonus (+15 XP)!",
        "body": "Tantangan terakhir! Berat 1 mangga = 5 kelereng. Berat 1 jeruk = 3 kelereng. Berat 1 nanas = 9 kelereng. Buah mana yang PALING BERAT?"
      },
      "visualIllustration": "sd1-measure",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Buah manakah yang PALING BERAT?",
        "options": [
          {
            "id": "a",
            "label": "Mangga (5 kelereng)",
            "emoji": "🥭"
          },
          {
            "id": "b",
            "label": "Jeruk (3 kelereng)",
            "emoji": "🍊"
          },
          {
            "id": "c",
            "label": "Nanas (9 kelereng)",
            "emoji": "🍍"
          }
        ],
        "correctOptionId": "c",
        "feedbackCorrect": "LUAR BIASA! Nanas paling berat karena setara dengan 9 kelereng!",
        "feedbackIncorrect": "Cari angka kelereng yang paling besar di antara 5, 3, dan 9 ya!",
        "hint": "Angka 9 paling besar di antara 5, 3, dan 9.",
        "isBonus": true
      }
    },
    {
      "id": "m1-17",
      "order": 17,
      "type": "recap",
      "title": "Rangkuman Detektif Ukuran",
      "chapterTitle": "Babak 4: Misi Detektif Ukuran",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Hari ini kamu sudah jago membandingkan ukuran benda di sekitar kita!",
      "mainContent": {
        "heading": "Rangkuman Detektif Ukuran",
        "body": "Hari ini kamu sudah jago membandingkan ukuran benda di sekitar kita!",
        "bulletPoints": [
          "📏 Panjang–Pendek & Tinggi–Rendah dibandingkan dari garis awal yang sejajar.",
          "🖐️ Satuan tidak baku: jengkal, langkah, klip kertas, dan kelereng.",
          "⚖️ Di timbangan: benda berat turun ke bawah, benda ringan naik ke atas."
        ]
      },
      "visualIllustration": "sd1-measure"
    },
    {
      "id": "m1-18",
      "order": 18,
      "type": "completion",
      "title": "Yeay! Lencana Detektif Ukuran! 🏅",
      "chapterTitle": "Babak 4: Misi Detektif Ukuran",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Selamat! Kamu resmi menjadi Detektif Ukuran Kelas 1 SD. Hebat sekali hari ini!",
      "mainContent": {
        "heading": "Yeay! Lencana Detektif Ukuran! 🏅",
        "body": "Selamat! Kamu resmi menjadi Detektif Ukuran Kelas 1 SD. Hebat sekali hari ini!"
      },
      "visualIllustration": "trophy-celebration"
    }
  ]
};
