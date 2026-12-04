import React from 'react';
import { motion } from 'framer-motion';

export type KikiExpression = 'happy' | 'curious' | 'celebrate' | 'thinking';

interface KikiMascotProps {
  expression?: KikiExpression;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  animate?: boolean;
}

const sizeMap: Record<NonNullable<KikiMascotProps['size']>, string> = {
  sm: 'w-16 h-16',
  md: 'w-28 h-28',
  lg: 'w-40 h-40',
  xl: 'w-56 h-56',
};

export const KikiMascot: React.FC<KikiMascotProps> = ({
  expression = 'happy',
  size = 'md',
  className = '',
  animate = true,
}) => {
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${sizeMap[size]} ${className}`}
      animate={
        animate
          ? expression === 'celebrate'
            ? { y: [0, -10, 0], rotate: [0, -4, 4, 0] }
            : { y: [0, -6, 0] }
          : undefined
      }
      transition={
        animate
          ? {
              duration: expression === 'celebrate' ? 1.2 : 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }
          : undefined
      }
      aria-label={`Maskot Bubu berekspresi ${expression}`}
    >
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
      >
        {/* Celebrate confetti sparkles */}
        {expression === 'celebrate' && (
          <g>
            <circle cx="32" cy="46" r="7" fill="#FACC15" />
            <circle cx="188" cy="42" r="6" fill="#FB7185" />
            <circle cx="195" cy="96" r="5" fill="#34D399" />
            <path d="M24 92 L34 86 L31 98 Z" fill="#38BDF8" />
            <path d="M174 22 L178 32 L188 28 L180 37 L185 45 L176 41 L170 49 L170 39 L161 36 L170 32 Z" fill="#FACC15" />
          </g>
        )}

        {/* Thinking bubble */}
        {expression === 'thinking' && (
          <g>
            <circle cx="174" cy="54" r="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.5" />
            <circle cx="187" cy="39" r="9" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
            <text x="183" y="44" fill="#7C3AED" fontSize="13" fontWeight="900">?</text>
          </g>
        )}

        {/* Curious sparkle */}
        {expression === 'curious' && (
          <g>
            <path
              d="M176 34 L180 44 L190 48 L180 52 L176 62 L172 52 L162 48 L172 44 Z"
              fill="#FACC15"
              stroke="#CA8A04"
              strokeWidth="2"
            />
          </g>
        )}

        {/* Soft shadow */}
        <ellipse cx="110" cy="204" rx="54" ry="10" fill="#7C3AED" fillOpacity="0.14" />

        {/* Left & Right Wings */}
        {expression === 'celebrate' ? (
          <>
            <path
              d="M46 116 C22 92 18 68 38 62 C52 58 62 84 62 110 Z"
              fill="#9333EA"
              stroke="#5B21B6"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M174 116 C198 92 202 68 182 62 C168 58 158 84 158 110 Z"
              fill="#9333EA"
              stroke="#5B21B6"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <path
              d="M48 118 C24 128 24 156 44 162 C56 165 62 146 62 126 Z"
              fill="#9333EA"
              stroke="#5B21B6"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M172 118 C196 128 196 156 176 162 C164 165 158 146 158 126 Z"
              fill="#9333EA"
              stroke="#5B21B6"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </>
        )}

        {/* Feet */}
        <ellipse cx="86" cy="191" rx="16" ry="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
        <ellipse cx="134" cy="191" rx="16" ry="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />

        {/* Ear tufts */}
        <path
          d="M66 56 L50 28 L86 44 Z"
          fill="#7C3AED"
          stroke="#5B21B6"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M154 56 L170 28 L134 44 Z"
          fill="#7C3AED"
          stroke="#5B21B6"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Little star antenna on top of head */}
        <path d="M110 38 L110 22" stroke="#5B21B6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="110" cy="18" r="8" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />

        {/* Main Round Chubby Body */}
        <rect
          x="48"
          y="40"
          width="124"
          height="148"
          rx="60"
          fill="#7C3AED"
          stroke="#5B21B6"
          strokeWidth="4.5"
        />

        {/* Belly Patch */}
        <ellipse cx="110" cy="145" rx="44" ry="38" fill="#FAF5FF" />
        {/* Cute feather scallops on belly */}
        <path d="M90 144 Q97 151 104 144" stroke="#DDD6FE" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M116 144 Q123 151 130 144" stroke="#DDD6FE" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M103 157 Q110 164 117 157" stroke="#DDD6FE" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Explorer Yellow Scarf */}
        <path
          d="M60 119 Q110 138 160 119 L156 134 Q110 151 64 134 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M134 131 L148 156 L132 158 L124 135 Z"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Face Mask (Cream Owl Eyes Surround) */}
        <circle cx="87" cy="88" r="24" fill="#FFFFFF" stroke="#EDE9FE" strokeWidth="3" />
        <circle cx="133" cy="88" r="24" fill="#FFFFFF" stroke="#EDE9FE" strokeWidth="3" />

        {/* Eyes by expression */}
        {expression === 'celebrate' ? (
          <>
            <path d="M76 89 Q87 76 98 89" stroke="#2E1065" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M122 89 Q133 76 144 89" stroke="#2E1065" strokeWidth="5" strokeLinecap="round" fill="none" />
          </>
        ) : expression === 'thinking' ? (
          <>
            <circle cx="91" cy="84" r="9" fill="#2E1065" />
            <circle cx="94" cy="81" r="3" fill="#FFFFFF" />
            <circle cx="137" cy="84" r="9" fill="#2E1065" />
            <circle cx="140" cy="81" r="3" fill="#FFFFFF" />
            <path d="M74 68 L98 72" stroke="#5B21B6" strokeWidth="4" strokeLinecap="round" />
            <path d="M122 72 L146 66" stroke="#5B21B6" strokeWidth="4" strokeLinecap="round" />
          </>
        ) : expression === 'curious' ? (
          <>
            <circle cx="87" cy="88" r="11" fill="#2E1065" />
            <circle cx="91" cy="84" r="4" fill="#FFFFFF" />
            <circle cx="82" cy="92" r="2" fill="#FFFFFF" />
            <circle cx="133" cy="88" r="8.5" fill="#2E1065" />
            <circle cx="136" cy="85" r="3" fill="#FFFFFF" />
          </>
        ) : (
          <>
            <circle cx="87" cy="88" r="10" fill="#2E1065" />
            <circle cx="91" cy="84" r="3.5" fill="#FFFFFF" />
            <circle cx="133" cy="88" r="10" fill="#2E1065" />
            <circle cx="137" cy="84" r="3.5" fill="#FFFFFF" />
          </>
        )}

        {/* Rosy Cheeks */}
        <ellipse cx="66" cy="103" rx="8" ry="5" fill="#FB7185" fillOpacity="0.65" />
        <ellipse cx="154" cy="103" rx="8" ry="5" fill="#FB7185" fillOpacity="0.65" />

        {/* Cute Beak */}
        <path
          d="M103 99 L117 99 L110 111 Z"
          fill="#FB923C"
          stroke="#C2410C"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Happy open smile under beak for happy/celebrate */}
        {(expression === 'happy' || expression === 'celebrate') && (
          <path
            d="M102 113 Q110 120 118 113"
            stroke="#5B21B6"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </svg>
    </motion.div>
  );
};
