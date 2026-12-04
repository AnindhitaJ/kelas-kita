import type { Lesson } from '../../../types/lesson';

export const smp7MtkS2SudutLesson: Lesson = {
  id: 'smp7-mtk-s2-sudut',
  slug: 'detektif-garis-dan-sudut',
  title: 'Detektif Garis & Sudut',
  subtitle: 'Menguasai sudut berpenyiku (90°), berpelurus (180°), dan misteri dua garis sejajar!',
  subject: 'Matematika',
  level: 'SMP',
  grade: 7,
  semester: 2,
  phase: 'Fase D',
  topics: ['Sudut Berpenyiku & Berpelurus', 'Garis Sejajar & Transversal', 'Sudut Sehadap & Bertolak Belakang'],
  estimatedMinutes: 18,
  coverTheme: 'cyan',
  coverIllustration: 'protractor-angles',
  summary:
    'Dari desain jembatan baja sampai persimpangan jalan raya, semuanya bergantung pada perhitungan sudut yang presisi! Yuk jadi Detektif Garis & Sudut bareng Bubu.',
  learningObjectives: [
    'Menghitung pasangan sudut berpenyiku (jumlah 90°) dan berpelurus (jumlah 180°).',
    'Menentukan besar sudut pelurus jika diketahui salah satu sudutnya.',
    'Mengidentifikasi sudut sehadap dan sudut bertolak belakang pada dua garis sejajar.',
    'Menyelesaikan teka-teki besar sudut pada garis sejajar yang dipotong garis transversal.',
  ],
  tags: ['Garis & Sudut', 'Berpelurus', 'Garis Sejajar', 'Matematika SMP Kelas 7'],
  isFeatured: false,
  scenes: [
    {
      id: 'sdt-s1',
      order: 1,
      type: 'intro',
      title: 'Sudut Ada di Mana-Mana!',
      backgroundTheme: 'ocean-sky',
      characterExpression: 'happy',
      dialogueText:
        'Yo, sobat Kelas 7! Pernah merhatiin sudut lipatan laptop, rangka jembatan, atau persimpangan jalan? Tanpa perhitungan sudut yang tepat, bangunan bisa miring lho. Yuk jadi Detektif Sudut bareng Bubu!',
      teacherPrompt:
        'Ajak siswa menunjuk 2 contoh sudut siku-siku (90°) dan 1 sudut lurus (180°) yang ada di ruang kelas.',
      mainContent: {
        heading: 'Detektif Garis & Sudut',
        subheading: 'Matematika SMP Kelas 7 • Semester 2 • Fase D',
        body: 'Sudut terbentuk ketika dua sinar garis bertemu di satu titik pangkal. Besarnya diukur dalam derajat (°) menggunakan busur derajat.',
        highlightFact:
          'Satu putaran penuh lingkaran adalah 360°, setengah putaran (garis lurus) adalah 180°, dan sudut siku-siku adalah 90°!',
      },
      visualIllustration: 'protractor-angles',
    },
    {
      id: 'sdt-s2',
      order: 2,
      type: 'story',
      title: 'Merancang Jembatan & Persimpangan Jalan',
      backgroundTheme: 'lavender-book',
      characterExpression: 'curious',
      dialogueText:
        'Bayangin kamu arsitek muda yang lagi merancang jalan tol sejajar yang dipotong jalan penghubung (transversal). Kalau satu sudut sudah diukur, ternyata sudut-sudut lainnya bisa langsung ketebak tanpa busur!',
      teacherPrompt:
        'Tanyakan ke kelas: "Kalau dua rel kereta api itu sejajar lalu dilintasi jalan raya miring, apakah kemiringan sudutnya sama di kedua rel?"',
      mainContent: {
        heading: 'Rahasia Arsitek: Hubungan Antarsudut',
        body: 'Insinyur jembatan dan arsitek menggunakan sifat pasangan sudut agar struktur rangka tetap simetris, kokoh, dan aman:',
        bulletPoints: [
          'Sudut pada garis lurus selalu berjumlah tepat 180°.',
          'Sudut pada pojok siku-siku selalu berjumlah tepat 90°.',
          'Garis sejajar yang dipotong garis transversal menghasilkan sudut-sudut kembar!',
        ],
      },
      visualIllustration: 'parallel-transversal',
    },
    {
      id: 'sdt-s3',
      order: 3,
      type: 'content',
      title: 'Sudut Berpenyiku (90°) & Berpelurus (180°)',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'happy',
      dialogueText:
        'Dua rumus wajib yang super gampang diingat! Cek bedanya sudut berpenyiku (komplemen) dan berpelurus (suplemen):',
      teacherPrompt:
        'Latih lisan cepat: "Kalau sudutnya 30°, penyikunya berapa?" (60°). "Kalau pelurusnya?" (150°).',
      mainContent: {
        heading: 'Berpenyiku vs Berpelurus',
        bulletPoints: [
          '📐 Sudut Berpenyiku (Komplemen): ∠A + ∠B = 90°. Contoh: penyiku dari 40° adalah 90° - 40° = 50°.',
          '📏 Sudut Berpelurus (Suplemen): ∠A + ∠B = 180°. Contoh: pelurus dari 100° adalah 180° - 100° = 80°.',
        ],
        highlightFact: 'Tips ingat: Siku-siku = 90° (Berpenyiku), Garis Lurus = 180° (Berpelurus)!',
      },
      visualIllustration: 'protractor-angles',
    },
    {
      id: 'sdt-s4',
      order: 4,
      type: 'question',
      title: 'Misi Hitung Sudut Pelurus!',
      backgroundTheme: 'space-purple',
      characterExpression: 'thinking',
      dialogueText:
        'Waktunya praktik! Lihat busur derajat di samping. Jika salah satu sudut pada garis lurus besarnya 65°, berapakah besar sudut pelurusnya?',
      teacherPrompt:
        'Beri waktu 15 detik bagi siswa menghitung 180° - 65° di kertas atau di kepala.',
      mainContent: {
        heading: 'Hitung Sudut Pelurus dari 65°',
        subheading: 'Pilih angka yang tepat untuk melengkapi persamaan!',
      },
      visualIllustration: 'protractor-angles',
      interaction: {
        type: 'fill-blank',
        sentenceBefore: 'Karena jumlah sudut berpelurus adalah 180°, maka pelurus dari sudut 65° adalah ',
        sentenceAfter: '.',
        acceptedAnswers: ['115°', '115'],
        wordBank: ['115°', '25°', '125°', '95°'],
        placeholder: 'Pilih sudut...',
        feedbackCorrect:
          'Tepat banget! 180° - 65° = 115°. Cek ulang: 65° + 115° = 180° (pas satu garis lurus!).',
        feedbackIncorrect:
          'Belum tepat nih! Ingat, sudut berpelurus totalnya 180°, jadi kurangkan 180° dengan 65°.',
        hint: 'Hitung 180 - 65! (180 - 60 = 120, lalu kurangi 5 lagi!).',
      },
    },
    {
      id: 'sdt-s5',
      order: 5,
      type: 'explanation',
      title: 'Sudut Sehadap & Bertolak Belakang',
      backgroundTheme: 'mint-forest',
      characterExpression: 'curious',
      dialogueText:
        'Sekarang lihat dua garis ungu sejajar yang dipotong garis transversal merah muda! Sudut-sudut yang posisinya kembar ternyata punya besar yang SAMA PERSIS!',
      teacherPrompt:
        'Tunjukkan ∠A dan ∠B (Sehadap) pada gambar: keduanya menghadap ke arah kanan atas yang sama sehingga besarnya sama.',
      mainContent: {
        heading: 'Hubungan Sudut pada Dua Garis Sejajar',
        bulletPoints: [
          'Sudut Sehadap: Menghadap arah yang sama (misal sama-sama kanan atas) → besarnya SAMA (∠A = ∠B).',
          'Sudut Bertolak Belakang: Saling membelakangi di titik perpotongan silang (bentuk X) → besarnya SAMA.',
          'Sudut Dalam Berseberangan: Saling menyeberang di antara dua garis sejajar → besarnya juga SAMA!',
        ],
      },
      visualIllustration: 'parallel-transversal',
    },
    {
      id: 'sdt-s6',
      order: 6,
      type: 'activity',
      title: 'Teka-Teki Sudut Garis Sejajar!',
      backgroundTheme: 'coral-sunset',
      characterExpression: 'happy',
      dialogueText:
        'Tantangan Detektif Terakhir! Dua garis sejajar dipotong garis transversal. Jika ∠A = 120°, berapakah besar ∠B yang SEHADAP dengan ∠A?',
      teacherPrompt:
        'Ajak kelas menjawab bersama dan sebutkan alasan sifat sudutnya (sudut sehadap selalu sama besar).',
      mainContent: {
        heading: 'Pecahkan Teka-Teki Garis Sejajar',
        subheading: 'Gunakan sifat sudut sehadap untuk menemukan jawabannya!',
      },
      visualIllustration: 'parallel-transversal',
      interaction: {
        type: 'multiple-choice',
        prompt:
          'Pada dua garis sejajar yang dipotong garis transversal, diketahui ∠A = 120°. Jika ∠B adalah sudut yang SEHADAP dengan ∠A, maka besar ∠B adalah...',
        options: [
          { id: 'a', label: '60° (180° - 120°)', emoji: '📏' },
          { id: 'b', label: '120° (sama besar dengan ∠A)', emoji: '🎯' },
          { id: 'c', label: '90° (sudut siku-siku)', emoji: '📐' },
          { id: 'd', label: '240° (dua kali ∠A)', emoji: '🔄' },
        ],
        correctOptionId: 'b',
        feedbackCorrect:
          'Brilian, Detektif! Sudut yang sehadap pada dua garis sejajar selalu memiliki besar yang sama, jadi ∠B = ∠A = 120°!',
        feedbackIncorrect:
          'Belum tepat! Ingat sifat sudut sehadap pada garis sejajar: posisinya kembar sehingga besar sudutnya SAMA.',
        hint: 'Sudut sehadap pada garis sejajar selalu sama besar: ∠B = ∠A!',
      },
    },
    {
      id: 'sdt-s7',
      order: 7,
      type: 'recap',
      title: 'Ringkasan Detektif Garis & Sudut',
      backgroundTheme: 'lavender-book',
      characterExpression: 'happy',
      dialogueText:
        'Kasus geometri hari ini terpecahkan dengan mulus! Simpan 3 kunci emas ini buat latihan soal nanti ya.',
      teacherPrompt:
        'Review cepat bersama kelas: sebutkan jumlah sudut berpenyiku (90°), berpelurus (180°), dan sifat sudut sehadap (sama besar).',
      mainContent: {
        heading: 'Bekal Geometri Kelas 7',
        bulletPoints: [
          'Berpenyiku → jumlah 90°; Berpelurus → jumlah 180°.',
          'Sudut bertolak belakang selalu sama besar.',
          'Pada dua garis sejajar, sudut sehadap dan dalam berseberangan sama besar.',
        ],
      },
      visualIllustration: 'protractor-angles',
    },
    {
      id: 'sdt-s8',
      order: 8,
      type: 'completion',
      title: 'Case Closed! Geometry Detective!',
      backgroundTheme: 'sunny-meadow',
      characterExpression: 'celebrate',
      dialogueText:
        'Keren banget! Kamu resmi lulus misi Detektif Garis & Sudut Semester 2. Sampai ketemu di tantangan berikutnya!',
      teacherPrompt:
        'Berikan apresiasi kepada seluruh siswa atas partisipasi aktifnya!',
      mainContent: {
        heading: 'Selamat! Bab Garis & Sudut Tuntas!',
        subheading: 'Kompetensi Fase D yang sudah kamu kuasai:',
        bulletPoints: [
          'Menghitung sudut berpenyiku dan berpelurus dengan akurat.',
          'Mengenali sudut sehadap dan bertolak belakang.',
          'Memecahkan teka-teki sudut pada dua garis sejajar.',
        ],
        highlightFact: 'Lencana "Geometry Detective Fase D" resmi milikmu!',
      },
      visualIllustration: 'trophy-celebration',
    },
  ],
};
