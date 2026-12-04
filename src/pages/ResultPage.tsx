import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Star,
  XCircle,
  Zap,
} from 'lucide-react';
import { getLessonById } from '../data/lessons';
import { useUser } from '../context/UserContext';
import type { LearningResultState } from './LearningPage';
import { KikiMascot } from '../components/ui/KikiMascot';
import { StoryCard } from '../components/ui/StoryCard';
import { Badge } from '../components/ui/Badge';
import { TactileButton } from '../components/ui/TactileButton';
import { playFanfare } from '../utils/soundManager';

function readFallbackResult(lessonId: string): LearningResultState | null {
  try {
    const raw = sessionStorage.getItem(`kelas_kita_result_${lessonId}`);
    if (!raw) return null;
    return JSON.parse(raw) as LearningResultState;
  } catch {
    return null;
  }
}

export const ResultPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { userName } = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  const lesson = lessonId ? getLessonById(lessonId) : undefined;
  const routeState = location.state as LearningResultState | null;
  const savedResult = lessonId ? readFallbackResult(lessonId) : null;
  const result = routeState ?? savedResult;

  useEffect(() => {
    playFanfare();
  }, []);

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#FAF5FF] bg-storybook-dots flex items-center justify-center p-6">
        <StoryCard className="p-8 max-w-md text-center space-y-4">
          <KikiMascot expression="thinking" size="md" />
          <h1 className="font-display font-bold text-2xl text-[#2E1065]">
            Sertifikat Tidak Ditemukan
          </h1>
          <Link to="/katalog">
            <TactileButton variant="primary">Pilih Materi Lain</TactileButton>
          </Link>
        </StoryCard>
      </div>
    );
  }

  const studentName = result?.studentName || userName || 'Penjelajah Cilik';
  const totalInteractive =
    result?.totalInteractive ?? lesson.scenes.filter((s) => Boolean(s.interaction)).length;
  const correctCount = result?.correctCount ?? totalInteractive;
  const wrongCount = result?.wrongCount ?? 0;
  const totalXp = result?.totalXp ?? 20;

  const totalAttempts = correctCount + wrongCount;
  const accuracyPercent =
    totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 100;

  // 3-Star Rating based on accuracy
  const stars = accuracyPercent >= 85 ? 3 : accuracyPercent >= 55 ? 2 : 1;

  // Achievement Badge title based on stars & subject
  const achievementBadge =
    stars === 3
      ? lesson.subject === 'IPA'
        ? 'Penjelajah Cilik Bintang 3'
        : 'Master Petualangan'
      : stars === 2
        ? 'Penjelajah Cilik Hebat'
        : 'Pemberani Pantang Menyerah';

  const kikiMessage =
    stars === 3
      ? `Luar biasa, ${studentName}! Kamu menuntaskan semua tantangan dengan super cemerlang. Aku bangga sekali padamu!`
      : stars === 2
        ? `Keren banget, ${studentName}! Kamu sudah paham banyak hal baru hari ini. Sedikit lagi menuju sempurna!`
        : `Hebat, ${studentName}! Kamu tidak menyerah sampai misi tuntas. Yuk ulangi sekali lagi supaya makin jago!`;

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#FAF5FF] bg-storybook-dots py-10 px-4 sm:px-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, type: 'spring', stiffness: 260, damping: 24 }}
        className="w-full max-w-3xl"
      >
        {/* Festive Digital Certificate Card */}
        <div className="relative bg-white rounded-[2.5rem] border-4 border-[#FACC15] border-b-[10px] border-b-[#CA8A04] shadow-2xl overflow-hidden">
          {/* Decorative Top Banner */}
          <div className="bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#6D28D9] px-6 py-7 text-center text-white relative overflow-hidden">
            <div className="absolute top-3 left-8 w-4 h-4 rounded-full bg-[#FACC15]" />
            <div className="absolute bottom-4 right-10 w-5 h-5 rounded-full bg-[#34D399]" />
            <div className="absolute top-6 right-16 w-3 h-3 rounded-full bg-[#38BDF8]" />

            <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/20 text-xs sm:text-sm font-extrabold uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4 text-[#FACC15]" />
              Sertifikat Petualangan Belajar
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl">
              Selamat, {studentName}! 🎉
            </h1>
            <p className="text-white/90 font-semibold text-sm sm:text-base mt-1">
              Telah berhasil menuntaskan materi <strong>{lesson.title}</strong>
            </p>
          </div>

          <div className="p-6 sm:p-9 space-y-7">
            {/* 3-Star Rating */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center justify-center gap-3 sm:gap-4">
                {[1, 2, 3].map((starNum) => {
                  const earned = starNum <= stars;
                  return (
                    <motion.div
                      key={starNum}
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        delay: 0.15 * starNum,
                        type: 'spring',
                        stiffness: 350,
                        damping: 18,
                      }}
                      className={starNum === 2 ? '-mt-4' : ''}
                    >
                      <Star
                        className={`w-14 h-14 sm:w-16 sm:h-16 drop-shadow-sm ${
                          earned
                            ? 'fill-[#FACC15] text-[#CA8A04]'
                            : 'fill-slate-100 text-slate-300'
                        }`}
                      />
                    </motion.div>
                  );
                })}
              </div>

              {/* Achievement Badge Pill */}
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FEF9C3] border-2 border-[#FACC15] text-[#713F12] font-display font-bold text-base sm:text-lg shadow-xs">
                <Award className="w-5 h-5 text-[#CA8A04]" />
                Lencana: {achievementBadge}
              </div>
            </div>

            {/* Stats Grid: Total XP, Benar, Salah */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-3xl bg-[#F3E8FF] border-2 border-[#DDD6FE] text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#7C3AED] text-white mb-1.5">
                  <Zap className="w-5 h-5 fill-[#FACC15] text-[#FACC15]" />
                </div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#6D28D9]">
                  Total XP
                </p>
                <p className="font-display font-bold text-3xl text-[#2E1065]">
                  +{totalXp} XP
                </p>
              </div>

              <div className="p-4 rounded-3xl bg-[#D1FAE5] border-2 border-[#A7F3D0] text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#10B981] text-white mb-1.5">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#047857]">
                  Jawaban Benar
                </p>
                <p className="font-display font-bold text-3xl text-[#064E3B]">
                  {correctCount}
                </p>
              </div>

              <div className="p-4 rounded-3xl bg-[#FFE4E6] border-2 border-[#FECDD3] text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#FB7185] text-white mb-1.5">
                  <XCircle className="w-5 h-5" />
                </div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#BE123C]">
                  Percobaan Salah
                </p>
                <p className="font-display font-bold text-3xl text-[#881337]">
                  {wrongCount}
                </p>
              </div>
            </div>

            {/* Lesson Meta Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge color={lesson.coverTheme}>{lesson.subject}</Badge>
              <Badge color="slate">
                {lesson.level} Kelas {lesson.grade} · {lesson.phase}
              </Badge>
              <Badge color="mint">Akurasi {accuracyPercent}%</Badge>
            </div>

            {/* Appreciation Message from Bubu */}
            <div className="flex flex-col sm:flex-row items-center gap-4 p-5 rounded-3xl bg-[#FAF5FF] border-2 border-[#DDD6FE]">
              <KikiMascot expression="celebrate" size="md" className="shrink-0" />
              <div className="text-center sm:text-left">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#7C3AED]">
                  Pesan dari Bubu
                </span>
                <p className="font-display font-bold text-base sm:text-lg text-[#2E1065] mt-1 leading-relaxed">
                  “{kikiMessage}”
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 pt-2">
              <TactileButton
                variant="yellow"
                size="lg"
                leftIcon={<RotateCcw className="w-5 h-5" />}
                onClick={() => navigate(`/materi/${lesson.id}/belajar`)}
              >
                Ulangi Materi
              </TactileButton>

              <TactileButton
                variant="primary"
                size="lg"
                leftIcon={<BookOpen className="w-5 h-5" />}
                onClick={() => navigate('/katalog')}
              >
                Pilih Materi Lain
              </TactileButton>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
