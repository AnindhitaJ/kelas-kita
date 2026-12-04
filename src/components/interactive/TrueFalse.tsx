import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import type { TrueFalseInteraction } from '../../types/lesson';

interface TrueFalseProps {
  interaction: TrueFalseInteraction;
  isSolved: boolean;
  onAttempt: (isCorrect: boolean) => void;
}

export const TrueFalse: React.FC<TrueFalseProps> = ({
  interaction,
  isSolved,
  onAttempt,
}) => {
  const [selected, setSelected] = useState<boolean | null>(null);

  const handleChoose = (choice: boolean) => {
    if (isSolved) return;
    setSelected(choice);
    onAttempt(choice === interaction.correctAnswer);
  };

  return (
    <div className="space-y-5">
      <div className="p-4 sm:p-5 rounded-3xl bg-[#FAF5FF] border-2 border-[#DDD6FE]">
        <p className="font-display font-bold text-lg sm:text-xl text-[#2E1065] text-center leading-relaxed">
          “{interaction.statement}”
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-5">
        {/* Giant BENAR Button (Mint Green #34D399) */}
        <motion.button
          type="button"
          disabled={isSolved}
          whileHover={isSolved ? undefined : { scale: 1.03, y: -2 }}
          whileTap={isSolved ? undefined : { scale: 0.96, y: 3 }}
          transition={{ type: 'spring', stiffness: 460, damping: 24 }}
          onClick={() => handleChoose(true)}
          className={[
            'min-h-[92px] sm:min-h-[108px] rounded-3xl border-2 border-b-[6px] flex flex-col items-center justify-center gap-1.5 font-display font-bold text-xl sm:text-2xl cursor-pointer transition-all select-none',
            isSolved && !interaction.correctAnswer
              ? 'bg-[#34D399]/35 border-[#6EE7B7] border-b-[#34D399] text-[#064E3B]/50 cursor-default'
              : selected === true && !isSolved
                ? 'bg-[#34D399] border-[#059669] border-b-[#047857] text-[#064E3B] ring-4 ring-[#FACC15]'
                : 'bg-[#34D399] hover:bg-[#10B981] border-[#059669] border-b-[#047857] text-[#064E3B] shadow-md',
          ].join(' ')}
        >
          <span className="w-10 h-10 rounded-full bg-white/85 text-[#047857] flex items-center justify-center shadow-xs">
            <Check className="w-6 h-6 stroke-[3]" />
          </span>
          <span>BENAR</span>
        </motion.button>

        {/* Giant SALAH Button (Coral Pink #FB7185) */}
        <motion.button
          type="button"
          disabled={isSolved}
          whileHover={isSolved ? undefined : { scale: 1.03, y: -2 }}
          whileTap={isSolved ? undefined : { scale: 0.96, y: 3 }}
          transition={{ type: 'spring', stiffness: 460, damping: 24 }}
          onClick={() => handleChoose(false)}
          className={[
            'min-h-[92px] sm:min-h-[108px] rounded-3xl border-2 border-b-[6px] flex flex-col items-center justify-center gap-1.5 font-display font-bold text-xl sm:text-2xl cursor-pointer transition-all select-none',
            isSolved && interaction.correctAnswer
              ? 'bg-[#FB7185]/35 border-[#FDA4AF] border-b-[#FB7185] text-white/70 cursor-default'
              : selected === false && !isSolved
                ? 'bg-[#FB7185] border-[#E11D48] border-b-[#BE123C] text-white ring-4 ring-[#FACC15]'
                : 'bg-[#FB7185] hover:bg-[#F43F5E] border-[#E11D48] border-b-[#BE123C] text-white shadow-md',
          ].join(' ')}
        >
          <span className="w-10 h-10 rounded-full bg-white/90 text-[#BE123C] flex items-center justify-center shadow-xs">
            <X className="w-6 h-6 stroke-[3]" />
          </span>
          <span>SALAH</span>
        </motion.button>
      </div>
    </div>
  );
};
