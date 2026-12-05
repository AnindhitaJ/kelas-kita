import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  GraduationCap,
  Layers,
  Play,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { useUser } from '../context/UserContext';
import { Badge } from '../components/ui/Badge';
import { KikiMascot } from '../components/ui/KikiMascot';
import { StoryCard } from '../components/ui/StoryCard';
import { TactileButton } from '../components/ui/TactileButton';
import { LessonIllustration } from '../components/lesson/LessonIllustration';

export function LandingPage() {
  const { isIdentified } = useUser();
  const navigate = useNavigate();
  const featuredLessons = LESSONS.filter((l) => l.isFeatured).slice(0, 6);

  return (
    <div className="bg-storybook-dots min-h-[calc(100vh-5rem)] pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#FACC15]/20 blur-3xl" />
        <div className="pointer-events-none absolute top-16 -right-16 w-80 h-80 rounded-full bg-[#38BDF8]/20 blur-3xl" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#DDD6FE] shadow-sm text-sm font-extrabold text-[#7C3AED]">
                <Sparkles className="w-4 h-4 text-[#FACC15]" />
                Platform Belajar Interaktif SD, SMP, & SMA (Kurikulum Merdeka)
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#2E1065] leading-[1.12]">
                Belajar Bukan Sekadar{' '}
                <span className="relative inline-block text-[#7C3AED]">
                  Mendengarkan
                  <svg
                    viewBox="0 0 220 14"
                    className="absolute -bottom-2 left-0 w-full h-3 text-[#FACC15]"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M4 10C52 3 168 3 216 10"
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-lg sm:text-xl font-semibold text-[#2E1065]/75 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Ubah pelajaran SD, SMP, dan SMA (Kelas 1–12) jadi pengalaman interaktif yang hidup!
                Satu materi seru yang siap dipakai <strong>Guru di depan kelas</strong>{' '}
                maupun <strong>Siswa belajar mandiri di rumah</strong>—tanpa login ribet.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <TactileButton
                  size="lg"
                  variant="primary"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                  onClick={() => navigate(isIdentified ? '/katalog' : '/identitas')}
                >
                  Mulai Sekarang
                </TactileButton>

                <TactileButton
                  size="lg"
                  variant="yellow"
                  leftIcon={<Play className="w-5 h-5" />}
                  onClick={() => navigate('/materi/sd6-ipas-s1-tatasurya')}
                >
                  Coba Materi Tata Surya
                </TactileButton>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <span className="px-3.5 py-1.5 rounded-2xl bg-white border-2 border-[#EDE9FE] text-xs sm:text-sm font-extrabold text-[#2E1065]/80">
                  ⚡ Tanpa Login & Password
                </span>
                <span className="px-3.5 py-1.5 rounded-2xl bg-white border-2 border-[#EDE9FE] text-xs sm:text-sm font-extrabold text-[#2E1065]/80">
                  🖥️ Siap Proyektor 16:9
                </span>
                <span className="px-3.5 py-1.5 rounded-2xl bg-white border-2 border-[#EDE9FE] text-xs sm:text-sm font-extrabold text-[#2E1065]/80">
                  📱 Ramah HP & Tablet
                </span>
              </div>
            </motion.div>

            {/* Hero Mascot Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <div className="relative w-full max-w-md bg-gradient-to-br from-[#7C3AED] via-[#9333EA] to-[#6D28D9] rounded-[2.5rem] p-6 sm:p-8 border-4 border-[#5B21B6] border-b-[10px] shadow-xl text-white">
                <div className="absolute -top-4 -right-3 bg-[#FACC15] text-[#2E1065] font-display font-bold text-sm px-4 py-1.5 rounded-2xl border-2 border-[#CA8A04] shadow-md rotate-3">
                  Halo, aku Bubu! 👋
                </div>
                <div className="absolute -bottom-4 -left-3 bg-[#34D399] text-[#064E3B] font-display font-bold text-xs sm:text-sm px-4 py-1.5 rounded-2xl border-2 border-[#059669] shadow-md -rotate-2">
                  ✨ 100% Interaktif
                </div>

                <div className="flex flex-col items-center text-center">
                  <KikiMascot expression="happy" size="xl" />
                  <div className="mt-4 bg-white/95 text-[#2E1065] rounded-3xl p-4 border-2 border-[#DDD6FE] shadow-sm w-full">
                    <p className="font-display font-bold text-base sm:text-lg text-[#5B21B6]">
                      “Yuk jelajahi Tata Surya, Pecahan Pizza, dan Dongeng Seru bersama aku!”
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works: Mode Guru vs Mode Siswa */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge color="cyan" className="mb-3">
            Dua Mode, Satu Materi
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2E1065]">
            Cara Kerja Kelas Kita
          </h2>
          <p className="text-[#2E1065]/70 font-semibold mt-2">
            Pilih peranmu sekali di awal, dan tampilan pelajaran langsung menyesuaikan kebutuhanmu!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StoryCard accentColor="purple" className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#7C3AED] border-b-4 border-[#5B21B6] text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <Badge color="purple" className="mb-1">
                  Classroom Mode
                </Badge>
                <h3 className="font-display font-bold text-2xl text-[#2E1065]">
                  Mode Guru (Di Kelas)
                </h3>
              </div>
            </div>

            <p className="mt-4 text-[#2E1065]/75 font-semibold leading-relaxed">
              Dirancang untuk proyektor kelas 16:9. Guru memandu cerita adegan demi adegan,
              memancing diskusi siswa, dan mengajak seluruh kelas menjawab kuis bersama.
            </p>

            <ul className="mt-5 space-y-2.5 text-sm font-bold text-[#2E1065]/85">
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#FACC15] text-[#2E1065] flex items-center justify-center text-xs shrink-0">
                  ✓
                </span>
                Tips mengajar & pemicu diskusi khusus Guru di tiap halaman
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#FACC15] text-[#2E1065] flex items-center justify-center text-xs shrink-0">
                  ✓
                </span>
                Navigasi presentasi cepat antar halaman di depan kelas
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#FACC15] text-[#2E1065] flex items-center justify-center text-xs shrink-0">
                  ✓
                </span>
                Tipografi besar & kontras tinggi terbaca hingga bangku belakang
              </li>
            </ul>
          </StoryCard>

          <StoryCard accentColor="cyan" className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#38BDF8] border-b-4 border-[#0284C7] text-[#082F49] flex items-center justify-center shrink-0">
                <UserRound className="w-7 h-7" />
              </div>
              <div>
                <Badge color="cyan" className="mb-1">
                  Self-Learning Mode
                </Badge>
                <h3 className="font-display font-bold text-2xl text-[#2E1065]">
                  Mode Siswa (Belajar Mandiri)
                </h3>
              </div>
            </div>

            <p className="mt-4 text-[#2E1065]/75 font-semibold leading-relaxed">
              Serasa membaca buku cerita interaktif ditemani Bubu! Siswa dapat mengklik,
              menyeret kartu, dan menjawab kuis dengan umpan balik langsung yang ceria.
            </p>

            <ul className="mt-5 space-y-2.5 text-sm font-bold text-[#2E1065]/85">
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#34D399] text-[#064E3B] flex items-center justify-center text-xs shrink-0">
                  ✓
                </span>
                Umpan balik instan & ramah anak saat menjawab kuis
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#34D399] text-[#064E3B] flex items-center justify-center text-xs shrink-0">
                  ✓
                </span>
                Aktivitas seru: Pilihan Ganda, Benar/Salah, Pilah Kartu, & Lengkapi Kata
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#34D399] text-[#064E3B] flex items-center justify-center text-xs shrink-0">
                  ✓
                </span>
                Responsif & nyaman dimainkan di HP, tablet, maupun laptop
              </li>
            </ul>
          </StoryCard>
        </div>
      </section>

      {/* Popular Lessons Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <Badge color="coral" className="mb-2">
              Materi Populer
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2E1065]">
              Siap Dijelajahi Hari Ini!
            </h2>
          </div>
          <Link to={isIdentified ? '/katalog' : '/identitas'}>
            <TactileButton size="sm" variant="white" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Lihat Semua Materi
            </TactileButton>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredLessons.map((lesson) => (
            <StoryCard
              key={lesson.id}
              hoverable
              accentColor={lesson.coverTheme}
              onClick={() => navigate(`/materi/${lesson.id}`)}
              className="overflow-hidden flex flex-col"
            >
              <div className="p-3 pb-0">
                <div className="rounded-2xl overflow-hidden border-2 border-[#EDE9FE]">
                  <LessonIllustration illustration={lesson.coverIllustration} />
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge color={lesson.coverTheme}>{lesson.subject}</Badge>
                  <Badge color="slate">
                    {lesson.level} Kelas {lesson.grade}
                  </Badge>
                  <Badge color="purple">Sem {lesson.semester}</Badge>
                </div>
                <h3 className="font-display font-bold text-xl text-[#2E1065] leading-snug">
                  {lesson.title}
                </h3>
                <p className="text-sm font-semibold text-[#2E1065]/70 mt-2 line-clamp-2 flex-1">
                  {lesson.subtitle}
                </p>
                <div className="mt-4 pt-3 border-t-2 border-[#FAF5FF] flex items-center justify-between text-xs font-extrabold text-[#6B21A8]/75">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-4 h-4 text-[#7C3AED]" />
                    {lesson.estimatedMinutes} menit
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Layers className="w-4 h-4 text-[#FB7185]" />
                    {lesson.scenes.length} Halaman
                  </span>
                </div>
              </div>
            </StoryCard>
          ))}
        </div>
      </section>
    </div>
  );
}
