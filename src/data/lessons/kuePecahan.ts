import type { Lesson } from '../../types/lesson';

export const kuePecahanLesson: Lesson = {
  id: 'mat-4-kue-pecahan',
  slug: 'petualangan-kue-pecahan',
  title: 'Petualangan Kue Pecahan',
  subtitle: 'Mengenal pembilang, penyebut, dan pecahan senilai lewat pesta ulang tahun seru!',
  subject: 'Matematika',
  level: 'SD',
  grade: 4,
  semester: 1,
  phase: 'Fase B',
  topics: ['Konsep Pecahan', 'Pembilang & Penyebut', 'Pecahan Senilai'],
  estimatedMinutes: 15,
  coverTheme: 'yellow',
  coverIllustration: 'cake-party',
  summary:
    'Bubu sedang merayakan ulang tahun bersama teman-temannya! Ayo bantu Bubu memotong kue secara adil sambil belajar mengenal pembilang, penyebut, dan rahasia pecahan senilai.',
  learningObjectives: [
    'Memahami konsep pecahan sebagai bagian dari satu keseluruhan yang dibagi sama besar.',
    'Membedakan peran pembilang (angka di atas) dan penyebut (angka di bawah).',
    'Menentukan pecahan senilai menggunakan ilustrasi potongan kue.',
    'Menyelesaikan soal cerita sederhana tentang pembagian pecahan dalam kehidupan sehari-hari.',
  ],
  tags: ['Pecahan', 'Pembilang', 'Penyebut', 'Pecahan Senilai', 'Matematika Kelas 4'],
  isFeatured: true,
  scenes: [
    {
      id: 'kp-scene-1',
      order: 1,
      type: 'intro',
      title: 'Selamat Datang di Pesta Kue Bubu!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Hore! Hari ini pesta ulang tahun Bubu! Ada satu kue tar stroberi besar yang harus kita bagi rata. Yuk belajar pecahan bersama!',
      teacherPrompt:
        'Tanyakan ke siswa: "Kalau kalian punya 1 kue ulang tahun untuk 4 teman, bagaimana cara membaginya agar semua mendapat bagian yang adil?"',
      mainContent: {
        heading: 'Petualangan Kue Pecahan',
        subheading: 'Matematika Kelas 4 • 8 Halaman Interaktif',
        body: 'Saat kita membagi sebuah benda utuh menjadi beberapa bagian yang sama besar, kita sedang menggunakan Pecahan!',
        highlightFact:
          'Syarat utama pecahan: setiap potongan harus sama besar agar adil!',
      },
      visualIllustration: 'cake-party',
    },
    {
      id: 'kp-scene-2',
      order: 2,
      type: 'story',
      title: 'Membagi Kue untuk 4 Sahabat',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'curious',
      dialogueText:
        'Bubu memotong 1 kue bulat utuh menjadi 4 potong yang sama besar. Lalu, 1 potong berwarna merah muda diberikan kepada Dika!',
      teacherPrompt:
        'Tunjuk potongan merah muda pada gambar dan tanyakan: "Ada berapa potong kue seluruhnya? Berapa potong yang diambil Dika?"',
      mainContent: {
        heading: 'Satu dari Empat Bagian (1/4)',
        body: 'Karena 1 kue dibagi menjadi 4 potong sama besar dan Dika mengambil 1 potong, bagian kue milik Dika ditulis 1/4 (dibaca: satu per empat atau seperempat).',
        bulletPoints: [
          '1 kue utuh dipotong menjadi 4 bagian yang sama besar.',
          'Dika mengambil 1 bagian dari 4 bagian tersebut.',
          'Lambang pecahannya adalah 1/4.',
        ],
      },
      visualIllustration: 'cake-sliced',
    },
    {
      id: 'kp-scene-3',
      order: 3,
      type: 'content',
      title: 'Kenalan dengan Pembilang & Penyebut',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Setiap pecahan punya dua angka penting: yang di atas dan yang di bawah. Yuk hafalkan nama kerennya!',
      teacherPrompt:
        'Ajak siswa mengangkat tangan ke atas sambil berseru "Pembilang di atas!" lalu menunjuk ke bawah sambil berseru "Penyebut di bawah!"',
      mainContent: {
        heading: 'Anatomi Pecahan: Pembilang & Penyebut',
        body: 'Perhatikan pecahan 3/4 di samping. Angka di atas dan di bawah memiliki arti berbeda:',
        bulletPoints: [
          'Pembilang (angka di atas, yaitu 3) → menunjukkan jumlah bagian yang diambil atau diwarnai.',
          'Penyebut (angka di bawah, yaitu 4) → menunjukkan jumlah seluruh potongan yang sama besar.',
        ],
        highlightFact: 'Tips mudah ingat: Pem-BILANG ada di atas seperti awan, Penye-BUT ada di bawah seperti rumput!',
      },
      visualIllustration: 'fraction-anatomy',
    },
    {
      id: 'kp-scene-4',
      order: 4,
      type: 'question',
      title: 'Tantangan Bubu: Tebak Pembilangnya!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Coba lihat pecahan pizza 3/4 tadi! Kalau Ibu memotong kue menjadi 8 bagian lalu Sinta memakan 3 potong, berapakah pembilangnya?',
      teacherPrompt:
        'Beri waktu 10 detik bagi siswa untuk berpikir, lalu minta mereka menyebutkan huruf pilihannya serempak.',
      mainContent: {
        heading: 'Kuis Cepat Pembilang & Penyebut',
        subheading: 'Pilih satu jawaban yang paling tepat!',
      },
      visualIllustration: 'math-fractions',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Sebuah kue dipotong menjadi 8 bagian sama besar. Sinta memakan 3 potong (3/8). Angka manakah yang disebut PEMBILANG?',
        options: [
          { id: 'a', label: '3 (bagian yang dimakan)', emoji: '🍰' },
          { id: 'b', label: '8 (jumlah seluruh potongan)', emoji: '🎂' },
          { id: 'c', label: '5 (sisa kue di piring)', emoji: '🍽️' },
          { id: 'd', label: '11 (jumlah angka)', emoji: '🔢' },
        ],
        correctOptionId: 'a',
        feedbackCorrect:
          'Tepat sekali! Pada pecahan 3/8, angka 3 berada di atas sehingga disebut pembilang, sedangkan 8 adalah penyebut.',
        feedbackIncorrect:
          'Belum tepat nih! Ingat, pembilang selalu angka yang berada di bagian ATAS pecahan.',
        hint: 'Pembilang menunjukkan berapa banyak potong kue yang dimakan Sinta!',
      },
    },
    {
      id: 'kp-scene-5',
      order: 5,
      type: 'content',
      title: 'Rahasia Pecahan Senilai',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Eh, lihat dua kue ini! Kue kiri dipotong 2 lalu diambil 1 (1/2). Kue kanan dipotong 4 lalu diambil 2 (2/4). Kok besarnya sama persis ya?',
      teacherPrompt:
        'Tanyakan ke siswa: "Mana yang lebih banyak, 1/2 kue atau 2/4 kue?" Biarkan siswa mengamati warna hijaunya!',
      mainContent: {
        heading: 'Apa Itu Pecahan Senilai?',
        body: 'Pecahan senilai adalah pecahan yang angkanya berbeda, tetapi memiliki ukuran atau nilai yang sama besar.',
        bulletPoints: [
          '1/2 sama besar dengan 2/4 dan 4/8.',
          'Cara mudah mencarinya: kalikan pembilang dan penyebut dengan angka yang sama!',
          'Contoh: (1 × 2) / (2 × 2) = 2/4.',
        ],
        highlightFact: 'Meskipun potongan 2/4 lebih kecil-kecil, total kuenya tetap setengah lingkaran!',
      },
      visualIllustration: 'equivalent-fractions',
    },
    {
      id: 'kp-scene-6',
      order: 6,
      type: 'activity',
      title: 'Misi Lengkapi Resep Pecahan!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Catatan resep kue Bubu ada kata yang hilang! Bantu Bubu memilih kata yang tepat agar resep pecahan ini lengkap ya!',
      teacherPrompt:
        'Bacakan kalimat rumpang dengan lantang, lalu minta seluruh kelas menebak potongan kata yang tepat.',
      mainContent: {
        heading: 'Lengkapi Kalimat Pecahan Senilai',
        subheading: 'Pilih potongan kata yang tepat untuk mengisi bagian kosong!',
      },
      visualIllustration: 'equivalent-fractions',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Pecahan 1/2 memiliki ukuran yang sama besar dengan pecahan ',
        sentenceAfter: ' sehingga keduanya disebut pecahan senilai.',
        acceptedAnswers: ['2/4'],
        wordBank: ['2/4', '1/4', '3/4', '1/3'],
        placeholder: 'Ketik pecahan...',
        feedbackCorrect:
          'Brilian! Karena (1 × 2) / (2 × 2) = 2/4, maka 1/2 dan 2/4 adalah pecahan senilai!',
        feedbackIncorrect:
          'Yuk cek lagi! Jika pembilang dan penyebut pada 1/2 sama-sama dikali 2, hasilnya berapa ya?',
        hint: 'Kalikan angka atas (1) dan angka bawah (2) dengan 2!',
        isBonus: true,
      },
    },
    {
      id: 'kp-scene-7',
      order: 7,
      type: 'recap',
      title: 'Rangkuman Pesta Kue Pecahan',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Asyik! Semua kue sudah terbagi adil dan perut kenyang. Yuk kita ingat lagi 3 ilmu penting yang baru kita pelajari!',
      teacherPrompt:
        'Minta 3 siswa berbeda membacakan masing-masing 1 poin rangkuman dengan suara lantang.',
      mainContent: {
        heading: 'Bekal Ilmu dari Pesta Kue',
        bulletPoints: [
          'Pecahan menyatakan bagian dari benda utuh yang dibagi sama besar.',
          'Angka di atas disebut Pembilang, angka di bawah disebut Penyebut.',
          'Pecahan senilai punya angka berbeda tetapi besar bagiannya sama (contoh: 1/2 = 2/4).',
        ],
        highlightFact: 'Sekarang kamu bisa membagi pizza atau kue ulang tahun dengan super adil!',
      },
      visualIllustration: 'cake-sliced',
    },
    {
      id: 'kp-scene-8',
      order: 8,
      type: 'completion',
      title: 'Misi Tuntas! Kamu Koki Pecahan Hebat!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Yeay!! Pesta ulang tahun Bubu sukses besar! Kamu resmi menjadi Juara Kue Pecahan!',
      teacherPrompt:
        'Ajak seluruh kelas bertepuk tangan meriah! Tanyakan: "Kalau 1/3 dikali 2 atas-bawah, jadi pecahan berapa ya?" sebagai penutup seru.',
      mainContent: {
        heading: 'Selamat! Petualangan Kue Pecahan Selesai!',
        subheading: 'Kamu telah menguasai dasar-dasar pecahan Kelas 4:',
        bulletPoints: [
          'Mengenal lambang pecahan dari potongan kue.',
          'Membedakan Pembilang dan Penyebut tanpa tertukar.',
          'Menemukan pecahan senilai dengan mudah.',
        ],
        highlightFact: 'Lencana "Koki Pecahan Hebat" berhasil kamu raih!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
