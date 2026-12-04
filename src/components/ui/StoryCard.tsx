import React from 'react';
import { motion } from 'framer-motion';

interface StoryCardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
  accentColor?: 'purple' | 'yellow' | 'coral' | 'cyan' | 'mint' | 'none';
}

const accentBorders: Record<NonNullable<StoryCardProps['accentColor']>, string> = {
  purple: 'border-[#DDD6FE] border-b-[#A78BFA]',
  yellow: 'border-[#FEF08A] border-b-[#FACC15]',
  coral: 'border-[#FECDD3] border-b-[#FB7185]',
  cyan: 'border-[#BAE6FD] border-b-[#38BDF8]',
  mint: 'border-[#A7F3D0] border-b-[#34D399]',
  none: 'border-[#EDE9FE] border-b-[#DDD6FE]',
};

export const StoryCard: React.FC<StoryCardProps> = ({
  children,
  className = '',
  hoverable = false,
  onClick,
  accentColor = 'purple',
}) => {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4, scale: 1.01 } : undefined}
      whileTap={onClick ? { scale: 0.985 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 26 }}
      onClick={onClick}
      className={[
        'bg-white rounded-3xl border-2 border-b-[5px] shadow-pop-soft',
        accentBorders[accentColor],
        onClick ? 'cursor-pointer' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </motion.div>
  );
};
