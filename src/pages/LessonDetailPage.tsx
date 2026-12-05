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

  const chapters = groupScenesIntoChapters(lesson.scenes);
  const showChapterHeading = lesson.scenes.some((s) => Boolean(s.chapterTitle));

  return (
    <div className="bg-storybook-dots min-h-[calc(100vh-5rem)] lg:h-[calc(100vh-5rem)] lg:overflow-hidden flex flex-col">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 flex-1 min-h-0 flex flex-col gap-4">
        {/* Compact Top Bar: Back & Quick Role Preview Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-white border-2 border-[#DDD6FE] text-xs sm:text-sm font-extrabold text-[#6D28D9] hover:bg-[#FAF5FF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Katalog
          </Link>

          <div className="inline-flex items-center bg-white rounded-2xl border-2 border-[#DDD6FE] p-1">
            <button
              type="button"
              onClick={() => handleQuickSwitch('teacher')}
              className={`px-3 py-1 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${isTeacher
                ? 'bg-[#7C3AED] text-white'
                : 'text-[#2E1065]/70 hover:text-[#7C3AED]'
                }`}
            >
              Mode Guru
            </button>
            <button
              type="button"
              onClick={() => handleQuickSwitch('student')}
              className={`px-3 py-1 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${!isTeacher
                ? 'bg-[#38BDF8] text-[#082F49]'
                : 'text-[#2E1065]/70 hover:text-[#0284C7]'
                }`}
            >
              Mode Siswa
            </button>
          </div>
        </div>

        {/* Single-Screen Cockpit Grid */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0"
        >
          {/* Left Column: Hero + CTA + Objectives + Teacher Tip */}
          <div className="lg:col-span-7 flex flex-col gap-4 min-h-0">
            {/* Compact Hero Card */}
            <StoryCard accentColor={lesson.coverTheme} className="p-4 sm:p-5 shrink-0">
              <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <div className="w-full sm:w-44 md:w-48 shrink-0 rounded-2xl overflow-hidden border-3 border-[#EDE9FE] shadow-sm">
                  <LessonIllustration illustration={lesson.coverIllustration} />
                </div>

                <div className="flex-1 min-w-0 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge color={lesson.coverTheme}>{lesson.subject}</Badge>
                    <Badge color="slate">
                      {lesson.level} Kls {lesson.grade}
                    </Badge>
                    <Badge color="purple">Sem {lesson.semester}</Badge>
                    <Badge color="cyan">{lesson.phase}</Badge>
                    <Badge color="yellow" icon={<Clock className="w-3 h-3" />}>
                      ±{lesson.estimatedMinutes} mnt
                    </Badge>
                    <Badge color="mint" icon={<Layers className="w-3 h-3" />}>
                      {lesson.isPreviewOnly
                        ? `Preview (${lesson.scenes.length} Halaman)`
                        : `${lesson.scenes.length} Halaman`}
                    </Badge>
                  </div>

                  <h1 className="font-display font-bold text-xl sm:text-2xl text-[#2E1065] leading-snug">
                    {lesson.title}
                  </h1>

                  <p className="text-xs sm:text-sm font-semibold text-[#2E1065]/75 leading-relaxed line-clamp-2">
                    {lesson.summary}
                  </p>

                  {/* Dynamic Action Button */}
                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <TactileButton
                      size="md"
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

                    <span className="text-xs font-bold text-[#6B21A8]/75">
                      {isIdentified
                        ? isTeacher
                          ? `Siap dipresentasikan ${userName}`
                          : `Siap dimainkan ${userName}`
                        : 'Klik untuk langsung mulai!'}
                    </span>
                  </div>
                </div>
              </div>
            </StoryCard>

            {/* Objectives & Teacher Guide Card (fills remaining height cleanly) */}
            <StoryCard className="p-4 sm:p-5 flex-1 min-h-0 flex flex-col gap-3 overflow-y-auto">
              <div className="flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#D1FAE5] text-[#047857] flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </div>
                  <h2 className="font-display font-bold text-lg text-[#2E1065]">
                    Tujuan Pembelajaran
                  </h2>
                </div>
                <div className="hidden sm:flex flex-wrap gap-1.5">
                  {lesson.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="px-2.5 py-0.5 rounded-lg bg-[#FAF5FF] border border-[#DDD6FE] text-[11px] font-extrabold text-[#5B21B6]"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="space-y-2">
                {lesson.learningObjectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#FAF5FF] border border-[#EDE9FE] font-bold text-[#2E1065]/85 text-xs sm:text-sm leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>

              {isTeacher && teacherPrompts.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-[#FEF9C3] border-2 border-[#FDE047] space-y-1.5">
                  <div className="flex items-center gap-2 font-display font-bold text-sm text-[#713F12]">
                    <GraduationCap className="w-4 h-4" />
                    Cuplikan Panduan Guru di Kelas
                  </div>
                  <ul className="space-y-1 text-xs font-bold text-[#713F12]/90">
                    {teacherPrompts.slice(0, 2).map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#A16207]" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </StoryCard>
          </div>

          {/* Right Column: Full-Height Alur Petualangan */}
          <StoryCard className="lg:col-span-5 p-4 sm:p-5 flex flex-col min-h-0 max-h-[520px] lg:max-h-none">
            <div className="flex items-center justify-between gap-2 pb-3 shrink-0 border-b border-[#EDE9FE]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h2 className="font-display font-bold text-lg text-[#2E1065]">
                  Alur Petualangan
                </h2>
              </div>
              <span className="text-xs font-extrabold text-[#7C3AED] bg-[#F3E8FF] px-2.5 py-1 rounded-xl">
                {chapters.length} Babak · {lesson.scenes.length} Halaman
              </span>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto pt-3 pr-1 space-y-3">
              {chapters.map((chapter) => (
                <div key={`${chapter.title}-${chapter.startIndex}`} className="space-y-1.5">
                  {showChapterHeading && (
                    <p className="text-[11px] font-black uppercase tracking-wider text-[#7C3AED] px-1">
                      📖 {chapter.title} ({chapter.scenes.length} halaman)
                    </p>
                  )}
                  <ol className="space-y-1.5">
                    {chapter.scenes.map(({ scene }) => (
                      <li
                        key={scene.id}
                        className="flex items-center gap-2.5 p-2 rounded-xl bg-[#FAF5FF] border border-[#EDE9FE]"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#7C3AED] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                          {scene.order}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-xs sm:text-sm text-[#2E1065] truncate">
                            {scene.title}
                          </p>
                          <p className="text-[11px] font-extrabold text-[#6B21A8]/65 capitalize">
                            {scene.interaction
                              ? `Interaktif: ${scene.interaction.type}`
                              : scene.type}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </StoryCard>
        </motion.div>
      </div>
    </div>
  );
}
