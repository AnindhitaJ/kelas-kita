import type { Lesson } from '../../../types/lesson';

export const sd1InggrisS1GreetingsLesson: Lesson = {
  "id": "sd1-inggris-s1-greetings",
  "slug": "sd1-inggris-s1-greetings",
  "title": "Hello Friends! Greetings & Numbers 1–10",
  "subtitle": "Sapa teman dengan Good Morning, kenalkan namamu, dan berhitung One to Ten!",
  "subject": "Bahasa Inggris",
  "level": "SD",
  "grade": 1,
  "semester": 1,
  "phase": "Fase A",
  "topics": [
    "Greetings",
    "My Name Is",
    "Numbers 1–10"
  ],
  "estimatedMinutes": 25,
  "coverTheme": "cyan",
  "coverIllustration": "sd1-en-greetings",
  "summary": "Sapa teman dengan Good Morning, kenalkan namamu, dan berhitung One to Ten!",
  "learningObjectives": [
    "Menyapa teman dan guru dalam Bahasa Inggris (Good morning, Good afternoon, Good evening, Good night).",
    "Memperkenalkan diri dengan kalimat \"Hello, my name is ...\" dan menjawab \"How are you?\".",
    "Menyebutkan dan mengenali angka 1 sampai 10 dalam Bahasa Inggris (One to Ten)."
  ],
  "tags": [
    "Greetings",
    "My Name Is",
    "Numbers 1–10"
  ],
  "isFeatured": false,
  "scenes": [
    {
      "id": "eg1-1",
      "order": 1,
      "type": "intro",
      "title": "Hello, Friends! 👋",
      "chapterTitle": "Babak 1: Say Hello & Greetings",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "happy",
      "dialogueText": "Hello, friends! Hari ini Bubu mau mengajakmu menyapa teman dan berhitung 1 sampai 10 dalam Bahasa Inggris. Yuk mulai!",
      "speechLang": "id-ID",
      "teacherPrompt": "Ajak siswa melambai bersama sambil mengucapkan \"Hello! Good morning!\" dengan ceria.",
      "mainContent": {
        "heading": "Hello, Friends! 👋",
        "body": "Hello, friends! Hari ini Bubu mau mengajakmu menyapa teman dan berhitung 1 sampai 10 dalam Bahasa Inggris. Yuk mulai!",
        "subheading": "Bahasa Inggris Kelas 1 SD • 18 Halaman Seru"
      },
      "visualIllustration": "sd1-en-greetings"
    },
    {
      "id": "eg1-2",
      "order": 2,
      "type": "content",
      "title": "Good Morning & Good Afternoon!",
      "chapterTitle": "Babak 1: Say Hello & Greetings",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "celebrate",
      "dialogueText": "Good morning! Artinya selamat pagi. Good afternoon! Artinya selamat siang atau sore.",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "Good Morning & Good Afternoon!",
        "body": "Good morning! Artinya selamat pagi. Good afternoon! Artinya selamat siang atau sore.",
        "bulletPoints": [
          "🌅 Good morning = Selamat pagi",
          "☀️ Good afternoon = Selamat siang / sore"
        ]
      },
      "visualIllustration": "morning-wakeup"
    },
    {
      "id": "eg1-3",
      "order": 3,
      "type": "content",
      "title": "Good Evening & Good Night!",
      "chapterTitle": "Babak 1: Say Hello & Greetings",
      "keyTakeaway": "🕒 Greetings: Good morning (pagi) · Good afternoon (siang/sore) · Good evening (malam) · Good night (selamat tidur)!",
      "backgroundTheme": "space-midnight",
      "characterExpression": "happy",
      "dialogueText": "Saat malam tiba kita ucapkan Good evening (selamat malam). Saat mau tidur, ucapkan Good night (selamat tidur)!",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "Good Evening & Good Night!",
        "body": "Saat malam tiba kita ucapkan Good evening (selamat malam). Saat mau tidur, ucapkan Good night (selamat tidur)!"
      },
      "visualIllustration": "night-sleep"
    },
    {
      "id": "eg1-4",
      "order": 4,
      "type": "question",
      "title": "Sapaan Pagi Hari?",
      "chapterTitle": "Babak 1: Say Hello & Greetings",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Saat matahari terbit dan kamu bertemu Bu Guru di gerbang sekolah pagi hari, apa yang kamu ucapkan?",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "Sapaan Pagi Hari?",
        "body": "Saat matahari terbit dan kamu bertemu Bu Guru di gerbang sekolah pagi hari, apa yang kamu ucapkan?"
      },
      "visualIllustration": "sd1-en-greetings",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Ucapan \"Selamat pagi\" dalam Bahasa Inggris adalah...",
        "options": [
          {
            "id": "a",
            "label": "Good morning!",
            "emoji": "🌅"
          },
          {
            "id": "b",
            "label": "Good night!",
            "emoji": "🌙"
          },
          {
            "id": "c",
            "label": "Goodbye!",
            "emoji": "👋"
          }
        ],
        "correctOptionId": "a",
        "feedbackCorrect": "Awesome! Good morning artinya selamat pagi!",
        "feedbackIncorrect": "Ingat ya, pagi hari = morning, jadi Good morning!",
        "hint": "Morning artinya pagi."
      }
    },
    {
      "id": "eg1-5",
      "order": 5,
      "type": "story",
      "title": "Hello, My Name Is Bubu!",
      "chapterTitle": "Babak 2: My Name Is...",
      "keyTakeaway": "💬 Berkenalan: \"What is your name?\" (Siapa namamu?) → \"My name is ...\" (Namaku ...).",
      "backgroundTheme": "lavender-book",
      "characterExpression": "celebrate",
      "dialogueText": "Hello! My name is Bubu. Nice to meet you!",
      "speechLang": "en-US",
      "mainContent": {
        "heading": "Hello, My Name Is Bubu!",
        "body": "Hello! My name is Bubu. Nice to meet you!"
      },
      "visualIllustration": "sd1-en-greetings"
    },
    {
      "id": "eg1-6",
      "order": 6,
      "type": "content",
      "title": "How Are You?",
      "chapterTitle": "Babak 2: My Name Is...",
      "backgroundTheme": "mint-forest",
      "characterExpression": "happy",
      "dialogueText": "Kalau teman bertanya \"How are you?\" (Apa kabarmu?), kita bisa menjawab dengan ceria: \"I am fine, thank you!\" (Aku baik, terima kasih!)",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "How Are You?",
        "body": "Kalau teman bertanya \"How are you?\" (Apa kabarmu?), kita bisa menjawab dengan ceria: \"I am fine, thank you!\" (Aku baik, terima kasih!)",
        "bulletPoints": [
          "❓ How are you? = Apa kabarmu?",
          "😊 I am fine, thank you! = Aku baik, terima kasih!"
        ]
      },
      "visualIllustration": "sd1-en-greetings"
    },
    {
      "id": "eg1-7",
      "order": 7,
      "type": "activity",
      "title": "Lengkapi Perkenalanmu!",
      "chapterTitle": "Babak 2: My Name Is...",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Yuk lengkapi kalimat perkenalan dalam Bahasa Inggris berikut ini!",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "Lengkapi Perkenalanmu!",
        "body": "Yuk lengkapi kalimat perkenalan dalam Bahasa Inggris berikut ini!"
      },
      "visualIllustration": "sd1-en-greetings",
      "interaction": {
        "type": "fill-blank",
        "sentenceBefore": "Hello! My",
        "sentenceAfter": "is Bubu.",
        "acceptedAnswers": [
          "name"
        ],
        "wordBank": [
          "name",
          "morning",
          "apple"
        ],
        "placeholder": "Pilih kata...",
        "feedbackCorrect": "Great job! \"My name is Bubu\" artinya \"Namaku adalah Bubu\"!",
        "feedbackIncorrect": "Kata \"nama\" dalam Bahasa Inggris adalah \"name\" ya!"
      }
    },
    {
      "id": "eg1-8",
      "order": 8,
      "type": "question",
      "title": "True or False?",
      "chapterTitle": "Babak 2: My Name Is...",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "thinking",
      "dialogueText": "Coba cek artinya! Apakah \"Thank you\" artinya \"Terima kasih\"?",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "True or False?",
        "body": "Coba cek artinya! Apakah \"Thank you\" artinya \"Terima kasih\"?"
      },
      "visualIllustration": "sd1-en-greetings",
      "interaction": {
        "type": "true-false",
        "statement": "\"Thank you\" artinya \"Terima kasih\".",
        "correctAnswer": true,
        "feedbackCorrect": "Yes! You are right! Thank you artinya Terima kasih!",
        "feedbackIncorrect": "Thank you memang artinya Terima kasih ya!",
        "hint": "Kata ajaib saat diberi sesuatu."
      }
    },
    {
      "id": "eg1-9",
      "order": 9,
      "type": "case-study",
      "title": "Ayo Praktik Berdua!",
      "chapterTitle": "Babak 2: My Name Is...",
      "backgroundTheme": "lavender-book",
      "characterExpression": "happy",
      "dialogueText": "How are you today? I am fine, thank you! Goodbye, see you tomorrow!",
      "speechLang": "en-US",
      "teacherPrompt": "Ajak siswa berpasangan mempraktikkan dialog: \"Hello, what is your name?\" — \"My name is ...\".",
      "mainContent": {
        "heading": "Ayo Praktik Berdua!",
        "body": "How are you today? I am fine, thank you! Goodbye, see you tomorrow!"
      },
      "visualIllustration": "go-to-school"
    },
    {
      "id": "eg1-10",
      "order": 10,
      "type": "content",
      "title": "Count One to Five!",
      "chapterTitle": "Babak 3: Numbers 1 to 10",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "celebrate",
      "dialogueText": "One, two, three, four, five! Let us count together!",
      "speechLang": "en-US",
      "mainContent": {
        "heading": "Count One to Five!",
        "body": "One, two, three, four, five! Let us count together!",
        "bulletPoints": [
          "1 = One · 2 = Two · 3 = Three · 4 = Four · 5 = Five"
        ]
      },
      "visualIllustration": "counting-fruits"
    },
    {
      "id": "eg1-11",
      "order": 11,
      "type": "content",
      "title": "Count Six to Ten!",
      "chapterTitle": "Babak 3: Numbers 1 to 10",
      "keyTakeaway": "🔢 1 One · 2 Two · 3 Three · 4 Four · 5 Five · 6 Six · 7 Seven · 8 Eight · 9 Nine · 10 Ten!",
      "backgroundTheme": "mint-forest",
      "characterExpression": "celebrate",
      "dialogueText": "Six, seven, eight, nine, ten! Yay, we can count to ten!",
      "speechLang": "en-US",
      "mainContent": {
        "heading": "Count Six to Ten!",
        "body": "Six, seven, eight, nine, ten! Yay, we can count to ten!"
      },
      "visualIllustration": "counting-fruits"
    },
    {
      "id": "eg1-12",
      "order": 12,
      "type": "question",
      "title": "Angka Berapa \"Seven\"?",
      "chapterTitle": "Babak 3: Numbers 1 to 10",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "thinking",
      "dialogueText": "Bubu punya \"seven\" pensil warna! Berapa jumlahnya ya?",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "Angka Berapa \"Seven\"?",
        "body": "Bubu punya \"seven\" pensil warna! Berapa jumlahnya ya?"
      },
      "visualIllustration": "sd1-en-greetings",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "\"Seven\" adalah angka...",
        "options": [
          {
            "id": "a",
            "label": "5 (Lima)",
            "emoji": "🖐️"
          },
          {
            "id": "b",
            "label": "7 (Tujuh)",
            "emoji": "⭐"
          },
          {
            "id": "c",
            "label": "9 (Sembilan)",
            "emoji": "🎈"
          }
        ],
        "correctOptionId": "b",
        "feedbackCorrect": "Super! Seven = 7 (tujuh)!",
        "feedbackIncorrect": "Yuk hitung lagi: one (1), two (2), three (3), four (4), five (5), six (6), seven (7)!",
        "hint": "Angka tepat setelah six (6)."
      }
    },
    {
      "id": "eg1-13",
      "order": 13,
      "type": "activity",
      "title": "Kelompokkan Sapaan & Angka!",
      "chapterTitle": "Babak 3: Numbers 1 to 10",
      "backgroundTheme": "lavender-book",
      "characterExpression": "happy",
      "dialogueText": "Yuk pisahkan mana yang termasuk Sapaan (Greetings) dan mana yang termasuk Angka (Numbers)!",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "Kelompokkan Sapaan & Angka!",
        "body": "Yuk pisahkan mana yang termasuk Sapaan (Greetings) dan mana yang termasuk Angka (Numbers)!"
      },
      "visualIllustration": "sd1-en-greetings",
      "interaction": {
        "type": "drag-drop",
        "prompt": "Pindahkan setiap kartu ke kotak yang benar!",
        "zones": [
          {
            "id": "greetings",
            "title": "👋 Greetings (Sapaan)"
          },
          {
            "id": "numbers",
            "title": "🔢 Numbers (Angka)"
          }
        ],
        "items": [
          {
            "id": "gm",
            "label": "Good morning",
            "emoji": "🌅",
            "targetZoneId": "greetings"
          },
          {
            "id": "three",
            "label": "Three (3)",
            "emoji": "3️⃣",
            "targetZoneId": "numbers"
          },
          {
            "id": "bye",
            "label": "Goodbye",
            "emoji": "👋",
            "targetZoneId": "greetings"
          },
          {
            "id": "ten",
            "label": "Ten (10)",
            "emoji": "🔟",
            "targetZoneId": "numbers"
          }
        ],
        "feedbackCorrect": "Amazing! Semua sapaan dan angka masuk kotak yang tepat!",
        "feedbackIncorrect": "Cek lagi ya, mana kata untuk menyapa dan mana kata untuk angka!"
      }
    },
    {
      "id": "eg1-14",
      "order": 14,
      "type": "content",
      "title": "How Many Books?",
      "chapterTitle": "Babak 3: Numbers 1 to 10",
      "backgroundTheme": "sunny-meadow",
      "characterExpression": "happy",
      "dialogueText": "Kalau mau bertanya \"Berapa banyak?\", kita pakai \"How many?\". Contoh: \"How many books?\" → \"Four books!\"",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "How Many Books?",
        "body": "Kalau mau bertanya \"Berapa banyak?\", kita pakai \"How many?\". Contoh: \"How many books?\" → \"Four books!\""
      },
      "visualIllustration": "story-book"
    },
    {
      "id": "eg1-15",
      "order": 15,
      "type": "content",
      "title": "Ready for the Bonus Challenge?",
      "chapterTitle": "Babak 4: English Star Mission",
      "backgroundTheme": "mint-forest",
      "characterExpression": "celebrate",
      "dialogueText": "You did great today! Ready for one last bonus question?",
      "speechLang": "en-US",
      "mainContent": {
        "heading": "Ready for the Bonus Challenge?",
        "body": "You did great today! Ready for one last bonus question?"
      },
      "visualIllustration": "sd1-en-greetings"
    },
    {
      "id": "eg1-16",
      "order": 16,
      "type": "question",
      "title": "⭐ Bonus Challenge (+15 XP)!",
      "chapterTitle": "Babak 4: English Star Mission",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Bubu punya \"three\" apel dan \"five\" apel lagi. Berapa jumlah semuanya dalam Bahasa Inggris?",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "⭐ Bonus Challenge (+15 XP)!",
        "body": "Bubu punya \"three\" apel dan \"five\" apel lagi. Berapa jumlah semuanya dalam Bahasa Inggris?"
      },
      "visualIllustration": "counting-fruits",
      "interaction": {
        "type": "multiple-choice",
        "prompt": "Three (3) + Five (5) = ...",
        "options": [
          {
            "id": "a",
            "label": "Six (6)",
            "emoji": "🍎"
          },
          {
            "id": "b",
            "label": "Eight (8)",
            "emoji": "🌟"
          },
          {
            "id": "c",
            "label": "Ten (10)",
            "emoji": "🎈"
          }
        ],
        "correctOptionId": "b",
        "feedbackCorrect": "FANTASTIC! 3 + 5 = 8, yaitu EIGHT!",
        "feedbackIncorrect": "Hitung dulu 3 + 5 = 8. Nah, bahasa Inggrisnya 8 adalah Eight!",
        "hint": "Setelah seven (7) adalah...",
        "isBonus": true
      }
    },
    {
      "id": "eg1-17",
      "order": 17,
      "type": "recap",
      "title": "Recap: Hello Friends!",
      "chapterTitle": "Babak 4: English Star Mission",
      "backgroundTheme": "ocean-sky",
      "characterExpression": "happy",
      "dialogueText": "Keren banget! Hari ini kamu sudah menguasai:",
      "speechLang": "id-ID",
      "mainContent": {
        "heading": "Recap: Hello Friends!",
        "body": "Keren banget! Hari ini kamu sudah menguasai:",
        "bulletPoints": [
          "👋 Greetings: Good morning, Good afternoon, Good evening, Good night.",
          "💬 Introductions: My name is ..., How are you? I am fine, thank you!",
          "🔢 Numbers 1–10: One, Two, Three, Four, Five, Six, Seven, Eight, Nine, Ten."
        ]
      },
      "visualIllustration": "sd1-en-greetings"
    },
    {
      "id": "eg1-18",
      "order": 18,
      "type": "completion",
      "title": "Yay! English Star Badge! 🏆",
      "chapterTitle": "Babak 4: English Star Mission",
      "backgroundTheme": "space-purple",
      "characterExpression": "celebrate",
      "dialogueText": "Congratulations! You are an English Star! See you in the next lesson!",
      "speechLang": "en-US",
      "mainContent": {
        "heading": "Yay! English Star Badge! 🏆",
        "body": "Congratulations! You are an English Star! See you in the next lesson!"
      },
      "visualIllustration": "trophy-celebration"
    }
  ]
};
