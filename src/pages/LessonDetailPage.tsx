import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  Lightbulb,
  Play,
  Presentation,
  Sparkles,
  Target,
} from 'lucide-react';
import { getLessonById } from '../data/lessons';
import { useUser } from '../context/UserContext';
import { Badge } from '../components/ui/Badge';
import { KikiMascot } from '../components/ui/KikiMascot';
import { StoryCard } from '../components/ui/StoryCard';
import { TactileButton } from '../components/ui/TactileButton';
import { LessonIllustration } from '../components/lesson/LessonIllustration';
import { groupScenesIntoChapters } from '../components/lesson/SegmentedProgressBar';

export function LessonDetailPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { userName, userRole, isIdentified, setIdentity } = useUser();
  const navigate = useNavigate();

  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  if (!lesson) {
    return (
      <div className="bg-storybook-dots min-h-[calc(100vh-5rem)] flex items-center justify-center p-6">
        <StoryCard className="p-8 max-w-md text-center flex flex-col items-center gap-4">
          <KikiMascot expression="thinking" size="md" />
          <h1 className="font-display font-bold text-2xl text-[#2E1065]">
            Materi Tidak Ditemukan
          </h1>
          <p className="text-[#2E1065]/70 font-semibold text-sm">
            Hmm, sepertinya halaman materi yang kamu cari tidak tersedia. Yuk kembali ke katalog!
          </p>
          <Link to="/katalog">
            <TactileButton variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Kembali ke Katalog
            </TactileButton>
          </Link>
        </StoryCard>
      </div>
    );
  }

  const effectiveRole = userRole ?? 'student';
  const isTeacher = effectiveRole === 'teacher';

  const teacherPrompts = lesson.scenes
    .map((s) => s.teacherPrompt)
    .filter((p): p is string => Boolean(p))
    .slice(0, 3);

  const handleStartLesson = () => {
    const targetRoute = isTeacher
      ? `/materi/${lesson.id}/kelas`
      : `/materi/${lesson.id}/belajar`;

    if (!isIdentified) {
      navigate('/identitas', { state: { redirectTo: targetRoute } });
      return;
    }
    navigate(targetRoute);
  };

  const handleQuickSwitch = (newRole: 'teacher' | 'student') => {
    setIdentity(userName || (newRole === 'teacher' ? 'Guru Hebat' : 'Penjelajah Cilik'), newRole);
  };

  return (
    <div className="bg-storybook-dots min-h-[calc(100vh-5rem)] pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {/* Top bar: Back & Quick Role Preview Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border-2 border-[#DDD6FE] text-sm font-extrabold text-[#6D28D9] hover:bg-[#FAF5FF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Katalog
          </Link>

          <div className="inline-flex items-center bg-white rounded-2xl border-2 border-[#DDD6FE] p-1">
            <button
              type="button"
              onClick={() => handleQuickSwitch('teacher')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                isTeacher
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-[#2E1065]/70 hover:text-[#7C3AED]'
              }`}
            >
              Mode Guru
            </button>
            <button
              type="button"
              onClick={() => handleQuickSwitch('student')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                !isTeacher
                  ? 'bg-[#38BDF8] text-[#082F49]'
                  : 'text-[#2E1065]/70 hover:text-[#0284C7]'
              }`}
            >
              Mode Siswa
            </button>
          </div>
        </div>

        {/* Hero Detail Card */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <StoryCard accentColor={lesson.coverTheme} className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border-4 border-[#EDE9FE] shadow-md">
                  <LessonIllustration illustration={lesson.coverIllustration} />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge color={lesson.coverTheme}>{lesson.subject}</Badge>
                  <Badge color="slate">
                    {lesson.level} Kelas {lesson.grade}
                  </Badge>
                  <Badge color="purple">
                    Semester {lesson.semester} ({lesson.semester === 1 ? 'Ganjil' : 'Genap'})
                  </Badge>
                  <Badge color="cyan">{lesson.phase}</Badge>
                  <Badge color="yellow" icon={<Clock className="w-3.5 h-3.5" />}>
                    ±{lesson.estimatedMinutes} Menit
                  </Badge>
                  <Badge color="mint" icon={<Layers className="w-3.5 h-3.5" />}>
                    {lesson.isPreviewOnly
                      ? `Preview Silabus (${lesson.scenes.length} Scene)`
                      : `${lesson.scenes.length} Scene Interaktif`}
                  </Badge>
                </div>

                <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2E1065] leading-tight">
                  {lesson.title}
                </h1>

                <p className="text-base sm:text-lg font-semibold text-[#2E1065]/75 leading-relaxed">
                  {lesson.summary}
                </p>

                {/* Sub-bab Topics */}
                <div className="flex flex-wrap items-center gap-2">
                  {lesson.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1 rounded-xl bg-[#FAF5FF] border border-[#DDD6FE] text-xs font-extrabold text-[#5B21B6]"
                    >
                      📌 {topic}
                    </span>
                  ))}
                </div>

                {/* Dynamic Action Button */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <TactileButton
                    size="lg"
                    variant={isTeacher ? 'primary' : 'cyan'}
                    leftIcon={
                      isTeacher ? (
                        <Presentation className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5" />
                      )
                    }
                    onClick={handleStartLesson}
                  >
                    {isTeacher ? 'Mulai Mengajar' : 'Mulai Belajar'}
                  </TactileButton>

                  <span className="text-xs sm:text-sm font-bold text-[#6B21A8]/70">
                    {isIdentified
                      ? isTeacher
                        ? `Siap dipresentasikan oleh ${userName} (Classroom Mode)`
                        : `Siap dimainkan oleh ${userName} (Self-Learning Mode)`
                      : 'Klik untuk langsung mulai petualangan!'}
                  </span>
                </div>
              </div>
            </div>
          </StoryCard>
        </motion.div>

        {/* Objectives & Scene Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <StoryCard className="lg:col-span-7 p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#D1FAE5] text-[#047857] flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-2xl text-[#2E1065]">
                Tujuan Pembelajaran
              </h2>
            </div>

            <ul className="space-y-3">
              {lesson.learningObjectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF5FF] border border-[#EDE9FE] font-bold text-[#2E1065]/85 text-sm sm:text-base"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>

            {isTeacher && teacherPrompts.length > 0 && (
              <div className="mt-4 p-5 rounded-3xl bg-[#FEF9C3] border-2 border-[#FDE047] space-y-2.5">
                <div className="flex items-center gap-2 font-display font-bold text-lg text-[#713F12]">
                  <GraduationCap className="w-5 h-5" />
                  Cuplikan Panduan Guru di Kelas
                </div>
                <ul className="space-y-2 text-sm font-bold text-[#713F12]/90">
                  {teacherPrompts.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#A16207]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </StoryCard>

          <StoryCard className="lg:col-span-5 p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-2xl text-[#2E1065]">
                Alur Petualangan
              </h2>
            </div>

            <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
              {groupScenesIntoChapters(lesson.scenes).map((chapter) => {
                const showChapterHeading = lesson.scenes.some((s) => Boolean(s.chapterTitle));
                return (
                  <div key={`${chapter.title}-${chapter.startIndex}`} className="space-y-2">
                    {showChapterHeading && (
                      <p className="text-xs font-black uppercase tracking-wider text-[#7C3AED] px-1">
                        📖 {chapter.title} ({chapter.scenes.length} scene)
                      </p>
                    )}
                    <ol className="space-y-2">
                      {chapter.scenes.map(({ scene }) => (
                        <li
                          key={scene.id}
                          className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF5FF] border border-[#EDE9FE]"
                        >
                          <span className="w-8 h-8 rounded-xl bg-[#7C3AED] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                            {scene.order}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-sm text-[#2E1065] truncate">
                              {scene.title}
                            </p>
                            <p className="text-xs font-extrabold text-[#6B21A8]/65 capitalize">
                              {scene.interaction
                                ? `Interaktif: ${scene.interaction.type}`
                                : scene.type}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                );
              })}
            </div>
          </StoryCard>
        </div>
      </div>
    </div>
  );
}
