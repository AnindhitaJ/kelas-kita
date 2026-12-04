import React from 'react';
import { Lightbulb } from 'lucide-react';
import type { KikiExpression } from '../ui/KikiMascot';
import { KikiMascot } from '../ui/KikiMascot';
import type { UserRole } from '../../types/user';

interface DialogueBubbleProps {
  expression: KikiExpression;
  dialogueText: string;
  teacherPrompt?: string;
  userRole: UserRole;
}

export const DialogueBubble: React.FC<DialogueBubbleProps> = ({
  expression,
  dialogueText,
  teacherPrompt,
  userRole,
}) => {
  return (
    <div className="space-y-3">
      {/* Bubu & Speech Bubble */}
      <div className="flex items-end sm:items-center gap-3 sm:gap-4">
        <div className="shrink-0">
          <KikiMascot expression={expression} size="md" className="!w-20 !h-20 sm:!w-24 sm:!h-24" />
        </div>
        <div className="relative flex-1 bg-white rounded-3xl rounded-bl-md border-2 border-[#DDD6FE] border-b-4 border-b-[#C4B5FD] p-4 sm:p-5 shadow-pop-soft">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#7C3AED] mb-1">
            Bubu si Pemandu
          </span>
          <p className="text-base sm:text-lg font-bold text-[#2E1065] leading-relaxed">
            “{dialogueText}”
          </p>
        </div>
      </div>

      {/* Classroom Mode Cue for Teacher */}
      {userRole === 'teacher' && teacherPrompt && (
        <div className="flex items-start gap-3 bg-[#FEF9C3] border-2 border-[#FDE047] rounded-2xl p-3.5 sm:p-4 text-[#713F12]">
          <div className="w-8 h-8 rounded-xl bg-[#FACC15] flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5 text-[#713F12]" />
          </div>
          <div className="text-sm leading-snug">
            <span className="font-extrabold uppercase tracking-wide text-xs block mb-0.5">
              Tips Mengajar (Mode Guru)
            </span>
            <p className="font-semibold">{teacherPrompt}</p>
          </div>
        </div>
      )}
    </div>
  );
};
