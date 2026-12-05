import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Lightbulb,
  Lock,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { getLessonById } from '../data/lessons';
import { useUser } from '../context/UserContext';
import type { BackgroundTheme, LessonScene, SceneType } from '../types/lesson';
import {
  isSfxMuted,
  playFanfare,
  playPop,
  playSuccess,
  playTryAgain,
  toggleSfxMuted,
} from '../utils/soundManager';
import {
  getNarrationLangForSubject,
  isSpeechSupported,
  SPEECH_SPEED_RATES,
  speakAsKiki,
  stopNarration,
  type NarrationLang,
  type SpeechSpeed,
} from '../utils/speechNarration';
import { personalizeStudentDialogue } from '../utils/personalizeText';
import { KikiMascot } from '../components/ui/KikiMascot';
import { StoryCard } from '../components/ui/StoryCard';
import { Badge } from '../components/ui/Badge';
import { TactileButton } from '../components/ui/TactileButton';
import { LessonIllustration } from '../components/lesson/LessonIllustration';
import { SegmentedProgressBar } from '../components/lesson/SegmentedProgressBar';
import { KeyTakeawayCard } from '../components/lesson/KeyTakeawayCard';
import { MultipleChoice } from '../components/interactive/MultipleChoice';
import { TrueFalse } from '../components/interactive/TrueFalse';
import { DragDrop } from '../components/interactive/DragDrop';
import { FillBlank } from '../components/interactive/FillBlank';

export interface LearningResultState {
  lessonId: string;
  studentName: string;
  totalXp: number;
  completionBonusXp: number;
  totalInteractive: number;
  correctCount: number;
  wrongCount: number;
  firstTryCorrectCount: number;
}

const themeBgMap: Record<BackgroundTheme, string> = {
  'space-purple': 'from-[#FAF5FF] via-[#F3E8FF] to-[#EDE9FE]',
  'space-midnight': 'from-[#EEF2FF] via-[#E0E7FF] to-[#F3E8FF]',
  'sunny-meadow': 'from-[#FEFCE8] via-[#FEF9C3] to-[#ECFDF5]',
  'ocean-sky': 'from-[#F0F9FF] via-[#E0F2FE] to-[#FAF5FF]',
  'coral-sunset': 'from-[#FFF1F2] via-[#FFE4E6] to-[#FEF9C3]',
  'mint-forest': 'from-[#ECFDF5] via-[#D1FAE5] to-[#F0F9FF]',
  'lavender-book': 'from-[#FAF5FF] via-[#F5F3FF] to-[#FFFFFF]',
};

const sceneTypeBadge: Record<SceneType, string> = {
  intro: 'Pembuka',
  story: 'Cerita',
  content: 'Materi',
  explanation: 'Penjelasan',
  'deep-dive': 'Bedah Konsep',
  'case-study': 'Studi Kasus',
  question: 'Tantangan Kuis',
  activity: 'Aktivitas Seru',
  recap: 'Ulasan',
  completion: 'Selesai!',
};

function getSceneXpReward(scene: LessonScene): number {
  if (!scene.interaction) return 0;
  if (scene.interaction.isBonus) return 15;
  if (scene.type === 'activity') return 5;
  return 10;
}

export const LearningPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { userName } = useUser();
  const navigate = useNavigate();

  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  const [sceneIndex, setSceneIndex] = useState(0);
  const [xp, setXp] = useState(0);
  const [xpPopup, setXpPopup] = useState<{ amount: number; key: number } | null>(null);
  const [solvedSceneIds, setSolvedSceneIds] = useState<string[]>([]);
  const [wrongSceneIds, setWrongSceneIds] = useState<string[]>([]);
  const [wrongCount, setWrongCount] = useState(0);
  const [feedbackState, setFeedbackState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [kikiBounceKey, setKikiBounceKey] = useState(0);
  const [sfxMuted, setSfxMutedState] = useState<boolean>(() => isSfxMuted());
  const [autoRead, setAutoRead] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [narrationLang, setNarrationLang] = useState<NarrationLang>(() =>
    lesson ? getNarrationLangForSubject(lesson.subject) : 'id-ID'
  );
  const [speechSpeed, setSpeechSpeed] = useState<SpeechSpeed>('normal');
  const isForeignLangLesson =
    lesson?.subject === 'Bahasa Inggris' || lesson?.subject === 'Bahasa Jepang';
  const activeSpeechRate = isForeignLangLesson ? SPEECH_SPEED_RATES[speechSpeed] : undefined;

  const speechAvailable = isSpeechSupported();

  const displayName = userName.trim() || 'Penjelajah Cilik';
  const activeScene = lesson?.scenes[sceneIndex];
  const activeSceneId = activeScene?.id ?? '';
  const activeSceneSpeechLang = activeScene?.speechLang;
  const activeDialogueText = activeScene
    ? personalizeStudentDialogue(
        activeScene.dialogueText,
        displayName,
        activeScene.type,
        Boolean(activeScene.interaction),
        narrationLang
      )
    : '';

  useEffect(() => {
    if (activeSceneSpeechLang) {
      setNarrationLang(activeSceneSpeechLang);
    } else if (lesson) {
      setNarrationLang(getNarrationLangForSubject(lesson.subject));
    }
  }, [activeSceneId, activeSceneSpeechLang, lesson]);

  const handleSpeakDialogue = useCallback(() => {
    if (!activeDialogueText) return;
    if (isSpeaking) {
      stopNarration();
      setIsSpeaking(false);
      return;
    }
    speakAsKiki(activeDialogueText, {
      lang: narrationLang,
      rate: activeSpeechRate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  }, [activeDialogueText, activeSpeechRate, isSpeaking, narrationLang]);

  const handleChangeSpeechSpeed = useCallback(
    (nextSpeed: SpeechSpeed) => {
      playPop();
      setSpeechSpeed(nextSpeed);
      if (isSpeaking && activeDialogueText) {
        speakAsKiki(activeDialogueText, {
          lang: narrationLang,
          rate: SPEECH_SPEED_RATES[nextSpeed],
          onStart: () => setIsSpeaking(true),
          onEnd: () => setIsSpeaking(false),
        });
      }
    },
    [activeDialogueText, isSpeaking, narrationLang]
  );

  // Stop narration on scene change or unmount; trigger auto-read when enabled
  useEffect(() => {
    stopNarration();
    setIsSpeaking(false);

    if (autoRead && activeDialogueText && speechAvailable) {
      speakAsKiki(activeDialogueText, {
        lang: narrationLang,
        rate: activeSpeechRate,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    }

    return () => {
      stopNarration();
    };
  }, [activeSceneId, activeDialogueText, activeSpeechRate, autoRead, narrationLang, speechAvailable]);

  const handleToggleSfx = () => {
    const nextMuted = toggleSfxMuted();
    setSfxMutedState(nextMuted);
    if (!nextMuted) {
      playPop();
    }
  };

  const totalInteractive = useMemo(
    () => (lesson ? lesson.scenes.filter((s) => Boolean(s.interaction)).length : 0),
    [lesson]
  );

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#FAF5FF] bg-storybook-dots flex items-center justify-center p-6">
        <StoryCard accentColor="coral" className="p-8 max-w-md w-full text-center flex flex-col items-center gap-4">
          <KikiMascot expression="thinking" size="md" />
          <h1 className="font-display font-bold text-2xl text-[#2E1065]">
            Materi Tidak Ditemukan
          </h1>
          <Link to="/katalog">
            <TactileButton variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Kembali ke Katalog
            </TactileButton>
          </Link>
        </StoryCard>
      </div>
    );
  }

  const totalScenes = lesson.scenes.length;
  const currentScene = lesson.scenes[sceneIndex];
  const isLastScene = sceneIndex === totalScenes - 1;
  const hasInteraction = Boolean(currentScene.interaction);
  const isCurrentSolved = solvedSceneIds.includes(currentScene.id);

  // Dora-style rule: must solve interaction on question/activity (or any interactive scene) before advancing
  const isNextLocked = hasInteraction && !isCurrentSolved;

  const handleAttempt = (isCorrect: boolean) => {
    if (isCurrentSolved) return;

    if (isCorrect) {
      playSuccess();
      setFeedbackState('correct');
      setKikiBounceKey((k) => k + 1);
      setSolvedSceneIds((prev) =>
        prev.includes(currentScene.id) ? prev : [...prev, currentScene.id]
      );

      // Award XP only on the first successful solve of this scene (prevent point farming)
      const reward = getSceneXpReward(currentScene);
      if (reward > 0) {
        setXp((prev) => prev + reward);
        setXpPopup({ amount: reward, key: Date.now() });
      }
    } else {
      playTryAgain();
      setFeedbackState('wrong');
      setWrongCount((prev) => prev + 1);
      setWrongSceneIds((prev) =>
        prev.includes(currentScene.id) ? prev : [...prev, currentScene.id]
      );
    }
  };

  const handleNext = () => {
    if (isNextLocked) return;
    stopNarration();

    if (isLastScene) {
      playFanfare();
      const completionBonus = 20;
      const finalXp = xp + completionBonus;
      const firstTryCorrectCount = solvedSceneIds.filter(
        (id) => !wrongSceneIds.includes(id)
      ).length;

      const resultPayload: LearningResultState = {
        lessonId: lesson.id,
        studentName: displayName,
        totalXp: finalXp,
        completionBonusXp: completionBonus,
        totalInteractive,
        correctCount: solvedSceneIds.length,
        wrongCount,
        firstTryCorrectCount,
      };

      try {
        sessionStorage.setItem(
          `kelas_kita_result_${lesson.id}`,
          JSON.stringify(resultPayload)
        );
      } catch {
        // Ignore storage errors
      }

      navigate(`/materi/${lesson.id}/hasil`, { state: resultPayload });
      return;
    }

    playPop();
    setSceneIndex((idx) => idx + 1);
    setFeedbackState('idle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const kikiExpression =
    feedbackState === 'correct' || isCurrentSolved || currentScene.type === 'completion'
      ? 'celebrate'
      : feedbackState === 'wrong'
        ? 'thinking'
        : currentScene.characterExpression;

  return (
    <div
      className={`min-h-screen lg:h-screen lg:overflow-hidden overflow-x-hidden bg-gradient-to-br ${themeBgMap[currentScene.backgroundTheme]} flex flex-col`}
    >
      {/* Compact Student Header: Personal Greeting + Colorful Progress Bar + Real-Time XP */}
      <header className="sticky top-0 z-30 shrink-0 bg-white/95 backdrop-blur-md border-b-2 border-[#EDE9FE] shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2 space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            {/* Exit & Greeting */}
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => navigate(`/materi/${lesson.id}`)}
                title="Keluar ke detail materi"
                className="w-9 h-9 rounded-xl bg-[#FAF5FF] hover:bg-[#FFE4E6] text-[#6D28D9] hover:text-[#BE123C] border-2 border-[#EDE9FE] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <p className="font-display font-bold text-sm sm:text-base text-[#2E1065] truncate">
                  Semangat belajar, <span className="text-[#7C3AED]">{displayName}</span>! ✨
                </p>
                <p className="text-[11px] sm:text-xs font-extrabold text-[#6B21A8]/70 truncate">
                  {lesson.title}
                </p>
              </div>
            </div>

            {/* Right: SFX Mute Toggle + Real-Time XP Counter */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleSfx}
                title={sfxMuted ? 'Nyalakan Efek Suara (SFX)' : 'Matikan Efek Suara (SFX)'}
                aria-label={sfxMuted ? 'Nyalakan Efek Suara' : 'Matikan Efek Suara'}
                className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center cursor-pointer transition-colors touch-manipulation ${
                  sfxMuted
                    ? 'bg-slate-100 border-slate-300 text-slate-500'
                    : 'bg-[#F3E8FF] border-[#DDD6FE] text-[#7C3AED] hover:bg-[#EDE9FE]'
                }`}
              >
                {sfxMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>

              <div className="relative">
                <motion.div
                  key={xp}
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.16, 1] }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-2xl bg-[#FEF9C3] border-2 border-[#FACC15] border-b-4 border-b-[#CA8A04] text-[#713F12] font-display font-bold text-sm sm:text-base shadow-xs"
                >
                  <Zap className="w-4 h-4 fill-[#FACC15] text-[#CA8A04]" />
                  <span>{xp} XP</span>
                </motion.div>

                <AnimatePresence>
                  {xpPopup && (
                    <motion.span
                      key={xpPopup.key}
                      initial={{ opacity: 1, y: 0, scale: 0.8 }}
                      animate={{ opacity: 0, y: -28, scale: 1.15 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.1 }}
                      className="pointer-events-none absolute -top-2 right-0 font-display font-bold text-sm text-[#059669] bg-[#D1FAE5] px-2 py-0.5 rounded-full border border-[#34D399]"
                    >
                      +{xpPopup.amount} XP
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Segmented Chapter Progress Bar (Instagram Stories / Duolingo Chapters style) */}
          <SegmentedProgressBar
            scenes={lesson.scenes}
            currentIndex={sceneIndex}
            variant="learning"
          />
        </div>
      </header>

      {/* Main Single-Screen Storybook Stage */}
      <main className="flex-1 min-h-0 max-w-5xl w-full mx-auto px-4 sm:px-6 py-3 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="flex-1 min-h-0 flex flex-col gap-3"
          >
            {/* Central Visual & Content Card (2-column on desktop so everything fits 1 screen) */}
            <StoryCard accentColor="purple" className="flex-1 min-h-0 flex flex-col p-4 sm:p-5 overflow-y-auto">
              {/* Top Scene Badge + Reward Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 shrink-0 border-b border-[#FAF5FF]">
                <div className="flex items-center gap-2 min-w-0">
                  <Badge color={hasInteraction ? 'yellow' : 'purple'}>
                    {sceneTypeBadge[currentScene.type]}
                  </Badge>
                  <span className="text-xs sm:text-sm font-extrabold text-[#6D28D9]/80 truncate">
                    {currentScene.title}
                  </span>
                </div>

                {hasInteraction && !isCurrentSolved && (
                  <Badge color="mint" icon={<Zap className="w-3.5 h-3.5" />}>
                    +{getSceneXpReward(currentScene)} XP
                    {currentScene.interaction?.isBonus ? ' (Bonus!)' : ''}
                  </Badge>
                )}
              </div>

              {/* 2-Column Stage Body on md+ */}
              <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center pt-3">
                {/* Left: Main Visual Illustration */}
                <div className="md:col-span-5 flex items-center justify-center">
                  <div className="w-full max-w-sm rounded-2xl overflow-hidden border-3 border-[#F3E8FF] shadow-sm">
                    <LessonIllustration illustration={currentScene.visualIllustration} />
                  </div>
                </div>

                {/* Right: Heading, Content, Bullets, Key Takeaway & Interactive Quiz */}
                <div className="md:col-span-7 space-y-3">
                  <div className="space-y-1.5 text-center md:text-left">
                    <h1 className="font-display font-bold text-xl sm:text-2xl text-[#2E1065] leading-snug">
                      {currentScene.mainContent.heading}
                    </h1>
                    {currentScene.mainContent.subheading && (
                      <p className="text-xs sm:text-sm font-extrabold text-[#7C3AED]">
                        {currentScene.mainContent.subheading}
                      </p>
                    )}
                    {currentScene.mainContent.body && (
                      <p className="text-sm sm:text-base font-semibold text-[#2E1065]/85 leading-relaxed">
                        {currentScene.mainContent.body}
                      </p>
                    )}
                  </div>

                  {/* Bullet Points */}
                  {currentScene.mainContent.bulletPoints && (
                    <ul className="space-y-1.5">
                      {currentScene.mainContent.bulletPoints.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#FAF5FF] border border-[#EDE9FE] text-xs sm:text-sm font-bold text-[#2E1065]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Key Takeaway Card */}
                  {currentScene.keyTakeaway && (
                    <KeyTakeawayCard
                      text={currentScene.keyTakeaway}
                      tone={currentScene.type === 'deep-dive' ? 'cyan' : 'yellow'}
                    />
                  )}

                  {/* Highlight Fact */}
                  {currentScene.mainContent.highlightFact && (
                    <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FEF9C3] border-2 border-[#FACC15] text-[#713F12] font-bold text-xs sm:text-sm">
                      <Sparkles className="w-4 h-4 shrink-0 text-[#CA8A04] mt-0.5" />
                      <span>{currentScene.mainContent.highlightFact}</span>
                    </div>
                  )}

                  {/* Interactive MVP Components */}
                  {currentScene.interaction && (
                    <div className="pt-1.5 border-t border-[#FAF5FF]">
                      {currentScene.interaction.type === 'multiple-choice' && (
                        <MultipleChoice
                          key={currentScene.id}
                          interaction={currentScene.interaction}
                          isSolved={isCurrentSolved}
                          onAttempt={handleAttempt}
                        />
                      )}
                      {currentScene.interaction.type === 'true-false' && (
                        <TrueFalse
                          key={currentScene.id}
                          interaction={currentScene.interaction}
                          isSolved={isCurrentSolved}
                          onAttempt={handleAttempt}
                        />
                      )}
                      {currentScene.interaction.type === 'drag-drop' && (
                        <DragDrop
                          key={currentScene.id}
                          interaction={currentScene.interaction}
                          isSolved={isCurrentSolved}
                          onAttempt={handleAttempt}
                        />
                      )}
                      {currentScene.interaction.type === 'fill-blank' && (
                        <FillBlank
                          key={currentScene.id}
                          interaction={currentScene.interaction}
                          isSolved={isCurrentSolved}
                          onAttempt={handleAttempt}
                        />
                      )}
                    </div>
                  )}

                  {/* Instant Validation Feedback Banner */}
                  <AnimatePresence>
                    {currentScene.interaction && (isCurrentSolved || feedbackState === 'wrong') && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6 }}
                        className={
                          isCurrentSolved
                            ? 'p-3 sm:p-3.5 rounded-2xl bg-[#D1FAE5] border-2 border-[#34D399] border-b-4 border-b-[#059669] text-[#064E3B] space-y-1'
                            : 'p-3 sm:p-3.5 rounded-2xl bg-[#FFF1F2] border-2 border-[#FB7185] border-b-4 border-b-[#E11D48] text-[#9F1239] space-y-1.5'
                        }
                      >
                        {isCurrentSolved ? (
                          <>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display font-bold text-sm sm:text-base flex items-center gap-1.5">
                                <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                                Benar sekali, {displayName}! Hebat! 🎉
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-white text-[#047857] text-[11px] font-extrabold">
                                +{getSceneXpReward(currentScene)} XP
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-bold leading-snug">
                              {currentScene.interaction.feedbackCorrect}
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="font-display font-bold text-sm sm:text-base">
                              Hampir tepat, {displayName}! Yuk coba lagi ya 😊
                            </p>
                            <p className="text-xs sm:text-sm font-semibold">
                              {currentScene.interaction.feedbackIncorrect}
                            </p>
                            {currentScene.interaction.hint && (
                              <div className="flex items-start gap-2 p-2 rounded-xl bg-white/85 border border-[#FECDD3] text-[#881337] text-xs font-bold">
                                <Lightbulb className="w-3.5 h-3.5 shrink-0 text-[#F59E0B] mt-0.5" />
                                <span>
                                  <strong>Petunjuk Bubu:</strong> {currentScene.interaction.hint}
                                </span>
                              </div>
                            )}
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </StoryCard>

            {/* Bottom Dock: Bubu Dialogue + Next Action Button in 1 Compact Row */}
            <div className="shrink-0 flex flex-col lg:flex-row lg:items-center gap-3">
              {/* Bubu Mascot + Dialogue Bubble */}
              <div className="flex-1 flex items-center gap-3 min-w-0">
                <motion.div
                  key={`kiki-bounce-${kikiBounceKey}`}
                  animate={
                    kikiBounceKey > 0
                      ? { y: [0, -14, 0, -8, 0], scale: [1, 1.08, 1] }
                      : undefined
                  }
                  transition={{ duration: 0.55 }}
                  className="shrink-0"
                >
                  <KikiMascot
                    expression={kikiExpression}
                    size="sm"
                    className="!w-14 !h-14 sm:!w-16 sm:!h-16"
                  />
                </motion.div>

                <div className="flex-1 min-w-0 bg-white rounded-2xl rounded-bl-sm border-2 border-[#DDD6FE] border-b-4 border-b-[#C4B5FD] px-4 py-2.5 shadow-pop-soft space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#7C3AED]">
                      Bubu si Pemandu
                    </span>

                    {speechAvailable && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(lesson.subject === 'Bahasa Inggris' ||
                          lesson.subject === 'Bahasa Jepang') && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                const foreignLang: NarrationLang =
                                  lesson.subject === 'Bahasa Jepang' ? 'ja-JP' : 'en-US';
                                setNarrationLang((prev) =>
                                  prev === foreignLang ? 'id-ID' : foreignLang
                                );
                              }}
                              className="px-2 py-0.5 rounded-lg bg-[#E0F2FE] border border-[#7DD3FC] text-[#0369A1] text-[11px] font-extrabold cursor-pointer touch-manipulation"
                              title="Ganti bahasa suara Bubu"
                            >
                              {narrationLang === 'ja-JP'
                                ? '🇯🇵 JP'
                                : narrationLang === 'en-US'
                                  ? '🇬🇧 EN'
                                  : '🇮🇩 ID'}
                            </button>

                            <div
                              className="inline-flex items-center bg-[#FAF5FF] border border-[#DDD6FE] rounded-lg p-0.5"
                              title="Atur kecepatan suara bahasa asing"
                            >
                              {(
                                [
                                  { id: 'slow', label: '🐢 Pelan' },
                                  { id: 'normal', label: 'Normal' },
                                  { id: 'fast', label: '⚡ Cepat' },
                                ] as const
                              ).map((opt) => (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => handleChangeSpeechSpeed(opt.id)}
                                  className={`px-1.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-extrabold cursor-pointer transition-colors touch-manipulation ${
                                    speechSpeed === opt.id
                                      ? 'bg-[#7C3AED] text-white'
                                      : 'text-[#6D28D9]/80 hover:bg-[#EDE9FE]'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={handleSpeakDialogue}
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg border-2 text-[11px] font-extrabold cursor-pointer transition-colors touch-manipulation ${
                            isSpeaking
                              ? 'bg-[#FB7185] border-[#E11D48] text-white'
                              : 'bg-[#F3E8FF] border-[#DDD6FE] text-[#6D28D9] hover:bg-[#EDE9FE]'
                          }`}
                        >
                          {isSpeaking ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              Hentikan
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3 h-3" />
                              Dengarkan Bubu 🔊
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setAutoRead((prev) => !prev)}
                          className={`px-2 py-0.5 rounded-lg border text-[11px] font-extrabold cursor-pointer transition-colors touch-manipulation ${
                            autoRead
                              ? 'bg-[#D1FAE5] border-[#34D399] text-[#064E3B]'
                              : 'bg-white border-[#EDE9FE] text-[#6B21A8]/70 hover:bg-[#FAF5FF]'
                          }`}
                          title="Bacakan otomatis setiap berpindah halaman"
                        >
                          Auto-Read: {autoRead ? 'ON' : 'OFF'}
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-[#2E1065] leading-snug">
                    “{activeDialogueText}”
                  </p>
                </div>
              </div>

              {/* Next / Lock Button Right Beside Dialogue */}
              <div className="shrink-0 flex justify-center lg:justify-end">
                {isNextLocked ? (
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/90 border-2 border-dashed border-[#C4B5FD] text-xs sm:text-sm font-extrabold text-[#6D28D9]">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>Selesaikan tantangan dulu ya!</span>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full sm:w-auto"
                  >
                    <TactileButton
                      size="lg"
                      variant={isLastScene ? 'mint' : 'primary'}
                      fullWidth
                      onClick={handleNext}
                      leftIcon={isLastScene ? <Award className="w-5 h-5" /> : undefined}
                      rightIcon={<ArrowRight className="w-5 h-5" />}
                    >
                      {isLastScene ? 'Ambil Sertifikat (+20 XP)' : 'Lanjut'}
                    </TactileButton>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};
