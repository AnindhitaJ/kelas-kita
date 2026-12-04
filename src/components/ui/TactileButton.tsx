import React from 'react';
import { motion } from 'framer-motion';
import { playPop } from '../../utils/soundManager';

export type ButtonVariant =
  | 'primary'
  | 'yellow'
  | 'coral'
  | 'cyan'
  | 'mint'
  | 'white'
  | 'outline';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface TactileButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  silent?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#7C3AED] hover:bg-[#6D28D9] text-white border-b-4 border-[#5B21B6] active:border-b-0 active:translate-y-1',
  yellow:
    'bg-[#FACC15] hover:bg-[#EAB308] text-[#2E1065] border-b-4 border-[#CA8A04] active:border-b-0 active:translate-y-1',
  coral:
    'bg-[#FB7185] hover:bg-[#F43F5E] text-white border-b-4 border-[#BE123C] active:border-b-0 active:translate-y-1',
  cyan:
    'bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#082F49] border-b-4 border-[#0284C7] active:border-b-0 active:translate-y-1',
  mint:
    'bg-[#34D399] hover:bg-[#10B981] text-[#064E3B] border-b-4 border-[#059669] active:border-b-0 active:translate-y-1',
  white:
    'bg-white hover:bg-[#FAF5FF] text-[#2E1065] border-2 border-[#DDD6FE] border-b-4 border-b-[#C4B5FD] active:border-b-2 active:translate-y-0.5',
  outline:
    'bg-transparent hover:bg-[#F3E8FF] text-[#7C3AED] border-2 border-[#7C3AED] border-b-4 active:border-b-2 active:translate-y-0.5',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm rounded-xl gap-1.5',
  md: 'px-5 py-2.5 text-base rounded-2xl gap-2',
  lg: 'px-7 py-3.5 text-lg rounded-2xl gap-2.5',
  xl: 'px-8 py-4 text-xl rounded-3xl gap-3',
};

export const TactileButton: React.FC<TactileButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  onClick,
  silent = false,
  type = 'button',
  ...rest
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && !silent) {
      playPop();
    }
    onClick?.(e);
  };

  return (
    <motion.button
      type={type}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.96, y: 2 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      disabled={disabled}
      onClick={handleClick}
      className={[
        'inline-flex items-center justify-center font-display font-bold tracking-wide select-none touch-manipulation cursor-pointer transition-colors duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...(rest as Record<string, unknown>)}
    >
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </motion.button>
  );
};
