import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  Presentation,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { BackgroundTheme, SceneType } from '../types/lesson';
import { getLessonById } from '../data/lessons';
import { useUser } from '../context/UserContext';
import { DialogueBubble } from '../components/lesson/DialogueBubble';
import { LessonIllustration } from '../components/lesson/LessonIllustration';
import { InteractiveActivity } from '../components/interactive/InteractiveActivity';
import { KikiMascot } from '../components/ui/KikiMascot';
import { StoryCard } from '../components/ui/StoryCard';
import { TactileButton } from '../components/ui/TactileButton';

const themeBg: Record<BackgroundTheme, string> = {
  'space-purple': 'bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#6D28D9] text-white border-[#7C3AED]',
  'space-midnight': 'bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4C1D95] text-white border-[#6366F1]',
  'sunny-meadow': 'bg-gradient-to-br from-[#FEF9C3] via-[#FEF3C7] to-[#D1FAE5] text-[#2E1065] border-[#FACC15]',
  'ocean-sky': 'bg-gradient-to-br from-[#E0F2FE] via-[#BAE6FD] to-[#F3E8FF] text-[#2E1065] border-[#38BDF8]',
  'coral-sunset': 'bg-gradient-to-br from-[#FFE4E6] via-[#FFEDD5] to-[#FEF9C3] text-[#2E1065] border-[#FB7185]',
  'mint-forest': 'bg-gradient-to-br from-[#D1FAE5] via-[#CCFBF1] to-[#E0F2FE] text-[#2E1065] border-[#34D399]',
  'lavender-book': 'bg-gradient-to-br from-[#FAF5FF] via-[#F3E8FF] to-[#E0F2FE] text-[#2E1065] border-[#C4B5FD]',
};

const sceneTypeLabel: Record<SceneType, string> = {
  intro: 'Pembukaan',
  story: 'Cerita',
  content: 'Materi Inti',
  explanation: 'Penjelasan',
  'deep-dive': 'Bedah Konsep',
  'case-study': 'Studi Kasus',
  question: 'Kuis Interaktif',
  activity: 'Aktivitas Seru',
  recap: 'Rangkuman',
  completion: 'Selesai!',
};

export function LessonPlayerPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { userRole } = useUser();
  const navigate = useNavigate();

  const lesson = lessonId ? getLessonById(lessonId) : undefined;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedIndices, setCompletedIndices] = useState<number[]>([]);

  if (!lesson) {
    return (
      <div className="bg-storybook-dots min-h-[calc(100vh-5rem)] flex items-center justify-center p-6">
        <StoryCard className="p-8 max-w-md text-center flex flex-col items-center gap-4">
          <KikiMascot expression="thinking" size="md" />
          <h1 className="font-display font-bold text-2xl text-[#2E1065]">
            Materi Tidak Ditemukan
          </h1>
          <Link to="/katalog">
            <TactileButton variant="primary">Kembali ke Katalog</TactileButton>
          </Link>
        </StoryCard>
      </div>
    );
  }

  const effectiveRole = userRole ?? 'student';
  const scene = lesson.scenes[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === lesson.scenes.length - 1;
  const isDark =
    scene.backgroundTheme === 'space-purple' ||
    scene.backgroundTheme === 'space-midnight';

  const markComplete = (idx: number) => {
    setCompletedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const handleNext = () => {
    markComplete(currentIndex);
    if (!isLast) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (!isFirst) {
      setCurrentIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setCompletedIndices([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-storybook-dots min-h-[calc(100vh-5rem)] py-6 px-4 sm:px-6 pb-16">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Top Control Strip */}
        <div className="bg-white rounded-3xl border-2 border-[#EDE9FE] px-4 py-3.5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-pop-soft">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(`/materi/${lesson.id}`)}
              className="p-2 rounded-xl bg-[#FAF5FF] text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors cursor-pointer shrink-0"
              aria-label="Kembali ke detail materi"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-[#7C3AED] truncate">
                {lesson.subject} • Kelas {lesson.grade} SD
              </p>
              <h1 className="font-display font-bold text-base sm:text-lg text-[#2E1065] truncate">
                {lesson.title}
              </h1>
            </div>
          </div>

          {/* Progress Rail */}
          <div className="flex items-center gap-1.5 flex-1 max-w-md w-full">
            {lesson.scenes.map((s, idx) => {
              const isCurrent = idx === currentIndex;
              const isDone = completedIndices.includes(idx) || idx < currentIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  title={`Scene ${s.order}: ${s.title}`}
                  className={`flex-1 h-3 rounded-full transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-[#FACC15] ring-4 ring-[#FACC15]/30 scale-y-110'
                      : isDone
                        ? 'bg-[#34D399] hover:bg-[#10B981]'
                        : 'bg-[#DDD6FE] hover:bg-[#C4B5FD]'
                  }`}
                />
              );
            })}
          </div>

          <span className="text-xs sm:text-sm font-extrabold text-[#6B21A8]/75 shrink-0">
            Scene {currentIndex + 1} / {lesson.scenes.length}
          </span>
        </div>

        {/* Interactive Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className={`rounded-3xl border-2 border-b-[6px] p-5 sm:p-7 lg:p-8 shadow-lg ${themeBg[scene.backgroundTheme]}`}
          >
            {/* Scene Header Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="inline-flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#FACC15] text-[#2E1065] font-display font-bold text-xs sm:text-sm border-2 border-[#CA8A04]">
                  Scene {scene.order}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold border-2 ${
                    isDark
                      ? 'bg-white/15 border-white/25 text-white'
                      : 'bg-white border-[#DDD6FE] text-[#6D28D9]'
                  }`}
                >
                  {sceneTypeLabel[scene.type]}
                </span>
              </div>

              {effectiveRole === 'teacher' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#38BDF8] text-[#082F49] text-xs font-extrabold">
                  <Presentation className="w-3.5 h-3.5" />
                  Mode Proyektor Guru
                </span>
              )}
            </div>

            {/* 16:9 Two-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Illustration + Bubu Dialogue */}
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-3xl overflow-hidden border-4 border-white/80 shadow-md bg-white">
                  <LessonIllustration illustration={scene.visualIllustration} />
                </div>

                <DialogueBubble
                  expression={scene.characterExpression}
                  dialogueText={scene.dialogueText}
                  teacherPrompt={scene.teacherPrompt}
                  userRole={effectiveRole}
                />
              </div>

              {/* Right: Main Content & Interaction */}
              <div className="lg:col-span-7 space-y-5">
                <div className="bg-white/95 text-[#2E1065] rounded-3xl p-5 sm:p-6 border-2 border-[#EDE9FE] shadow-sm space-y-4">
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#5B21B6] leading-tight">
                      {scene.mainContent.heading}
                    </h2>
                    {scene.mainContent.subheading && (
                      <p className="text-sm font-extrabold text-[#7C3AED] mt-1">
                        {scene.mainContent.subheading}
                      </p>
                    )}
                  </div>

                  {scene.mainContent.body && (
                    <p className="text-base sm:text-lg font-semibold text-[#2E1065]/80 leading-relaxed">
                      {scene.mainContent.body}
                    </p>
                  )}

                  {scene.mainContent.bulletPoints && (
                    <ul className="space-y-2.5 pt-1">
                      {scene.mainContent.bulletPoints.map((point, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 p-3 rounded-2xl bg-[#FAF5FF] border border-[#EDE9FE] text-sm sm:text-base font-bold text-[#2E1065]"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#7C3AED] text-white text-xs font-display font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {scene.mainContent.highlightFact && (
                    <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FEF9C3] border-2 border-[#FDE047] text-[#713F12] text-sm sm:text-base font-extrabold">
                      <Sparkles className="w-5 h-5 shrink-0 text-[#CA8A04] mt-0.5" />
                      <span>{scene.mainContent.highlightFact}</span>
                    </div>
                  )}
                </div>

                {scene.interaction && (
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-[#C4B5FD] shadow-md text-[#2E1065]">
                    <InteractiveActivity
                      key={scene.id}
                      interaction={scene.interaction}
                      onSolved={() => markComplete(currentIndex)}
                    />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <TactileButton
            variant="white"
            size="md"
            disabled={isFirst}
            leftIcon={<ArrowLeft className="w-5 h-5" />}
            onClick={handlePrev}
          >
            Sebelumnya
          </TactileButton>

          <div className="flex items-center gap-3">
            {isLast ? (
              <>
                <TactileButton
                  variant="yellow"
                  size="md"
                  leftIcon={<RotateCcw className="w-5 h-5" />}
                  onClick={handleRestart}
                >
                  Ulangi Petualangan
                </TactileButton>
                <TactileButton
                  variant="mint"
                  size="md"
                  leftIcon={<Home className="w-5 h-5" />}
                  onClick={() => navigate('/katalog')}
                >
                  Kembali ke Katalog
                </TactileButton>
              </>
            ) : (
              <TactileButton
                variant={completedIndices.includes(currentIndex) ? 'mint' : 'primary'}
                size="md"
                rightIcon={
                  completedIndices.includes(currentIndex) ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <ArrowRight className="w-5 h-5" />
                  )
                }
                onClick={handleNext}
              >
                Lanjut ke Scene {currentIndex + 2}
              </TactileButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
