import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Eye, GraduationCap, Sparkles, X } from 'lucide-react';
import type { EducationLevel, GradeLevel, Subject } from '../../types/lesson';
import { EDUCATION_LEVELS, SUBJECTS_BY_LEVEL } from '../../data/curriculumMap';
import { KikiMascot } from './KikiMascot';
import { TactileButton } from './TactileButton';
import { playPop } from '../../utils/soundManager';

export interface TeacherCatalogPreset {
  level?: EducationLevel;
  subject?: Subject | 'Semua';
  grade?: GradeLevel | 'Semua';
}

interface TeacherSetupModalProps {
  isOpen: boolean;
  teacherName: string;
  onComplete: (preset: TeacherCatalogPreset) => void;
  onViewAll: () => void;
  onClose: () => void;
}

const LEVEL_CARD_STYLE: Record<EducationLevel, string> = {
  SD: 'bg-[#FEF9C3] hover:bg-[#FACC15] border-[#FACC15] border-b-[#CA8A04] text-[#2E1065]',
  SMP: 'bg-[#F3E8FF] hover:bg-[#7C3AED] hover:text-white border-[#C4B5FD] border-b-[#7C3AED] text-[#2E1065]',
  SMA: 'bg-[#EEF2FF] hover:bg-[#4F46E5] hover:text-white border-[#A5B4FC] border-b-[#4F46E5] text-[#2E1065]',
};

const LEVEL_EMOJI: Record<EducationLevel, string> = {
  SD: '🎒',
  SMP: '🧪',
  SMA: '🚀',
};

export const TeacherSetupModal: React.FC<TeacherSetupModalProps> = ({
  isOpen,
  teacherName,
  onComplete,
  onViewAll,
  onClose,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [chosenLevel, setChosenLevel] = useState<EducationLevel | null>(null);
  const [chosenSubject, setChosenSubject] = useState<Subject | 'Semua' | null>(null);

  const levelInfo = chosenLevel
    ? EDUCATION_LEVELS.find((l) => l.level === chosenLevel) ?? null
    : null;
  const subjectsForLevel = chosenLevel ? SUBJECTS_BY_LEVEL[chosenLevel] : [];

  const handleSelectLevel = (level: EducationLevel) => {
    playPop();
    setChosenLevel(level);
    setChosenSubject(null);
    setStep(2);
  };

  const handleSelectSubject = (subject: Subject | 'Semua') => {
    playPop();
    setChosenSubject(subject);
    setStep(3);
  };

  const handleSelectGrade = (grade: GradeLevel | 'Semua') => {
    playPop();
    onComplete({
      level: chosenLevel ?? 'SD',
      subject: chosenSubject ?? 'Semua',
      grade,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#1E103C]/65 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="relative w-full max-w-2xl bg-white rounded-[2.25rem] border-3 border-[#DDD6FE] border-b-[8px] border-b-[#A78BFA] shadow-2xl overflow-hidden"
          >
            {/* Top Header */}
            <div className="bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#6D28D9] px-6 py-5 text-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="bg-white/15 rounded-2xl p-1 shrink-0">
                  <KikiMascot expression="happy" size="sm" className="!w-12 !h-12" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FACC15]">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Persiapan Mengajar · Langkah {step} / 3
                  </div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl leading-tight">
                    {step === 1 && `Halo, ${teacherName}! Mau mengajar tingkat apa?`}
                    {step === 2 && `Pilih Mata Pelajaran (${chosenLevel})`}
                    {step === 3 && `Untuk Kelas Berapa (${chosenLevel})?`}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pop-up"
                className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step Progress Dots */}
            <div className="px-6 pt-4 flex items-center justify-center gap-2">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className={`h-2 rounded-full transition-all ${
                    num === step
                      ? 'w-10 bg-[#7C3AED]'
                      : num < step
                        ? 'w-5 bg-[#34D399]'
                        : 'w-5 bg-[#EDE9FE]'
                  }`}
                />
              ))}
            </div>

            {/* Modal Step Body */}
            <div className="p-6 sm:p-7">
              <AnimatePresence mode="wait">
                {/* STEP 1: PILIH JENJANG / LIHAT SEMUA MATERI DULU */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <p className="text-sm sm:text-base font-bold text-[#2E1065]/75 text-center">
                      Pilih jenjang kelas yang akan Bapak/Ibu ajar agar daftar materi langsung disesuaikan:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {EDUCATION_LEVELS.map((item) => (
                        <motion.button
                          key={item.level}
                          type="button"
                          whileHover={{ y: -3, scale: 1.02 }}
                          whileTap={{ scale: 0.96, y: 2 }}
                          onClick={() => handleSelectLevel(item.level)}
                          className={`p-5 rounded-3xl border-2 border-b-[6px] text-center cursor-pointer transition-colors touch-manipulation ${LEVEL_CARD_STYLE[item.level]}`}
                        >
                          <div className="text-3xl mb-1.5">{LEVEL_EMOJI[item.level]}</div>
                          <div className="font-display font-bold text-2xl">{item.label}</div>
                          <div className="text-xs font-extrabold opacity-80 mt-0.5">
                            {item.rangeLabel} · {item.phasesLabel}
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    {/* Direct shortcut: Lihat Materi Dulu (All) */}
                    <div className="pt-3 border-t-2 border-[#FAF5FF] flex flex-col items-center gap-2">
                      <TactileButton
                        variant="white"
                        size="md"
                        fullWidth
                        leftIcon={<Eye className="w-5 h-5 text-[#7C3AED]" />}
                        onClick={onViewAll}
                      >
                        Lihat Semua Materi Dulu
                      </TactileButton>
                      <span className="text-xs font-bold text-[#6B21A8]/65">
                        Langsung buka seluruh katalog materi tanpa menyaring dulu
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: PILIH MATA PELAJARAN */}
                {step === 2 && chosenLevel && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <p className="text-sm sm:text-base font-bold text-[#2E1065]/75 text-center">
                      Mata pelajaran apa yang ingin diajarkan untuk jenjang <strong>{chosenLevel}</strong>?
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {subjectsForLevel.map((subj) => (
                        <motion.button
                          key={subj}
                          type="button"
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.96, y: 2 }}
                          onClick={() => handleSelectSubject(subj)}
                          className="p-3.5 rounded-2xl bg-[#FAF5FF] hover:bg-[#7C3AED] hover:text-white border-2 border-[#DDD6FE] border-b-4 border-b-[#C4B5FD] hover:border-[#5B21B6] text-[#2E1065] font-display font-bold text-sm sm:text-base text-center cursor-pointer transition-colors touch-manipulation flex items-center justify-center gap-2"
                        >
                          <BookOpen className="w-4 h-4 shrink-0 opacity-75" />
                          <span>{subj}</span>
                        </motion.button>
                      ))}

                      <motion.button
                        type="button"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.96, y: 2 }}
                        onClick={() => handleSelectSubject('Semua')}
                        className="p-3.5 rounded-2xl bg-[#FEF9C3] hover:bg-[#FACC15] border-2 border-[#FDE047] border-b-4 border-b-[#CA8A04] text-[#713F12] font-display font-bold text-sm sm:text-base text-center cursor-pointer transition-colors touch-manipulation flex items-center justify-center gap-1.5"
                      >
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>Semua Mapel</span>
                      </motion.button>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <TactileButton
                        variant="white"
                        size="sm"
                        leftIcon={<ArrowLeft className="w-4 h-4" />}
                        onClick={() => setStep(1)}
                      >
                        Ganti Tingkat
                      </TactileButton>
                      <button
                        type="button"
                        onClick={onViewAll}
                        className="text-xs sm:text-sm font-extrabold text-[#7C3AED] hover:underline cursor-pointer"
                      >
                        Lihat semua materi saja →
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: PILIH KELAS */}
                {step === 3 && levelInfo && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <p className="text-sm sm:text-base font-bold text-[#2E1065]/75 text-center">
                      Terakhir! Untuk kelas berapa materi{' '}
                      <strong>
                        {chosenSubject === 'Semua' ? `Semua Mapel ${chosenLevel}` : chosenSubject}
                      </strong>{' '}
                      ini?
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {levelInfo.grades.map((grade) => (
                        <motion.button
                          key={grade}
                          type="button"
                          whileHover={{ y: -2, scale: 1.03 }}
                          whileTap={{ scale: 0.96, y: 2 }}
                          onClick={() => handleSelectGrade(grade)}
                          className="p-4 rounded-2xl bg-[#D1FAE5] hover:bg-[#34D399] border-2 border-[#6EE7B7] border-b-4 border-b-[#059669] text-[#064E3B] font-display font-bold text-lg sm:text-xl text-center cursor-pointer transition-colors touch-manipulation"
                        >
                          Kelas {grade}
                        </motion.button>
                      ))}

                      <motion.button
                        type="button"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.96, y: 2 }}
                        onClick={() => handleSelectGrade('Semua')}
                        className="p-4 rounded-2xl bg-[#F3E8FF] hover:bg-[#7C3AED] hover:text-white border-2 border-[#DDD6FE] border-b-4 border-b-[#7C3AED] text-[#5B21B6] font-display font-bold text-base sm:text-lg text-center cursor-pointer transition-colors touch-manipulation"
                      >
                        Semua Kelas
                      </motion.button>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <TactileButton
                        variant="white"
                        size="sm"
                        leftIcon={<ArrowLeft className="w-4 h-4" />}
                        onClick={() => setStep(2)}
                      >
                        Ganti Mapel
                      </TactileButton>
                      <button
                        type="button"
                        onClick={onViewAll}
                        className="text-xs sm:text-sm font-extrabold text-[#7C3AED] hover:underline cursor-pointer"
                      >
                        Lihat semua materi saja →
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
