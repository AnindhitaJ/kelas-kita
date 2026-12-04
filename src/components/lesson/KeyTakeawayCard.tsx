import React from 'react';
import { Lightbulb, Star } from 'lucide-react';

interface KeyTakeawayCardProps {
  text: string;
  tone?: 'yellow' | 'cyan';
  compact?: boolean;
}

export const KeyTakeawayCard: React.FC<KeyTakeawayCardProps> = ({
  text,
  tone = 'yellow',
  compact = false,
}) => {
  const isYellow = tone === 'yellow';

  return (
    <div
      className={[
        'rounded-2xl border-2 border-b-4 shadow-xs flex items-start gap-3',
        compact ? 'px-4 py-2.5' : 'px-4 py-3.5 sm:px-5 sm:py-4',
        isYellow
          ? 'bg-[#FEF9C3] border-[#FACC15] border-b-[#CA8A04] text-[#713F12]'
          : 'bg-[#E0F2FE] border-[#38BDF8] border-b-[#0284C7] text-[#082F49]',
      ].join(' ')}
    >
      <div
        className={[
          'w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5',
          isYellow ? 'bg-[#FACC15] text-[#713F12]' : 'bg-[#38BDF8] text-[#082F49]',
        ].join(' ')}
      >
        {isYellow ? (
          <Lightbulb className="w-5 h-5" />
        ) : (
          <Star className="w-5 h-5 fill-current" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <span className="block text-[11px] font-black uppercase tracking-wider opacity-80 mb-0.5">
          Konsep Kunci
        </span>
        <p
          className={[
            'font-extrabold leading-snug',
            compact ? 'text-sm sm:text-base lg:text-lg' : 'text-sm sm:text-base',
          ].join(' ')}
        >
          {text}
        </p>
      </div>
    </div>
  );
};
