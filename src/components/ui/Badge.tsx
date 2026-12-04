import React from 'react';

export type BadgeColor = 'purple' | 'yellow' | 'coral' | 'cyan' | 'mint' | 'slate';

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  className?: string;
  icon?: React.ReactNode;
}

const colorClasses: Record<BadgeColor, string> = {
  purple: 'bg-[#F3E8FF] text-[#6D28D9] border-[#DDD6FE]',
  yellow: 'bg-[#FEF9C3] text-[#854D0E] border-[#FDE047]',
  coral: 'bg-[#FFE4E6] text-[#BE123C] border-[#FECDD3]',
  cyan: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]',
  mint: 'bg-[#D1FAE5] text-[#047857] border-[#A7F3D0]',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  color = 'purple',
  className = '',
  icon,
}) => {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold border-2',
        colorClasses[color],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
