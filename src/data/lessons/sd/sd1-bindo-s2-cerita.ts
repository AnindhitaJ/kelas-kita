import type { Lesson } from '../../../types/lesson';

export const sd1BindoS2CeritaLesson: Lesson = {
  "id": "sd1-bindo-s2-cerita",
  "slug": "sd1-bindo-s2-cerita",
  "title": "Aku Bisa Membaca & Menulis Cerita Pendek",
  "subtitle": "Baca cerita bergambar Milo si Kucing, kenali tanda titik & tanya, lalu tulis kalimatmu!",
  "subject": "Bahasa Indonesia",
  "level": "SD",
  "grade": 1,
  "semester": 2,
  "phase": "Fase A",
  "topics": [
    "Cerita Bergambar",
    "Tanda Titik & Tanya",
    "Menulis Kalimat"
  ],
  "estimatedMinutes": 25,
  "coverTheme": "coral",
  "coverIllustration": "sd1-short-story",
  "summary": "Baca cerita bergambar Milo si Kucing, kenali tanda titik & tanya, lalu tulis kalimatmu!",
  "learningObjectives": [
    "Memahami isi cerita pendek bergambar (siapa tokohnya dan apa yang terjadi).",
    "Menggunakan tanda titik (.), tanda tanya (?), dan tanda seru (!) pada kalimat sederhana.",
    "Menyusun kata acak menjadi kalimat pendek yang rapi."
  ],
  "tags": [
    "Cerita Bergambar",
    "Tanda Titik & Tanya",
    "Menulis Kalimat"
  ],
  "isFeatured": false,
  "scenes": [
    {
      "id": "bc1-1",
      "order": 1,
      "type": "intro",
      "title": "Yuk Baca Buku Cerita! 📖",
      "chapterTitle": "Babak 1: Cerita Milo si Kucing",
      "backgroundTheme": "coral-sunset",
      "characterExpression": "happy",
      "dialogueText": "Halo pembaca cilik! Hari ini kita mau membaca cerita pendek bergambar tentang Milo si Kucing, lalu belajar menulis kalimat sendiri!",
      "teacherPrompt": "Minta siswa membaca nyaring kalimat pendek di slide bersama-sama.",
      "mainContent": {
        "heading": "Yuk Baca Buku Cerita! 📖",
        "body": "Halo pembaca cilik! Hari ini kita mau membaca cerita pendek bergambar tentang Milo si Kucing, lalu belajar menulis kalimat sendiri!",
        "subheading": "Bahasa Indonesia Kelas 1 SD • 18 Halaman Seru"
      },
      "visualIllustration": "sd1-short-story"
    },
    {
      "id": "bc1-2",
      "order": 2,
      "type": "story",
      "title": "Milo dan Bola Biru",
      "chapterTitle": "Babak 1: Cerita Milo si Kucing",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "celebrate",
      "dialogueText": "Pagi yang cerah di taman. Milo si kucing kuning suka sekali bermain bola biru. Tiba-tiba, bola biru menggelinding ke dekat semak bunga!",
      "mainContent": {
        "heading": "Milo dan Bola Biru",
        "body": "Pagi yang cerah di taman. Milo si kucing kuning suka sekali bermain bola biru. Tiba-tiba, bola biru menggelinding ke dekat semak bunga!",
        "bulletPoints": [
          "🐱 Tokoh cerita: Milo si kucing kuning.",
          "🌳 Tempat kejadian: Di taman pada pagi hari."
        ]
      },
      "visualIllustration": "sd1-short-story"
    },
    {
      "id": "bc1-3",
      "order": 3,
      "type": "story",
      "title": "Kupu-Kupu Menolong Milo",
      "chapterTitle": "Babak 1: Cerita Milo si Kucing",
      "keyTakeaway": "📖 Tips Membaca Cerita: Perhatikan SIAPA tokohnya, DI MANA tempatnya, dan APA yang terjadi!",
      "backgroundTheme": "mint-forest",
      "characterExpression": "happy",
      "dialogueText": "Seekor kupu-kupu terbang di atas semak dan menunjuk bola biru Milo. \"Terima kasih, Kupu-Kupu!\" kata Milo gembira.",
      "mainContent": {
        "heading": "Kupu-Kupu Menolong Milo",
        "body": "Seekor kupu-kupu terbang di atas semak dan menunjuk bola biru Milo. \"Terima kasih, Kupu-Kupu!\" kata Milo gembira."
      },
      "visualIllustration": "fable-forest"
    },
    {
      "id": "bc1-4",
      "order": 4,
      "type": "question",
      "title": "Siapa yang Menolong Milo?",
      "chapterTitle": "Babak 1: Cerita Milo si Kucing",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Dari cerita tadi, hewan apa yang membantu Milo menemukan bola birunya?",
      "mainContent": {
        "heading": "Siapa yang Menolong Milo?",
        "body": "Dari cerita tadi, hewan apa yang membantu Milo menemukan bola birunya?"
      },
      "visualIllustration": "sd1-short-story",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Hewan yang membantu Milo menemukan bola biru adalah...",
        "options": [
          {
            "id": "a",
            "label": "Kupu-kupu",
            "emoji": "🦋"
          },
          {
            "id": "b",
            "label": "Gajah",
            "emoji": "🐘"
          },
          {
            "id": "c",
            "label": "Ikan",
            "emoji": "🐟"
          }
        ],
        "correctOptionId": "a",
        "feedbackCorrect": "Benar! Kupu-kupu yang membantu menunjuk bola biru Milo!",
        "feedbackIncorrect": "Ingat lagi cerita Milo di taman tadi ya, hewan bersayap cantik!",
        "hint": "Hewan ini bisa terbang di dekat bunga."
      }
    },
    {
      "id": "bc1-5",
      "order": 5,
      "type": "deep-dive",
      "title": "Kenali 3 Tanda di Akhir Kalimat!",
      "chapterTitle": "Babak 2: Tanda Baca Dasar",
      "keyTakeaway": "✏️ Tanda Titik (.) untuk cerita biasa · Tanda Tanya (?) untuk bertanya · Tanda Seru (!) untuk ajakan/kagum!",
      "backgroundTheme": "lavender-book",
      "characterExpression": "celebrate",
      "dialogueText": "Setiap kalimat selalu ditutup dengan tanda baca supaya kita tahu cara membacanya! Ada tanda titik (.), tanda tanya (?), dan tanda seru (!).",
      "mainContent": {
        "heading": "Kenali 3 Tanda di Akhir Kalimat!",
        "body": "Setiap kalimat selalu ditutup dengan tanda baca supaya kita tahu cara membacanya! Ada tanda titik (.), tanda tanya (?), dan tanda seru (!)."
      },
      "visualIllustration": "punctuation-badges"
    },
    {
      "id": "bc1-6",
      "order": 6,
      "type": "content",
      "title": "Contoh 3 Jenis Kalimat",
      "chapterTitle": "Babak 2: Tanda Baca Dasar",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Dengarkan beda nadanya ya! \"Milo bermain bola.\" (biasa), \"Di mana bola Milo?\" (bertanya), dan \"Ayo kita main!\" (bersemangat)!",
      "mainContent": {
        "heading": "Contoh 3 Jenis Kalimat",
        "body": "Dengarkan beda nadanya ya! \"Milo bermain bola.\" (biasa), \"Di mana bola Milo?\" (bertanya), dan \"Ayo kita main!\" (bersemangat)!",
        "bulletPoints": [
          "🟢 Kalimat Berita: Ibu memasak nasi.",
          "🔵 Kalimat Tanya: Siapa namamu?",
          "🟡 Kalimat Seru: Wah, indah sekali!"
        ]
      },
      "visualIllustration": "punctuation-badges"
    },
    {
      "id": "bc1-7",
      "order": 7,
      "type": "activity",
      "title": "Pasang Tanda Baca yang Tepat!",
      "chapterTitle": "Babak 2: Tanda Baca Dasar",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Kalimat ini sedang menanyakan warna kesukaan temanmu. Tanda baca apa yang paling pas di akhirnya?",
      "mainContent": {
        "heading": "Pasang Tanda Baca yang Tepat!",
        "body": "Kalimat ini sedang menanyakan warna kesukaan temanmu. Tanda baca apa yang paling pas di akhirnya?"
      },
      "visualIllustration": "punctuation-badges",
      "interaction": {
        "type": "fill-blank",
        "sentenceBefore": "Apa warna kesukaanmu",
        "sentenceAfter": "",
        "acceptedAnswers": [
          "?"
        ],
        "wordBank": [
          "?",
          ".",
          "!"
        ],
        "placeholder": "Pilih kata...",
        "feedbackCorrect": "Tepat! Karena ada kata tanya \"Apa\", kita pakai tanda tanya (?)!",
        "feedbackIncorrect": "Kalimat yang bertanya selalu ditutup tanda tanya (?) ya!"
      }
    },
    {
      "id": "bc1-8",
      "order": 8,
      "type": "question",
      "title": "Benar atau Salah?",
      "chapterTitle": "Babak 2: Tanda Baca Dasar",
      "backgroundTheme": "coral-sunset",
      "characterExpression": "thinking",
      "dialogueText": "Coba perhatikan kalimat: \"Milo makan ikan.\" Apakah kalimat berita itu benar ditutup dengan tanda titik (.)?",
      "mainContent": {
        "heading": "Benar atau Salah?",
        "body": "Coba perhatikan kalimat: \"Milo makan ikan.\" Apakah kalimat berita itu benar ditutup dengan tanda titik (.)?"
      },
      "visualIllustration": "sd1-short-story",
      "interaction": {
        "type": "true-false",
        "statement": "Kalimat \"Milo makan ikan.\" benar ditutup dengan tanda titik (.).",
        "correctAnswer": true,
        "feedbackCorrect": "Benar! Kalimat cerita atau berita biasa selalu diakhiri tanda titik (.).",
        "feedbackIncorrect": "Ingat, kalimat cerita biasa memang memakai tanda titik (.) di akhir!",
        "hint": "Apakah kalimat itu bertanya atau bercerita?"
      }
    },
    {
      "id": "bc1-9",
      "order": 9,
      "type": "activity",
      "title": "Kelompokkan Kalimat Tanya & Berita!",
      "chapterTitle": "Babak 2: Tanda Baca Dasar",
      "backgroundTheme": "lavender-book",
      "characterExpression": "celebrate",
      "dialogueText": "Yuk masukkan setiap kalimat ke kotak yang benar: Kalimat Berita (.) atau Kalimat Tanya (?)!",
      "mainContent": {
        "heading": "Kelompokkan Kalimat Tanya & Berita!",
        "body": "Yuk masukkan setiap kalimat ke kotak yang benar: Kalimat Berita (.) atau Kalimat Tanya (?)!"
      },
      "visualIllustration": "punctuation-badges",
      "interaction": {
        "type": "drag-drop",
        "prompt": "Seret kalimat ke kotak jenis kalimat yang tepat!",
        "zones": [
          {
            "id": "berita",
            "title": "🟢 Kalimat Berita (.)"
          },
          {
            "id": "tanya",
            "title": "🔵 Kalimat Tanya (?)"
          }
        ],
        "items": [
          {
            "id": "k1",
            "label": "Bubu suka apel.",
            "emoji": "🍎",
            "targetZoneId": "berita"
          },
          {
            "id": "k2",
            "label": "Di mana bukumu?",
            "emoji": "📖",
            "targetZoneId": "tanya"
          },
          {
            "id": "k3",
            "label": "Ayah membaca koran.",
            "emoji": "📰",
            "targetZoneId": "berita"
          },
          {
            "id": "k4",
            "label": "Siapa nama kucingmu?",
            "emoji": "🐱",
            "targetZoneId": "tanya"
          }
        ],
        "feedbackCorrect": "Mantap! Kamu sudah jago membedakan kalimat berita dan kalimat tanya!",
        "feedbackIncorrect": "Lihat kata tanya (Di mana, Siapa) dan tanda baca di akhir kalimat ya!"
      }
    },
    {
      "id": "bc1-10",
      "order": 10,
      "type": "content",
      "title": "Rumus Kalimat Pendek: Siapa + Ngapain!",
      "chapterTitle": "Babak 3: Menulis Cerita Pendek",
      "keyTakeaway": "✍️ Rumus Kalimat Rapi: Huruf Besar di awal + Spasi antar kata + Tanda baca di akhir!",
      "backgroundTheme": "mint-forest",
      "characterExpression": "happy",
      "dialogueText": "Menulis kalimat pendek itu gampang banget! Mulai dari SIAPA pelakunya, lalu APA yang ia lakukan. Contoh: \"Rina membaca buku.\"",
      "mainContent": {
        "heading": "Rumus Kalimat Pendek: Siapa + Ngapain!",
        "body": "Menulis kalimat pendek itu gampang banget! Mulai dari SIAPA pelakunya, lalu APA yang ia lakukan. Contoh: \"Rina membaca buku.\""
      },
      "visualIllustration": "sd1-short-story"
    },
    {
      "id": "bc1-11",
      "order": 11,
      "type": "case-study",
      "title": "Jangan Lupa Spasi!",
      "chapterTitle": "Babak 3: Menulis Cerita Pendek",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "celebrate",
      "dialogueText": "Bandingkan \"akusukabaca\" dengan \"Aku suka baca.\" Lebih enak dibaca yang ada spasinya, kan? Spasi memberi jarak satu jari kecil antar kata!",
      "mainContent": {
        "heading": "Jangan Lupa Spasi!",
        "body": "Bandingkan \"akusukabaca\" dengan \"Aku suka baca.\" Lebih enak dibaca yang ada spasinya, kan? Spasi memberi jarak satu jari kecil antar kata!",
        "bulletPoints": [
          "❌ akusukabaca (sulit dibaca)",
          "✅ Aku suka baca. (rapi & jelas!)"
        ]
      },
      "visualIllustration": "sd1-short-story"
    },
    {
      "id": "bc1-12",
      "order": 12,
      "type": "question",
      "title": "Susun Kata Acak!",
      "chapterTitle": "Babak 3: Menulis Cerita Pendek",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Ada kata acak: \"susu — minum — Adik\". Susunan kalimat yang paling benar adalah...",
      "mainContent": {
        "heading": "Susun Kata Acak!",
        "body": "Ada kata acak: \"susu — minum — Adik\". Susunan kalimat yang paling benar adalah..."
      },
      "visualIllustration": "sd1-short-story",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Susunan kalimat yang benar dari \"susu - minum - Adik\" adalah...",
        "options": [
          {
            "id": "a",
            "label": "Susu minum Adik.",
            "emoji": "🥛"
          },
          {
            "id": "b",
            "label": "Adik minum susu.",
            "emoji": "⭐"
          },
          {
            "id": "c",
            "label": "Minum Adik susu.",
            "emoji": "🎈"
          }
        ],
        "correctOptionId": "b",
        "feedbackCorrect": "Benar! Pelakunya Adik, kegiatannya minum susu → \"Adik minum susu.\"",
        "feedbackIncorrect": "Mulai dari SIAPA pelakunya (Adik), lalu kegiatannya (minum susu)!",
        "hint": "Cari kata yang diawali huruf besar untuk ditaruh di depan."
      }
    },
    {
      "id": "bc1-13",
      "order": 13,
      "type": "content",
      "title": "Membuat Cerita 2 Kalimat!",
      "chapterTitle": "Babak 3: Menulis Cerita Pendek",
      "backgroundTheme": "coral-sunset",
      "characterExpression": "happy",
      "dialogueText": "Lihat gambar kucing makan ikan, kita bisa menulis cerita pendek 2 kalimat: \"Ini kucingku bernama Milo. Milo sedang makan ikan.\"",
      "mainContent": {
        "heading": "Membuat Cerita 2 Kalimat!",
        "body": "Lihat gambar kucing makan ikan, kita bisa menulis cerita pendek 2 kalimat: \"Ini kucingku bernama Milo. Milo sedang makan ikan.\""
      },
      "visualIllustration": "sd1-short-story"
    },
    {
      "id": "bc1-14",
      "order": 14,
      "type": "activity",
      "title": "Lengkapi Cerita Pendek!",
      "chapterTitle": "Babak 3: Menulis Cerita Pendek",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Yuk pilih kata kerja yang tepat untuk melengkapi cerita tentang Ibu di dapur!",
      "mainContent": {
        "heading": "Lengkapi Cerita Pendek!",
        "body": "Yuk pilih kata kerja yang tepat untuk melengkapi cerita tentang Ibu di dapur!"
      },
      "visualIllustration": "sd1-short-story",
      "interaction": {
        "type": "fill-blank",
        "sentenceBefore": "Ibu sedang",
        "sentenceAfter": "sayur sop di dapur.",
        "acceptedAnswers": [
          "memasak"
        ],
        "wordBank": [
          "memasak",
          "menendang",
          "terbang"
        ],
        "placeholder": "Pilih kata...",
        "feedbackCorrect": "Tepat! \"Ibu sedang memasak sayur sop di dapur.\"",
        "feedbackIncorrect": "Kegiatan di dapur bersama sayur sop adalah memasak ya!"
      }
    },
    {
      "id": "bc1-15",
      "order": 15,
      "type": "content",
      "title": "Siap Jadi Penulis Cilik?",
      "chapterTitle": "Babak 4: Misi Penulis Cilik",
      "backgroundTheme": "lavender-book",
      "characterExpression": "celebrate",
      "dialogueText": "Hebat banget! Kamu sudah bisa membaca cerita, pakai tanda baca, dan menyusun kalimat. Ayo kerjakan soal bonus!",
      "mainContent": {
        "heading": "Siap Jadi Penulis Cilik?",
        "body": "Hebat banget! Kamu sudah bisa membaca cerita, pakai tanda baca, dan menyusun kalimat. Ayo kerjakan soal bonus!"
      },
      "visualIllustration": "sd1-short-story"
    },
    {
      "id": "bc1-16",
      "order": 16,
      "type": "question",
      "title": "⭐ Tantangan Bonus (+15 XP)!",
      "chapterTitle": "Babak 4: Misi Penulis Cilik",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Manakah penulisan kalimat yang PALING RAPI (pakai huruf besar di awal, spasi jelas, dan tanda baca tepat)?",
      "mainContent": {
        "heading": "⭐ Tantangan Bonus (+15 XP)!",
        "body": "Manakah penulisan kalimat yang PALING RAPI (pakai huruf besar di awal, spasi jelas, dan tanda baca tepat)?"
      },
      "visualIllustration": "punctuation-badges",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Pilih penulisan kalimat yang paling benar!",
        "options": [
          {
            "id": "a",
            "label": "dina membaca buku cerita",
            "emoji": "📝"
          },
          {
            "id": "b",
            "label": "Dina membaca buku cerita.",
            "emoji": "🌟"
          },
          {
            "id": "c",
            "label": "Dinamembacabukucerita.",
            "emoji": "❌"
          }
        ],
        "correctOptionId": "b",
        "feedbackCorrect": "SEMPURNA! Huruf D besar, spasi rapi, dan ditutup tanda titik (.)!",
        "feedbackIncorrect": "Cek 3 syarat kalimat rapi: huruf besar di awal, ada spasi, dan ada tanda titik di akhir!",
        "hint": "Cari yang huruf depannya besar, ada spasi, dan ada titik di akhir.",
        "isBonus": true
      }
    },
    {
      "id": "bc1-17",
      "order": 17,
      "type": "recap",
      "title": "Rangkuman Pembaca & Penulis Cilik",
      "chapterTitle": "Babak 4: Misi Penulis Cilik",
      "backgroundTheme": "mint-forest",
      "characterExpression": "happy",
      "dialogueText": "Ini bekal hebatmu untuk membaca dan menulis cerita setiap hari:",
      "mainContent": {
        "heading": "Rangkuman Pembaca & Penulis Cilik",
        "body": "Ini bekal hebatmu untuk membaca dan menulis cerita setiap hari:",
        "bulletPoints": [
          "📖 Saat membaca cerita, cari tahu tokoh, tempat, dan kejadiannya.",
          "✏️ Pakai tanda (.) untuk berita, (?) untuk tanya, (!) untuk seru.",
          "✍️ Kalimat rapi: huruf besar di awal, spasi jelas, tanda baca di akhir."
        ]
      },
      "visualIllustration": "sd1-short-story"
    },
    {
      "id": "bc1-18",
      "order": 18,
      "type": "completion",
      "title": "Lencana Penulis Cilik! 🏆",
      "chapterTitle": "Babak 4: Misi Penulis Cilik",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Selamat! Kamu sudah bisa membaca dan menulis cerita pendek dengan keren!",
      "mainContent": {
        "heading": "Lencana Penulis Cilik! 🏆",
        "body": "Selamat! Kamu sudah bisa membaca dan menulis cerita pendek dengan keren!"
      },
      "visualIllustration": "trophy-celebration"
    }
  ]
};
