import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { MultipleChoiceInteraction } from '../../types/lesson';

interface MultipleChoiceProps {
  interaction: MultipleChoiceInteraction;
  isSolved: boolean;
  onAttempt: (isCorrect: boolean) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export const MultipleChoice: React.FC<MultipleChoiceProps> = ({
  interaction,
  isSolved,
  onAttempt,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [wrongIds, setWrongIds] = useState<string[]>([]);

  const handleSelect = (optionId: string) => {
    if (isSolved) return;
    setSelectedId(optionId);
    const correct = optionId === interaction.correctOptionId;
    if (!correct && !wrongIds.includes(optionId)) {
      setWrongIds((prev) => [...prev, optionId]);
    }
    onAttempt(correct);
  };

  return (
    <div className="space-y-4">
      <p className="font-display font-bold text-lg sm:text-xl text-[#2E1065] leading-snug">
        {interaction.prompt}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {interaction.options.map((opt, idx) => {
          const isCorrectOption = opt.id === interaction.correctOptionId;
          const isSelected = selectedId === opt.id;
          const wasTriedWrong = wrongIds.includes(opt.id);

          let cardClass =
            'bg-white hover:bg-[#FAF5FF] text-[#2E1065] border-[#DDD6FE] border-b-[#C4B5FD]';
          let badgeClass = 'bg-[#F3E8FF] text-[#7C3AED]';

          if (isSolved && isCorrectOption) {
            cardClass =
              'bg-[#34D399] text-[#064E3B] border-[#059669] border-b-[#047857] shadow-md';
            badgeClass = 'bg-white text-[#047857]';
          } else if (isSolved && !isCorrectOption) {
            cardClass =
              'bg-white/60 text-[#2E1065]/45 border-[#E2E8F0] border-b-[#CBD5E1]';
            badgeClass = 'bg-slate-100 text-slate-400';
          } else if (isSelected && !isCorrectOption) {
            cardClass =
              'bg-[#FFE4E6] text-[#9F1239] border-[#FB7185] border-b-[#E11D48]';
            badgeClass = 'bg-[#FB7185] text-white';
          } else if (wasTriedWrong) {
            cardClass =
              'bg-[#FFF1F2] text-[#9F1239]/75 border-[#FECDD3] border-b-[#FDA4AF]';
            badgeClass = 'bg-[#FFE4E6] text-[#BE123C]';
          }

          return (
            <motion.button
              key={opt.id}
              type="button"
              disabled={isSolved}
              whileHover={isSolved ? undefined : { scale: 1.02, y: -2 }}
              whileTap={isSolved ? undefined : { scale: 0.97, y: 2 }}
              transition={{ type: 'spring', stiffness: 480, damping: 24 }}
              onClick={() => handleSelect(opt.id)}
              className={[
                'min-h-[68px] flex items-center gap-3.5 px-4 py-3.5 rounded-2xl border-2 border-b-[5px] text-left transition-colors cursor-pointer select-none',
                'disabled:cursor-default',
                cardClass,
              ].join(' ')}
            >
              <span
                className={`w-10 h-10 rounded-xl font-display font-bold text-lg flex items-center justify-center shrink-0 ${badgeClass}`}
              >
                {OPTION_LETTERS[idx] ?? idx + 1}
              </span>

              <span className="font-extrabold text-base sm:text-lg flex-1 leading-snug">
                {opt.emoji ? `${opt.emoji} ` : ''}
                {opt.label}
              </span>

              {isSolved && isCorrectOption && (
                <CheckCircle2 className="w-6 h-6 text-[#064E3B] shrink-0" />
              )}
              {!isSolved && isSelected && !isCorrectOption && (
                <XCircle className="w-6 h-6 text-[#E11D48] shrink-0" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
