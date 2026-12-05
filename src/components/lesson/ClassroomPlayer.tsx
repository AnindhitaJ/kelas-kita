import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  Home,
  Lightbulb,
  List,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type {
  BackgroundTheme,
  Lesson,
  LessonScene,
  SceneInteraction,
  SceneType,
} from '../../types/lesson';
import {
  isSfxMuted,
  playFanfare,
  playPop,
  playSuccess,
  toggleSfxMuted,
} from '../../utils/soundManager';
import {
  getNarrationLangForSubject,
  isSpeechSupported,
  SPEECH_SPEED_RATES,
  speakAsKiki,
  stopNarration,
  type NarrationLang,
  type SpeechSpeed,
} from '../../utils/speechNarration';
import { KikiMascot } from '../ui/KikiMascot';
import { TactileButton } from '../ui/TactileButton';
import { Badge } from '../ui/Badge';
import { LessonIllustration } from './LessonIllustration';
import {
  SegmentedProgressBar,
  groupScenesIntoChapters,
} from './SegmentedProgressBar';
import { KeyTakeawayCard } from './KeyTakeawayCard';

interface ClassroomPlayerProps {
  lesson: Lesson;
  teacherName?: string;
  onExitToCatalog: () => void;
}

const stageBackdropByTheme: Record<BackgroundTheme, string> = {
  'space-purple': 'from-[#FAF5FF] via-[#F3E8FF] to-[#EDE9FE]',
  'space-midnight': 'from-[#EEF2FF] via-[#E0E7FF] to-[#F3E8FF]',
  'sunny-meadow': 'from-[#FEFCE8] via-[#FEF9C3] to-[#ECFDF5]',
  'ocean-sky': 'from-[#F0F9FF] via-[#E0F2FE] to-[#FAF5FF]',
  'coral-sunset': 'from-[#FFF1F2] via-[#FFE4E6] to-[#FEF9C3]',
  'mint-forest': 'from-[#ECFDF5] via-[#D1FAE5] to-[#F0F9FF]',
  'lavender-book': 'from-[#FAF5FF] via-[#F5F3FF] to-[#FFFFFF]',
};

const sceneTypeLabel: Record<SceneType, string> = {
  intro: 'Pembuka',
  story: 'Cerita',
  content: 'Materi Inti',
  explanation: 'Penjelasan',
  'deep-dive': 'Bedah Konsep',
  'case-study': 'Studi Kasus',
  question: 'Tanya Jawab Kelas',
  activity: 'Aktivitas Kelas',
  recap: 'Ulasan Singkat',
  completion: 'Apresiasi Kelas',
};

const CONFETTI_PIECES = [
  { id: 1, x: -160, y: -110, rotate: -45, color: '#FACC15', size: 12 },
  { id: 2, x: -110, y: -150, rotate: 30, color: '#FB7185', size: 10 },
  { id: 3, x: -55, y: -135, rotate: -25, color: '#38BDF8', size: 14 },
  { id: 4, x: 0, y: -165, rotate: 50, color: '#34D399', size: 12 },
  { id: 5, x: 60, y: -140, rotate: -60, color: '#7C3AED', size: 11 },
  { id: 6, x: 115, y: -150, rotate: 35, color: '#FACC15', size: 13 },
  { id: 7, x: 165, y: -105, rotate: -35, color: '#FB7185', size: 10 },
  { id: 8, x: -135, y: -70, rotate: 75, color: '#34D399', size: 9 },
  { id: 9, x: 140, y: -75, rotate: -70, color: '#38BDF8', size: 11 },
  { id: 10, x: -25, y: -120, rotate: 20, color: '#9333EA', size: 10 },
  { id: 11, x: 35, y: -115, rotate: -15, color: '#FACC15', size: 9 },
  { id: 12, x: 85, y: -95, rotate: 45, color: '#34D399', size: 12 },
];

function countWords(text?: string): number {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Estimates natural speaking/reading duration (in ms) for a classroom slide (~132 WPM / 2.2 words/sec),
 * so Auto-Slide paces itself organically even when voice narration is muted/off.
 */
function estimateSlideSpeakingMs(scene: LessonScene, isAnswerRevealed: boolean): number {
  const WORDS_PER_SECOND = 2.2;

  // Phase 2 on interactive slides: time to read the short explanation after revealing answer
  if (scene.interaction && isAnswerRevealed) {
    const words = countWords(scene.interaction.feedbackCorrect);
    const seconds = words / WORDS_PER_SECOND + 2.2;
    return Math.round(Math.min(14, Math.max(4.5, seconds)) * 1000);
  }

  let words =
    countWords(scene.dialogueText) +
    countWords(scene.mainContent.heading) +
    countWords(scene.mainContent.body) +
    countWords(scene.mainContent.highlightFact) +
    countWords(scene.keyTakeaway);

  if (scene.mainContent.bulletPoints) {
    for (const bp of scene.mainContent.bulletPoints) {
      words += countWords(bp);
    }
  }

  if (scene.interaction) {
    if (scene.interaction.type === 'multiple-choice') {
      words += countWords(scene.interaction.prompt);
      for (const opt of scene.interaction.options) {
        words += countWords(opt.label);
      }
    } else if (scene.interaction.type === 'true-false') {
      words += countWords(scene.interaction.statement);
    } else if (scene.interaction.type === 'drag-drop') {
      words += countWords(scene.interaction.prompt);
      for (const item of scene.interaction.items) {
        words += countWords(item.label);
      }
    } else if (scene.interaction.type === 'fill-blank') {
      words +=
        countWords(scene.interaction.sentenceBefore) +
        countWords(scene.interaction.sentenceAfter);
    }
  }

  const thinkingBufferSec = scene.interaction ? 3.5 : 2.0;
  const seconds = words / WORDS_PER_SECOND + thinkingBufferSec;
  return Math.round(Math.min(24, Math.max(5, seconds)) * 1000);
}

export const ClassroomPlayer: React.FC<ClassroomPlayerProps> = ({
  lesson,
  teacherName,
  onExitToCatalog,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const idleTimerRef = useRef<number | null>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [showExitHint, setShowExitHint] = useState(false);
  const [showTeacherTip, setShowTeacherTip] = useState(false);
  const [showSceneDrawer, setShowSceneDrawer] = useState(false);
  const [sfxMuted, setSfxMutedState] = useState<boolean>(() => isSfxMuted());
  const [autoRead, setAutoRead] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoSlide, setAutoSlide] = useState(false);
  const [autoSlideRemainingMs, setAutoSlideRemainingMs] = useState(0);
  const [autoSlideTotalMs, setAutoSlideTotalMs] = useState(0);
  const isSpeakingRef = useRef(false);
  isSpeakingRef.current = isSpeaking;
  const [narrationLang] = useState<NarrationLang>(() =>
    getNarrationLangForSubject(lesson.subject)
  );
  const [speechSpeed, setSpeechSpeed] = useState<SpeechSpeed>('normal');
  const isForeignLangLesson =
    lesson.subject === 'Bahasa Inggris' || lesson.subject === 'Bahasa Jepang';
  const activeSpeechRate = isForeignLangLesson ? SPEECH_SPEED_RATES[speechSpeed] : undefined;

  const speechAvailable = isSpeechSupported();

  const totalScenes = lesson.scenes.length;
  const currentScene: LessonScene = lesson.scenes[sceneIndex];
  const isFirst = sceneIndex === 0;
  const isLast = sceneIndex === totalScenes - 1;
  const isCompletion = currentScene.type === 'completion';
  const hasInteractiveReveal = Boolean(currentScene.interaction);

  const handleToggleSfx = useCallback(() => {
    const nextMuted = toggleSfxMuted();
    setSfxMutedState(nextMuted);
    if (!nextMuted) playPop();
  }, []);

  const effectiveNarrationLang: NarrationLang =
    currentScene.speechLang ?? narrationLang;

  const handleSpeakDialogue = useCallback(() => {
    if (isSpeaking) {
      stopNarration();
      setIsSpeaking(false);
      return;
    }
    speakAsKiki(currentScene.dialogueText, {
      lang: effectiveNarrationLang,
      rate: activeSpeechRate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  }, [activeSpeechRate, currentScene.dialogueText, effectiveNarrationLang, isSpeaking]);

  const handleChangeSpeechSpeed = useCallback(
    (nextSpeed: SpeechSpeed) => {
      playPop();
      setSpeechSpeed(nextSpeed);
      if (isSpeaking) {
        speakAsKiki(currentScene.dialogueText, {
          lang: effectiveNarrationLang,
          rate: SPEECH_SPEED_RATES[nextSpeed],
          onStart: () => setIsSpeaking(true),
          onEnd: () => setIsSpeaking(false),
        });
      }
    },
    [currentScene.dialogueText, effectiveNarrationLang, isSpeaking]
  );

  // Stop speech when scene changes or unmounts; optionally auto-read; play fanfare on completion
  useEffect(() => {
    stopNarration();
    setIsSpeaking(false);

    if (currentScene.type === 'completion') {
      playFanfare();
    }

    if (autoRead && speechAvailable) {
      speakAsKiki(currentScene.dialogueText, {
        lang: effectiveNarrationLang,
        rate: activeSpeechRate,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    }

    return () => {
      stopNarration();
    };
  }, [activeSpeechRate, currentScene.id, currentScene.dialogueText, currentScene.type, autoRead, effectiveNarrationLang, speechAvailable]);

  const triggerRevealAnswer = useCallback(() => {
    playSuccess();
    setIsAnswerRevealed(true);
    setConfettiBurstKey((k) => k + 1);
  }, []);

  const goToNext = useCallback(() => {
    if (hasInteractiveReveal && !isAnswerRevealed) {
      triggerRevealAnswer();
      return;
    }
    if (sceneIndex < totalScenes - 1) {
      playPop();
      setSceneIndex((idx) => idx + 1);
      setIsAnswerRevealed(false);
      setShowTeacherTip(false);
    }
  }, [hasInteractiveReveal, isAnswerRevealed, sceneIndex, totalScenes, triggerRevealAnswer]);

  const goToPrev = useCallback(() => {
    if (sceneIndex > 0) {
      playPop();
      setSceneIndex((idx) => idx - 1);
      setIsAnswerRevealed(false);
      setShowTeacherTip(false);
    }
  }, [sceneIndex]);

  const jumpToScene = useCallback((targetIdx: number) => {
    playPop();
    setSceneIndex(targetIdx);
    setIsAnswerRevealed(false);
    setShowTeacherTip(false);
    setShowSceneDrawer(false);
  }, []);

  const chapters = groupScenesIntoChapters(lesson.scenes);

  // Auto-Slide timer paced by estimated speaking duration per slide (works even with voice OFF)
  useEffect(() => {
    if (!autoSlide) {
      setAutoSlideRemainingMs(0);
      setAutoSlideTotalMs(0);
      return;
    }

    if (isCompletion) {
      setAutoSlide(false);
      setAutoSlideRemainingMs(0);
      setAutoSlideTotalMs(0);
      return;
    }

    const durationMs = estimateSlideSpeakingMs(currentScene, isAnswerRevealed);
    setAutoSlideTotalMs(durationMs);
    setAutoSlideRemainingMs(durationMs);

    const startTime = Date.now();
    const intervalId = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, durationMs - elapsed);
      setAutoSlideRemainingMs(remaining);

      // Advance once speaking duration elapses (and wait if Bubu voice narration is still finishing)
      if (remaining === 0 && !isSpeakingRef.current) {
        window.clearInterval(intervalId);
        goToNext();
      }
    }, 100);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [autoSlide, currentScene, isAnswerRevealed, isCompletion, goToNext]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API may be restricted in some embedded previews
    }
  }, []);

  // Track fullscreen state
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Auto-hide / dim floating controls when cursor is idle
  const wakeControls = useCallback(() => {
    setControlsVisible(true);
    if (idleTimerRef.current) {
      window.clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, 2800);
  }, []);

  useEffect(() => {
    wakeControls();
    return () => {
      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, [wakeControls]);

  // Keyboard shortcuts: ArrowRight / Space, ArrowLeft, F, Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight' || e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        wakeControls();
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        wakeControls();
        goToPrev();
      } else if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        wakeControls();
        if (!isCompletion) {
          playPop();
          setAutoSlide((prev) => !prev);
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        wakeControls();
        void toggleFullscreen();
      } else if (e.key === 'Escape') {
        wakeControls();
        if (!document.fullscreenElement) {
          setShowExitHint(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, isCompletion, toggleFullscreen, wakeControls]);

  const kikiExpression =
    isCompletion || isAnswerRevealed ? 'celebrate' : currentScene.characterExpression;

  return (
    <div
      ref={containerRef}
      onMouseMove={wakeControls}
      onClick={() => {
        if (showExitHint) setShowExitHint(false);
        if (showSceneDrawer) setShowSceneDrawer(false);
      }}
      className="relative w-screen h-screen overflow-hidden bg-[#1E103C] flex items-center justify-center p-2 sm:p-4 lg:p-6 select-none"
    >
      {/* 16:9 Projector-Ready Storybook Stage */}
      <div
        className={`relative w-full max-w-[1440px] max-h-full aspect-video rounded-[2rem] lg:rounded-[2.75rem] border-4 border-[#DDD6FE] border-b-[10px] shadow-2xl overflow-hidden bg-gradient-to-br ${stageBackdropByTheme[currentScene.backgroundTheme]} flex flex-col justify-between`}
      >
        {/* Top Segmented Chapter Progress Bar */}
        <div
          className="px-5 sm:px-8 lg:px-10 pt-3 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          <SegmentedProgressBar
            scenes={lesson.scenes}
            currentIndex={sceneIndex}
            variant="classroom"
            onSelectScene={jumpToScene}
          />
        </div>

        {/* Top Stage Header: Scene Badge + Scene Counter + Quick Return */}
        <div className="px-5 sm:px-8 lg:px-10 pt-3 sm:pt-4 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <Badge color="purple" className="text-xs sm:text-sm lg:text-base px-3.5 py-1">
              {sceneTypeLabel[currentScene.type]}
            </Badge>
            <span className="hidden sm:inline-block font-display font-bold text-sm lg:text-lg text-[#5B21B6]/80 truncate">
              {lesson.title}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {currentScene.teacherPrompt && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTeacherTip((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
                  showTeacherTip
                    ? 'bg-[#FACC15] border-[#CA8A04] text-[#2E1065]'
                    : 'bg-white/90 border-[#DDD6FE] text-[#6D28D9] hover:bg-[#FEF9C3]'
                }`}
                title="Tampilkan atau sembunyikan tips diskusi guru"
              >
                <Lightbulb className="w-4 h-4" />
                <span className="hidden md:inline">Tips Guru</span>
              </button>
            )}

            {/* Auto-Slide Toggle (paced by speaking duration per slide, even when voice is OFF) */}
            {!isCompletion && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  playPop();
                  setAutoSlide((prev) => !prev);
                }}
                title="Auto-Slide otomatis mengikuti durasi bicara per slide (Tekan A)"
                className={`relative overflow-hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
                  autoSlide
                    ? 'bg-[#D1FAE5] border-[#34D399] text-[#064E3B]'
                    : 'bg-white/95 border-[#DDD6FE] text-[#6D28D9] hover:bg-[#F3E8FF]'
                }`}
              >
                {autoSlide && autoSlideTotalMs > 0 && (
                  <span
                    className="pointer-events-none absolute inset-y-0 left-0 bg-[#34D399]/35 transition-[width] duration-100"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round(((autoSlideTotalMs - autoSlideRemainingMs) / autoSlideTotalMs) * 100)
                      )}%`,
                    }}
                  />
                )}
                <span className="relative inline-flex items-center gap-1.5">
                  {autoSlide ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                  <span className="hidden md:inline">
                    {autoSlide
                      ? `Auto-Slide · ${Math.ceil(autoSlideRemainingMs / 1000)}d`
                      : 'Auto-Slide'}
                  </span>
                  {autoSlide && (
                    <span className="md:hidden tabular-nums">
                      {Math.ceil(autoSlideRemainingMs / 1000)}d
                    </span>
                  )}
                </span>
              </button>
            )}

            {/* SFX Mute / Unmute Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleToggleSfx();
              }}
              title={sfxMuted ? 'Nyalakan Efek Suara (SFX)' : 'Matikan Efek Suara (SFX)'}
              aria-label={sfxMuted ? 'Nyalakan Efek Suara' : 'Matikan Efek Suara'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
                sfxMuted
                  ? 'bg-slate-100 border-slate-300 text-slate-500'
                  : 'bg-white/95 border-[#DDD6FE] text-[#6D28D9] hover:bg-[#F3E8FF]'
              }`}
            >
              {sfxMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span className="hidden md:inline">{sfxMuted ? 'SFX Mati' : 'SFX Aktif'}</span>
            </button>

            {/* Elegant Scene Number Indicator */}
            <div className="px-4 py-1.5 rounded-2xl bg-white/95 border-2 border-[#DDD6FE] font-display font-bold text-sm sm:text-base lg:text-lg text-[#5B21B6] shadow-xs">
              {sceneIndex + 1} / {totalScenes}
            </div>
          </div>
        </div>

        {/* Optional Collapsible Teacher Discussion Cue */}
        <AnimatePresence>
          {showTeacherTip && currentScene.teacherPrompt && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-5 sm:mx-8 lg:mx-10 mt-2 px-5 py-3 rounded-2xl bg-[#FEF9C3] border-2 border-[#FACC15] text-[#713F12] flex items-center gap-3 shadow-sm shrink-0"
            >
              <Lightbulb className="w-5 h-5 shrink-0 text-[#CA8A04]" />
              <p className="text-sm sm:text-base lg:text-lg font-bold leading-snug">
                <span className="uppercase text-xs tracking-wider mr-2 font-black">
                  Panduan Guru:
                </span>
                {currentScene.teacherPrompt}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Center Content Area */}
        <div className="relative flex-1 min-h-0 px-5 sm:px-8 lg:px-10 py-3 flex flex-col overflow-y-auto">
          {/* Confetti Burst Layer */}
          <AnimatePresence>
            {(confettiBurstKey > 0 && isAnswerRevealed) || isCompletion ? (
              <MiniConfettiBurst key={`confetti-${sceneIndex}-${confettiBurstKey}`} />
            ) : null}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -32 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="w-full my-auto"
            >
              {isCompletion ? (
                <CompletionStage
                  scene={currentScene}
                  teacherName={teacherName}
                  onFinish={onExitToCatalog}
                />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
                  {/* Left: Large Educational Visual */}
                  <div className="lg:col-span-5 flex items-center justify-center">
                    <div className="w-full max-w-[360px] lg:max-w-none rounded-[1.75rem] bg-white/80 p-2.5 border-4 border-white shadow-pop-soft">
                      <LessonIllustration illustration={currentScene.visualIllustration} />
                    </div>
                  </div>

                  {/* Right: High-Contrast Content & Teacher Interaction */}
                  <div className="lg:col-span-7 space-y-3 lg:space-y-3.5">
                    <div className="space-y-1">
                      <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#2E1065] leading-[1.15]">
                        {currentScene.mainContent.heading}
                      </h1>
                      {currentScene.mainContent.subheading && (
                        <p className="text-sm sm:text-base lg:text-lg font-extrabold text-[#7C3AED]">
                          {currentScene.interaction?.type === 'drag-drop'
                            ? 'Ayo tebak bersama, kartu mana yang cocok ke tiap kotak!'
                            : currentScene.mainContent.subheading}
                        </p>
                      )}
                    </div>

                    {currentScene.mainContent.body && (
                      <p className="text-base sm:text-lg lg:text-xl font-bold text-[#2E1065]/85 leading-snug">
                        {currentScene.mainContent.body}
                      </p>
                    )}

                    {currentScene.mainContent.bulletPoints && (
                      <ul className="space-y-2">
                        {currentScene.mainContent.bulletPoints.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 border-2 border-[#EDE9FE] text-sm sm:text-base lg:text-lg font-extrabold text-[#2E1065] shadow-xs leading-snug"
                          >
                            <CheckCircle2 className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {currentScene.keyTakeaway && (
                      <KeyTakeawayCard
                        text={currentScene.keyTakeaway}
                        tone={currentScene.type === 'deep-dive' ? 'cyan' : 'yellow'}
                        compact
                      />
                    )}

                    {currentScene.mainContent.highlightFact && (
                      <div className="flex items-start gap-2.5 px-4 py-2.5 rounded-2xl bg-[#FEF9C3] border-2 border-[#FACC15] text-[#713F12] font-extrabold text-sm sm:text-base lg:text-lg leading-snug">
                        <Sparkles className="w-5 h-5 shrink-0 text-[#CA8A04] mt-0.5" />
                        <span>{currentScene.mainContent.highlightFact}</span>
                      </div>
                    )}

                    {/* Teacher-Controlled Question / Activity Stage (No Student Input) */}
                    {currentScene.interaction && (
                      <ClassroomInteractionStage
                        interaction={currentScene.interaction}
                        isRevealed={isAnswerRevealed}
                        onReveal={triggerRevealAnswer}
                      />
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Area: Bubu Mascot + Comic Speech Bubble */}
        <div className="px-5 sm:px-8 lg:px-10 pb-3 sm:pb-4 pt-1 shrink-0">
          <div className="flex items-end gap-3 sm:gap-4 max-w-4xl">
            <div className="shrink-0 -mb-1">
              <KikiMascot
                expression={kikiExpression}
                size="sm"
                className="!w-14 !h-14 sm:!w-16 sm:!h-16 lg:!w-20 lg:!h-20"
              />
            </div>

            <div className="relative bg-white rounded-3xl rounded-bl-md border-3 border-[#7C3AED] border-b-[5px] px-4 py-2.5 sm:py-3 shadow-md flex-1">
              {/* Comic bubble tail */}
              <div className="hidden sm:block absolute -left-2.5 bottom-3.5 w-4 h-4 bg-white border-l-3 border-b-3 border-[#7C3AED] rotate-45" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display font-bold text-sm sm:text-base lg:text-lg text-[#2E1065] leading-snug flex-1">
                  <span className="text-[#7C3AED] mr-1.5">Bubu:</span>“
                  {currentScene.dialogueText}”
                </p>

                {speechAvailable && (
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {isForeignLangLesson && (
                      <div
                        className="inline-flex items-center bg-[#FAF5FF] border-2 border-[#DDD6FE] rounded-xl p-0.5"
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
                            onClick={(e) => {
                              e.stopPropagation();
                              handleChangeSpeechSpeed(opt.id);
                            }}
                            className={`px-2 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition-colors ${
                              speechSpeed === opt.id
                                ? 'bg-[#7C3AED] text-white shadow-xs'
                                : 'text-[#6D28D9]/80 hover:bg-[#EDE9FE]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSpeakDialogue();
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold cursor-pointer transition-colors ${
                        isSpeaking
                          ? 'bg-[#FB7185] border-[#E11D48] text-white'
                          : 'bg-[#F3E8FF] border-[#DDD6FE] text-[#6D28D9] hover:bg-[#EDE9FE]'
                      }`}
                    >
                      {isSpeaking ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          Stop
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          Dengarkan Bubu 🔊
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAutoRead((prev) => !prev);
                      }}
                      className={`hidden sm:inline-flex px-2.5 py-1.5 rounded-xl border-2 text-[11px] font-extrabold cursor-pointer transition-colors ${
                        autoRead
                          ? 'bg-[#D1FAE5] border-[#34D399] text-[#064E3B]'
                          : 'bg-white border-[#EDE9FE] text-[#6B21A8]/70 hover:bg-[#FAF5FF]'
                      }`}
                    >
                      Auto: {autoRead ? 'ON' : 'OFF'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Esc Hint Banner (when Esc pressed outside fullscreen) */}
      <AnimatePresence>
        {showExitHint && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white rounded-2xl border-2 border-[#7C3AED] shadow-2xl px-5 py-3 flex items-center gap-4"
          >
            <span className="font-bold text-sm sm:text-base text-[#2E1065]">
              Ingin keluar dari Mode Mengajar?
            </span>
            <TactileButton
              size="sm"
              variant="coral"
              leftIcon={<Home className="w-4 h-4" />}
              onClick={onExitToCatalog}
            >
              Kembali ke Katalog
            </TactileButton>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Scene Jump Drawer for Teachers */}
      <AnimatePresence>
        {showSceneDrawer && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-20 right-4 sm:right-6 z-50 w-[330px] sm:w-[400px] max-h-[70vh] bg-white rounded-3xl border-3 border-[#7C3AED] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-display font-bold text-base">
                <List className="w-5 h-5" />
                Daftar Halaman &amp; Babak ({totalScenes})
              </div>
              <button
                type="button"
                onClick={() => setShowSceneDrawer(false)}
                className="p-1 rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
                aria-label="Tutup daftar halaman"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-4">
              {chapters.map((chapter) => (
                <div key={`${chapter.title}-${chapter.startIndex}`} className="space-y-1.5">
                  <p className="text-[11px] font-black uppercase tracking-wider text-[#7C3AED] px-1">
                    {chapter.title}
                  </p>
                  <div className="space-y-1">
                    {chapter.scenes.map(({ scene, globalIndex }) => {
                      const isActive = globalIndex === sceneIndex;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => jumpToScene(globalIndex)}
                          className={`w-full text-left px-3 py-2 rounded-xl border-2 text-xs sm:text-sm font-bold flex items-center gap-2.5 cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-[#F3E8FF] border-[#7C3AED] text-[#5B21B6]'
                              : 'bg-[#FAF5FF] border-transparent hover:border-[#DDD6FE] text-[#2E1065]'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg font-display font-bold text-xs flex items-center justify-center shrink-0 ${
                              isActive
                                ? 'bg-[#7C3AED] text-white'
                                : 'bg-white border border-[#DDD6FE] text-[#6D28D9]'
                            }`}
                          >
                            {globalIndex + 1}
                          </span>
                          <span className="truncate flex-1">{scene.title}</span>
                          <span className="text-[10px] font-extrabold uppercase opacity-65 shrink-0">
                            {sceneTypeLabel[scene.type]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal Floating Control Bar (Auto-dims when cursor idle) */}
      <div
        onMouseEnter={() => {
          setControlsVisible(true);
          if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
        }}
        onMouseLeave={wakeControls}
        onClick={(e) => e.stopPropagation()}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 transition-all duration-300 ${
          controlsVisible || isCompletion || showExitHint
            ? 'opacity-100 translate-y-0'
            : 'opacity-15 hover:opacity-100 translate-y-1'
        }`}
      >
        <div className="flex items-center gap-2 bg-[#2E1065]/90 backdrop-blur-md text-white px-3 py-2 rounded-2xl border-2 border-white/20 shadow-2xl">
          <button
            type="button"
            onClick={onExitToCatalog}
            title="Kembali ke Katalog (Esc)"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Katalog</span>
          </button>

          <div className="w-px h-6 bg-white/20" />

          <button
            type="button"
            onClick={() => {
              playPop();
              setShowSceneDrawer((prev) => !prev);
            }}
            title="Daftar Halaman & Lompat Babak"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
              showSceneDrawer
                ? 'bg-[#FACC15] text-[#2E1065]'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <List className="w-4 h-4" />
            <span className="hidden sm:inline">Daftar Halaman</span>
          </button>

          <div className="w-px h-6 bg-white/20" />

          <button
            type="button"
            disabled={isFirst}
            onClick={goToPrev}
            title="Halaman Sebelumnya (←)"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:pointer-events-none cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <span className="px-2 font-display font-bold text-sm tabular-nums">
            {sceneIndex + 1}/{totalScenes}
          </span>

          <button
            type="button"
            disabled={isLast && (!hasInteractiveReveal || isAnswerRevealed)}
            onClick={goToNext}
            title={
              hasInteractiveReveal && !isAnswerRevealed
                ? 'Tampilkan Jawaban (Space / →)'
                : 'Halaman Berikutnya (Space / →)'
            }
            className="p-2 rounded-xl bg-[#7C3AED] hover:bg-[#9333EA] disabled:opacity-35 disabled:pointer-events-none cursor-pointer transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="w-px h-6 bg-white/20" />

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            title="Layar Penuh (F)"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="w-5 h-5" />
            ) : (
              <Maximize2 className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------- Teacher-Controlled Interactive Stage (No Student Input) ---------- */

const ClassroomInteractionStage: React.FC<{
  interaction: SceneInteraction;
  isRevealed: boolean;
  onReveal: () => void;
}> = ({ interaction, isRevealed, onReveal }) => {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div className="space-y-4">
      {/* Multiple Choice */}
      {interaction.type === 'multiple-choice' && (
        <div className="space-y-3">
          <p className="text-lg sm:text-xl lg:text-2xl font-extrabold text-[#2E1065]">
            {interaction.prompt}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {interaction.options.map((opt, idx) => {
              const isCorrect = opt.id === interaction.correctOptionId;
              const style = !isRevealed
                ? 'bg-white border-[#DDD6FE] border-b-[#C4B5FD] text-[#2E1065]'
                : isCorrect
                  ? 'bg-[#34D399] border-[#059669] border-b-[#047857] text-[#064E3B] scale-[1.02] shadow-lg'
                  : 'bg-white/55 border-[#E2E8F0] border-b-[#CBD5E1] text-[#2E1065]/45';

              return (
                <div
                  key={opt.id}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl border-2 border-b-4 transition-all duration-300 ${style}`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl font-display font-bold text-lg flex items-center justify-center shrink-0 ${
                      isRevealed && isCorrect
                        ? 'bg-white text-[#047857]'
                        : 'bg-[#F3E8FF] text-[#6D28D9]'
                    }`}
                  >
                    {letters[idx] ?? idx + 1}
                  </span>
                  <span className="text-lg sm:text-xl lg:text-2xl font-extrabold flex-1">
                    {opt.emoji ? `${opt.emoji} ` : ''}
                    {opt.label}
                  </span>
                  {isRevealed && isCorrect && (
                    <CheckCircle2 className="w-7 h-7 text-[#064E3B] shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* True / False */}
      {interaction.type === 'true-false' && (
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-white border-2 border-[#DDD6FE] text-lg sm:text-xl lg:text-2xl font-extrabold text-[#2E1065]">
            “{interaction.statement}”
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: true, label: 'BENAR', emoji: '👍' },
              { value: false, label: 'SALAH', emoji: '🙅' },
            ].map((choice) => {
              const isCorrect = interaction.correctAnswer === choice.value;
              const style = !isRevealed
                ? 'bg-white border-[#DDD6FE] border-b-[#C4B5FD] text-[#2E1065]'
                : isCorrect
                  ? 'bg-[#34D399] border-[#059669] border-b-[#047857] text-[#064E3B] scale-[1.02] shadow-lg'
                  : 'bg-white/55 border-[#E2E8F0] border-b-[#CBD5E1] text-[#2E1065]/40';

              return (
                <div
                  key={choice.label}
                  className={`flex items-center justify-center gap-3 py-4 px-5 rounded-2xl border-2 border-b-4 font-display font-bold text-xl lg:text-2xl transition-all duration-300 ${style}`}
                >
                  <span>{choice.emoji}</span>
                  <span>{choice.label}</span>
                  {isRevealed && isCorrect && <CheckCircle2 className="w-7 h-7" />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Drag-Drop (Oral Classroom Sorting) */}
      {interaction.type === 'drag-drop' && (
        <div className="space-y-3">
          <p className="text-lg sm:text-xl font-extrabold text-[#2E1065]">
            {interaction.prompt}
          </p>

          {/* Before reveal: neutral item chips for teacher to ask students */}
          {!isRevealed && (
            <div className="flex flex-wrap gap-2.5 p-3.5 rounded-2xl bg-white/90 border-2 border-[#DDD6FE]">
              {interaction.items.map((item) => (
                <span
                  key={item.id}
                  className="px-4 py-2 rounded-xl bg-[#FAF5FF] border-2 border-[#C4B5FD] font-extrabold text-base sm:text-lg lg:text-xl text-[#2E1065]"
                >
                  {item.emoji ? `${item.emoji} ` : ''}
                  {item.label}
                </span>
              ))}
            </div>
          )}

          {/* Zones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {interaction.zones.map((zone) => {
              const matchedItems = interaction.items.filter(
                (i) => i.targetZoneId === zone.id
              );
              return (
                <div
                  key={zone.id}
                  className={`p-4 rounded-2xl border-2 border-b-4 transition-all duration-300 ${
                    isRevealed
                      ? 'bg-[#D1FAE5] border-[#34D399] border-b-[#059669]'
                      : 'bg-white/90 border-dashed border-[#A78BFA]'
                  }`}
                >
                  <p className="font-display font-bold text-lg lg:text-xl text-[#2E1065]">
                    {zone.title}
                  </p>
                  {zone.hint && (
                    <p className="text-xs sm:text-sm font-bold text-[#6D28D9]/75 mb-2">
                      {zone.hint}
                    </p>
                  )}

                  {isRevealed ? (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {matchedItems.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#34D399] text-[#064E3B] border-2 border-[#059669] font-extrabold text-base sm:text-lg"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          {item.emoji ? `${item.emoji} ` : ''}
                          {item.label}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-2.5 py-2.5 px-3 rounded-xl bg-[#FAF5FF] border border-dashed border-[#C4B5FD] text-sm font-bold text-[#7C3AED]/75 text-center">
                      ✨ Mana saja yang cocok masuk kotak ini?
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Fill-in-the-Blank */}
      {interaction.type === 'fill-blank' && (
        <div className="space-y-3">
          <div className="p-5 rounded-2xl bg-white border-2 border-[#DDD6FE] text-lg sm:text-xl lg:text-2xl font-extrabold text-[#2E1065] leading-relaxed">
            <span>{interaction.sentenceBefore}</span>
            <span
              className={`inline-flex items-center gap-1.5 mx-1.5 px-4 py-1 rounded-xl border-2 transition-all duration-300 ${
                isRevealed
                  ? 'bg-[#34D399] border-[#059669] text-[#064E3B]'
                  : 'bg-[#FAF5FF] border-dashed border-[#7C3AED] text-[#7C3AED]'
              }`}
            >
              {isRevealed ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  {interaction.acceptedAnswers[0]}
                </>
              ) : (
                '________'
              )}
            </span>
            <span>{interaction.sentenceAfter}</span>
          </div>

          {interaction.wordBank && (
            <div className="flex flex-wrap gap-2.5">
              {interaction.wordBank.map((word) => {
                const isAnswer = interaction.acceptedAnswers.some(
                  (a) => a.toLowerCase() === word.toLowerCase()
                );
                const chipStyle = !isRevealed
                  ? 'bg-white border-[#DDD6FE] text-[#2E1065]'
                  : isAnswer
                    ? 'bg-[#34D399] border-[#059669] text-[#064E3B] scale-105'
                    : 'bg-white/50 border-[#E2E8F0] text-[#2E1065]/40';

                return (
                  <span
                    key={word}
                    className={`px-4 py-2 rounded-xl border-2 font-extrabold text-base sm:text-lg transition-all ${chipStyle}`}
                  >
                    {word}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Teacher Reveal Button OR Short Explanation Box */}
      {!isRevealed ? (
        <div className="pt-1 flex flex-wrap items-center gap-3">
          <TactileButton
            variant="yellow"
            size="lg"
            leftIcon={<Eye className="w-6 h-6" />}
            onClick={onReveal}
          >
            Tampilkan Jawaban
          </TactileButton>
          <span className="text-xs sm:text-sm font-extrabold text-[#6D28D9]/75">
            Atau tekan <kbd className="px-2 py-0.5 rounded bg-white border border-[#DDD6FE]">Space</kbd>
          </span>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="p-4 sm:p-5 rounded-2xl bg-[#D1FAE5] border-2 border-[#34D399] border-b-4 border-b-[#059669] text-[#064E3B] space-y-1 shadow-sm"
        >
          <div className="flex items-center gap-2 font-display font-bold text-base sm:text-lg uppercase tracking-wide">
            <Lightbulb className="w-5 h-5 text-[#047857]" />
            Penjelasan Singkat
          </div>
          <p className="text-base sm:text-lg lg:text-xl font-extrabold leading-snug">
            {interaction.feedbackCorrect}
          </p>
        </motion.div>
      )}
    </div>
  );
};

/* ---------- Completion Appreciation Screen ---------- */

const CompletionStage: React.FC<{
  scene: LessonScene;
  teacherName?: string;
  onFinish: () => void;
}> = ({ scene, teacherName, onFinish }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full max-w-[360px] rounded-[2rem] bg-white p-4 border-4 border-[#FACC15] shadow-xl">
          <LessonIllustration illustration={scene.visualIllustration} />
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FACC15] text-[#2E1065] font-display font-bold text-sm sm:text-base border-2 border-[#CA8A04]">
          <Award className="w-5 h-5" />
          Apresiasi Kelas Hebat!
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2E1065] leading-tight">
          {scene.mainContent.heading}
        </h1>

        <p className="text-lg sm:text-xl font-bold text-[#4C1D95]/85">
          Tepuk tangan meriah untuk seluruh kelas
          {teacherName ? ` bersama ${teacherName}` : ''}! 👏🎉
        </p>

        {scene.mainContent.bulletPoints && (
          <ul className="space-y-2 text-left">
            {scene.mainContent.bulletPoints.slice(0, 3).map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 px-4 py-2 rounded-2xl bg-white/95 border-2 border-[#EDE9FE] text-sm sm:text-base lg:text-lg font-extrabold text-[#2E1065]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="pt-2 flex justify-center lg:justify-start">
          <TactileButton
            variant="mint"
            size="xl"
            leftIcon={<Home className="w-6 h-6" />}
            onClick={onFinish}
          >
            Selesai Mengajar
          </TactileButton>
        </div>
      </div>
    </div>
  );
};

/* ---------- Lightweight Framer Motion Confetti Burst ---------- */

const MiniConfettiBurst: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-20">
    {CONFETTI_PIECES.map((piece) => (
      <motion.span
        key={piece.id}
        initial={{ opacity: 1, x: 0, y: 20, scale: 0.4, rotate: 0 }}
        animate={{
          opacity: [1, 1, 0],
          x: piece.x * 1.6,
          y: [20, piece.y, piece.y + 120],
          scale: [0.4, 1.15, 0.8],
          rotate: piece.rotate * 4,
        }}
        transition={{ duration: 1.35, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          width: piece.size,
          height: piece.size,
          backgroundColor: piece.color,
          borderRadius: piece.id % 2 === 0 ? '9999px' : '3px',
        }}
      />
    ))}
  </div>
);
