import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import type { FillBlankInteraction } from '../../types/lesson';
import { TactileButton } from '../ui/TactileButton';
import { playPop } from '../../utils/soundManager';

interface FillBlankProps {
  interaction: FillBlankInteraction;
  isSolved: boolean;
  onAttempt: (isCorrect: boolean) => void;
}

export const FillBlank: React.FC<FillBlankProps> = ({
  interaction,
  isSolved,
  onAttempt,
}) => {
  const [answer, setAnswer] = useState('');
  const [isWrongState, setIsWrongState] = useState(false);

  const hasWordBank = Boolean(interaction.wordBank && interaction.wordBank.length > 0);

  const handleSelectChip = (word: string) => {
    if (isSolved) return;
    playPop();
    setAnswer(word);
    setIsWrongState(false);
  };

  const handleCheck = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!answer.trim() || isSolved) return;
    const normalized = answer.trim().toLowerCase();
    const isCorrect = interaction.acceptedAnswers.some(
      (acc) => acc.trim().toLowerCase() === normalized
    );
    setIsWrongState(!isCorrect);
    onAttempt(isCorrect);
  };

  return (
    <form onSubmit={handleCheck} className="space-y-4">
      {/* Sentence with tactile blank slot */}
      <div className="p-5 rounded-3xl bg-[#FAF5FF] border-2 border-[#DDD6FE] text-lg sm:text-xl font-extrabold text-[#2E1065] leading-loose">
        <span>{interaction.sentenceBefore}</span>

        {hasWordBank ? (
          <button
            type="button"
            disabled={isSolved || !answer}
            onClick={() => {
              setAnswer('');
              setIsWrongState(false);
            }}
            title={answer && !isSolved ? 'Ketuk untuk mengganti kata' : undefined}
            className={[
              'inline-flex items-center gap-1.5 mx-1.5 px-4 py-1 rounded-2xl border-2 border-b-4 font-display font-bold align-middle transition-all',
              isSolved
                ? 'bg-[#34D399] border-[#059669] text-[#064E3B]'
                : isWrongState
                  ? 'bg-[#FFE4E6] border-[#FB7185] text-[#9F1239] cursor-pointer'
                  : answer
                    ? 'bg-[#FACC15] border-[#CA8A04] text-[#2E1065] cursor-pointer'
                    : 'bg-white border-dashed border-[#7C3AED] text-[#7C3AED]/60 min-w-[120px] justify-center',
            ].join(' ')}
          >
            {isSolved && <CheckCircle2 className="w-5 h-5" />}
            <span>{answer || 'pilih kata...'}</span>
          </button>
        ) : (
          <input
            type="text"
            disabled={isSolved}
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              setIsWrongState(false);
            }}
            placeholder={interaction.placeholder ?? 'ketik di sini...'}
            className={[
              'inline-block mx-1.5 px-3.5 py-1 rounded-2xl border-2 font-display font-bold text-lg w-44 focus:outline-none',
              isSolved
                ? 'bg-[#34D399] border-[#059669] text-[#064E3B]'
                : isWrongState
                  ? 'bg-[#FFE4E6] border-[#FB7185] text-[#9F1239]'
                  : 'bg-white border-[#7C3AED] text-[#2E1065]',
            ].join(' ')}
          />
        )}

        <span>{interaction.sentenceAfter}</span>
      </div>

      {/* Word Bank Chips */}
      {hasWordBank && interaction.wordBank && (
        <div className="space-y-2">
          <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#6D28D9]">
            Pilih Potongan Kata:
          </p>
          <div className="flex flex-wrap gap-2.5">
            {interaction.wordBank.map((word) => {
              const isSelected = answer.toLowerCase() === word.toLowerCase();
              const isCorrectWord = interaction.acceptedAnswers.some(
                (a) => a.toLowerCase() === word.toLowerCase()
              );

              return (
                <motion.button
                  key={word}
                  type="button"
                  disabled={isSolved}
                  whileHover={isSolved ? undefined : { scale: 1.05, y: -2 }}
                  whileTap={isSolved ? undefined : { scale: 0.95, y: 2 }}
                  onClick={() => handleSelectChip(word)}
                  className={[
                    'min-h-[48px] px-5 py-2.5 rounded-2xl border-2 border-b-4 font-display font-bold text-base sm:text-lg cursor-pointer transition-all select-none touch-manipulation',
                    isSolved && isCorrectWord
                      ? 'bg-[#34D399] border-[#059669] text-[#064E3B]'
                      : isSolved
                        ? 'bg-white/50 border-[#E2E8F0] text-[#2E1065]/35 cursor-default'
                        : isSelected
                          ? 'bg-[#7C3AED] border-[#5B21B6] text-white shadow-sm'
                          : 'bg-white hover:bg-[#F3E8FF] border-[#DDD6FE] border-b-[#C4B5FD] text-[#2E1065]',
                  ].join(' ')}
                >
                  {word}
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

      {/* Check & Clear Buttons */}
      {!isSolved && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <TactileButton
            type="submit"
            variant="primary"
            size="md"
            disabled={!answer.trim()}
          >
            Cek Jawaban
          </TactileButton>
          {answer && (
            <TactileButton
              type="button"
              variant="white"
              size="md"
              leftIcon={<RotateCcw className="w-4 h-4" />}
              onClick={() => {
                setAnswer('');
                setIsWrongState(false);
              }}
            >
              Hapus
            </TactileButton>
          )}
        </div>
      )}
    </form>
  );
};
