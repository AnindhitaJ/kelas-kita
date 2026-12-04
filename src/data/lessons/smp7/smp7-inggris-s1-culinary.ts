import type { Lesson } from '../../../types/lesson';

export const smp7InggrisS1CulinaryLesson: Lesson = {
  id: 'smp7-inggris-s1-culinary',
  slug: 'culinary-and-me-describing-taste-and-recipes',
  title: 'Culinary & Me: Describing Taste & Recipes',
  subtitle: 'Mendeskripsikan rasa makanan Nusantara, countable/uncountable nouns, dan langkah resep!',
  subject: 'Bahasa Inggris',
  level: 'SMP',
  grade: 7,
  semester: 1,
  phase: 'Fase D',
  topics: ['Taste & Texture Adjectives', 'Countable vs Uncountable Nouns', 'Imperative Verbs in Recipes'],
  estimatedMinutes: 18,
  coverTheme: 'coral',
  coverIllustration: 'culinary-spread',
  summary:
    'Laper tapi tetap mau jago Bahasa Inggris? Yuk bareng Bubu belajar mendeskripsikan rasa makanan favorit (spicy, savory, sweet, crunchy), memesan di kantin, dan menulis resep nasi goreng!',
  learningObjectives: [
    'Menggunakan kata sifat rasa dan tekstur (spicy, savory, sweet, crunchy) untuk mendeskripsikan makanan.',
    'Memahami dialog sederhana saat memesan makanan (ordering food) di kantin atau restoran.',
    'Membedakan Countable Nouns dan Uncountable Nouns pada bahan masakan.',
    'Melengkapi langkah resep sederhana menggunakan Imperative / Action Verbs (heat, add, stir, serve).',
  ],
  tags: ['Culinary', 'Adjectives', 'Recipes', 'Imperative Verbs', 'Bahasa Inggris SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    {
      id: 'cul-s1',
      order: 1,
      type: 'intro',
      title: 'Welcome to Culinary & Me!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      speechLang: 'id-ID',
      dialogueText:
        'Halo sobat Kelas 7! Kali ini Bubu ajak kamu wisata kuliner Nusantara sambil upgrade skill Bahasa Inggris. Dari Nasi Goreng sampai Kerupuk, yuk belajar cara mendeskripsikannya!',
      teacherPrompt:
        'Tanyakan ke siswa dalam Bahasa Inggris: "What is your favorite Indonesian food? How does it taste?"',
      mainContent: {
        heading: 'Culinary & Me: Describing Taste & Recipes',
        subheading: 'Bahasa Inggris SMP Kelas 7 • Semester 1 • Fase D',
        body: 'Di bab ini, kita akan belajar kosakata rasa & tekstur makanan, cara memesan menu dengan sopan, hingga menulis resep singkat pakai action verbs!',
        highlightFact:
          'Tip: Klik tombol "Dengarkan Bubu 🔊" di setiap scene untuk melatih pelafalan (pronunciation) Bahasa Inggris!',
      },
      visualIllustration: 'culinary-spread',
    },
    {
      id: 'cul-s2',
      order: 2,
      type: 'story',
      title: 'Break Time at the School Canteen!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      speechLang: 'en-US',
      dialogueText:
        'It is break time! Raka goes to the canteen and says: "Excuse me, I would like a plate of spicy fried rice and crunchy crackers, please!"',
      teacherPrompt:
        'Ajak dua siswa membacakan dialog memesan makanan di kantin dengan ekspresi ramah ("I would like..., please!").',
      mainContent: {
        heading: 'Ordering Food Politely',
        body: 'Perhatikan ungkapan sopan yang dipakai Raka saat memesan di kantin:',
        bulletPoints: [
          '"Excuse me, I would like..." → Permisi, saya ingin memesan...',
          '"A plate of fried rice" → Sepiring nasi goreng.',
          '"How much is it?" → Berapa harganya?',
        ],
      },
      visualIllustration: 'culinary-spread',
    },
    {
      id: 'cul-s3',
      order: 3,
      type: 'content',
      title: 'Taste & Texture Adjectives',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Let us learn four awesome food adjectives! Spicy for sambal, savory for warm soto, sweet for martabak, and crunchy for kerupuk!',
      teacherPrompt:
        'Ucapkan 4 kata sifat (spicy, savory, sweet, crunchy) dan minta siswa menirukan pelafalannya bersama-sama.',
      mainContent: {
        heading: 'Kata Sifat Rasa & Tekstur Makanan',
        bulletPoints: [
          '🌶️ Spicy (pedas) → "The sambal is very spicy!"',
          '🍲 Savory (gurih) → "Chicken soto tastes warm and savory."',
          '🍰 Sweet (manis) → "Sweet martabak is my favorite snack."',
          '🍘 Crunchy (renyah) → "The kerupuk is super crunchy!"',
        ],
      },
      visualIllustration: 'taste-adjectives',
    },
    {
      id: 'cul-s4',
      order: 4,
      type: 'question',
      title: 'Quiz: Ordering Food at the Canteen',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'thinking',
      speechLang: 'en-US',
      dialogueText:
        'Quick check! Look at the canteen dialogue below. Which reply is the most polite and natural for ordering food?',
      teacherPrompt:
        'Bacakan pertanyaan dan keempat opsi dalam Bahasa Inggris, lalu ajak kelas memilih jawaban paling sopan.',
      mainContent: {
        heading: 'Choose the Best Canteen Dialogue!',
        subheading: 'Pilih ungkapan memesan makanan yang paling tepat!',
      },
      visualIllustration: 'culinary-spread',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Seller: "Good morning! What would you like to order?" — Student: "___"',
        options: [
          { id: 'a', label: 'I would like a bowl of savory bakso, please.', emoji: '🍜' },
          { id: 'b', label: 'Give me bakso right now!', emoji: '😠' },
          { id: 'c', label: 'I am sleeping in the kitchen.', emoji: '😴' },
          { id: 'd', label: 'My pencil is crunchy.', emoji: '✏️' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Awesome! "I would like ..., please." adalah cara paling sopan dan natural untuk memesan makanan dalam Bahasa Inggris.',
        feedbackIncorrect:
          'Not quite! Cari kalimat yang sopan menggunakan "I would like... please" dan menyebut nama makanan.',
        hint: 'Ungkapan sopan memesan makanan biasanya memakai "I would like..." dan diakhiri "please".',
      },
    },
    {
      id: 'cul-s5',
      order: 5,
      type: 'explanation',
      title: 'Countable vs Uncountable & Imperative Verbs',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      speechLang: 'id-ID',
      dialogueText:
        'Sebelum bikin resep, ada 2 grammar penting yang gampang banget diingat: benda yang bisa dihitung vs tidak bisa dihitung, plus kata kerja perintah!',
      teacherPrompt:
        'Tanyakan ke siswa: "Telur (egg) bisa dihitung 1, 2, 3 (countable). Kalau minyak goreng (oil) dan nasi (rice)?" (uncountable!).',
      mainContent: {
        heading: 'Grammar Kunci untuk Resep',
        bulletPoints: [
          'Countable Nouns (bisa dihitung): two eggs, three shallots, a plate of rice.',
          'Uncountable Nouns (tidak dihitung satuan): some oil, a little salt, a spoon of soy sauce.',
          'Imperative / Action Verbs (kata kerja perintah di awal langkah resep): Heat (panaskan), Add (tambahkan), Stir (aduk), Serve (sajikan).',
        ],
      },
      visualIllustration: 'fried-rice-recipe',
    },
    {
      id: 'cul-s6',
      order: 6,
      type: 'activity',
      title: 'Chef Challenge: Complete the Fried Rice Recipe!',
      backgroundTheme: 'space-purple',
      characterExpression: 'happy',
      speechLang: 'en-US',
      dialogueText:
        'Time to cook! Complete this fried rice recipe step by choosing the right action verb from the word bank!',
      teacherPrompt:
        'Bacakan kalimat resep yang rumpang dan tanyakan arti keempat action verbs (Stir, Sleep, Swim, Read).',
      mainContent: {
        heading: 'Lengkapi Langkah Resep Nasi Goreng',
        subheading: 'Pilih action verb yang tepat untuk memasak!',
      },
      visualIllustration: 'fried-rice-recipe',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Step 3: Add the cooked rice and sweet soy sauce, then ',
        sentenceAfter: ' everything well for three minutes until fragrant.',
        acceptedAnswers: ['stir'],
        wordBank: ['stir', 'sleep', 'jump', 'paint'],
        placeholder: 'Pilih kata kerja...',
        feedbackCorrect:
          'Delicious! "Stir everything well" artinya aduk semuanya hingga rata—pas banget untuk langkah memasak nasi goreng!',
        feedbackIncorrect:
          'Oops, try again! Kita butuh kata kerja memasak yang artinya "mengaduk" di wajan.',
        hint: 'Cari action verb Bahasa Inggris yang artinya "aduk"!',
        isBonus: true,
      },
    },
    {
      id: 'cul-s7',
      order: 7,
      type: 'recap',
      title: 'Quick Recap: Culinary & Me',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      speechLang: 'id-ID',
      dialogueText:
        'Keren! Sekarang kamu nggak cuma jago makan kuliner Nusantara, tapi juga bisa cerita tentang rasa dan resepnya pakai Bahasa Inggris!',
      teacherPrompt:
        'Minta 1 siswa mendeskripsikan makanan kesukaannya dalam 1 kalimat Bahasa Inggris menggunakan spicy/savory/sweet/crunchy.',
      mainContent: {
        heading: 'Ringkasan Culinary & Me',
        bulletPoints: [
          'Taste & Texture: spicy (pedas), savory (gurih), sweet (manis), crunchy (renyah).',
          'Polite Ordering: "I would like a plate of ..., please."',
          'Recipe Grammar: Countable vs Uncountable Nouns & Imperative Verbs (Heat, Add, Stir, Serve).',
        ],
      },
      visualIllustration: 'taste-adjectives',
    },
    {
      id: 'cul-s8',
      order: 8,
      type: 'completion',
      title: 'Bravo, Junior Chef! Lesson Complete!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      speechLang: 'en-US',
      dialogueText:
        'Awesome job, chef! You have mastered describing tastes and writing simple recipes in English. Keep practicing every day!',
      teacherPrompt:
        'Beri tepuk tangan untuk kelas! Ajak siswa menuliskan 3 langkah resep minuman favorit mereka dalam Bahasa Inggris.',
      mainContent: {
        heading: 'Congratulations! Culinary & Me Selesai!',
        subheading: 'Skill Bahasa Inggris Kelas 7 yang sudah kamu kuasai:',
        bulletPoints: [
          'Mendeskripsikan rasa & tekstur makanan dengan adjectives.',
          'Memesan makanan secara sopan dalam Bahasa Inggris.',
          'Menggunakan imperative verbs dalam teks resep.',
        ],
        highlightFact: 'Lencana "Culinary English Star Fase D" resmi kamu dapatkan!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
