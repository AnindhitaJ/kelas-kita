import React from 'react';
import type { IllustrationKey } from '../../types/lesson';
import { KikiMascot } from '../ui/KikiMascot';

interface LessonIllustrationProps {
  illustration: IllustrationKey;
  className?: string;
}

export const LessonIllustration: React.FC<LessonIllustrationProps> = ({
  illustration,
  className = '',
}) => {
  switch (illustration) {
    case 'solar-system-overview':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#1E1B4B" />
          {/* Stars */}
          <circle cx="48" cy="40" r="3" fill="#FACC15" />
          <circle cx="120" cy="28" r="2" fill="#FFFFFF" />
          <circle cx="310" cy="36" r="3.5" fill="#38BDF8" />
          <circle cx="378" cy="70" r="2.5" fill="#FACC15" />
          <circle cx="66" cy="218" r="2.5" fill="#FFFFFF" />
          <circle cx="364" cy="212" r="3" fill="#FB7185" />
          {/* Orbit rings */}
          <ellipse cx="95" cy="130" rx="76" ry="38" stroke="#6D28D9" strokeWidth="2" strokeDasharray="5 5" />
          <ellipse cx="95" cy="130" rx="135" ry="66" stroke="#7C3AED" strokeWidth="2" strokeDasharray="6 6" />
          <ellipse cx="95" cy="130" rx="205" ry="96" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="6 6" />
          <ellipse cx="95" cy="130" rx="285" ry="118" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="6 6" />
          {/* Sun */}
          <circle cx="72" cy="130" r="46" fill="#FACC15" fillOpacity="0.22" />
          <circle cx="72" cy="130" r="34" fill="#FACC15" stroke="#F59E0B" strokeWidth="4" />
          <circle cx="62" cy="122" r="5" fill="#FEF08A" />
          {/* Mercury */}
          <circle cx="152" cy="105" r="8" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          {/* Venus */}
          <circle cx="184" cy="156" r="11" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
          {/* Earth */}
          <circle cx="222" cy="94" r="14" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M214 91 Q222 86 229 93 Q224 102 216 98 Z" fill="#34D399" />
          {/* Mars */}
          <circle cx="256" cy="176" r="11" fill="#FB7185" stroke="#E11D48" strokeWidth="2.5" />
          {/* Jupiter */}
          <circle cx="305" cy="116" r="24" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
          <path d="M284 111 H326 M283 121 H327" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
          {/* Saturn */}
          <ellipse cx="364" cy="166" rx="32" ry="9" transform="rotate(-18 364 166)" stroke="#FDE047" strokeWidth="5" />
          <circle cx="364" cy="166" r="16" fill="#FDE68A" stroke="#CA8A04" strokeWidth="2.5" />
          {/* Neptune */}
          <circle cx="372" cy="76" r="12" fill="#60A5FA" stroke="#2563EB" strokeWidth="2.5" />
        </svg>
      );

    case 'sun-core':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF7ED" />
          <circle cx="210" cy="130" r="96" fill="#FEF08A" fillOpacity="0.65" />
          <circle cx="210" cy="130" r="76" fill="#FDE047" fillOpacity="0.85" />
          {/* Sun rays */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="210"
              y1="26"
              x2="210"
              y2="46"
              stroke="#F59E0B"
              strokeWidth="6"
              strokeLinecap="round"
              transform={`rotate(${deg} 210 130)`}
            />
          ))}
          <circle cx="210" cy="130" r="58" fill="#FACC15" stroke="#EA580C" strokeWidth="5" />
          {/* Cute face on Sun */}
          <circle cx="192" cy="122" r="6" fill="#7C2D12" />
          <circle cx="228" cy="122" r="6" fill="#7C2D12" />
          <ellipse cx="180" cy="134" rx="7" ry="4" fill="#FB7185" fillOpacity="0.6" />
          <ellipse cx="240" cy="134" rx="7" ry="4" fill="#FB7185" fillOpacity="0.6" />
          <path d="M196 142 Q210 156 224 142" stroke="#7C2D12" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'inner-planets':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#1E1B4B" />
          <circle cx="44" cy="40" r="2.5" fill="#FACC15" />
          <circle cx="380" cy="44" r="3" fill="#38BDF8" />
          <circle cx="215" cy="34" r="2" fill="#FFFFFF" />
          {/* Mercury */}
          <circle cx="72" cy="126" r="20" fill="#CBD5E1" stroke="#64748B" strokeWidth="3.5" />
          <circle cx="66" cy="120" r="4" fill="#94A3B8" />
          <circle cx="79" cy="133" r="5" fill="#94A3B8" />
          <text x="72" y="180" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Merkurius</text>
          {/* Venus */}
          <circle cx="164" cy="126" r="28" fill="#FDBA74" stroke="#EA580C" strokeWidth="3.5" />
          <path d="M142 120 Q164 112 186 120" stroke="#FED7AA" strokeWidth="4" strokeLinecap="round" />
          <text x="164" y="180" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Venus</text>
          {/* Earth */}
          <circle cx="262" cy="126" r="30" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
          <path d="M244 118 Q258 106 274 118 Q270 138 250 134 Z" fill="#34D399" />
          <circle cx="275" cy="138" r="7" fill="#34D399" />
          <text x="262" y="180" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Bumi</text>
          {/* Mars */}
          <circle cx="352" cy="126" r="23" fill="#FB7185" stroke="#BE123C" strokeWidth="3.5" />
          <circle cx="346" cy="119" r="5" fill="#FDA4AF" />
          <text x="352" y="180" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Mars</text>
        </svg>
      );

    case 'outer-planets':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#0C4A6E" />
          <circle cx="52" cy="36" r="2.5" fill="#FACC15" />
          <circle cx="368" cy="40" r="3" fill="#FDE047" />
          {/* Jupiter */}
          <circle cx="82" cy="124" r="42" fill="#FBBF24" stroke="#B45309" strokeWidth="4" />
          <path d="M44 112 H120 M42 126 H122 M48 140 H116" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="94" cy="134" rx="10" ry="6" fill="#EF4444" />
          <text x="82" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Jupiter</text>
          {/* Saturn */}
          <ellipse cx="196" cy="124" rx="50" ry="14" transform="rotate(-16 196 124)" stroke="#FDE047" strokeWidth="7" />
          <circle cx="196" cy="124" r="28" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="196" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Saturnus</text>
          {/* Uranus */}
          <circle cx="294" cy="124" r="24" fill="#67E8F9" stroke="#0891B2" strokeWidth="3.5" />
          <ellipse cx="294" cy="124" rx="8" ry="34" transform="rotate(14 294 124)" stroke="#CFFAFE" strokeWidth="3" />
          <text x="294" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Uranus</text>
          {/* Neptune */}
          <circle cx="368" cy="124" r="24" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3.5" />
          <path d="M352 120 Q368 114 384 122" stroke="#93C5FD" strokeWidth="4" strokeLinecap="round" />
          <text x="368" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Neptunus</text>
        </svg>
      );

    case 'earth-orbit':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#064E3B" />
          <ellipse cx="210" cy="130" rx="146" ry="74" stroke="#6EE7B7" strokeWidth="3.5" strokeDasharray="10 8" />
          <circle cx="210" cy="130" r="38" fill="#FACC15" stroke="#EA580C" strokeWidth="4" />
          <circle cx="338" cy="96" r="26" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <path d="M324 90 Q336 82 348 92 Q342 108 328 104 Z" fill="#34D399" />
          <circle cx="372" cy="74" r="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <text x="210" y="230" textAnchor="middle" fill="#D1FAE5" fontSize="15" fontWeight="800">
            Jalur Orbit Bumi Mengelilingi Matahari
          </text>
        </svg>
      );

    case 'saturn-rings':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#2E1065" />
          <circle cx="64" cy="48" r="3.5" fill="#FACC15" />
          <circle cx="352" cy="52" r="4" fill="#38BDF8" />
          <circle cx="96" cy="212" r="3" fill="#FB7185" />
          <ellipse cx="210" cy="134" rx="132" ry="36" transform="rotate(-14 210 134)" stroke="#FDE047" strokeWidth="14" />
          <ellipse cx="210" cy="134" rx="108" ry="27" transform="rotate(-14 210 134)" stroke="#FB923C" strokeWidth="5" />
          <circle cx="210" cy="134" r="56" fill="#FDE68A" stroke="#CA8A04" strokeWidth="5" />
          <path d="M160 124 Q210 112 260 124" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <path d="M162 146 Q210 136 258 146" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'astronaut-kiki':
      return (
        <div
          className={`w-full rounded-3xl bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#7C3AED] p-6 flex items-center justify-center relative overflow-hidden min-h-[220px] ${className}`}
        >
          <div className="absolute top-5 left-7 w-3 h-3 rounded-full bg-[#FACC15]" />
          <div className="absolute top-12 right-10 w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
          <div className="absolute bottom-8 left-12 w-2.5 h-2.5 rounded-full bg-[#FB7185]" />
          <div className="relative">
            <div className="w-44 h-44 rounded-full bg-white/15 border-4 border-[#38BDF8]/70 flex items-center justify-center backdrop-blur-xs">
              <KikiMascot expression="happy" size="lg" />
            </div>
          </div>
        </div>
      );

    case 'trophy-celebration':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {/* Confetti */}
          <circle cx="70" cy="58" r="9" fill="#FB7185" />
          <circle cx="350" cy="64" r="8" fill="#38BDF8" />
          <circle cx="96" cy="202" r="7" fill="#34D399" />
          <circle cx="330" cy="196" r="9" fill="#7C3AED" />
          {/* Trophy */}
          <path d="M148 74 C122 74 118 118 152 124" stroke="#CA8A04" strokeWidth="8" strokeLinecap="round" />
          <path d="M272 74 C298 74 302 118 268 124" stroke="#CA8A04" strokeWidth="8" strokeLinecap="round" />
          <path d="M150 60 H270 L256 146 C250 170 170 170 164 146 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="5" strokeLinejoin="round" />
          <rect x="196" y="166" width="28" height="32" fill="#EAB308" stroke="#CA8A04" strokeWidth="4" />
          <rect x="164" y="196" width="92" height="22" rx="8" fill="#7C3AED" stroke="#5B21B6" strokeWidth="4" />
          <path d="M210 82 L218 100 L238 102 L222 114 L227 134 L210 123 L193 134 L198 114 L182 102 L202 100 Z" fill="#FFFFFF" />
        </svg>
      );

    case 'math-fractions':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF3C7" />
          {/* Whole Pizza cut in 4 */}
          <circle cx="150" cy="130" r="76" fill="#FDBA74" stroke="#C2410C" strokeWidth="6" />
          <circle cx="150" cy="130" r="64" fill="#FDE047" />
          <line x1="150" y1="54" x2="150" y2="206" stroke="#C2410C" strokeWidth="4" />
          <line x1="74" y1="130" x2="226" y2="130" stroke="#C2410C" strokeWidth="4" />
          <circle cx="124" cy="104" r="9" fill="#FB7185" />
          <circle cx="176" cy="102" r="9" fill="#FB7185" />
          <circle cx="122" cy="156" r="9" fill="#FB7185" />
          <circle cx="178" cy="154" r="9" fill="#FB7185" />
          {/* Fraction Card */}
          <rect x="266" y="68" width="108" height="124" rx="24" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
          <text x="320" y="118" textAnchor="middle" fill="#7C3AED" fontSize="38" fontWeight="900">1</text>
          <line x1="292" y1="132" x2="348" y2="132" stroke="#2E1065" strokeWidth="5" strokeLinecap="round" />
          <text x="320" y="174" textAnchor="middle" fill="#FB7185" fontSize="38" fontWeight="900">4</text>
        </svg>
      );

    case 'story-book':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFE4E6" />
          <path d="M74 84 C116 66 174 72 210 92 L210 202 C172 184 116 180 74 196 Z" fill="#FFFFFF" stroke="#E11D48" strokeWidth="5" strokeLinejoin="round" />
          <path d="M346 84 C304 66 246 72 210 92 L210 202 C248 184 304 180 346 196 Z" fill="#FFF1F2" stroke="#E11D48" strokeWidth="5" strokeLinejoin="round" />
          <line x1="102" y1="116" x2="180" y2="122" stroke="#FDA4AF" strokeWidth="6" strokeLinecap="round" />
          <line x1="102" y1="140" x2="180" y2="146" stroke="#FDA4AF" strokeWidth="6" strokeLinecap="round" />
          <line x1="240" y1="122" x2="318" y2="116" stroke="#FDA4AF" strokeWidth="6" strokeLinecap="round" />
          <line x1="240" y1="146" x2="318" y2="140" stroke="#FDA4AF" strokeWidth="6" strokeLinecap="round" />
          <circle cx="210" cy="48" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
        </svg>
      );

    case 'english-greetings':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          {/* Morning Sky & Rolling Park Meadow */}
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          <path d="M 0 198 Q 110 176 210 194 T 420 186 L 420 260 L 0 260 Z" fill="#BBF7D0" />
          <path d="M 0 218 Q 150 202 290 216 T 420 210 L 420 260 L 0 260 Z" fill="#86EFAC" opacity="0.7" />

          {/* Radiant Smiling Sun (Upper Left) */}
          <g transform="translate(58, 56)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="-25"
                x2="0"
                y2="-33"
                stroke="#F59E0B"
                strokeWidth="3.2"
                strokeLinecap="round"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="20" fill="#FDE047" stroke="#F59E0B" strokeWidth="3" />
            <circle cx="-6" cy="-2" r="2" fill="#92400E" />
            <circle cx="6" cy="-2" r="2" fill="#92400E" />
            <path d="M -5 4 Q 0 9 5 4" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Fluffy Cloud */}
          <g fill="#FFFFFF" opacity="0.92">
            <circle cx="176" cy="44" r="12" />
            <circle cx="192" cy="39" r="15" />
            <circle cx="209" cy="45" r="11" />
            <rect x="174" y="44" width="38" height="12" rx="6" />
          </g>

          {/* Left Student Waving */}
          <g transform="translate(74, 178)">
            {/* Waving Arm */}
            <path d="M 16 14 Q 32 4 36 -14" stroke="#FED7AA" strokeWidth="8.5" strokeLinecap="round" />
            <circle cx="37" cy="-16" r="5.5" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.8" />
            {/* Body / Shirt */}
            <path d="M -22 40 C -22 14 22 14 22 40 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.8" />
            <path d="M -7 18 L 0 26 L 7 18" fill="#FFFFFF" />
            {/* Hair & Head */}
            <circle cx="0" cy="-4" r="21" fill="#1E293B" />
            <circle cx="0" cy="0" r="18.5" fill="#FED7AA" stroke="#C2410C" strokeWidth="2.2" />
            <path d="M -18 -5 C -12 -20 12 -20 18 -5 C 8 -12 -8 -12 -18 -5 Z" fill="#1E293B" />
            {/* Happy Face */}
            <circle cx="-6.5" cy="-1" r="2.2" fill="#1E293B" />
            <circle cx="6.5" cy="-1" r="2.2" fill="#1E293B" />
            <circle cx="-11" cy="3.5" r="3" fill="#FDA4AF" opacity="0.85" />
            <circle cx="11" cy="3.5" r="3" fill="#FDA4AF" opacity="0.85" />
            <path d="M -5 6 Q 0 11 5 6" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Right Student Waving */}
          <g transform="translate(346, 178)">
            {/* Waving Arm */}
            <path d="M -16 14 Q -32 4 -36 -14" stroke="#FDE68A" strokeWidth="8.5" strokeLinecap="round" />
            <circle cx="-37" cy="-16" r="5.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1.8" />
            {/* Body / Shirt */}
            <path d="M -22 40 C -22 14 22 14 22 40 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.8" />
            <path d="M -7 18 L 0 26 L 7 18" fill="#FDE047" />
            {/* Hair Back & Bob */}
            <circle cx="0" cy="-2" r="22" fill="#4C1D95" />
            <circle cx="-18" cy="4" r="8" fill="#4C1D95" />
            <circle cx="18" cy="4" r="8" fill="#4C1D95" />
            {/* Face */}
            <circle cx="0" cy="0" r="18" fill="#FDE68A" stroke="#B45309" strokeWidth="2.2" />
            <path d="M -17 -5 C -10 -19 10 -19 17 -5 C 6 -12 -6 -12 -17 -5 Z" fill="#4C1D95" />
            {/* Happy Face */}
            <circle cx="-6" cy="-1" r="2.2" fill="#1E293B" />
            <circle cx="6" cy="-1" r="2.2" fill="#1E293B" />
            <circle cx="-10.5" cy="3.5" r="3" fill="#FB7185" opacity="0.65" />
            <circle cx="10.5" cy="3.5" r="3" fill="#FB7185" opacity="0.65" />
            <path d="M -5 6 Q 0 11 5 6" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Speech Bubble 1 (Left Student -> Good Morning!) */}
          <g>
            <rect x="116" y="68" width="174" height="50" rx="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
            <polygon points="134,116 116,132 152,116" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.2" strokeLinejoin="round" />
            <line x1="133" y1="115" x2="152" y2="115" stroke="#FFFFFF" strokeWidth="5" />
            <text x="203" y="100" textAnchor="middle" fill="#0369A1" fontSize="20" fontWeight="900">Good Morning!</text>
          </g>

          {/* Speech Bubble 2 (Right Student -> Hello, Friend!) */}
          <g>
            <rect x="136" y="136" width="166" height="48" rx="20" fill="#7C3AED" stroke="#5B21B6" strokeWidth="3.5" />
            <polygon points="270,182 294,196 284,180" fill="#7C3AED" stroke="#5B21B6" strokeWidth="3.2" strokeLinejoin="round" />
            <line x1="269" y1="181" x2="285" y2="181" stroke="#7C3AED" strokeWidth="5" />
            <text x="219" y="167" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900">Hello, Friend!</text>
          </g>

          {/* Little Sparkle Accents */}
          <circle cx="308" cy="112" r="4.5" fill="#FACC15" />
          <circle cx="114" cy="156" r="4" fill="#FB7185" />
        </svg>
      );

    case 'indonesia-map':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#D1FAE5" />
          {/* Stylized Archipelago Islands */}
          <path d="M56 108 Q84 128 110 162 Q92 174 72 156 Q48 134 56 108 Z" fill="#10B981" stroke="#047857" strokeWidth="4" />
          <path d="M122 178 Q174 182 214 186 Q210 202 164 200 Q124 196 122 178 Z" fill="#10B981" stroke="#047857" strokeWidth="4" />
          <path d="M174 102 Q216 96 226 138 Q196 156 170 140 Z" fill="#34D399" stroke="#047857" strokeWidth="4" />
          <path d="M248 112 Q272 106 276 138 Q264 156 246 146 Z" fill="#34D399" stroke="#047857" strokeWidth="4" />
          <path d="M306 128 Q354 118 378 158 Q350 176 314 160 Z" fill="#10B981" stroke="#047857" strokeWidth="4" />
          {/* Mini Flag */}
          <rect x="190" y="42" width="44" height="14" rx="2" fill="#EF4444" />
          <rect x="190" y="56" width="44" height="14" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="190" y1="40" x2="190" y2="86" stroke="#064E3B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'cake-party':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {/* Party bunting flags */}
          <path d="M20 34 Q210 74 400 34" stroke="#7C3AED" strokeWidth="3" />
          <path d="M64 44 L86 48 L74 72 Z" fill="#FB7185" />
          <path d="M140 54 L164 56 L152 80 Z" fill="#38BDF8" />
          <path d="M256 56 L280 54 L268 80 Z" fill="#34D399" />
          <path d="M334 48 L356 44 L346 72 Z" fill="#7C3AED" />
          {/* Cake Plate */}
          <ellipse cx="210" cy="212" rx="116" ry="20" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="4" />
          {/* Cake Base */}
          <rect x="118" y="138" width="184" height="70" rx="18" fill="#FDBA74" stroke="#C2410C" strokeWidth="4.5" />
          {/* Pink Frosting Drip */}
          <path d="M118 152 Q142 172 164 152 Q186 172 210 152 Q234 172 256 152 Q278 172 302 152 V138 H118 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Candles */}
          <rect x="168" y="96" width="12" height="42" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
          <rect x="204" y="90" width="12" height="48" rx="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <rect x="240" y="96" width="12" height="42" rx="4" fill="#34D399" stroke="#059669" strokeWidth="3" />
          {/* Flames */}
          <path d="M174 76 C181 84 181 94 174 96 C167 94 167 84 174 76 Z" fill="#F59E0B" />
          <path d="M210 70 C217 78 217 88 210 90 C203 88 203 78 210 70 Z" fill="#F59E0B" />
          <path d="M246 76 C253 84 253 94 246 96 C239 94 239 84 246 76 Z" fill="#F59E0B" />
        </svg>
      );

    case 'cake-sliced':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF7ED" />
          {/* Round Top-Down Cake Divided into 4 Equal Slices */}
          <circle cx="154" cy="130" r="82" fill="#FDE68A" stroke="#CA8A04" strokeWidth="5" />
          {/* Highlighted 1/4 slice */}
          <path d="M154 130 L154 48 A82 82 0 0 1 236 130 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="4" />
          <line x1="154" y1="48" x2="154" y2="212" stroke="#92400E" strokeWidth="4" />
          <line x1="72" y1="130" x2="236" y2="130" stroke="#92400E" strokeWidth="4" />
          {/* Cherries */}
          <circle cx="188" cy="96" r="9" fill="#FFFFFF" stroke="#BE123C" strokeWidth="3" />
          <circle cx="120" cy="96" r="9" fill="#FB7185" />
          <circle cx="120" cy="164" r="9" fill="#FB7185" />
          <circle cx="188" cy="164" r="9" fill="#FB7185" />
          {/* Label Badge */}
          <rect x="272" y="66" width="114" height="128" rx="24" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
          <text x="329" y="114" textAnchor="middle" fill="#FB7185" fontSize="36" fontWeight="900">1</text>
          <line x1="298" y1="128" x2="360" y2="128" stroke="#2E1065" strokeWidth="5" strokeLinecap="round" />
          <text x="329" y="170" textAnchor="middle" fill="#7C3AED" fontSize="36" fontWeight="900">4</text>
        </svg>
      );

    case 'fraction-anatomy':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          {/* Big Fraction Box */}
          <rect x="76" y="42" width="126" height="176" rx="28" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="5" />
          <text x="139" y="112" textAnchor="middle" fill="#FB7185" fontSize="54" fontWeight="900">3</text>
          <line x1="102" y1="130" x2="176" y2="130" stroke="#2E1065" strokeWidth="7" strokeLinecap="round" />
          <text x="139" y="194" textAnchor="middle" fill="#0284C7" fontSize="54" fontWeight="900">4</text>
          {/* Arrows & Labels */}
          <path d="M210 92 H244" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" />
          <rect x="248" y="64" width="144" height="54" rx="18" fill="#FFE4E6" stroke="#FB7185" strokeWidth="3.5" />
          <text x="320" y="90" textAnchor="middle" fill="#9F1239" fontSize="16" fontWeight="900">PEMBILANG</text>
          <text x="320" y="108" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="700">Bagian yang diambil</text>

          <path d="M210 172 H244" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
          <rect x="248" y="144" width="144" height="54" rx="18" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="3.5" />
          <text x="320" y="170" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="900">PENYEBUT</text>
          <text x="320" y="188" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700">Total semua potongan</text>
        </svg>
      );

    case 'equivalent-fractions':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Left Circle: 1/2 */}
          <circle cx="110" cy="118" r="64" fill="#FFFFFF" stroke="#059669" strokeWidth="4.5" />
          <path d="M110 54 A64 64 0 0 1 110 182 Z" fill="#34D399" stroke="#059669" strokeWidth="4" />
          <text x="110" y="218" textAnchor="middle" fill="#064E3B" fontSize="24" fontWeight="900">1/2</text>
          {/* Equals Sign */}
          <rect x="194" y="104" width="32" height="9" rx="4.5" fill="#7C3AED" />
          <rect x="194" y="122" width="32" height="9" rx="4.5" fill="#7C3AED" />
          {/* Right Circle: 2/4 */}
          <circle cx="310" cy="118" r="64" fill="#FFFFFF" stroke="#059669" strokeWidth="4.5" />
          <path d="M310 54 A64 64 0 0 1 310 182 Z" fill="#34D399" stroke="#059669" strokeWidth="4" />
          <line x1="246" y1="118" x2="374" y2="118" stroke="#059669" strokeWidth="4" />
          <line x1="310" y1="54" x2="310" y2="182" stroke="#059669" strokeWidth="4" />
          <text x="310" y="218" textAnchor="middle" fill="#064E3B" fontSize="24" fontWeight="900">2/4</text>
        </svg>
      );

    case 'detective-kiki':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {/* Open Book */}
          <path d="M74 106 C116 88 174 92 210 112 L210 212 C172 194 116 190 74 206 Z" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M346 106 C304 88 246 92 210 112 L210 212 C248 194 304 190 346 206 Z" fill="#FAF5FF" stroke="#7C3AED" strokeWidth="4.5" strokeLinejoin="round" />
          {/* Magnifying Glass */}
          <circle cx="232" cy="108" r="46" fill="#E0F2FE" fillOpacity="0.85" stroke="#0284C7" strokeWidth="7" />
          <line x1="266" y1="142" x2="306" y2="182" stroke="#CA8A04" strokeWidth="14" strokeLinecap="round" />
          <text x="232" y="120" textAnchor="middle" fill="#7C3AED" fontSize="34" fontWeight="900">?</text>
          {/* Sparkles */}
          <circle cx="88" cy="54" r="8" fill="#FACC15" />
          <circle cx="340" cy="60" r="7" fill="#FB7185" />
        </svg>
      );

    case 'fable-forest':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#DCFCE7" />
          {/* Sky & Sun */}
          <circle cx="354" cy="56" r="28" fill="#FACC15" stroke="#EA580C" strokeWidth="3.5" />
          {/* Hills */}
          <path d="M0 202 Q110 144 220 198 Q320 156 420 192 V260 H0 Z" fill="#34D399" />
          {/* Trees */}
          <rect x="64" y="128" width="18" height="58" rx="4" fill="#92400E" />
          <circle cx="73" cy="112" r="36" fill="#10B981" stroke="#047857" strokeWidth="4" />
          {/* Cute Rabbit / Kancil silhouette badge */}
          <circle cx="174" cy="176" r="26" fill="#FDBA74" stroke="#C2410C" strokeWidth="4" />
          <ellipse cx="164" cy="144" rx="7" ry="18" fill="#FDBA74" stroke="#C2410C" strokeWidth="3.5" />
          <ellipse cx="184" cy="144" rx="7" ry="18" fill="#FDBA74" stroke="#C2410C" strokeWidth="3.5" />
          <circle cx="167" cy="172" r="3.5" fill="#2E1065" />
          <circle cx="182" cy="172" r="3.5" fill="#2E1065" />
          {/* Cute Turtle / Kura-kura */}
          <path d="M254 196 C254 162 316 162 316 196 Z" fill="#059669" stroke="#064E3B" strokeWidth="4" />
          <circle cx="326" cy="184" r="14" fill="#6EE7B7" stroke="#064E3B" strokeWidth="3.5" />
          <circle cx="331" cy="181" r="3" fill="#064E3B" />
        </svg>
      );

    case 'story-elements':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />

          {/* Card 1: Tokoh (Cute Illustrated Character Avatar) */}
          <rect x="24" y="48" width="114" height="168" rx="22" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3.5" />
          <g transform="translate(81, 102)">
            <circle cx="0" cy="0" r="30" fill="#FFE4E6" stroke="#FB7185" strokeWidth="2.5" />
            {/* Shoulders */}
            <path d="M -18 22 C -16 10 16 10 18 22" fill="#FB7185" />
            {/* Hair Back */}
            <circle cx="0" cy="-5" r="15" fill="#4C1D95" />
            {/* Face */}
            <circle cx="0" cy="-2" r="12.5" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.8" />
            {/* Hair Bangs */}
            <path d="M -12 -6 C -8 -16 8 -16 12 -6 C 6 -10 -6 -10 -12 -6 Z" fill="#4C1D95" />
            {/* Eyes & Smile */}
            <circle cx="-4.5" cy="-2" r="1.8" fill="#1E293B" />
            <circle cx="4.5" cy="-2" r="1.8" fill="#1E293B" />
            <circle cx="-8" cy="1.5" r="2.2" fill="#FDA4AF" opacity="0.8" />
            <circle cx="8" cy="1.5" r="2.2" fill="#FDA4AF" opacity="0.8" />
            <path d="M -3.5 3.5 Q 0 6.5 3.5 3.5" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <rect x="44" y="144" width="74" height="24" rx="12" fill="#FB7185" />
          <text x="81" y="160.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">TOKOH</text>
          <text x="81" y="190" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="800">Siapa pelakunya?</text>

          {/* Card 2: Latar (Scenic Mini Landscape Window) */}
          <rect x="153" y="48" width="114" height="168" rx="22" fill="#F0F9FF" stroke="#38BDF8" strokeWidth="3.5" />
          <g transform="translate(210, 102)">
            <rect x="-32" y="-30" width="64" height="60" rx="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
            {/* Sun & Cloud */}
            <circle cx="-15" cy="-14" r="7" fill="#FDE047" stroke="#F59E0B" strokeWidth="1.6" />
            <ellipse cx="14" cy="-16" rx="10" ry="5" fill="#FFFFFF" opacity="0.9" />
            {/* Mountains */}
            <polygon points="-28,18 -6,-10 14,18" fill="#0284C7" />
            <polygon points="-6,-10 -12,-2 0,-2" fill="#FFFFFF" />
            <polygon points="-2,18 16,-2 30,18" fill="#0369A1" />
            {/* Rolling Green Meadow */}
            <path d="M -31 15 Q 0 8 31 15 L 31 20 C 31 26 26 29 20 29 L -20 29 C -26 29 -31 26 -31 20 Z" fill="#4ADE80" />
          </g>
          <rect x="173" y="144" width="74" height="24" rx="12" fill="#0284C7" />
          <text x="210" y="160.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">LATAR</text>
          <text x="210" y="190" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="800">Di mana &amp; kapan?</text>

          {/* Card 3: Amanat (Glowing Wisdom Lightbulb with Heart) */}
          <rect x="282" y="48" width="114" height="168" rx="22" fill="#FEFCE8" stroke="#FACC15" strokeWidth="3.5" />
          <g transform="translate(339, 102)">
            {/* Sparkle Rays */}
            <line x1="0" y1="-34" x2="0" y2="-28" stroke="#EAB308" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="-26" y1="-16" x2="-20" y2="-13" stroke="#EAB308" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="26" y1="-16" x2="20" y2="-13" stroke="#EAB308" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="-22" y1="-28" x2="-17" y2="-23" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="22" y1="-28" x2="17" y2="-23" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
            {/* Bulb Glass */}
            <path d="M -16 -6 A 17 17 0 1 1 16 -6 C 14 4 10 8 9 14 L -9 14 C -10 8 -14 4 -16 -6 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.6" strokeLinejoin="round" />
            {/* Mini Heart inside Bulb */}
            <path d="M 0 3 C -8 -2 -10 -8 -6 -11 C -3 -13 0 -10 0 -8 C 0 -10 3 -13 6 -11 C 10 -8 8 -2 0 3 Z" fill="#FB7185" />
            {/* Bulb Base */}
            <rect x="-8" y="14" width="16" height="6" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
            <rect x="-6" y="20" width="12" height="5" rx="2.5" fill="#64748B" />
          </g>
          <rect x="299" y="144" width="80" height="24" rx="12" fill="#CA8A04" />
          <text x="339" y="160.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">AMANAT</text>
          <text x="339" y="190" textAnchor="middle" fill="#854D0E" fontSize="11" fontWeight="800">Pesan baik cerita</text>
        </svg>
      );

    case 'fable-moral':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          {/* Warm Pastel Sky & Soft Meadow */}
          <rect width="420" height="260" rx="28" fill="#FEF3C7" />
          <path d="M 0 198 Q 105 178 210 194 T 420 186 L 420 260 L 0 260 Z" fill="#DCFCE7" />
          <path d="M 0 218 Q 140 206 280 218 T 420 212 L 420 260 L 0 260 Z" fill="#BBF7D0" opacity="0.7" />

          {/* Soft Radiant Glow behind Center */}
          <circle cx="210" cy="116" r="72" fill="#FEF9C3" opacity="0.9" />
          <circle cx="210" cy="116" r="54" fill="#FFFFFF" opacity="0.65" />

          {/* Sprouting Leaves on Left & Right */}
          <g transform="translate(122, 134)">
            <path d="M 12 24 Q -6 8 -20 -10" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M -8 4 Q -26 -2 -26 -18 Q -8 -16 -8 4 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M 2 14 Q 18 2 12 -14 Q -2 -6 2 14 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" strokeLinejoin="round" />
          </g>
          <g transform="translate(298, 134)">
            <path d="M -12 24 Q 6 8 20 -10" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 8 4 Q 26 -2 26 -18 Q 8 -16 8 4 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M -2 14 Q -18 2 -12 -14 Q 2 -6 -2 14 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          {/* Cute Open Storybook at Bottom-Center */}
          <g transform="translate(210, 178)">
            {/* Book Cover */}
            <path d="M -78 10 Q -40 2 0 12 Q 40 2 78 10 L 72 26 Q 36 18 0 26 Q -36 18 -72 26 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.8" strokeLinejoin="round" />
            {/* Left & Right Curved Pages */}
            <path d="M -72 8 Q -36 -6 0 6 L 0 20 Q -36 10 -68 20 Z" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M 72 8 Q 36 -6 0 6 L 0 20 Q 36 10 68 20 Z" fill="#FAF5FF" stroke="#DDD6FE" strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="0" y1="6" x2="0" y2="22" stroke="#A78BFA" strokeWidth="2.5" />
          </g>

          {/* Glossy Smiling Heart Medallion */}
          <g transform="translate(210, 110)">
            <path
              d="M 0 56 C -54 22 -74 -12 -56 -40 C -42 -62 -14 -56 0 -34 C 14 -56 42 -62 56 -40 C 74 -12 54 22 0 56 Z"
              fill="#FB7185"
              stroke="#BE123C"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Glossy Highlight */}
            <path d="M -42 -30 C -36 -42 -22 -44 -14 -36" stroke="#FFE4E6" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
            {/* Cute Smiling Face on Heart */}
            <circle cx="-18" cy="-8" r="3.5" fill="#4C0519" />
            <circle cx="18" cy="-8" r="3.5" fill="#4C0519" />
            <circle cx="-19" cy="-9.5" r="1.2" fill="#FFFFFF" />
            <circle cx="17" cy="-9.5" r="1.2" fill="#FFFFFF" />
            <circle cx="-26" cy="-1" r="4.5" fill="#FDA4AF" opacity="0.85" />
            <circle cx="26" cy="-1" r="4.5" fill="#FDA4AF" opacity="0.85" />
            <path d="M -9 2 Q 0 12 9 2" stroke="#4C0519" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Floating Mini Hearts & 4-Point Sparkles */}
          <path d="M 78 96 C 68 89 65 82 69 77 C 72 73 76 76 78 79 C 80 76 84 73 87 77 C 91 82 88 89 78 96 Z" fill="#FB7185" />
          <path d="M 342 108 C 333 102 330 96 334 91 C 337 88 340 90 342 93 C 344 90 347 88 350 91 C 354 96 351 102 342 108 Z" fill="#38BDF8" />
          {/* 4-point Stars */}
          <path d="M 118 60 L 121 69 L 130 72 L 121 75 L 118 84 L 115 75 L 106 72 L 115 69 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.2" />
          <path d="M 306 66 L 308 73 L 315 75 L 308 77 L 306 84 L 304 77 L 297 75 L 304 73 Z" fill="#A78BFA" />

          {/* Clean Bottom Ribbon Pill */}
          <rect x="116" y="216" width="188" height="28" rx="14" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.5" />
          <text x="210" y="234.5" textAnchor="middle" fill="#BE123C" fontSize="13.5" fontWeight="900">Kindness · Baik Hati ✨</text>
        </svg>
      );

    case 'morning-wakeup':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {/* Sun through window */}
          <rect x="46" y="42" width="136" height="136" rx="22" fill="#E0F2FE" stroke="#7C3AED" strokeWidth="5" />
          <circle cx="114" cy="108" r="34" fill="#FACC15" stroke="#EA580C" strokeWidth="4" />
          {/* Alarm Clock */}
          <circle cx="292" cy="128" r="56" fill="#FB7185" stroke="#BE123C" strokeWidth="5" />
          <circle cx="292" cy="128" r="42" fill="#FFFFFF" />
          <line x1="292" y1="128" x2="292" y2="98" stroke="#2E1065" strokeWidth="5" strokeLinecap="round" />
          <line x1="292" y1="128" x2="314" y2="128" stroke="#7C3AED" strokeWidth="5" strokeLinecap="round" />
          <text x="210" y="226" textAnchor="middle" fill="#713F12" fontSize="22" fontWeight="900">Wake Up! (Bangun Tidur)</text>
        </svg>
      );

    case 'brush-teeth':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Toothbrush */}
          <rect x="66" y="136" width="236" height="24" rx="12" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <rect x="246" y="106" width="52" height="30" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          {/* Minty Toothpaste Swirl */}
          <path d="M248 106 Q266 82 296 98 Q304 106 286 106 Z" fill="#34D399" stroke="#059669" strokeWidth="3.5" />
          {/* Bubbles */}
          <circle cx="128" cy="78" r="18" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="166" cy="58" r="11" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="338" cy="76" r="14" fill="#FFFFFF" stroke="#34D399" strokeWidth="3" />
          <text x="210" y="222" textAnchor="middle" fill="#0369A1" fontSize="22" fontWeight="900">Brush Teeth! (Gosok Gigi)</text>
        </svg>
      );

    case 'go-to-school':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          {/* School Building */}
          <path d="M90 112 L210 46 L330 112 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="4.5" strokeLinejoin="round" />
          <rect x="110" y="112" width="200" height="92" rx="10" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4.5" />
          <rect x="184" y="144" width="52" height="60" rx="8" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
          <rect x="132" y="136" width="32" height="32" rx="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
          <rect x="256" y="136" width="32" height="32" rx="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
          <text x="210" y="236" textAnchor="middle" fill="#5B21B6" fontSize="21" fontWeight="900">Go to School! (Pergi ke Sekolah)</text>
        </svg>
      );

    case 'night-sleep':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#1E1B4B" />
          {/* Crescent Moon */}
          <path d="M132 62 C98 70 86 108 106 136 C126 164 166 162 184 136 C158 144 132 126 128 100 C125 84 128 72 132 62 Z" fill="#FACC15" stroke="#F59E0B" strokeWidth="3.5" />
          {/* Stars & Zzz */}
          <circle cx="290" cy="70" r="5" fill="#FACC15" />
          <circle cx="340" cy="112" r="4" fill="#38BDF8" />
          <circle cx="74" cy="176" r="4" fill="#FB7185" />
          <text x="266" y="146" fill="#E0E7FF" fontSize="42" fontWeight="900">Zzz...</text>
          <text x="210" y="224" textAnchor="middle" fill="#FDE047" fontSize="22" fontWeight="900">Sleep! (Tidur Malam)</text>
        </svg>
      );

    case 'compass-rose':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          <circle cx="210" cy="130" r="82" fill="#FFFFFF" stroke="#0284C7" strokeWidth="5" />
          {/* North (Red) & South (Blue) pointers */}
          <path d="M210 58 L228 130 L192 130 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="3" strokeLinejoin="round" />
          <path d="M210 202 L228 130 L192 130 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
          {/* East & West */}
          <path d="M282 130 L210 144 L210 116 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
          <path d="M138 130 L210 144 L210 116 Z" fill="#34D399" stroke="#059669" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="210" cy="130" r="10" fill="#2E1065" />
          {/* Cardinal Labels */}
          <text x="210" y="36" textAnchor="middle" fill="#BE123C" fontSize="22" fontWeight="900">U (Utara)</text>
          <text x="210" y="242" textAnchor="middle" fill="#0369A1" fontSize="20" fontWeight="900">S (Selatan)</text>
          <text x="352" y="137" textAnchor="middle" fill="#854D0E" fontSize="19" fontWeight="900">T (Timur)</text>
          <text x="68" y="137" textAnchor="middle" fill="#047857" fontSize="19" fontWeight="900">B (Barat)</text>
        </svg>
      );

    case 'map-symbols':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {/* 4 Legend Boxes */}
          <rect x="34" y="34" width="166" height="86" rx="20" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="3.5" />
          <path d="M62 96 L84 54 L106 96 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
          <text x="150" y="83" textAnchor="middle" fill="#2E1065" fontSize="16" fontWeight="900">Gunung</text>

          <rect x="220" y="34" width="166" height="86" rx="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <path d="M242 82 Q258 60 274 82 Q290 104 306 82" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
          <text x="344" y="83" textAnchor="middle" fill="#2E1065" fontSize="16" fontWeight="900">Sungai</text>

          <rect x="34" y="140" width="166" height="86" rx="20" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          <rect x="64" y="168" width="32" height="32" rx="6" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
          <circle cx="80" cy="184" r="6" fill="#FFFFFF" />
          <text x="148" y="189" textAnchor="middle" fill="#2E1065" fontSize="16" fontWeight="900">Ibu Kota</text>

          <rect x="220" y="140" width="166" height="86" rx="20" fill="#FFFFFF" stroke="#059669" strokeWidth="3.5" />
          <ellipse cx="268" cy="184" rx="26" ry="16" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
          <text x="340" y="189" textAnchor="middle" fill="#2E1065" fontSize="16" fontWeight="900">Danau</text>
        </svg>
      );

    case 'land-and-water':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Left: Land (Mountain & Hills) */}
          <path d="M20 212 L106 78 L192 212 Z" fill="#10B981" stroke="#047857" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M84 112 L106 78 L128 112 L114 104 L106 114 L98 104 Z" fill="#FFFFFF" />
          <rect x="44" y="216" width="128" height="28" rx="12" fill="#047857" />
          <text x="108" y="235" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">DARATAN</text>
          {/* Right: Water (Ocean & Waves) */}
          <path d="M220 144 Q250 124 280 144 Q310 164 340 144 Q370 124 400 144 V212 H220 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <path d="M240 176 Q270 162 300 176 Q330 190 360 176" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <rect x="246" y="216" width="128" height="28" rx="12" fill="#0284C7" />
          <text x="310" y="235" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">PERAIRAN</text>
        </svg>
      );

    case 'matter-states':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          {/* Solid Box */}
          <rect x="24" y="42" width="114" height="176" rx="22" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
          {[62, 82, 102].map((cx) =>
            [80, 100, 120].map((cy) => (
              <circle key={`s-${cx}-${cy}`} cx={cx} cy={cy} r="8" fill="#7C3AED" />
            ))
          )}
          <text x="81" y="168" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="900">PADAT</text>
          <text x="81" y="188" textAnchor="middle" fill="#6D28D9" fontSize="11" fontWeight="700">Partikel rapat</text>
          {/* Liquid Box */}
          <rect x="153" y="42" width="114" height="176" rx="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <circle cx="182" cy="96" r="8" fill="#38BDF8" />
          <circle cx="208" cy="84" r="8" fill="#38BDF8" />
          <circle cx="234" cy="98" r="8" fill="#38BDF8" />
          <circle cx="192" cy="118" r="8" fill="#38BDF8" />
          <circle cx="220" cy="120" r="8" fill="#38BDF8" />
          <circle cx="242" cy="118" r="8" fill="#38BDF8" />
          <text x="210" y="168" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="900">CAIR</text>
          <text x="210" y="188" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700">Agak renggang</text>
          {/* Gas Box */}
          <rect x="282" y="42" width="114" height="176" rx="22" fill="#FFFFFF" stroke="#10B981" strokeWidth="4" />
          <circle cx="308" cy="76" r="8" fill="#34D399" />
          <circle cx="366" cy="84" r="8" fill="#34D399" />
          <circle cx="332" cy="108" r="8" fill="#34D399" />
          <circle cx="372" cy="130" r="8" fill="#34D399" />
          <circle cx="304" cy="126" r="8" fill="#34D399" />
          <text x="339" y="168" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="900">GAS</text>
          <text x="339" y="188" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700">Bergerak bebas</text>
        </svg>
      );

    case 'phase-changes':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Ice Cube */}
          <rect x="34" y="88" width="76" height="76" rx="16" fill="#BAE6FD" stroke="#0284C7" strokeWidth="4" />
          <text x="72" y="132" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="900">ES</text>
          <text x="72" y="192" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="800">Padat</text>
          {/* Arrow 1 */}
          <path d="M120 126 H162" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <path d="M154 116 L166 126 L154 136" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="142" y="106" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="900">Mencair</text>
          {/* Water Drop */}
          <path d="M210 78 C210 78 248 122 248 144 C248 164 231 178 210 178 C189 178 172 164 172 144 C172 122 210 78 210 78 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <text x="210" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">AIR</text>
          <text x="210" y="206" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="800">Cair</text>
          {/* Arrow 2 */}
          <path d="M258 126 H300" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" />
          <path d="M292 116 L304 126 L292 136" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="280" y="106" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="900">Menguap</text>
          {/* Steam Cloud */}
          <path d="M320 148 C308 148 302 136 310 126 C312 112 328 106 340 112 C352 104 374 110 376 126 C386 130 386 148 372 148 Z" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
          <text x="346" y="136" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="900">UAP</text>
          <text x="346" y="192" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="800">Gas</text>
        </svg>
      );

    case 'physical-vs-chemical':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          {/* Left: Physical Change */}
          <rect x="24" y="34" width="176" height="192" rx="24" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="4" />
          <text x="112" y="68" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="900">FISIKA</text>
          <rect x="78" y="88" width="68" height="58" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <line x1="112" y1="88" x2="112" y2="146" stroke="#38BDF8" strokeWidth="3" strokeDasharray="5 4" />
          <text x="112" y="176" textAnchor="middle" fill="#0C4A6E" fontSize="12" fontWeight="800">Tidak terbentuk</text>
          <text x="112" y="194" textAnchor="middle" fill="#0C4A6E" fontSize="12" fontWeight="800">zat baru</text>
          {/* Right: Chemical Change */}
          <rect x="220" y="34" width="176" height="192" rx="24" fill="#FFE4E6" stroke="#FB7185" strokeWidth="4" />
          <text x="308" y="68" textAnchor="middle" fill="#BE123C" fontSize="16" fontWeight="900">KIMIA</text>
          <path d="M308 82 C328 106 332 130 308 148 C284 130 288 106 308 82 Z" fill="#F59E0B" stroke="#C2410C" strokeWidth="3.5" />
          <path d="M308 104 C318 118 320 132 308 142 C296 132 298 118 308 104 Z" fill="#FACC15" />
          <text x="308" y="176" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="800">Terbentuk zat</text>
          <text x="308" y="194" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="800">baru (permanen)</text>
        </svg>
      );

    case 'exponent-tower':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#EEF2FF" />
          {/* Big a^n Card */}
          <rect x="46" y="42" width="146" height="176" rx="28" fill="#4F46E5" stroke="#312E81" strokeWidth="5" />
          <text x="102" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="72" fontWeight="900">2</text>
          <text x="148" y="102" textAnchor="middle" fill="#FACC15" fontSize="42" fontWeight="900">4</text>
          {/* Breakdown */}
          <rect x="214" y="54" width="166" height="58" rx="18" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="297" y="80" textAnchor="middle" fill="#713F12" fontSize="15" fontWeight="900">EKSPONEN (4)</text>
          <text x="297" y="99" textAnchor="middle" fill="#854D0E" fontSize="11" fontWeight="700">Banyak pengulangan kali</text>

          <rect x="214" y="138" width="166" height="68" rx="18" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3.5" />
          <text x="297" y="166" textAnchor="middle" fill="#312E81" fontSize="15" fontWeight="900">2 × 2 × 2 × 2</text>
          <text x="297" y="190" textAnchor="middle" fill="#FB7185" fontSize="18" fontWeight="900">= 16</text>
        </svg>
      );

    case 'exponential-growth':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#1E1B4B" />
          {/* Grid lines */}
          <line x1="56" y1="212" x2="378" y2="212" stroke="#6366F1" strokeWidth="3" />
          <line x1="56" y1="40" x2="56" y2="212" stroke="#6366F1" strokeWidth="3" />
          {/* Exponential Curve */}
          <path d="M68 202 Q180 198 254 148 Q316 106 356 48" stroke="#FB7185" strokeWidth="6" strokeLinecap="round" fill="none" />
          {/* Glowing Data Points */}
          <circle cx="98" cy="198" r="8" fill="#FACC15" />
          <circle cx="176" cy="182" r="9" fill="#38BDF8" />
          <circle cx="254" cy="148" r="10" fill="#34D399" />
          <circle cx="344" cy="64" r="12" fill="#FB7185" stroke="#FFFFFF" strokeWidth="3" />
          <text x="344" y="42" textAnchor="middle" fill="#FACC15" fontSize="15" fontWeight="900">2ˣ Melaju Cepat!</text>
          <text x="218" y="238" textAnchor="middle" fill="#C7D2FE" fontSize="13" fontWeight="800">Waktu / Tahap Pembelahan (x)</text>
        </svg>
      );

    case 'exponent-rules':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          <rect x="34" y="34" width="352" height="54" rx="18" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3.5" />
          <text x="210" y="68" textAnchor="middle" fill="#312E81" fontSize="22" fontWeight="900">aᵐ × aⁿ = aᵐ⁺ⁿ</text>

          <rect x="34" y="103" width="352" height="54" rx="18" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
          <text x="210" y="137" textAnchor="middle" fill="#9F1239" fontSize="22" fontWeight="900">aᵐ ÷ aⁿ = aᵐ⁻ⁿ</text>

          <rect x="34" y="172" width="352" height="54" rx="18" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="210" y="206" textAnchor="middle" fill="#713F12" fontSize="22" fontWeight="900">a⁰ = 1 (untuk a ≠ 0)</text>
        </svg>
      );

    case 'algebra-mystery-box':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          {/* Mystery Box x */}
          <rect x="52" y="64" width="116" height="116" rx="24" fill="#7C3AED" stroke="#5B21B6" strokeWidth="5" />
          <rect x="52" y="64" width="116" height="28" rx="12" fill="#9333EA" stroke="#5B21B6" strokeWidth="4" />
          <text x="110" y="148" textAnchor="middle" fill="#FACC15" fontSize="54" fontWeight="900">x</text>
          {/* Plus Sign */}
          <text x="206" y="136" textAnchor="middle" fill="#2E1065" fontSize="42" fontWeight="900">+</text>
          {/* Constant Coins */}
          <circle cx="272" cy="100" r="24" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <circle cx="332" cy="100" r="24" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <circle cx="302" cy="152" r="24" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <text x="272" y="107" textAnchor="middle" fill="#713F12" fontSize="18" fontWeight="900">1</text>
          <text x="332" y="107" textAnchor="middle" fill="#713F12" fontSize="18" fontWeight="900">1</text>
          <text x="302" y="159" textAnchor="middle" fill="#713F12" fontSize="18" fontWeight="900">1</text>
          <text x="210" y="228" textAnchor="middle" fill="#5B21B6" fontSize="22" fontWeight="900">Kotak Misteri = x + 3</text>
        </svg>
      );

    case 'algebra-balance':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Fulcrum */}
          <path d="M180 214 L210 154 L240 214 Z" fill="#059669" stroke="#064E3B" strokeWidth="4" strokeLinejoin="round" />
          {/* Beam */}
          <rect x="64" y="144" width="292" height="14" rx="7" fill="#7C3AED" stroke="#5B21B6" strokeWidth="3.5" />
          {/* Left Pan: 2x */}
          <rect x="76" y="76" width="52" height="62" rx="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <text x="102" y="116" textAnchor="middle" fill="#2E1065" fontSize="28" fontWeight="900">x</text>
          <rect x="134" y="76" width="52" height="62" rx="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <text x="160" y="116" textAnchor="middle" fill="#2E1065" fontSize="28" fontWeight="900">x</text>
          {/* Right Pan: 10 */}
          <rect x="256" y="84" width="88" height="54" rx="16" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <text x="300" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">10</text>
          <text x="210" y="244" textAnchor="middle" fill="#064E3B" fontSize="18" fontWeight="900">Seimbang: 2x = 10 → x = 5</text>
        </svg>
      );

    case 'algebra-terms':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          {/* Big Expression 4x + 7 */}
          <rect x="46" y="42" width="328" height="92" rx="24" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4.5" />
          <text x="128" y="106" textAnchor="middle" fill="#FB7185" fontSize="54" fontWeight="900">4</text>
          <text x="172" y="106" textAnchor="middle" fill="#7C3AED" fontSize="54" fontWeight="900">x</text>
          <text x="234" y="106" textAnchor="middle" fill="#2E1065" fontSize="46" fontWeight="900">+</text>
          <text x="294" y="106" textAnchor="middle" fill="#059669" fontSize="54" fontWeight="900">7</text>
          {/* 3 Term Badges */}
          <rect x="26" y="164" width="116" height="60" rx="18" fill="#FFE4E6" stroke="#FB7185" strokeWidth="3.5" />
          <text x="84" y="191" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="900">KOEFISIEN</text>
          <text x="84" y="210" textAnchor="middle" fill="#BE123C" fontSize="13" fontWeight="800">Angka 4</text>

          <rect x="152" y="164" width="116" height="60" rx="18" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="210" y="191" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="900">VARIABEL</text>
          <text x="210" y="210" textAnchor="middle" fill="#7C3AED" fontSize="13" fontWeight="800">Huruf x</text>

          <rect x="278" y="164" width="116" height="60" rx="18" fill="#D1FAE5" stroke="#34D399" strokeWidth="3.5" />
          <text x="336" y="191" textAnchor="middle" fill="#064E3B" fontSize="14" fontWeight="900">KONSTANTA</text>
          <text x="336" y="210" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="800">Angka 7</text>
        </svg>
      );

    case 'phase-triangle':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#EEF2FF" />
          {/* Triangle Lines */}
          <path d="M210 66 L104 196 H316 Z" stroke="#7C3AED" strokeWidth="4" strokeDasharray="8 6" fill="none" />
          {/* Top: GAS */}
          <rect x="158" y="28" width="104" height="46" rx="16" fill="#34D399" stroke="#059669" strokeWidth="3.5" />
          <text x="210" y="57" textAnchor="middle" fill="#064E3B" fontSize="18" fontWeight="900">GAS</text>
          {/* Bottom Left: PADAT */}
          <rect x="40" y="182" width="112" height="46" rx="16" fill="#7C3AED" stroke="#5B21B6" strokeWidth="3.5" />
          <text x="96" y="211" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">PADAT</text>
          {/* Bottom Right: CAIR */}
          <rect x="268" y="182" width="112" height="46" rx="16" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
          <text x="324" y="211" textAnchor="middle" fill="#082F49" fontSize="18" fontWeight="900">CAIR</text>
          {/* Side Labels */}
          <text x="108" y="124" textAnchor="middle" fill="#5B21B6" fontSize="13" fontWeight="900">Menyublim</text>
          <text x="314" y="124" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="900">Menguap / Embun</text>
          <text x="210" y="216" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="900">Mencair ⇄ Membeku</text>
        </svg>
      );

    case 'culinary-spread':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {/* Plate of Nasi Goreng */}
          <circle cx="152" cy="134" r="74" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="5" />
          <circle cx="152" cy="134" r="54" fill="#FDBA74" />
          {/* Fried Egg */}
          <circle cx="156" cy="126" r="24" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="158" cy="126" r="11" fill="#FACC15" />
          {/* Cucumber & Chili */}
          <circle cx="114" cy="154" r="10" fill="#34D399" />
          <circle cx="128" cy="166" r="10" fill="#34D399" />
          <ellipse cx="184" cy="158" rx="10" ry="5" fill="#FB7185" />
          {/* Speech Card */}
          <rect x="248" y="64" width="144" height="132" rx="24" fill="#FFFFFF" stroke="#FB7185" strokeWidth="4" />
          <text x="320" y="106" textAnchor="middle" fill="#BE123C" fontSize="19" fontWeight="900">Nasi Goreng</text>
          <text x="320" y="136" textAnchor="middle" fill="#7C3AED" fontSize="15" fontWeight="800">Savory &amp; Spicy!</text>
          <text x="320" y="166" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="800">Crunchy Kerupuk</text>
        </svg>
      );

    case 'taste-adjectives':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          <rect x="28" y="34" width="174" height="86" rx="22" fill="#FFE4E6" stroke="#FB7185" strokeWidth="4" />
          <text x="115" y="74" textAnchor="middle" fill="#9F1239" fontSize="22" fontWeight="900">🌶️ SPICY</text>
          <text x="115" y="98" textAnchor="middle" fill="#BE123C" fontSize="13" fontWeight="800">Pedas (Sambal)</text>

          <rect x="218" y="34" width="174" height="86" rx="22" fill="#FEF9C3" stroke="#FACC15" strokeWidth="4" />
          <text x="305" y="74" textAnchor="middle" fill="#713F12" fontSize="22" fontWeight="900">🍲 SAVORY</text>
          <text x="305" y="98" textAnchor="middle" fill="#854D0E" fontSize="13" fontWeight="800">Gurih (Soto/Bakso)</text>

          <rect x="28" y="140" width="174" height="86" rx="22" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="4" />
          <text x="115" y="180" textAnchor="middle" fill="#5B21B6" fontSize="22" fontWeight="900">🍰 SWEET</text>
          <text x="115" y="204" textAnchor="middle" fill="#6D28D9" fontSize="13" fontWeight="800">Manis (Martabak)</text>

          <rect x="218" y="140" width="174" height="86" rx="22" fill="#D1FAE5" stroke="#34D399" strokeWidth="4" />
          <text x="305" y="180" textAnchor="middle" fill="#064E3B" fontSize="22" fontWeight="900">🍘 CRUNCHY</text>
          <text x="305" y="204" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="800">Renyah (Kerupuk)</text>
        </svg>
      );

    case 'fried-rice-recipe':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Wok Pan */}
          <path d="M78 136 C78 188 122 204 176 204 C230 204 274 188 274 136 Z" fill="#334155" stroke="#0F172A" strokeWidth="5" />
          <line x1="274" y1="142" x2="348" y2="120" stroke="#0F172A" strokeWidth="12" strokeLinecap="round" />
          {/* Rice & Steam */}
          <ellipse cx="176" cy="136" rx="88" ry="18" fill="#FDBA74" stroke="#EA580C" strokeWidth="3.5" />
          <path d="M138 106 Q146 86 138 70 M176 100 Q184 80 176 64 M214 106 Q222 86 214 70" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          {/* Imperative Verbs Strip */}
          <rect x="44" y="20" width="332" height="36" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <text x="210" y="44" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="900">HEAT → ADD → STIR → SERVE!</text>
        </svg>
      );

    case 'protractor-angles':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#EEF2FF" />
          {/* Protractor Semi-Circle */}
          <path d="M68 198 A142 142 0 0 1 352 198 Z" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="5" />
          <line x1="68" y1="198" x2="352" y2="198" stroke="#2E1065" strokeWidth="5" strokeLinecap="round" />
          {/* Angle Ray at ~65 deg */}
          <line x1="210" y1="198" x2="296" y2="86" stroke="#FB7185" strokeWidth="6" strokeLinecap="round" />
          {/* Right angle dashed guide */}
          <line x1="210" y1="198" x2="210" y2="62" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 6" />
          {/* Angle Arcs */}
          <path d="M254 198 A44 44 0 0 0 238 162" stroke="#FB7185" strokeWidth="5" fill="none" />
          <text x="278" y="176" fill="#BE123C" fontSize="20" fontWeight="900">65°</text>
          <text x="148" y="156" fill="#0284C7" fontSize="20" fontWeight="900">115°</text>
          <text x="210" y="236" textAnchor="middle" fill="#5B21B6" fontSize="17" fontWeight="900">Sudut Berpelurus = 180°</text>
        </svg>
      );

    case 'parallel-transversal':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          {/* Two Parallel Lines */}
          <line x1="42" y1="90" x2="378" y2="90" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
          <line x1="42" y1="176" x2="378" y2="176" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
          {/* Transversal */}
          <line x1="286" y1="26" x2="134" y2="234" stroke="#FB7185" strokeWidth="6" strokeLinecap="round" />
          {/* Corresponding Angle Highlights */}
          <circle cx="240" cy="90" r="18" fill="#FACC15" fillOpacity="0.6" stroke="#CA8A04" strokeWidth="3" />
          <circle cx="176" cy="176" r="18" fill="#FACC15" fillOpacity="0.6" stroke="#CA8A04" strokeWidth="3" />
          <text x="276" y="76" fill="#713F12" fontSize="18" fontWeight="900">∠A</text>
          <text x="214" y="162" fill="#713F12" fontSize="18" fontWeight="900">∠B (Sehadap)</text>
          <text x="210" y="244" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="900">Garis Sejajar: ∠A = ∠B</text>
        </svg>
      );

    case 'ricefield-foodchain':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#DCFCE7" />
          {/* Soft Rolling Field Accent */}
          <path d="M 0 198 Q 120 178 240 196 T 420 186 L 420 260 L 0 260 Z" fill="#BBF7D0" opacity="0.7" />

          {/* Connecting Arrows */}
          {[80, 161, 243, 324].map((ax) => (
            <g key={ax}>
              <line x1={ax} y1="122" x2={ax + 14} y2="122" stroke="#047857" strokeWidth="3.5" strokeLinecap="round" />
              <polyline points={`${ax + 9},117 ${ax + 15},122 ${ax + 9},127`} stroke="#047857" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}

          {/* 1. Padi (Golden Rice Stalk) */}
          <g transform="translate(48, 122)">
            <circle cx="0" cy="0" r="30" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M -2 20 Q -4 4 6 -16" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M -2 12 Q -14 6 -16 -4" stroke="#22C55E" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="4" cy="-14" rx="4" ry="6.5" transform="rotate(24 4 -14)" fill="#EAB308" stroke="#A16207" strokeWidth="1.5" />
            <ellipse cx="-3" cy="-8" rx="4" ry="6" transform="rotate(-24 -3 -8)" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
            <ellipse cx="7" cy="-4" rx="4" ry="6" transform="rotate(28 7 -4)" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
            <ellipse cx="-2" cy="2" rx="3.8" ry="5.5" transform="rotate(-26 -2 2)" fill="#EAB308" stroke="#A16207" strokeWidth="1.5" />
            <text x="0" y="48" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">Padi</text>
          </g>

          {/* 2. Belalang (Cute Green Grasshopper) */}
          <g transform="translate(128, 122)">
            <circle cx="0" cy="0" r="30" fill="#6EE7B7" stroke="#FFFFFF" strokeWidth="4" />
            {/* Bent Hopping Leg */}
            <polyline points="-4,6 -12,-10 -18,12" stroke="#065F46" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Body & Wing */}
            <ellipse cx="-2" cy="4" rx="14" ry="7" fill="#10B981" stroke="#065F46" strokeWidth="2.2" />
            {/* Head */}
            <circle cx="13" cy="1" r="7" fill="#34D399" stroke="#065F46" strokeWidth="2.2" />
            <circle cx="15" cy="-1" r="2" fill="#0F172A" />
            {/* Antennae */}
            <path d="M 16 -5 Q 20 -15 24 -14" stroke="#065F46" strokeWidth="2" strokeLinecap="round" />
            <path d="M 12 -6 Q 14 -14 18 -16" stroke="#065F46" strokeWidth="2" strokeLinecap="round" />
            <text x="0" y="48" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">Belalang</text>
          </g>

          {/* 3. Katak (Cute Smiling Frog) */}
          <g transform="translate(210, 122)">
            <circle cx="0" cy="0" r="30" fill="#7DD3FC" stroke="#FFFFFF" strokeWidth="4" />
            {/* Pop-up Eyes */}
            <circle cx="-10" cy="-12" r="7" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
            <circle cx="10" cy="-12" r="7" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
            <circle cx="-10" cy="-12" r="4" fill="#FFFFFF" />
            <circle cx="10" cy="-12" r="4" fill="#FFFFFF" />
            <circle cx="-10" cy="-12" r="2" fill="#0F172A" />
            <circle cx="10" cy="-12" r="2" fill="#0F172A" />
            {/* Frog Face */}
            <ellipse cx="0" cy="2" rx="18" ry="13" fill="#4ADE80" stroke="#15803D" strokeWidth="2.4" />
            <circle cx="-11" cy="4" r="3" fill="#FDA4AF" opacity="0.85" />
            <circle cx="11" cy="4" r="3" fill="#FDA4AF" opacity="0.85" />
            <path d="M -7 5 Q 0 11 7 5" stroke="#14532D" strokeWidth="2.4" strokeLinecap="round" />
            <text x="0" y="48" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">Katak</text>
          </g>

          {/* 4. Ular (Cute Coiled Snake) */}
          <g transform="translate(292, 122)">
            <circle cx="0" cy="0" r="30" fill="#DDD6FE" stroke="#FFFFFF" strokeWidth="4" />
            {/* Coiled S Body */}
            <path d="M -14 14 C -20 4 14 10 10 -2 C 6 -12 -14 -4 -8 -14 C -4 -19 8 -16 12 -12" stroke="#7C3AED" strokeWidth="7.5" strokeLinecap="round" fill="none" />
            <path d="M -14 14 C -20 4 14 10 10 -2 C 6 -12 -14 -4 -8 -14 C -4 -19 8 -16 12 -12" stroke="#A78BFA" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="3 5" fill="none" />
            {/* Snake Head & Tongue */}
            <ellipse cx="13" cy="-11" rx="7" ry="5.5" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.8" />
            <circle cx="14.5" cy="-12.5" r="1.8" fill="#FEF08A" />
            <path d="M 20 -10 L 25 -10 L 27 -12 M 25 -10 L 27 -8" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
            <text x="0" y="48" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">Ular</text>
          </g>

          {/* 5. Elang (Soaring Eagle) */}
          <g transform="translate(372, 122)">
            <circle cx="0" cy="0" r="30" fill="#FECDD3" stroke="#FFFFFF" strokeWidth="4" />
            {/* Spread Wings */}
            <path d="M 0 0 Q -12 -18 -22 -6 Q -14 2 -4 4 Z" fill="#92400E" stroke="#451A03" strokeWidth="2" strokeLinejoin="round" />
            <path d="M 0 0 Q 12 -18 22 -6 Q 14 2 4 4 Z" fill="#92400E" stroke="#451A03" strokeWidth="2" strokeLinejoin="round" />
            {/* Body & Tail */}
            <ellipse cx="0" cy="6" rx="7" ry="10" fill="#78350F" stroke="#451A03" strokeWidth="2" />
            {/* White Eagle Head & Yellow Beak */}
            <circle cx="0" cy="-6" r="7" fill="#FFFFFF" stroke="#451A03" strokeWidth="2" />
            <polygon points="-3,-4 3,-4 0,2" fill="#FACC15" stroke="#B45309" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="-2.8" cy="-7.5" r="1.4" fill="#0F172A" />
            <circle cx="2.8" cy="-7.5" r="1.4" fill="#0F172A" />
            <text x="0" y="48" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">Elang</text>
          </g>

          {/* Bottom Clean Pill */}
          <rect x="44" y="206" width="332" height="28" rx="14" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
          <text x="210" y="224.5" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="900">Rantai Makanan Sawah: Produsen → Konsumen I–IV</text>
        </svg>
      );

    case 'energy-pyramid':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* 4 Pyramid Tiers */}
          <path d="M210 30 L262 84 H158 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="3.5" strokeLinejoin="round" />
          <text x="210" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">Elang</text>

          <path d="M154 88 H266 L296 132 H124 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
          <text x="210" y="116" textAnchor="middle" fill="#713F12" fontSize="14" fontWeight="900">Ular &amp; Katak</text>

          <path d="M120 136 H300 L332 180 H88 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <text x="210" y="164" textAnchor="middle" fill="#082F49" fontSize="15" fontWeight="900">Konsumen I (Herbivora)</text>

          <path d="M84 184 H336 L366 228 H54 Z" fill="#34D399" stroke="#059669" strokeWidth="3.5" strokeLinejoin="round" />
          <text x="210" y="212" textAnchor="middle" fill="#064E3B" fontSize="16" fontWeight="900">Produsen (Tumbuhan Hijau)</text>
        </svg>
      );

    case 'procedure-blueprint':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {[
            { y: 30, num: '1', title: 'TUJUAN', desc: 'Hasil akhir yang ingin dicapai', bg: '#F3E8FF', stroke: '#7C3AED' },
            { y: 86, num: '2', title: 'ALAT & BAHAN', desc: 'Perlengkapan & takaran', bg: '#FEF9C3', stroke: '#CA8A04' },
            { y: 142, num: '3', title: 'LANGKAH-LANGKAH', desc: 'Urutan kerja kalimat imperatif', bg: '#E0F2FE', stroke: '#0284C7' },
            { y: 198, num: '4', title: 'PENUTUP', desc: 'Ucapan selamat / tips opsional', bg: '#D1FAE5', stroke: '#059669' },
          ].map((row) => (
            <g key={row.num}>
              <rect x="40" y={row.y} width="340" height="44" rx="14" fill={row.bg} stroke={row.stroke} strokeWidth="3" />
              <circle cx="68" cy={row.y + 22} r="13" fill={row.stroke} />
              <text x="68" y={row.y + 27} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">{row.num}</text>
              <text x="94" y={row.y + 20} fill="#2E1065" fontSize="13" fontWeight="900">{row.title}</text>
              <text x="94" y={row.y + 36} fill="#4C1D95" fontSize="11" fontWeight="700">{row.desc}</text>
            </g>
          ))}
        </svg>
      );

    case 'compost-steps':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#D1FAE5" />
          {/* Mini Compost Bin */}
          <rect x="136" y="76" width="148" height="128" rx="20" fill="#7C3AED" stroke="#5B21B6" strokeWidth="5" />
          <rect x="124" y="56" width="172" height="26" rx="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          {/* Layers inside */}
          <rect x="152" y="156" width="116" height="28" rx="8" fill="#92400E" />
          <rect x="152" y="122" width="116" height="28" rx="8" fill="#34D399" />
          <rect x="152" y="92" width="116" height="24" rx="8" fill="#FDBA74" />
          <text x="210" y="234" textAnchor="middle" fill="#064E3B" fontSize="18" fontWeight="900">Proyek Kompos Mini Kelas 7 ♻️</text>
        </svg>
      );

    case 'pythagoras-proof':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          {/* Square a^2 (left) */}
          <rect x="86" y="92" width="60" height="60" fill="#38BDF8" fillOpacity="0.85" stroke="#0284C7" strokeWidth="3.5" />
          <text x="116" y="128" textAnchor="middle" fill="#082F49" fontSize="18" fontWeight="900">a²</text>
          {/* Square b^2 (bottom) */}
          <rect x="146" y="152" width="80" height="80" fill="#34D399" fillOpacity="0.85" stroke="#059669" strokeWidth="3.5" />
          <text x="186" y="198" textAnchor="middle" fill="#064E3B" fontSize="18" fontWeight="900">b²</text>
          {/* Square c^2 (hypotenuse tilted) */}
          <polygon points="146,92 226,152 286,72 206,12" fill="#FACC15" fillOpacity="0.9" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
          <text x="216" y="88" textAnchor="middle" fill="#713F12" fontSize="20" fontWeight="900">c²</text>
          {/* Right Triangle */}
          <polygon points="146,92 146,152 226,152" fill="#7C3AED" stroke="#2E1065" strokeWidth="4" strokeLinejoin="round" />
          <rect x="146" y="138" width="14" height="14" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Formula Badge */}
          <rect x="274" y="170" width="122" height="54" rx="16" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="335" y="204" textAnchor="middle" fill="#5B21B6" fontSize="19" fontWeight="900">a² + b² = c²</text>
        </svg>
      );

    case 'pythagoras-triples':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#EEF2FF" />
          <text x="210" y="42" textAnchor="middle" fill="#312E81" fontSize="20" fontWeight="900">Tripel Pythagoras Populer ⚡</text>
          {[
            { x: 26, nums: '3 · 4 · 5', bg: '#FEF9C3', stroke: '#CA8A04', text: '#713F12' },
            { x: 154, nums: '5 · 12 · 13', bg: '#D1FAE5', stroke: '#059669', text: '#064E3B' },
            { x: 282, nums: '8 · 15 · 17', bg: '#FFE4E6', stroke: '#E11D48', text: '#881337' },
          ].map((card) => (
            <g key={card.nums}>
              <rect x={card.x} y="68" width="112" height="148" rx="22" fill={card.bg} stroke={card.stroke} strokeWidth="4" />
              <polygon
                points={`${card.x + 28},154 ${card.x + 28},106 ${card.x + 84},154`}
                fill="#FFFFFF"
                stroke={card.stroke}
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <text x={card.x + 56} y="194" textAnchor="middle" fill={card.text} fontSize="17" fontWeight="900">{card.nums}</text>
            </g>
          ))}
        </svg>
      );

    case 'coordinate-distance':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Grid */}
          {[80, 140, 200, 260, 320].map((x) => (
            <line key={`gx-${x}`} x1={x} y1="36" x2={x} y2="216" stroke="#BAE6FD" strokeWidth="2" />
          ))}
          {[56, 96, 136, 176, 216].map((y) => (
            <line key={`gy-${y}`} x1="60" y1={y} x2="360" y2={y} stroke="#BAE6FD" strokeWidth="2" />
          ))}
          {/* Axes */}
          <line x1="80" y1="32" x2="80" y2="220" stroke="#0369A1" strokeWidth="4" />
          <line x1="56" y1="196" x2="364" y2="196" stroke="#0369A1" strokeWidth="4" />
          {/* Right Triangle connecting A and B */}
          <line x1="140" y1="176" x2="320" y2="176" stroke="#34D399" strokeWidth="4" strokeDasharray="6 4" />
          <line x1="320" y1="176" x2="320" y2="76" stroke="#34D399" strokeWidth="4" strokeDasharray="6 4" />
          <line x1="140" y1="176" x2="320" y2="76" stroke="#FB7185" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="140" cy="176" r="9" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="320" cy="76" r="9" fill="#FB7185" stroke="#FFFFFF" strokeWidth="3" />
          <text x="128" y="164" fill="#5B21B6" fontSize="14" fontWeight="900">A(1,1)</text>
          <text x="328" y="68" fill="#BE123C" fontSize="14" fontWeight="900">B(4,5)</text>
          <text x="215" y="114" fill="#BE123C" fontSize="17" fontWeight="900">d = 5</text>
        </svg>
      );

    case 'lever-types':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {[
            { y: 28, title: 'JENIS 1 (Gunting / Jungkat-jungkit)', labels: ['B', '▲ T', 'K'], bg: '#F3E8FF', stroke: '#7C3AED' },
            { y: 102, title: 'JENIS 2 (Gerobak Dorong)', labels: ['▲ T', 'B', 'K'], bg: '#D1FAE5', stroke: '#059669' },
            { y: 176, title: 'JENIS 3 (Pinset / Stapler)', labels: ['▲ T', 'K', 'B'], bg: '#FFE4E6', stroke: '#E11D48' },
          ].map((row) => (
            <g key={row.title}>
              <rect x="28" y={row.y} width="364" height="62" rx="18" fill={row.bg} stroke={row.stroke} strokeWidth="3.5" />
              <text x="210" y={row.y + 22} textAnchor="middle" fill="#2E1065" fontSize="13" fontWeight="900">{row.title}</text>
              <line x1="74" y1={row.y + 44} x2="346" y2={row.y + 44} stroke={row.stroke} strokeWidth="5" strokeLinecap="round" />
              <text x="92" y={row.y + 40} textAnchor="middle" fill="#2E1065" fontSize="14" fontWeight="900">{row.labels[0]}</text>
              <text x="210" y={row.y + 40} textAnchor="middle" fill="#2E1065" fontSize="14" fontWeight="900">{row.labels[1]}</text>
              <text x="328" y={row.y + 40} textAnchor="middle" fill="#2E1065" fontSize="14" fontWeight="900">{row.labels[2]}</text>
            </g>
          ))}
        </svg>
      );

    case 'pulley-inclined':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Left: Pulley */}
          <rect x="26" y="28" width="174" height="204" rx="22" fill="#FFFFFF" stroke="#059669" strokeWidth="3.5" />
          <line x1="113" y1="42" x2="113" y2="74" stroke="#064E3B" strokeWidth="5" />
          <circle cx="113" cy="96" r="26" fill="#FACC15" stroke="#CA8A04" strokeWidth="5" />
          <line x1="87" y1="96" x2="87" y2="162" stroke="#2E1065" strokeWidth="4" />
          <line x1="139" y1="96" x2="139" y2="176" stroke="#2E1065" strokeWidth="4" />
          <rect x="68" y="162" width="38" height="32" rx="8" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
          <text x="113" y="218" textAnchor="middle" fill="#064E3B" fontSize="14" fontWeight="900">KATROL</text>
          {/* Right: Inclined Plane */}
          <rect x="220" y="28" width="174" height="204" rx="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <polygon points="244,186 372,186 372,96" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />
          <rect x="284" y="114" width="34" height="26" rx="6" transform="rotate(-35 284 114)" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <text x="307" y="218" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="900">BIDANG MIRING</text>
        </svg>
      );

    case 'human-arm-lever':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {/* Upper Arm */}
          <rect x="78" y="42" width="42" height="128" rx="20" fill="#FDBA74" stroke="#C2410C" strokeWidth="4" />
          {/* Forearm */}
          <rect x="78" y="136" width="194" height="38" rx="18" fill="#FDBA74" stroke="#C2410C" strokeWidth="4" />
          {/* Elbow Fulcrum */}
          <circle cx="99" cy="155" r="14" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="3" />
          {/* Bicep Effort */}
          <path d="M120 96 Q152 106 146 138" stroke="#FB7185" strokeWidth="8" strokeLinecap="round" />
          {/* Weight Load */}
          <circle cx="288" cy="146" r="28" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <text x="288" y="152" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">BEBAN</text>
          <text x="99" y="206" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="900">Tumpu (Siku)</text>
          <text x="176" y="114" fill="#BE123C" fontSize="14" fontWeight="900">Kuasa (Otot)</text>
          <text x="210" y="236" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="900">Lengan Manusia = Tuas Jenis 3!</text>
        </svg>
      );

    case 'geo-translation':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          {[70, 140, 210, 280, 350].map((x) => (
            <line key={`tx-${x}`} x1={x} y1="30" x2={x} y2="220" stroke="#DDD6FE" strokeWidth="2" />
          ))}
          {[50, 100, 150, 200].map((y) => (
            <line key={`ty-${y}`} x1="40" y1={y} x2="380" y2={y} stroke="#DDD6FE" strokeWidth="2" />
          ))}
          {/* Original Triangle */}
          <polygon points="84,186 154,186 119,126" fill="#7C3AED" stroke="#5B21B6" strokeWidth="4" strokeLinejoin="round" />
          <text x="119" y="210" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="900">Asal (x, y)</text>
          {/* Shift Arrow */}
          <path d="M160 144 L244 96" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 6" />
          {/* Translated Triangle */}
          <polygon points="244,126 314,126 279,66" fill="#34D399" stroke="#059669" strokeWidth="4" strokeLinejoin="round" />
          <text x="282" y="150" textAnchor="middle" fill="#064E3B" fontSize="14" fontWeight="900">Bayangan (x+a, y+b)</text>
        </svg>
      );

    case 'geo-reflection-rotation':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Mirror Line (Y-axis) */}
          <line x1="210" y1="34" x2="210" y2="216" stroke="#FB7185" strokeWidth="5" strokeDasharray="8 6" />
          {/* Left Flag */}
          <polygon points="104,164 166,164 166,86" fill="#7C3AED" stroke="#5B21B6" strokeWidth="4" strokeLinejoin="round" />
          {/* Mirrored Right Flag */}
          <polygon points="316,164 254,164 254,86" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" strokeLinejoin="round" />
          <text x="210" y="240" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="900">Refleksi Sumbu-Y: (x, y) → (-x, y)</text>
        </svg>
      );

    case 'geo-dilation-batik':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF3C7" />
          {/* Small Motif (k=1) */}
          <polygon points="104,98 134,128 104,158 74,128" fill="#7C3AED" stroke="#5B21B6" strokeWidth="4" />
          <text x="104" y="188" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="900">Asli (k = 1)</text>
          {/* Arrow */}
          <path d="M152 128 H200" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
          <text x="176" y="116" textAnchor="middle" fill="#C2410C" fontSize="14" fontWeight="900">×2</text>
          {/* Dilated Motif (k=2) */}
          <polygon points="296,56 368,128 296,200 224,128" fill="#FB7185" stroke="#BE123C" strokeWidth="4.5" />
          <circle cx="296" cy="128" r="18" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="296" y="230" textAnchor="middle" fill="#9F1239" fontSize="15" fontWeight="900">Dilatasi (k = 2) · Motif Batik</text>
        </svg>
      );

    case 'electric-water-analogy':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Pipe */}
          <rect x="44" y="96" width="332" height="58" rx="26" fill="#38BDF8" stroke="#0284C7" strokeWidth="5" />
          {/* Narrow constriction (Resistance R) */}
          <path d="M180 96 Q210 124 240 96 M180 154 Q210 126 240 154" fill="#E0F2FE" stroke="#FB7185" strokeWidth="5" />
          {/* Flow Arrows (Current I) */}
          <path d="M74 125 H130 M290 125 H346" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          {/* Badges */}
          <rect x="34" y="34" width="112" height="44" rx="14" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="3" />
          <text x="90" y="62" textAnchor="middle" fill="#713F12" fontSize="14" fontWeight="900">V = Dorongan</text>
          <rect x="154" y="176" width="112" height="44" rx="14" fill="#FFE4E6" stroke="#E11D48" strokeWidth="3" />
          <text x="210" y="204" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="900">R = Hambatan</text>
          <rect x="274" y="34" width="112" height="44" rx="14" fill="#D1FAE5" stroke="#059669" strokeWidth="3" />
          <text x="330" y="62" textAnchor="middle" fill="#064E3B" fontSize="14" fontWeight="900">I = Aliran Arus</text>
        </svg>
      );

    case 'ohm-triangle':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          <polygon points="210,30 336,216 84,216" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="6" strokeLinejoin="round" />
          <line x1="146" y1="126" x2="274" y2="126" stroke="#7C3AED" strokeWidth="5" />
          <line x1="210" y1="126" x2="210" y2="216" stroke="#7C3AED" strokeWidth="5" />
          <text x="210" y="106" textAnchor="middle" fill="#FB7185" fontSize="42" fontWeight="900">V</text>
          <text x="164" y="192" textAnchor="middle" fill="#0284C7" fontSize="40" fontWeight="900">I</text>
          <text x="256" y="192" textAnchor="middle" fill="#059669" fontSize="40" fontWeight="900">R</text>
          <text x="210" y="246" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="900">Hukum Ohm: V = I × R</text>
        </svg>
      );

    case 'series-vs-parallel':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#1E1B4B" />
          {/* Left: Series */}
          <rect x="24" y="34" width="176" height="192" rx="22" fill="#312E81" stroke="#818CF8" strokeWidth="3.5" />
          <rect x="52" y="76" width="120" height="86" rx="14" stroke="#38BDF8" strokeWidth="4" />
          <circle cx="90" cy="76" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <circle cx="134" cy="76" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <text x="112" y="194" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">SERI (1 Jalur)</text>
          <text x="112" y="212" textAnchor="middle" fill="#C7D2FE" fontSize="11" fontWeight="700">1 putus → semua padam</text>
          {/* Right: Parallel */}
          <rect x="220" y="34" width="176" height="192" rx="22" fill="#312E81" stroke="#34D399" strokeWidth="3.5" />
          <rect x="248" y="68" width="120" height="94" rx="14" stroke="#34D399" strokeWidth="4" />
          <line x1="248" y1="115" x2="368" y2="115" stroke="#34D399" strokeWidth="4" />
          <circle cx="308" cy="68" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <circle cx="308" cy="115" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <text x="308" y="194" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">PARALEL (Bercabang)</text>
          <text x="308" y="212" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="700">1 putus → lain tetap nyala</text>
        </svg>
      );

    case 'density-float-sink':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Water Tank */}
          <rect x="44" y="88" width="332" height="136" rx="20" fill="#38BDF8" fillOpacity="0.45" stroke="#0284C7" strokeWidth="4" />
          <text x="210" y="148" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="900">Air (ρ = 1,0 g/cm³)</text>
          {/* Floating Ship / Wood (rho < 1) */}
          <path d="M74 92 H174 L160 112 H88 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="106" y="66" width="36" height="26" rx="6" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="3" />
          <text x="124" y="54" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">Terapung (ρ &lt; 1)</text>
          {/* Sinking Rock (rho > 1) */}
          <ellipse cx="304" cy="196" rx="34" ry="20" fill="#64748B" stroke="#334155" strokeWidth="4" />
          <text x="304" y="201" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">Batu</text>
          <text x="304" y="168" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">Tenggelam (ρ &gt; 1)</text>
          <text x="210" y="246" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="900">Massa Jenis: ρ = m / V</text>
        </svg>
      );

    case 'paper-fold-moon':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#1E1B4B" />
          {/* Moon at top right */}
          <circle cx="344" cy="64" r="34" fill="#FDE047" stroke="#CA8A04" strokeWidth="4" />
          <circle cx="332" cy="56" r="7" fill="#FACC15" />
          <circle cx="354" cy="74" r="5" fill="#FACC15" />
          {/* Paper Stack Tower */}
          <rect x="70" y="176" width="94" height="30" rx="8" fill="#FFFFFF" stroke="#6366F1" strokeWidth="3.5" />
          <path d="M117 170 Q210 120 306 74" stroke="#FB7185" strokeWidth="5" strokeDasharray="8 6" strokeLinecap="round" />
          <text x="117" y="196" textAnchor="middle" fill="#312E81" fontSize="14" fontWeight="900">2⁴² Lapis!</text>
          <text x="210" y="236" textAnchor="middle" fill="#FACC15" fontSize="16" fontWeight="900">Lipat 42× → Tembus ke Bulan (384.000 km)!</text>
        </svg>
      );

    case 'exponential-decay':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          <line x1="56" y1="208" x2="376" y2="208" stroke="#9F1239" strokeWidth="3.5" />
          <line x1="56" y1="36" x2="56" y2="208" stroke="#9F1239" strokeWidth="3.5" />
          {/* Decay Curve */}
          <path d="M72 52 Q126 146 214 178 Q296 198 364 202" stroke="#4F46E5" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="72" cy="52" r="9" fill="#FB7185" />
          <circle cx="154" cy="146" r="8" fill="#FACC15" />
          <circle cx="256" cy="188" r="8" fill="#34D399" />
          <text x="220" y="76" textAnchor="middle" fill="#312E81" fontSize="18" fontWeight="900">Peluruhan: P(t) = P₀(1 - r)ᵗ</text>
          <text x="218" y="236" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="800">Menurun cepat lalu melandai (0 &lt; b &lt; 1)</text>
        </svg>
      );

    case 'bacteriophage-anatomy':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Hexagonal Head (Capsid) */}
          <polygon points="150,36 196,62 196,114 150,140 104,114 104,62" fill="#7C3AED" stroke="#5B21B6" strokeWidth="4.5" strokeLinejoin="round" />
          {/* DNA coil inside */}
          <path d="M132 74 Q150 62 168 74 Q150 88 132 100 Q150 114 168 100" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          {/* Tail Sheath */}
          <rect x="138" y="140" width="24" height="58" rx="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
          {/* Tail Fibers */}
          <path d="M138 196 L94 226 M142 196 L114 234 M162 196 L206 226 M158 196 L186 234" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" />
          {/* Labels */}
          <text x="224" y="66" fill="#5B21B6" fontSize="14" fontWeight="900">← Kapsid (Protein)</text>
          <text x="224" y="96" fill="#B45309" fontSize="14" fontWeight="900">← Materi Genetik (DNA)</text>
          <text x="224" y="168" fill="#0369A1" fontSize="14" fontWeight="900">← Selubung Ekor</text>
          <text x="224" y="218" fill="#047857" fontSize="14" fontWeight="900">← Serabut Ekor (Menempel)</text>
        </svg>
      );

    case 'lytic-vs-lysogenic':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          {/* Left: Lytic */}
          <rect x="24" y="30" width="176" height="200" rx="22" fill="#FFE4E6" stroke="#FB7185" strokeWidth="4" />
          <text x="112" y="62" textAnchor="middle" fill="#9F1239" fontSize="16" fontWeight="900">SIKLUS LITIK</text>
          <circle cx="112" cy="128" r="38" fill="#FFFFFF" stroke="#E11D48" strokeWidth="4" strokeDasharray="10 6" />
          <text x="112" y="134" textAnchor="middle" fill="#BE123C" fontSize="14" fontWeight="900">SEL PECAH!</text>
          <text x="112" y="192" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="800">5 Tahap: Adsorpsi →</text>
          <text x="112" y="208" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="800">Injeksi → Sintesis → Lisis</text>
          {/* Right: Lysogenic */}
          <rect x="220" y="30" width="176" height="200" rx="22" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="4" />
          <text x="308" y="62" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="900">SIKLUS LISOGENIK</text>
          <circle cx="308" cy="128" r="38" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <text x="308" y="134" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="900">PROFAG</text>
          <text x="308" y="192" textAnchor="middle" fill="#0C4A6E" fontSize="12" fontWeight="800">DNA virus menyisip,</text>
          <text x="308" y="208" textAnchor="middle" fill="#0C4A6E" fontSize="12" fontWeight="800">sel inang tetap hidup</text>
        </svg>
      );

    case 'vaccine-immunity':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#D1FAE5" />
          {/* Shield */}
          <path d="M210 38 L286 68 V130 C286 178 250 206 210 222 C170 206 134 178 134 130 V68 Z" fill="#34D399" stroke="#059669" strokeWidth="5" strokeLinejoin="round" />
          <path d="M182 128 L202 148 L242 104" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <text x="210" y="246" textAnchor="middle" fill="#064E3B" fontSize="16" fontWeight="900">Vaksin Melatih Sel Memori Imun!</text>
        </svg>
      );

    case 'inflation-bakso':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />

          {/* Left Card: 1998 Bakso (Rp1.000) */}
          <rect x="20" y="50" width="148" height="152" rx="22" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="3.5" />
          {/* Cute Vector Bakso Bowl */}
          <g transform="translate(94, 102)">
            <path d="M -12 -24 Q -15 -31 -10 -36" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 4 -26 Q 1 -33 6 -38" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
            {/* Meatballs & Noodles */}
            <circle cx="-11" cy="-9" r="8.5" fill="#A16207" stroke="#713F12" strokeWidth="2" />
            <circle cx="10" cy="-9" r="8.5" fill="#A16207" stroke="#713F12" strokeWidth="2" />
            <circle cx="0" cy="-14" r="9" fill="#B45309" stroke="#713F12" strokeWidth="2" />
            <circle cx="-4" cy="-16" r="2.2" fill="#4ADE80" />
            <circle cx="8" cy="-14" r="2" fill="#22C55E" />
            {/* Bowl */}
            <path d="M -30 -4 L 30 -4 C 28 18 16 26 0 26 C -16 26 -28 18 -30 -4 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.8" />
            <path d="M -22 6 Q 0 12 22 6" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="-12" y="25" width="24" height="5" rx="2.5" fill="#0284C7" />
          </g>
          <text x="94" y="152" textAnchor="middle" fill="#713F12" fontSize="13.5" fontWeight="900">Dulu (1998)</text>
          <rect x="44" y="162" width="100" height="28" rx="14" fill="#DCFCE7" stroke="#10B981" strokeWidth="2" />
          <text x="94" y="181" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="900">Rp1.000</text>

          {/* Center: Rising Inflation Arrow & Mini Trend */}
          <g transform="translate(210, 126)">
            <rect x="-34" y="-34" width="68" height="24" rx="12" fill="#FB7185" />
            <text x="0" y="-18" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="900">INFLASI</text>
            <polyline points="-28,22 -8,6 4,14 26,-6" stroke="#E11D48" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="14,-6 26,-6 26,6" stroke="#E11D48" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Right Card: Sekarang Bakso (Rp15.000) */}
          <rect x="252" y="50" width="148" height="152" rx="22" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3.5" />
          {/* Same Cute Vector Bakso Bowl + Gold Coins */}
          <g transform="translate(326, 102)">
            <path d="M -12 -24 Q -15 -31 -10 -36" stroke="#FB7185" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
            <path d="M 4 -26 Q 1 -33 6 -38" stroke="#FB7185" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
            <circle cx="-11" cy="-9" r="8.5" fill="#A16207" stroke="#713F12" strokeWidth="2" />
            <circle cx="10" cy="-9" r="8.5" fill="#A16207" stroke="#713F12" strokeWidth="2" />
            <circle cx="0" cy="-14" r="9" fill="#B45309" stroke="#713F12" strokeWidth="2" />
            <circle cx="-4" cy="-16" r="2.2" fill="#4ADE80" />
            <circle cx="8" cy="-14" r="2" fill="#22C55E" />
            <path d="M -30 -4 L 30 -4 C 28 18 16 26 0 26 C -16 26 -28 18 -30 -4 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.8" />
            <path d="M -22 6 Q 0 12 22 6" stroke="#FFE4E6" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="-12" y="25" width="24" height="5" rx="2.5" fill="#BE123C" />
          </g>
          <text x="326" y="152" textAnchor="middle" fill="#9F1239" fontSize="13.5" fontWeight="900">Sekarang</text>
          <rect x="272" y="162" width="108" height="28" rx="14" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
          <text x="326" y="181" textAnchor="middle" fill="#BE123C" fontSize="16" fontWeight="900">Rp15.000</text>

          <text x="210" y="236" textAnchor="middle" fill="#713F12" fontSize="15.5" fontWeight="900">Harga Umum Naik Terus-Menerus = Inflasi 📈</text>
        </svg>
      );

    case 'demand-pull-cost-push':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#EEF2FF" />
          {/* Left: Demand-Pull */}
          <rect x="24" y="34" width="176" height="192" rx="22" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3.5" />
          <text x="112" y="64" textAnchor="middle" fill="#312E81" fontSize="14" fontWeight="900">DEMAND-PULL</text>
          <line x1="54" y1="168" x2="170" y2="168" stroke="#64748B" strokeWidth="3" />
          <line x1="54" y1="84" x2="54" y2="168" stroke="#64748B" strokeWidth="3" />
          <line x1="68" y1="98" x2="132" y2="156" stroke="#94A3B8" strokeWidth="3.5" />
          <line x1="94" y1="88" x2="158" y2="146" stroke="#FB7185" strokeWidth="4.5" />
          <text x="112" y="198" textAnchor="middle" fill="#4338CA" fontSize="12" fontWeight="800">Permintaan Melonjak!</text>
          {/* Right: Cost-Push */}
          <rect x="220" y="34" width="176" height="192" rx="22" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
          <text x="308" y="64" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="900">COST-PUSH</text>
          <line x1="250" y1="168" x2="366" y2="168" stroke="#64748B" strokeWidth="3" />
          <line x1="250" y1="84" x2="250" y2="168" stroke="#64748B" strokeWidth="3" />
          <line x1="286" y1="156" x2="352" y2="96" stroke="#94A3B8" strokeWidth="3.5" />
          <line x1="262" y1="142" x2="328" y2="86" stroke="#4F46E5" strokeWidth="4.5" />
          <text x="308" y="198" textAnchor="middle" fill="#BE123C" fontSize="12" fontWeight="800">Biaya Produksi/BBM Naik!</text>
        </svg>
      );

    case 'monetary-vs-fiscal':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          <rect x="24" y="34" width="176" height="192" rx="22" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="4" />
          <text x="112" y="72" textAnchor="middle" fontSize="30" fill="#1E293B">🏦</text>
          <text x="112" y="106" textAnchor="middle" fill="#312E81" fontSize="16" fontWeight="900">MONETER</text>
          <text x="112" y="128" textAnchor="middle" fill="#4338CA" fontSize="12" fontWeight="800">Bank Indonesia (BI)</text>
          <text x="112" y="164" textAnchor="middle" fill="#1E1B4B" fontSize="12" fontWeight="700">BI Rate · GWM · OPT</text>

          <rect x="220" y="34" width="176" height="192" rx="22" fill="#FFE4E6" stroke="#FB7185" strokeWidth="4" />
          <text x="308" y="72" textAnchor="middle" fontSize="30" fill="#1E293B">🏛️</text>
          <text x="308" y="106" textAnchor="middle" fill="#9F1239" fontSize="16" fontWeight="900">FISKAL</text>
          <text x="308" y="128" textAnchor="middle" fill="#BE123C" fontSize="12" fontWeight="800">Pemerintah (APBN)</text>
          <text x="308" y="164" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="700">Pajak · Belanja Negara</text>
        </svg>
      );

    case 'pin-filling-slots':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#1E1B4B" />
          <text x="210" y="54" textAnchor="middle" fill="#FACC15" fontSize="19" fontWeight="900">🔒 Keamanan PIN ATM 6 Digit</text>
          {[40, 100, 160, 220, 280, 340].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="84" width="46" height="68" rx="14" fill="#312E81" stroke="#38BDF8" strokeWidth="3.5" />
              <text x={x + 23} y="128" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">10</text>
              {idx < 5 && (
                <text x={x + 53} y="124" textAnchor="middle" fill="#FACC15" fontSize="16" fontWeight="900">×</text>
              )}
            </g>
          ))}
          <text x="210" y="198" textAnchor="middle" fill="#34D399" fontSize="20" fontWeight="900">= 1.000.000 Kemungkinan PIN!</text>
          <text x="210" y="228" textAnchor="middle" fill="#C7D2FE" fontSize="13" fontWeight="700">Aturan Perkalian (Filling Slots)</text>
        </svg>
      );

    case 'perm-vs-comb':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          {/* Left: Permutation */}
          <rect x="24" y="34" width="176" height="192" rx="22" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="4" />
          <text x="112" y="68" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="900">PERMUTASI P(n,r)</text>
          <text x="112" y="114" textAnchor="middle" fontSize="34" fill="#1E293B">🏆</text>
          <text x="112" y="152" textAnchor="middle" fill="#2E1065" fontSize="13" fontWeight="900">URUTAN PENTING!</text>
          <text x="112" y="176" textAnchor="middle" fill="#6D28D9" fontSize="12" fontWeight="800">Juara 1–2–3 · Jabatan</text>
          <text x="112" y="198" textAnchor="middle" fill="#5B21B6" fontSize="13" fontWeight="900">AB ≠ BA</text>
          {/* Right: Combination */}
          <rect x="220" y="34" width="176" height="192" rx="22" fill="#D1FAE5" stroke="#10B981" strokeWidth="4" />
          <text x="308" y="68" textAnchor="middle" fill="#064E3B" fontSize="16" fontWeight="900">KOMBINASI C(n,r)</text>
          <text x="308" y="114" textAnchor="middle" fontSize="34" fill="#1E293B">🤝</text>
          <text x="308" y="152" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">URUTAN BEBAS!</text>
          <text x="308" y="176" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800">Tim · Jabat Tangan</text>
          <text x="308" y="198" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">AB = BA</text>
        </svg>
      );

    case 'counting-fruits':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {[76, 143, 210, 277, 344].map((x, idx) => (
            <g key={`ap-${x}`}>
              <circle cx={x} cy="96" r="23" fill="#FB7185" stroke="#BE123C" strokeWidth="3.5" />
              <path d={`M${x} 73 Q${x + 8} 61 ${x + 14} 69`} stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
              <text x={x} y="103" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">{idx + 1}</text>
            </g>
          ))}
          {[105, 175, 245, 315].map((x, idx) => (
            <g key={`bl-${x}`}>
              <ellipse cx={x} cy="168" rx="21" ry="25" fill={['#38BDF8', '#7C3AED', '#34D399', '#F59E0B'][idx]} stroke="#2E1065" strokeWidth="3" />
              <text x={x} y="175" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">{idx + 6}</text>
            </g>
          ))}
          <text x="210" y="232" textAnchor="middle" fill="#713F12" fontSize="19" fontWeight="900">Ayo Berhitung 1 – 10! 🍎🎈</text>
        </svg>
      );

    case 'basic-shapes':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          {/* Circle */}
          <circle cx="80" cy="96" r="34" fill="#FB7185" stroke="#BE123C" strokeWidth="4" />
          <text x="80" y="154" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="900">Lingkaran</text>
          {/* Triangle */}
          <polygon points="184,62 222,130 146,130" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" strokeLinejoin="round" />
          <text x="184" y="154" textAnchor="middle" fill="#713F12" fontSize="14" fontWeight="900">Segitiga</text>
          {/* Square */}
          <rect x="248" y="64" width="64" height="64" rx="8" fill="#34D399" stroke="#059669" strokeWidth="4" />
          <text x="280" y="154" textAnchor="middle" fill="#064E3B" fontSize="14" fontWeight="900">Persegi</text>
          {/* Rectangle */}
          <rect x="114" y="176" width="192" height="52" rx="10" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <text x="210" y="208" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">Persegi Panjang (Buku)</text>
        </svg>
      );

    case 'punctuation-badges':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {[
            { x: 26, sym: 'A', label: 'Kapital', bg: '#F3E8FF', stroke: '#7C3AED', text: '#5B21B6' },
            { x: 122, sym: '.', label: 'Titik', bg: '#D1FAE5', stroke: '#059669', text: '#064E3B' },
            { x: 218, sym: '?', label: 'Tanya', bg: '#E0F2FE', stroke: '#0284C7', text: '#0369A1' },
            { x: 314, sym: '!', label: 'Seru', bg: '#FEF9C3', stroke: '#CA8A04', text: '#713F12' },
          ].map((b) => (
            <g key={b.label}>
              <rect x={b.x} y="56" width="80" height="148" rx="22" fill={b.bg} stroke={b.stroke} strokeWidth="4" />
              <text x={b.x + 40} y="138" textAnchor="middle" fill={b.text} fontSize="54" fontWeight="900">{b.sym}</text>
              <text x={b.x + 40} y="182" textAnchor="middle" fill={b.text} fontSize="14" fontWeight="900">{b.label}</text>
            </g>
          ))}
        </svg>
      );

    case 'plant-anatomy':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          {/* Sky Background */}
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Soft Sun Accent */}
          <circle cx="44" cy="40" r="18" fill="#FDE047" fillOpacity="0.85" />
          <circle cx="44" cy="40" r="24" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="4 6" />

          {/* Soil Mound */}
          <path d="M0 196 Q112 184 220 196 T420 196 V260 H0 Z" fill="#B45309" />
          <path d="M0 196 Q112 184 220 196 T420 196" stroke="#10B981" strokeWidth="7" strokeLinecap="round" />
          {/* Soil pebbles */}
          <circle cx="52" cy="222" r="4" fill="#92400E" />
          <circle cx="170" cy="236" r="5" fill="#92400E" />
          <circle cx="68" cy="242" r="3" fill="#78350F" />

          {/* Organic Branching Roots */}
          <g stroke="#FEF08A" strokeLinecap="round">
            <path d="M112 194 Q106 218 82 236" strokeWidth="4.5" />
            <path d="M98 216 Q88 220 78 218" strokeWidth="2.8" />
            <path d="M112 194 Q112 222 110 246" strokeWidth="5" />
            <path d="M112 224 Q122 232 128 242" strokeWidth="2.8" />
            <path d="M112 194 Q124 216 146 232" strokeWidth="4.5" />
            <path d="M128 214 Q140 214 148 210" strokeWidth="2.8" />
          </g>

          {/* Curved Stem */}
          <path d="M112 194 Q106 144 112 88" stroke="#059669" strokeWidth="10" strokeLinecap="round" />
          <path d="M110 190 Q105 144 110 92" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />

          {/* Left Pointed Leaf with Vein */}
          <path
            d="M108 152 C74 150 54 134 56 116 C74 112 98 124 108 144 Z"
            fill="#34D399"
            stroke="#047857"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M105 146 Q82 134 64 122" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />

          {/* Right Pointed Leaf with Vein */}
          <path
            d="M112 136 C146 134 166 118 164 100 C146 96 122 108 112 128 Z"
            fill="#34D399"
            stroke="#047857"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M115 130 Q138 118 156 106" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />

          {/* Sepals / Calyx */}
          <path d="M100 88 Q112 78 124 88 Q112 94 100 88 Z" fill="#059669" />

          {/* 6-Petal Cute Blossom Flower */}
          <g transform="translate(112 64)">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={angle}
                cx="0"
                cy="-20"
                rx="13"
                ry="18"
                transform={`rotate(${angle})`}
                fill="#FB7185"
                stroke="#BE123C"
                strokeWidth="3"
              />
            ))}
            {/* Inner Petal Highlight */}
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={`hl-${angle}`}
                cx="0"
                cy="-17"
                rx="5"
                ry="9"
                transform={`rotate(${angle})`}
                fill="#FDA4AF"
                fillOpacity="0.65"
              />
            ))}
            {/* Sunny Yellow Center */}
            <circle cx="0" cy="0" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
            {/* Cute Smile on Flower */}
            <circle cx="-4.5" cy="-2" r="1.8" fill="#713F12" />
            <circle cx="4.5" cy="-2" r="1.8" fill="#713F12" />
            <path d="M-4 3.5 Q0 7.5 4 3.5" stroke="#713F12" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Dashed Pointer Lines */}
          <g stroke="#64748B" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round">
            <line x1="150" y1="62" x2="206" y2="50" />
            <line x1="164" y1="108" x2="206" y2="104" />
            <line x1="118" y1="156" x2="206" y2="156" />
            <line x1="146" y1="222" x2="206" y2="222" />
          </g>

          {/* Right Callout Pill Badges (Strictly Inside ViewBox) */}
          <g>
            <rect x="208" y="30" width="194" height="38" rx="14" fill="#FFF1F2" stroke="#FB7185" strokeWidth="2.5" />
            <text x="220" y="47" fill="#BE123C" fontSize="13" fontWeight="900">🌸 Bunga</text>
            <text x="220" y="61" fill="#9F1239" fontSize="10.5" fontWeight="700">Alat perkembangbiakan</text>

            <rect x="208" y="84" width="194" height="38" rx="14" fill="#ECFDF5" stroke="#34D399" strokeWidth="2.5" />
            <text x="220" y="101" fill="#047857" fontSize="13" fontWeight="900">🍃 Daun</text>
            <text x="220" y="115" fill="#065F46" fontSize="10.5" fontWeight="700">Dapur fotosintesis</text>

            <rect x="208" y="138" width="194" height="38" rx="14" fill="#F0FDF4" stroke="#10B981" strokeWidth="2.5" />
            <text x="220" y="155" fill="#065F46" fontSize="13" fontWeight="900">🌿 Batang</text>
            <text x="220" y="169" fill="#047857" fontSize="10.5" fontWeight="700">Pengangkut air &amp; makanan</text>

            <rect x="208" y="204" width="194" height="38" rx="14" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
            <text x="220" y="221" fill="#92400E" fontSize="13" fontWeight="900">🌱 Akar</text>
            <text x="220" y="235" fill="#78350F" fontSize="10.5" fontWeight="700">Penyerap air &amp; mineral</text>
          </g>
        </svg>
      );

    case 'photosynthesis-kitchen':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Sun */}
          <circle cx="72" cy="64" r="30" fill="#FACC15" stroke="#EA580C" strokeWidth="4" />
          <text x="72" y="114" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="900">Cahaya + CO₂ + Air</text>
          {/* Arrow In */}
          <path d="M126 98 L164 120" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          {/* Big Leaf Kitchen */}
          <ellipse cx="210" cy="134" rx="58" ry="38" fill="#34D399" stroke="#059669" strokeWidth="5" />
          <text x="210" y="132" textAnchor="middle" fill="#064E3B" fontSize="15" fontWeight="900">DAUN</text>
          <text x="210" y="150" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="800">(Klorofil)</text>
          {/* Arrow Out */}
          <path d="M274 134 H304" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
          {/* Output Box */}
          <rect x="308" y="88" width="94" height="92" rx="18" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <text x="355" y="124" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="900">💨 Oksigen</text>
          <text x="355" y="154" textAnchor="middle" fill="#7C3AED" fontSize="14" fontWeight="900">🍬 Gula</text>
          <text x="210" y="232" textAnchor="middle" fill="#064E3B" fontSize="16" fontWeight="900">Proses Fotosintesis di Daun Hijau!</text>
        </svg>
      );

    case 'bee-pollination':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {/* Stem & Leaf under Flower */}
          <path d="M292 150 Q288 184 292 212" stroke="#059669" strokeWidth="9" strokeLinecap="round" />
          <path d="M292 192 C318 190 332 178 330 166 C316 164 300 174 292 186 Z" fill="#34D399" stroke="#047857" strokeWidth="3" />

          {/* 6-Petal Blooming Flower */}
          <g transform="translate(292 126)">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={angle}
                cx="0"
                cy="-28"
                rx="17"
                ry="24"
                transform={`rotate(${angle})`}
                fill="#FB7185"
                stroke="#BE123C"
                strokeWidth="3.5"
              />
            ))}
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={`bhl-${angle}`}
                cx="0"
                cy="-24"
                rx="7"
                ry="12"
                transform={`rotate(${angle})`}
                fill="#FDA4AF"
                fillOpacity="0.65"
              />
            ))}
            <circle cx="0" cy="0" r="19" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
            {/* Pollen Dots */}
            <circle cx="-6" cy="-5" r="2.2" fill="#EA580C" />
            <circle cx="6" cy="-3" r="2.2" fill="#EA580C" />
            <circle cx="0" cy="6" r="2.2" fill="#EA580C" />
          </g>

          {/* Cute Bee */}
          <g transform="translate(122 106)">
            {/* Wings */}
            <ellipse cx="-6" cy="-26" rx="14" ry="18" transform="rotate(-18 -6 -26)" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="3" />
            <ellipse cx="10" cy="-24" rx="12" ry="16" transform="rotate(14 10 -24)" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="3" />
            {/* Stinger */}
            <polygon points="-34,0 -44,-5 -44,5" fill="#2E1065" />
            {/* Body */}
            <ellipse cx="0" cy="0" rx="34" ry="22" fill="#FACC15" stroke="#2E1065" strokeWidth="3.5" />
            {/* Stripes */}
            <path d="M-12 -20 V20" stroke="#2E1065" strokeWidth="6" />
            <path d="M4 -21 V21" stroke="#2E1065" strokeWidth="6" />
            {/* Eye & Smile */}
            <circle cx="20" cy="-4" r="3" fill="#2E1065" />
            <circle cx="23" cy="3" r="3.5" fill="#FB7185" fillOpacity="0.6" />
            <path d="M16 5 Q20 9 24 5" stroke="#2E1065" strokeWidth="2" strokeLinecap="round" />
            {/* Antennae */}
            <path d="M24 -18 Q32 -30 38 -24" stroke="#2E1065" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="38" cy="-24" r="3" fill="#2E1065" />
          </g>

          {/* Pollen Trail */}
          <path d="M166 108 Q212 96 244 114" stroke="#EA580C" strokeWidth="3.5" strokeDasharray="6 6" strokeLinecap="round" />
          <circle cx="192" cy="102" r="4" fill="#F59E0B" />
          <circle cx="218" cy="100" r="3.5" fill="#FACC15" stroke="#EA580C" strokeWidth="1.5" />

          <text x="210" y="238" textAnchor="middle" fill="#713F12" fontSize="16" fontWeight="900">Lebah Membantu Penyerbukan Bunga! 🐝🌸</text>
        </svg>
      );

    case 'fraction-percent':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          <text x="210" y="42" textAnchor="middle" fill="#5B21B6" fontSize="19" fontWeight="900">Pecahan ⇄ Desimal ⇄ Persen (%)</text>
          {[
            { y: 66, a: '1/2', b: '0,5', c: '50%', bg: '#FEF9C3', stroke: '#CA8A04' },
            { y: 128, a: '1/4', b: '0,25', c: '25%', bg: '#D1FAE5', stroke: '#059669' },
            { y: 190, a: '3/4', b: '0,75', c: '75%', bg: '#E0F2FE', stroke: '#0284C7' },
          ].map((row) => (
            <g key={row.a}>
              <rect x="36" y={row.y} width="348" height="48" rx="16" fill={row.bg} stroke={row.stroke} strokeWidth="3.5" />
              <text x="104" y={row.y + 31} textAnchor="middle" fill="#2E1065" fontSize="22" fontWeight="900">{row.a}</text>
              <text x="158" y={row.y + 30} textAnchor="middle" fill="#7C3AED" fontSize="20" fontWeight="900">=</text>
              <text x="210" y={row.y + 31} textAnchor="middle" fill="#2E1065" fontSize="22" fontWeight="900">{row.b}</text>
              <text x="262" y={row.y + 30} textAnchor="middle" fill="#7C3AED" fontSize="20" fontWeight="900">=</text>
              <text x="322" y={row.y + 31} textAnchor="middle" fill="#BE123C" fontSize="22" fontWeight="900">{row.c}</text>
            </g>
          ))}
        </svg>
      );

    case 'eclipse-and-rotation':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#1E1B4B" />
          {/* Sun */}
          <circle cx="76" cy="126" r="40" fill="#FACC15" stroke="#F59E0B" strokeWidth="4" />
          {/* Moon in middle (Solar Eclipse) */}
          <circle cx="206" cy="126" r="18" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="3" />
          {/* Earth with Day/Night halves */}
          <circle cx="332" cy="126" r="36" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
          <path d="M332 90 A36 36 0 0 1 332 162 Z" fill="#1E293B" fillOpacity="0.65" />
          {/* Alignment Dashed Line */}
          <line x1="120" y1="126" x2="292" y2="126" stroke="#FDE047" strokeWidth="3" strokeDasharray="6 6" />
          <text x="210" y="220" textAnchor="middle" fill="#FDE047" fontSize="16" fontWeight="900">Rotasi (Siang-Malam) &amp; Gerhana Matahari</text>
        </svg>
      );

    case 'sd1-measure':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Left Panel: Long vs Short Pencils */}
          <rect x="22" y="44" width="180" height="156" rx="20" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3.5" />
          {/* Long Pencil */}
          <rect x="38" y="84" width="128" height="22" rx="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <polygon points="166,84 186,95 166,106" fill="#FDE68A" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="180,92 186,95 180,98" fill="#2E1065" />
          <text x="112" y="75" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="900">PANJANG</text>
          {/* Short Pencil */}
          <rect x="38" y="142" width="68" height="22" rx="6" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
          <polygon points="106,142 126,153 106,164" fill="#FDE68A" stroke="#BE123C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="120,150 126,153 120,156" fill="#2E1065" />
          <text x="82" y="133" textAnchor="middle" fill="#BE123C" fontSize="12" fontWeight="900">PENDEK</text>

          {/* Right Panel: Heavy vs Light Scale */}
          <rect x="218" y="44" width="180" height="156" rx="20" fill="#FFFFFF" stroke="#34D399" strokeWidth="3.5" />
          {/* Fulcrum */}
          <polygon points="308,144 290,180 326,180" fill="#7C3AED" />
          {/* Tilted Beam */}
          <line x1="244" y1="154" x2="372" y2="120" stroke="#2E1065" strokeWidth="6" strokeLinecap="round" />
          {/* Heavy Watermelon (Low Left) */}
          <circle cx="262" cy="134" r="22" fill="#10B981" stroke="#065F46" strokeWidth="3.5" />
          <path d="M254 114 Q262 134 254 154 M270 114 Q262 134 270 154" stroke="#065F46" strokeWidth="2.5" />
          <text x="262" y="104" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="900">BERAT</text>
          {/* Light Strawberry (High Right) */}
          <circle cx="356" cy="106" r="12" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
          <text x="356" y="86" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="900">RINGAN</text>

          <text x="210" y="232" textAnchor="middle" fill="#0C4A6E" fontSize="17" fontWeight="900">Panjang–Pendek &amp; Berat–Ringan! 📏⚖️</text>
        </svg>
      );

    case 'sd1-tens-ones':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF3C7" />
          {/* Tens Box */}
          <rect x="28" y="54" width="166" height="136" rx="20" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
          <text x="111" y="82" textAnchor="middle" fill="#5B21B6" fontSize="15" fontWeight="900">1 PULUHAN (10)</text>
          {/* Bundle of 10 sticks */}
          {[68, 78, 88, 98, 108, 118, 128, 138, 148, 158].map((x) => (
            <rect key={x} x={x} y="96" width="6" height="68" rx="3" fill="#A855F7" stroke="#5B21B6" strokeWidth="1.5" />
          ))}
          <rect x="64" y="124" width="104" height="12" rx="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />

          {/* Plus */}
          <text x="210" y="132" textAnchor="middle" fill="#CA8A04" fontSize="30" fontWeight="900">+</text>

          {/* Ones Box */}
          <rect x="226" y="54" width="166" height="136" rx="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <text x="309" y="82" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="900">4 SATUAN (4)</text>
          {[268, 292, 316, 340].map((x) => (
            <rect key={x} x={x} y="98" width="12" height="66" rx="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          ))}

          <rect x="96" y="204" width="228" height="38" rx="16" fill="#7C3AED" />
          <text x="210" y="229" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">10 + 4 = 14 (Empat Belas)</text>
        </svg>
      );

    case 'sd1-clock-chart':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          {/* Left: Cute Analog Clock */}
          <circle cx="116" cy="126" r="72" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="6" />
          <circle cx="116" cy="126" r="60" fill="#FAF5FF" />
          <text x="116" y="82" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="900">12</text>
          <text x="162" y="132" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="900">3</text>
          <text x="116" y="178" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="900">6</text>
          <text x="70" y="132" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="900">9</text>
          {/* Clock Hands showing 07:00 */}
          <line x1="116" y1="126" x2="116" y2="86" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          <line x1="116" y1="126" x2="94" y2="152" stroke="#FB7185" strokeWidth="6" strokeLinecap="round" />
          <circle cx="116" cy="126" r="6" fill="#FACC15" stroke="#2E1065" strokeWidth="2.5" />
          <text x="116" y="226" textAnchor="middle" fill="#5B21B6" fontSize="15" fontWeight="900">Pukul 07.00 Pagi</text>

          {/* Right: Pictograph Chart */}
          <rect x="216" y="54" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#34D399" strokeWidth="4" />
          <text x="306" y="80" textAnchor="middle" fill="#065F46" fontSize="13.5" fontWeight="900">Diagram Buah Favorit</text>
          <text x="234" y="116" fill="#BE123C" fontSize="14" fontWeight="900">🍎 🍎 🍎 🍎 (4)</text>
          <text x="234" y="148" fill="#CA8A04" fontSize="14" fontWeight="900">🍌 🍌 🍌 (3)</text>
          <text x="234" y="180" fill="#7C3AED" fontSize="14" fontWeight="900">🍇 🍇 (2)</text>
          <text x="306" y="226" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="900">Diagram Gambar</text>
        </svg>
      );

    case 'sd1-syllables':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {[
            { x: 24, txt: 'ba', bg: '#FEE2E2', stroke: '#EF4444', fg: '#991B1B' },
            { x: 100, txt: 'bi', bg: '#FEF9C3', stroke: '#EAB308', fg: '#854D0E' },
            { x: 176, txt: 'bu', bg: '#D1FAE5', stroke: '#10B981', fg: '#065F46' },
            { x: 252, txt: 'be', bg: '#E0F2FE', stroke: '#0EA5E9', fg: '#075985' },
            { x: 328, txt: 'bo', bg: '#F3E8FF', stroke: '#9333EA', fg: '#581C87' },
          ].map((c) => (
            <g key={c.txt}>
              <rect x={c.x} y="66" width="68" height="86" rx="18" fill={c.bg} stroke={c.stroke} strokeWidth="4" />
              <text x={c.x + 34} y="120" textAnchor="middle" fill={c.fg} fontSize="30" fontWeight="900">{c.txt}</text>
            </g>
          ))}
          <rect x="44" y="176" width="332" height="48" rx="18" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
          <text x="210" y="206" textAnchor="middle" fill="#9F1239" fontSize="17" fontWeight="900">bo + la = BOLA ⚽ · bu + ku = BUKU 📖</text>
        </svg>
      );

    case 'sd1-short-story':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFE4E6" />
          {/* Open Storybook */}
          <path d="M56 66 Q134 48 210 72 Q286 48 364 66 V196 Q286 178 210 200 Q134 178 56 196 Z" fill="#FFFFFF" stroke="#E11D48" strokeWidth="4.5" strokeLinejoin="round" />
          <line x1="210" y1="72" x2="210" y2="200" stroke="#FDA4AF" strokeWidth="3.5" />
          {/* Left Page: Cute Cat Illustration */}
          <circle cx="134" cy="122" r="28" fill="#FDE047" stroke="#CA8A04" strokeWidth="3.5" />
          <polygon points="112,102 108,82 126,94" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="156,102 160,82 142,94" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="124" cy="118" r="3" fill="#2E1065" />
          <circle cx="144" cy="118" r="3" fill="#2E1065" />
          <path d="M128 128 Q134 134 140 128" stroke="#2E1065" strokeWidth="2.5" strokeLinecap="round" />
          <text x="134" y="172" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">Milo si Kucing</text>
          {/* Right Page: Text lines & punctuation */}
          <rect x="234" y="92" width="106" height="10" rx="5" fill="#DDD6FE" />
          <rect x="234" y="114" width="90" height="10" rx="5" fill="#DDD6FE" />
          <rect x="234" y="136" width="100" height="10" rx="5" fill="#DDD6FE" />
          <circle cx="256" cy="170" r="14" fill="#D1FAE5" stroke="#059669" strokeWidth="2.5" />
          <text x="256" y="176" textAnchor="middle" fill="#065F46" fontSize="18" fontWeight="900">.</text>
          <circle cx="294" cy="170" r="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <text x="294" y="176" textAnchor="middle" fill="#0369A1" fontSize="18" fontWeight="900">?</text>
          <circle cx="332" cy="170" r="14" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2.5" />
          <text x="332" y="176" textAnchor="middle" fill="#854D0E" fontSize="18" fontWeight="900">!</text>
          <text x="210" y="236" textAnchor="middle" fill="#9F1239" fontSize="17" fontWeight="900">Membaca &amp; Menulis Cerita Pendek 📖✨</text>
        </svg>
      );

    case 'sd1-en-greetings':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Speech Bubble 1 */}
          <rect x="28" y="48" width="190" height="62" rx="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <text x="123" y="75" textAnchor="middle" fill="#0369A1" fontSize="17" fontWeight="900">Hello, Friends! 👋</text>
          <text x="123" y="96" textAnchor="middle" fill="#0C4A6E" fontSize="13" fontWeight="800">Good Morning!</text>
          {/* Speech Bubble 2 */}
          <rect x="196" y="124" width="196" height="58" rx="20" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="4" />
          <text x="294" y="150" textAnchor="middle" fill="#854D0E" fontSize="16" fontWeight="900">My name is Bubu!</text>
          <text x="294" y="170" textAnchor="middle" fill="#A16207" fontSize="12.5" fontWeight="800">One, Two, Three... Ten!</text>
          {/* Number Pills */}
          {['1', '2', '3', '4', '5'].map((num, idx) => (
            <g key={num}>
              <circle cx={68 + idx * 70} cy="218" r="20" fill={['#FB7185', '#FACC15', '#34D399', '#38BDF8', '#A855F7'][idx]} stroke="#2E1065" strokeWidth="3" />
              <text x={68 + idx * 70} y="225" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">{num}</text>
            </g>
          ))}
        </svg>
      );

    case 'sd1-en-colors-family':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          {/* Rainbow Arc */}
          <path d="M56 154 A154 106 0 0 1 364 154" stroke="#FB7185" strokeWidth="14" strokeLinecap="round" />
          <path d="M74 154 A136 90 0 0 1 346 154" stroke="#FACC15" strokeWidth="14" strokeLinecap="round" />
          <path d="M92 154 A118 74 0 0 1 328 154" stroke="#34D399" strokeWidth="14" strokeLinecap="round" />
          <path d="M110 154 A100 58 0 0 1 310 154" stroke="#38BDF8" strokeWidth="14" strokeLinecap="round" />
          {/* Family & Fruits Pills */}
          <rect x="34" y="168" width="166" height="58" rx="18" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
          <text x="117" y="194" textAnchor="middle" fill="#BE123C" fontSize="15" fontWeight="900">🍎 Red · 🍌 Yellow</text>
          <text x="117" y="214" textAnchor="middle" fill="#9F1239" fontSize="12" fontWeight="800">Colors &amp; Fruits</text>

          <rect x="220" y="168" width="166" height="58" rx="18" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="303" y="194" textAnchor="middle" fill="#5B21B6" fontSize="15" fontWeight="900">👨‍👩‍👧‍👦 My Family</text>
          <text x="303" y="214" textAnchor="middle" fill="#6D28D9" fontSize="12" fontWeight="800">Father, Mother, Sister</text>
        </svg>
      );

    case 'sd2-place-value':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {/* Left: Place Value Blocks (34) */}
          <rect x="24" y="48" width="186" height="148" rx="20" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="3.5" />
          {[46, 72, 98].map((x) => (
            <rect key={x} x={x} y="74" width="18" height="82" rx="6" fill="#A855F7" stroke="#5B21B6" strokeWidth="2.5" />
          ))}
          {[142, 166].map((x) => (
            <g key={x}>
              <rect x={x} y="114" width="18" height="18" rx="5" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
              <rect x={x} y="138" width="18" height="18" rx="5" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
            </g>
          ))}
          <text x="117" y="182" textAnchor="middle" fill="#713F12" fontSize="13.5" fontWeight="900">3 Puluhan + 4 Satuan = 34</text>

          {/* Right: Column Addition */}
          <rect x="226" y="48" width="170" height="148" rx="20" fill="#FAF5FF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="320" y="96" textAnchor="end" fill="#5B21B6" fontSize="28" fontWeight="900">34</text>
          <text x="320" y="130" textAnchor="end" fill="#0284C7" fontSize="28" fontWeight="900">25</text>
          <text x="266" y="130" textAnchor="middle" fill="#FB7185" fontSize="26" fontWeight="900">+</text>
          <line x1="252" y1="142" x2="346" y2="142" stroke="#2E1065" strokeWidth="4" strokeLinecap="round" />
          <text x="320" y="176" textAnchor="end" fill="#059669" fontSize="30" fontWeight="900">59</text>
          <text x="210" y="232" textAnchor="middle" fill="#713F12" fontSize="17" fontWeight="900">Puluhan &amp; Hitung Bersusun! 🧮</text>
        </svg>
      );

    case 'sd2-multiply-divide':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* 3 Groups of 4 Stars */}
          {[28, 152, 276].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="56" width="116" height="114" rx="20" fill="#FFFFFF" stroke="#10B981" strokeWidth="3.5" />
              <text x={x + 58} y="84" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="900">Kotak {idx + 1}</text>
              <text x={x + 58} y="122" textAnchor="middle" fontSize="22" fill="#1E293B">⭐ ⭐</text>
              <text x={x + 58} y="152" textAnchor="middle" fontSize="22" fill="#1E293B">⭐ ⭐</text>
            </g>
          ))}
          <rect x="44" y="190" width="332" height="46" rx="16" fill="#059669" />
          <text x="210" y="219" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">3 × 4 = 4 + 4 + 4 = 12 Bintang!</text>
        </svg>
      );

    case 'sd2-rupiah-fraction':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF3C7" />
          {/* Left: Half & Quarter Pizza */}
          <circle cx="106" cy="122" r="56" fill="#FDE047" stroke="#CA8A04" strokeWidth="4" />
          <path d="M106 66 A56 56 0 0 1 106 178 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
          <line x1="106" y1="66" x2="106" y2="178" stroke="#FFFFFF" strokeWidth="3.5" />
          <text x="106" y="206" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="900">Pecahan 1/2</text>

          {/* Right: Rupiah Notes & Coins */}
          <rect x="206" y="64" width="186" height="62" rx="14" fill="#34D399" stroke="#047857" strokeWidth="3.5" />
          <text x="299" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">Rp2.000</text>
          <circle cx="256" cy="166" r="26" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="256" y="172" textAnchor="middle" fill="#713F12" fontSize="13" fontWeight="900">Rp500</text>
          <circle cx="332" cy="166" r="26" fill="#E2E8F0" stroke="#64748B" strokeWidth="3.5" />
          <text x="332" y="172" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="900">Rp1.000</text>
          <text x="299" y="216" textAnchor="middle" fill="#065F46" fontSize="14.5" fontWeight="900">Mengenal Uang Rupiah</text>
        </svg>
      );

    case 'sd2-shapes-ruler':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Cube */}
          <rect x="44" y="76" width="66" height="66" rx="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
          <polygon points="44,76 66,56 132,56 110,76" fill="#7DD3FC" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="110,76 132,56 132,122 110,142" fill="#0EA5E9" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <text x="86" y="166" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="900">Kubus</text>

          {/* Cylinder */}
          <rect x="176" y="70" width="68" height="72" fill="#34D399" stroke="#059669" strokeWidth="3.5" />
          <ellipse cx="210" cy="70" rx="34" ry="12" fill="#6EE7B7" stroke="#059669" strokeWidth="3.5" />
          <ellipse cx="210" cy="142" rx="34" ry="12" fill="#34D399" stroke="#059669" strokeWidth="3.5" />
          <text x="210" y="174" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="900">Tabung</text>

          {/* Sphere */}
          <circle cx="332" cy="106" r="38" fill="#FB7185" stroke="#BE123C" strokeWidth="3.5" />
          <ellipse cx="320" cy="92" rx="10" ry="6" transform="rotate(-28 320 92)" fill="#FDA4AF" />
          <text x="332" y="166" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="900">Bola</text>

          {/* Ruler at bottom */}
          <rect x="44" y="194" width="332" height="36" rx="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          {[68, 108, 148, 188, 228, 268, 308, 348].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="194" x2={x} y2="208" stroke="#713F12" strokeWidth="2.5" />
              <text x={x} y="222" textAnchor="middle" fill="#713F12" fontSize="11" fontWeight="900">{idx} cm</text>
            </g>
          ))}
        </svg>
      );

    case 'sd2-feelings':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {[
            { cx: 82, bg: '#FEF08A', stroke: '#CA8A04', emoji: '😊', label: 'Senang' },
            { cx: 168, bg: '#E0F2FE', stroke: '#0284C7', emoji: '😢', label: 'Sedih' },
            { cx: 254, bg: '#FFE4E6', stroke: '#E11D48', emoji: '😠', label: 'Marah' },
            { cx: 340, bg: '#F3E8FF', stroke: '#7C3AED', emoji: '😮', label: 'Kaget' },
          ].map((f) => (
            <g key={f.label}>
              <circle cx={f.cx} cy="116" r="36" fill={f.bg} stroke={f.stroke} strokeWidth="4" />
              <text x={f.cx} y="128" textAnchor="middle" fontSize="34" fill="#1E293B">{f.emoji}</text>
              <text x={f.cx} y="176" textAnchor="middle" fill="#2E1065" fontSize="14.5" fontWeight="900">{f.label}</text>
            </g>
          ))}
          <text x="210" y="228" textAnchor="middle" fill="#9F1239" fontSize="17" fontWeight="900">Mengenal Perasaan &amp; Kalimat Tanya! 💬</text>
        </svg>
      );

    case 'sd2-eco-fable':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#D1FAE5" />
          {/* Organic & Inorganic Bins */}
          <rect x="44" y="76" width="144" height="122" rx="20" fill="#34D399" stroke="#047857" strokeWidth="4" />
          <text x="116" y="122" textAnchor="middle" fontSize="34" fill="#1E293B">🍌🍃</text>
          <text x="116" y="156" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">ORGANIK</text>
          <text x="116" y="176" textAnchor="middle" fill="#ECFDF5" fontSize="12" fontWeight="800">Daun &amp; Sisa Buah</text>

          <rect x="232" y="76" width="144" height="122" rx="20" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
          <text x="304" y="122" textAnchor="middle" fontSize="34" fill="#1E293B">🧴🥫</text>
          <text x="304" y="156" textAnchor="middle" fill="#713F12" fontSize="16" fontWeight="900">ANORGANIK</text>
          <text x="304" y="176" textAnchor="middle" fill="#854D0E" fontSize="12" fontWeight="800">Botol &amp; Kaleng</text>

          <text x="210" y="232" textAnchor="middle" fill="#065F46" fontSize="17" fontWeight="900">Fabel Bijak &amp; Pilah Sampah! ♻️🌱</text>
        </svg>
      );

    case 'sd2-animals-home':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          {/* Sky & Soft Ground */}
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          <path d="M 0 196 Q 110 176 215 192 T 420 186 L 420 260 L 0 260 Z" fill="#DCFCE7" />
          <path d="M 0 212 Q 140 198 280 210 T 420 204 L 420 260 L 0 260 Z" fill="#BBF7D0" opacity="0.65" />

          {/* Sun & Fluffy Cloud */}
          <circle cx="52" cy="48" r="18" fill="#FDE047" stroke="#F59E0B" strokeWidth="3" />
          <g fill="#FFFFFF" opacity="0.92">
            <circle cx="152" cy="44" r="12" />
            <circle cx="168" cy="40" r="15" />
            <circle cx="184" cy="46" r="11" />
            <rect x="150" y="44" width="36" height="12" rx="6" />
          </g>

          {/* Cozy Storybook House */}
          <g>
            {/* Chimney + puffs */}
            <rect x="156" y="56" width="22" height="36" rx="4" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />
            <circle cx="168" cy="45" r="5" fill="#FFFFFF" opacity="0.85" />
            <circle cx="177" cy="36" r="7" fill="#FFFFFF" opacity="0.7" />
            {/* House Body */}
            <rect x="46" y="108" width="144" height="90" rx="12" fill="#FFFBEB" stroke="#0284C7" strokeWidth="3.5" />
            {/* Pitched Roof */}
            <path d="M 32 114 L 118 52 L 204 114 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="4" strokeLinejoin="round" />
            <circle cx="118" cy="86" r="11" fill="#FEF08A" stroke="#BE123C" strokeWidth="3" />
            {/* Arched Door */}
            <path d="M 101 198 L 101 154 A 17 17 0 0 1 135 154 L 135 198 Z" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
            <circle cx="127" cy="172" r="3" fill="#B45309" />
            {/* Left Window with Panes & Flower Box */}
            <rect x="59" y="128" width="30" height="28" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.8" />
            <line x1="74" y1="128" x2="74" y2="156" stroke="#0284C7" strokeWidth="2" />
            <line x1="59" y1="142" x2="89" y2="142" stroke="#0284C7" strokeWidth="2" />
            <rect x="57" y="156" width="34" height="7" rx="3" fill="#FB923C" stroke="#C2410C" strokeWidth="1.8" />
            {/* Right Window with Panes & Flower Box */}
            <rect x="147" y="128" width="30" height="28" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.8" />
            <line x1="162" y1="128" x2="162" y2="156" stroke="#0284C7" strokeWidth="2" />
            <line x1="147" y1="142" x2="177" y2="142" stroke="#0284C7" strokeWidth="2" />
            <rect x="145" y="156" width="34" height="7" rx="3" fill="#FB923C" stroke="#C2410C" strokeWidth="1.8" />
            {/* Cute Garden Bush */}
            <circle cx="42" cy="194" r="12" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
            <circle cx="195" cy="194" r="11" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          </g>

          {/* Cute Vector Animals & Prepositions Card */}
          <g>
            <rect x="220" y="54" width="176" height="146" rx="22" fill="#FEF9C3" stroke="#EAB308" strokeWidth="3.5" />

            {/* Purple Cushion/Box (for ON) */}
            <rect x="236" y="132" width="66" height="24" rx="8" fill="#A78BFA" stroke="#6D28D9" strokeWidth="2.8" />
            <line x1="238" y1="142" x2="300" y2="142" stroke="#DDD6FE" strokeWidth="2.5" />

            {/* Cute Vector Orange Tabby Cat sitting ON the box */}
            <g transform="translate(269, 108)">
              {/* Tail */}
              <path d="M 16 18 Q 28 12 24 -2" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" fill="none" />
              {/* Body */}
              <ellipse cx="0" cy="14" rx="16" ry="13" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
              {/* Ears */}
              <polygon points="-14,-6 -18,-22 -4,-13" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" strokeLinejoin="round" />
              <polygon points="14,-6 18,-22 4,-13" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" strokeLinejoin="round" />
              <polygon points="-12,-8 -15,-17 -7,-12" fill="#FDA4AF" />
              <polygon points="12,-8 15,-17 7,-12" fill="#FDA4AF" />
              {/* Head */}
              <circle cx="0" cy="-2" r="15" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
              {/* Forehead stripes */}
              <line x1="0" y1="-15" x2="0" y2="-10" stroke="#C2410C" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="-5" y1="-14" x2="-4" y2="-10" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
              <line x1="5" y1="-14" x2="4" y2="-10" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
              {/* Eyes & Smile */}
              <circle cx="-5.5" cy="-3" r="2.2" fill="#1E293B" />
              <circle cx="5.5" cy="-3" r="2.2" fill="#1E293B" />
              <polygon points="-2,1 2,1 0,3.5" fill="#F43F5E" />
              <path d="M -4 5 Q 0 8 4 5" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              {/* Whiskers */}
              <line x1="-18" y1="0" x2="-11" y2="1" stroke="#9A3412" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="11" y1="1" x2="18" y2="0" stroke="#9A3412" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Cute Vector White Bunny */}
            <g transform="translate(348, 124)">
              {/* Long Ears */}
              <ellipse cx="-6" cy="-22" rx="5.5" ry="15" transform="rotate(-10 -6 -22)" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.3" />
              <ellipse cx="6" cy="-22" rx="5.5" ry="15" transform="rotate(10 6 -22)" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.3" />
              <ellipse cx="-6" cy="-21" rx="2.6" ry="9" transform="rotate(-10 -6 -21)" fill="#FBCFE8" />
              <ellipse cx="6" cy="-21" rx="2.6" ry="9" transform="rotate(10 6 -21)" fill="#FBCFE8" />
              {/* Body & Head */}
              <ellipse cx="0" cy="18" rx="14" ry="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.3" />
              <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.3" />
              {/* Face */}
              <circle cx="-5" cy="-2" r="2" fill="#1E293B" />
              <circle cx="5" cy="-2" r="2" fill="#1E293B" />
              <circle cx="-8.5" cy="2" r="2.4" fill="#FDA4AF" opacity="0.8" />
              <circle cx="8.5" cy="2" r="2.4" fill="#FDA4AF" opacity="0.8" />
              <ellipse cx="0" cy="1.5" rx="2.2" ry="1.5" fill="#F43F5E" />
              <path d="M -3 5 Q 0 7.5 3 5" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            </g>

            {/* Little Sky-Blue Bird */}
            <g transform="translate(362, 74)">
              <ellipse cx="0" cy="4" rx="11" ry="8.5" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" />
              <path d="M -3 3 Q 3 -1 7 5 Q 2 9 -3 3 Z" fill="#7DD3FC" />
              <polygon points="-10,2 -16,5 -10,7" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="-4.5" cy="2" r="1.7" fill="#0F172A" />
            </g>

            {/* Preposition Pills: IN · ON · UNDER */}
            <rect x="232" y="166" width="42" height="22" rx="11" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <text x="253" y="181" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontWeight="900">IN</text>

            <rect x="280" y="166" width="44" height="22" rx="11" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
            <text x="302" y="181" textAnchor="middle" fill="#5B21B6" fontSize="11.5" fontWeight="900">ON</text>

            <rect x="330" y="166" width="56" height="22" rx="11" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
            <text x="358" y="181" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="900">UNDER</text>
          </g>

          {/* Bottom Title */}
          <text x="210" y="236" textAnchor="middle" fill="#0369A1" fontSize="17" fontWeight="900">Animals &amp; Rooms at Home! 🏠🐾</text>
        </svg>
      );

    case 'sd3-thousands':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {[
            { x: 24, num: '4', label: 'Ratusan', sub: '400', bg: '#F3E8FF', stroke: '#7C3AED', fg: '#5B21B6' },
            { x: 152, num: '7', label: 'Puluhan', sub: '70', bg: '#E0F2FE', stroke: '#0284C7', fg: '#0369A1' },
            { x: 280, num: '5', label: 'Satuan', sub: '5', bg: '#D1FAE5', stroke: '#059669', fg: '#065F46' },
          ].map((c) => (
            <g key={c.label}>
              <rect x={c.x} y="54" width="116" height="132" rx="20" fill={c.bg} stroke={c.stroke} strokeWidth="4" />
              <text x={c.x + 58} y="114" textAnchor="middle" fill={c.fg} fontSize="46" fontWeight="900">{c.num}</text>
              <text x={c.x + 58} y="144" textAnchor="middle" fill={c.fg} fontSize="14" fontWeight="900">{c.label}</text>
              <text x={c.x + 58} y="168" textAnchor="middle" fill={c.fg} fontSize="13" fontWeight="800">({c.sub})</text>
            </g>
          ))}
          <text x="210" y="226" textAnchor="middle" fill="#713F12" fontSize="17" fontWeight="900">400 + 70 + 5 = 475 (Bilangan sampai 1.000)</text>
        </svg>
      );

    case 'sd3-angles-perimeter':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#EEF2FF" />
          {/* Acute Angle */}
          <rect x="22" y="54" width="116" height="142" rx="18" fill="#FFFFFF" stroke="#10B981" strokeWidth="3.5" />
          <path d="M52 150 H112 M52 150 L96 96" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
          <path d="M74 150 A22 22 0 0 0 68 130" stroke="#F59E0B" strokeWidth="3.5" />
          <text x="80" y="180" textAnchor="middle" fill="#065F46" fontSize="13.5" fontWeight="900">Lancip (&lt;90°)</text>

          {/* Right Angle */}
          <rect x="152" y="54" width="116" height="142" rx="18" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          <path d="M180 150 H242 M180 150 V92" stroke="#5B21B6" strokeWidth="5" strokeLinecap="round" />
          <rect x="180" y="132" width="18" height="18" stroke="#FB7185" strokeWidth="3" />
          <text x="210" y="180" textAnchor="middle" fill="#5B21B6" fontSize="13.5" fontWeight="900">Siku-Siku (90°)</text>

          {/* Obtuse Angle */}
          <rect x="282" y="54" width="116" height="142" rx="18" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
          <path d="M332 150 H384 M332 150 L298 102" stroke="#BE123C" strokeWidth="5" strokeLinecap="round" />
          <path d="M354 150 A22 22 0 0 0 320 132" stroke="#38BDF8" strokeWidth="3.5" />
          <text x="340" y="180" textAnchor="middle" fill="#9F1239" fontSize="13.5" fontWeight="900">Tumpul (&gt;90°)</text>

          <text x="210" y="232" textAnchor="middle" fill="#312E81" fontSize="16.5" fontWeight="900">Jenis Sudut &amp; Keliling Bangun Datar! 📐</text>
        </svg>
      );

    case 'sd3-metamorphosis':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {[
            { x: 24, emoji: '🥚', label: '1. Telur', bg: '#FEF9C3', stroke: '#CA8A04' },
            { x: 122, emoji: '🐛', label: '2. Ulat', bg: '#D1FAE5', stroke: '#059669' },
            { x: 220, emoji: '🫘', label: '3. Kepompong', bg: '#E0F2FE', stroke: '#0284C7' },
            { x: 318, emoji: '🦋', label: '4. Kupu-kupu', bg: '#FCE7F3', stroke: '#DB2777' },
          ].map((step, idx) => (
            <g key={step.label}>
              <rect x={step.x} y="66" width="80" height="114" rx="18" fill={step.bg} stroke={step.stroke} strokeWidth="3.5" />
              <text x={step.x + 40} y="118" textAnchor="middle" fontSize="34" fill="#1E293B">{step.emoji}</text>
              <text x={step.x + 40} y="156" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="900">{step.label}</text>
              {idx < 3 && (
                <text x={step.x + 89} y="126" textAnchor="middle" fill="#059669" fontSize="18" fontWeight="900">→</text>
              )}
            </g>
          ))}
          <text x="210" y="226" textAnchor="middle" fill="#065F46" fontSize="17" fontWeight="900">Metamorfosis Sempurna Kupu-Kupu! 🦋</text>
        </svg>
      );

    case 'sd3-energy-map':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF3C7" />
          {/* Left: Sun & Wind Energy */}
          <rect x="24" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3.5" />
          <circle cx="80" cy="108" r="24" fill="#FACC15" stroke="#EA580C" strokeWidth="3.5" />
          <text x="148" y="116" textAnchor="middle" fontSize="34" fill="#1E293B">⚡</text>
          <text x="114" y="160" textAnchor="middle" fill="#92400E" fontSize="13.5" fontWeight="900">Cahaya · Panas · Listrik</text>
          <text x="114" y="180" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="800">Sumber Energi</text>

          {/* Right: Compass & Simple Denah */}
          <rect x="216" y="50" width="180" height="148" rx="20" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
          <circle cx="306" cy="116" r="36" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <text x="306" y="96" textAnchor="middle" fill="#BE123C" fontSize="13" fontWeight="900">U</text>
          <text x="306" y="144" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="900">S</text>
          <text x="282" y="121" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="900">B</text>
          <text x="330" y="121" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="900">T</text>
          <polygon points="306,102 312,116 306,130 300,116" fill="#FB7185" />
          <text x="306" y="178" textAnchor="middle" fill="#0369A1" fontSize="12.5" fontWeight="900">Arah Mata Angin &amp; Denah</text>

          <text x="210" y="232" textAnchor="middle" fill="#78350F" fontSize="16.5" fontWeight="900">Energi Sekitarku &amp; Membaca Denah! ☀️🧭</text>
        </svg>
      );

    case 'sd3-main-idea':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {/* Paragraph Card */}
          <rect x="36" y="52" width="348" height="146" rx="22" fill="#FFFFFF" stroke="#FB7185" strokeWidth="4" />
          {/* Highlighted Main Idea Bar */}
          <rect x="56" y="72" width="308" height="32" rx="10" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <text x="210" y="93" textAnchor="middle" fill="#854D0E" fontSize="13.5" fontWeight="900">⭐ IDE POKOK (Kalimat Utama)</text>
          {/* Supporting Sentences */}
          <rect x="56" y="118" width="286" height="16" rx="8" fill="#E2E8F0" />
          <rect x="56" y="144" width="254" height="16" rx="8" fill="#E2E8F0" />
          <text x="210" y="182" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="800">+ Kalimat Pendukung / Penjelas</text>
          <text x="210" y="232" textAnchor="middle" fill="#9F1239" fontSize="16.5" fontWeight="900">Ide Pokok Paragraf &amp; Poster Keren! 💡📢</text>
        </svg>
      );

    case 'sd3-food-hobbies':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {/* Decorative sparkles */}
          <circle cx="24" cy="30" r="6" fill="#FDE047" />
          <circle cx="396" cy="230" r="7" fill="#FDE047" />

          {/* Left Card: Food & Drinks */}
          <rect x="22" y="48" width="182" height="154" rx="22" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3.5" />

          {/* Cute Steaming Noodle Bowl */}
          <g transform="translate(80, 120)">
            {/* Steam */}
            <path d="M -14 -36 Q -18 -44 -12 -50" stroke="#F43F5E" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
            <path d="M 0 -38 Q -4 -46 2 -52" stroke="#F43F5E" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
            <path d="M 14 -35 Q 10 -43 16 -49" stroke="#F43F5E" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
            {/* Chopsticks */}
            <line x1="6" y1="-22" x2="36" y2="-40" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="12" y1="-16" x2="40" y2="-32" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
            {/* Golden Noodles mound */}
            <ellipse cx="0" cy="-12" rx="30" ry="14" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
            <path d="M -20 -12 Q -10 -20 0 -12 T 20 -12" stroke="#D97706" strokeWidth="2.2" fill="none" />
            {/* Egg half & Green topping */}
            <ellipse cx="-12" cy="-16" rx="9" ry="7" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <circle cx="-12" cy="-16" r="4.5" fill="#FB923C" />
            <circle cx="11" cy="-15" r="4" fill="#4ADE80" />
            <circle cx="4" cy="-19" r="3" fill="#22C55E" />
            {/* Bowl */}
            <path d="M -34 -10 L 34 -10 C 34 16 18 28 0 28 C -18 28 -34 16 -34 -10 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
            <path d="M -28 2 Q 0 10 28 2" stroke="#FFE4E6" strokeWidth="3" strokeLinecap="round" />
            <rect x="-14" y="26" width="28" height="6" rx="3" fill="#BE123C" />
          </g>

          {/* Cute Orange Juice Cup */}
          <g transform="translate(158, 120)">
            {/* Bent Straw */}
            <path d="M 2 -22 L 8 -44 L 20 -48" stroke="#EC4899" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
            {/* Orange Slice */}
            <circle cx="-16" cy="-22" r="11" fill="#FB923C" stroke="#EA580C" strokeWidth="2.2" />
            <circle cx="-16" cy="-22" r="7.5" fill="#FDE047" />
            {/* Cup Body */}
            <path d="M -18 -20 L 18 -20 L 13 28 L -13 28 Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
            {/* Juice inside */}
            <path d="M -15 -8 L 15 -8 L 11 25 L -11 25 Z" fill="#FB923C" />
            {/* Ice cubes */}
            <rect x="-7" y="-2" width="8" height="8" rx="2" fill="#FFF7ED" opacity="0.85" transform="rotate(-10 -3 2)" />
            <rect x="2" y="5" width="7" height="7" rx="2" fill="#FFF7ED" opacity="0.85" transform="rotate(12 5 8)" />
          </g>

          {/* Left Label Pill */}
          <rect x="50" y="166" width="126" height="24" rx="12" fill="#FFE4E6" stroke="#FB7185" strokeWidth="2" />
          <text x="113" y="182" textAnchor="middle" fill="#BE123C" fontSize="12.5" fontWeight="900">Food &amp; Drinks</text>

          {/* Right Card: My Fun Hobbies */}
          <rect x="216" y="48" width="182" height="154" rx="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />

          {/* Cute Vector Soccer Ball */}
          <g transform="translate(268, 114)">
            <circle cx="0" cy="0" r="28" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            {/* Center Pentagon */}
            <polygon points="0,-10 9.5,-3 6,8 -6,8 -9.5,-3" fill="#1E293B" />
            {/* Seam Lines */}
            <line x1="0" y1="-10" x2="0" y2="-27" stroke="#1E293B" strokeWidth="2.2" />
            <line x1="9.5" y1="-3" x2="25" y2="-9" stroke="#1E293B" strokeWidth="2.2" />
            <line x1="-9.5" y1="-3" x2="-25" y2="-9" stroke="#1E293B" strokeWidth="2.2" />
            <line x1="6" y1="8" x2="17" y2="22" stroke="#1E293B" strokeWidth="2.2" />
            <line x1="-6" y1="8" x2="-17" y2="22" stroke="#1E293B" strokeWidth="2.2" />
            {/* Edge patches */}
            <path d="M -8 -27 Q 0 -22 8 -27" fill="#1E293B" />
            <path d="M 24 -15 Q 20 -6 27 -2" fill="#1E293B" />
            <path d="M -24 -15 Q -20 -6 -27 -2" fill="#1E293B" />
            {/* Motion sparkles */}
            <path d="M -36 -18 L -28 -14" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M -38 -6 L -31 -5" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Cute Artist Palette & Brush */}
          <g transform="translate(345, 118)">
            {/* Palette shape */}
            <path d="M -26 4 C -28 -16 -8 -28 12 -24 C 28 -20 32 -4 26 10 C 22 20 8 24 -4 22 C -12 20 -10 10 -18 10 C -24 10 -26 8 -26 4 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2.8" />
            {/* Thumb hole */}
            <circle cx="-12" cy="11" r="4.5" fill="#E0F2FE" stroke="#B45309" strokeWidth="2" />
            {/* Paint blobs */}
            <circle cx="-10" cy="-12" r="5" fill="#FB7185" />
            <circle cx="5" cy="-15" r="5" fill="#38BDF8" />
            <circle cx="17" cy="-6" r="5" fill="#4ADE80" />
            <circle cx="14" cy="9" r="5" fill="#A78BFA" />
            {/* Paintbrush */}
            <line x1="-8" y1="-2" x2="26" y2="-34" stroke="#7C3AED" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M -8 -2 L -16 6 C -19 4 -17 -3 -11 -5 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.5" />
          </g>

          {/* Right Label Pill */}
          <rect x="242" y="166" width="130" height="24" rx="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <text x="307" y="182" textAnchor="middle" fill="#0369A1" fontSize="12.5" fontWeight="900">My Fun Hobbies</text>

          <text x="210" y="236" textAnchor="middle" fill="#713F12" fontSize="17" fontWeight="900">Food, Drinks &amp; Hobbies! 🍜⚽</text>
        </svg>
      );

    case 'sd3-school-days':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          {/* Calendar Header */}
          <rect x="34" y="50" width="352" height="146" rx="22" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
          <rect x="34" y="50" width="352" height="38" rx="16" fill="#7C3AED" />
          <text x="210" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">MONDAY · TUESDAY · WEDNESDAY · FRIDAY</text>
          {/* Subject Badges */}
          <rect x="54" y="106" width="96" height="68" rx="14" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="3" />
          <text x="102" y="136" textAnchor="middle" fontSize="22" fill="#1E293B">🧮</text>
          <text x="102" y="160" textAnchor="middle" fill="#854D0E" fontSize="12.5" fontWeight="900">Math</text>

          <rect x="162" y="106" width="96" height="68" rx="14" fill="#D1FAE5" stroke="#059669" strokeWidth="3" />
          <text x="210" y="136" textAnchor="middle" fontSize="22" fill="#1E293B">🔬</text>
          <text x="210" y="160" textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="900">Science</text>

          <rect x="270" y="106" width="96" height="68" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <text x="318" y="136" textAnchor="middle" fontSize="22" fill="#1E293B">🎨</text>
          <text x="318" y="160" textAnchor="middle" fill="#0369A1" fontSize="12.5" fontWeight="900">Art</text>

          <text x="210" y="232" textAnchor="middle" fill="#5B21B6" fontSize="17" fontWeight="900">Days of the Week &amp; School Subjects! 🏫</text>
        </svg>
      );

    case 'sd4-ten-thousands':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {[
            { x: 24, n: '3', lbl: 'Ribuan', bg: '#F3E8FF', stroke: '#7C3AED', fg: '#5B21B6' },
            { x: 122, n: '4', lbl: 'Ratusan', bg: '#E0F2FE', stroke: '#0284C7', fg: '#0369A1' },
            { x: 220, n: '6', lbl: 'Puluhan', bg: '#D1FAE5', stroke: '#059669', fg: '#065F46' },
            { x: 318, n: '8', lbl: 'Satuan', bg: '#FFE4E6', stroke: '#E11D48', fg: '#9F1239' },
          ].map((c) => (
            <g key={c.lbl}>
              <rect x={c.x} y="54" width="78" height="114" rx="18" fill={c.bg} stroke={c.stroke} strokeWidth="3.5" />
              <text x={c.x + 39} y="114" textAnchor="middle" fill={c.fg} fontSize="42" fontWeight="900">{c.n}</text>
              <text x={c.x + 39} y="148" textAnchor="middle" fill={c.fg} fontSize="12" fontWeight="900">{c.lbl}</text>
            </g>
          ))}
          <rect x="44" y="188" width="332" height="44" rx="16" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="210" y="216" textAnchor="middle" fill="#713F12" fontSize="16" fontWeight="900">3.468 · Pecahan Senilai: 1/2 = 2/4 = 4/8! 🍕</text>
        </svg>
      );

    case 'sd4-area-volume':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Left: Area Grid 4x3 */}
          <rect x="26" y="54" width="176" height="142" rx="18" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={46 + col * 34}
                y={72 + row * 30}
                width="30"
                height="26"
                rx="5"
                fill="#38BDF8"
                stroke="#0369A1"
                strokeWidth="2"
              />
            ))
          )}
          <text x="114" y="184" textAnchor="middle" fill="#0369A1" fontSize="12.5" fontWeight="900">Luas = 4 × 3 = 12 satuan</text>

          {/* Right: Volume Beaker (Liter & mL) */}
          <rect x="218" y="54" width="176" height="142" rx="18" fill="#FFFFFF" stroke="#10B981" strokeWidth="3.5" />
          <rect x="268" y="76" width="76" height="84" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="3.5" />
          <rect x="272" y="112" width="68" height="44" rx="6" fill="#34D399" />
          <text x="306" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">1 Liter</text>
          <text x="306" y="184" textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="900">1 L = 1.000 mL</text>

          <text x="210" y="232" textAnchor="middle" fill="#0C4A6E" fontSize="17" fontWeight="900">Luas Bangun Datar &amp; Volume Liter! 📐🧪</text>
        </svg>
      );

    case 'sd4-force-culture':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Left: Horseshoe Magnet */}
          <rect x="24" y="52" width="180" height="146" rx="20" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
          <path d="M74 152 V102 A40 40 0 0 1 154 102 V152" stroke="#E11D48" strokeWidth="18" strokeLinecap="butt" />
          <rect x="65" y="140" width="18" height="18" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <rect x="145" y="140" width="18" height="18" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <text x="74" y="153" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="900">U</text>
          <text x="154" y="153" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">S</text>
          <text x="114" y="184" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">Gaya Magnet &amp; Gravitasi</text>

          {/* Right: Nusantara Culture */}
          <rect x="216" y="52" width="180" height="146" rx="20" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="306" y="108" textAnchor="middle" fontSize="34" fill="#1E293B">🇮🇩 🎭</text>
          <text x="306" y="148" textAnchor="middle" fill="#713F12" fontSize="14" fontWeight="900">Bhinneka Tunggal Ika</text>
          <text x="306" y="176" textAnchor="middle" fill="#854D0E" fontSize="12" fontWeight="800">Rumah Adat · Tari · Batik</text>

          <text x="210" y="232" textAnchor="middle" fill="#065F46" fontSize="16.5" fontWeight="900">Gaya, Magnet &amp; Budaya Nusantara! 🧲🇮🇩</text>
        </svg>
      );

    case 'sd4-homonym-desc':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {/* Homonym Example: BISA */}
          <rect x="140" y="42" width="140" height="44" rx="16" fill="#7C3AED" />
          <text x="210" y="71" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">Kata "BISA"</text>
          <path d="M170 86 L112 114 M250 86 L308 114" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
          {/* Meaning 1 */}
          <rect x="26" y="116" width="174" height="82" rx="18" fill="#FFFFFF" stroke="#10B981" strokeWidth="3.5" />
          <text x="113" y="148" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="900">💪 Mampu / Dapat</text>
          <text x="113" y="174" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800">"Aku bisa bersepeda!"</text>
          {/* Meaning 2 */}
          <rect x="220" y="116" width="174" height="82" rx="18" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
          <text x="307" y="148" textAnchor="middle" fill="#9F1239" fontSize="15" fontWeight="900">🐍 Racun Ular</text>
          <text x="307" y="174" textAnchor="middle" fill="#BE123C" fontSize="12" fontWeight="800">"Bisa ular kobra bahaya"</text>
          <text x="210" y="232" textAnchor="middle" fill="#9F1239" fontSize="16.5" fontWeight="900">Homonim, Transitif &amp; Deskripsi! ✍️</text>
        </svg>
      );

    case 'sd4-infographic-majas':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          {/* Left: Infographic Mini */}
          <rect x="24" y="52" width="180" height="146" rx="20" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="114" y="82" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="900">📊 INFOGRAFIK</text>
          <rect x="44" y="96" width="140" height="22" rx="8" fill="#FEF08A" />
          <text x="114" y="111" textAnchor="middle" fill="#854D0E" fontSize="11.5" fontWeight="900">1. Data Ringkas</text>
          <rect x="44" y="126" width="140" height="22" rx="8" fill="#BAE6FD" />
          <text x="114" y="141" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontWeight="900">2. Ikon &amp; Grafik</text>
          <rect x="44" y="156" width="140" height="22" rx="8" fill="#A7F3D0" />
          <text x="114" y="171" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="900">3. Mudah Dipahami</text>

          {/* Right: Personification */}
          <rect x="216" y="52" width="180" height="146" rx="20" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3.5" />
          <text x="306" y="106" textAnchor="middle" fontSize="34" fill="#1E293B">🌴🌬️</text>
          <text x="306" y="140" textAnchor="middle" fill="#9F1239" fontSize="13.5" fontWeight="900">Majas Personifikasi</text>
          <text x="306" y="164" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="800">"Daun kelapa melambai"</text>
          <text x="210" y="232" textAnchor="middle" fill="#5B21B6" fontSize="16.5" fontWeight="900">Infografik, Majas &amp; Teks Prosedur! ✨</text>
        </svg>
      );

    case 'sd4-present-cont':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          <rect x="30" y="52" width="360" height="90" rx="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <text x="210" y="88" textAnchor="middle" fill="#0369A1" fontSize="18" fontWeight="900">What are you doing? (V-ing)</text>
          <text x="210" y="118" textAnchor="middle" fill="#0C4A6E" fontSize="14.5" fontWeight="800">She is reading · They are playing! 📖⚽</text>
          {['50', '60', '70', '80', '90', '100'].map((n, idx) => (
            <g key={n}>
              <rect x={30 + idx * 61} y="164" width="54" height="44" rx="12" fill={['#FB7185', '#FACC15', '#34D399', '#38BDF8', '#A855F7', '#F97316'][idx]} />
              <text x={57 + idx * 61} y="192" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">{n}</text>
            </g>
          ))}
          <text x="210" y="238" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="900">Verb-ing &amp; Numbers 50–100! 🔢</text>
        </svg>
      );

    case 'sd4-time-transport':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF3C7" />

          {/* Left Card: Cute Alarm Clock (07:30) */}
          <rect x="22" y="48" width="182" height="154" rx="22" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="3.5" />
          <g transform="translate(113, 114)">
            {/* Little Clock Feet */}
            <line x1="-22" y1="30" x2="-30" y2="41" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
            <line x1="22" y1="30" x2="30" y2="41" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
            {/* Twin Bells */}
            <path d="M -32 -22 A 14 14 0 0 1 -10 -36 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M 32 -22 A 14 14 0 0 0 10 -36 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.8" strokeLinejoin="round" />
            <line x1="0" y1="-38" x2="0" y2="-45" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="0" cy="-46" r="4" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
            {/* Outer Rim & Dial */}
            <circle cx="0" cy="0" r="39" fill="#FDE047" stroke="#CA8A04" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="32" fill="#FFFBEB" stroke="#EAB308" strokeWidth="2" />
            {/* 12, 3, 6, 9 Markers */}
            <text x="0" y="-20" textAnchor="middle" fill="#854D0E" fontSize="9.5" fontWeight="900">12</text>
            <text x="23" y="3.5" textAnchor="middle" fill="#854D0E" fontSize="9.5" fontWeight="900">3</text>
            <text x="0" y="27" textAnchor="middle" fill="#854D0E" fontSize="9.5" fontWeight="900">6</text>
            <text x="-23" y="3.5" textAnchor="middle" fill="#854D0E" fontSize="9.5" fontWeight="900">9</text>
            {/* Minute Hand (pointing to 6 -> :30) */}
            <line x1="0" y1="0" x2="0" y2="21" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
            {/* Hour Hand (pointing between 7 and 8) */}
            <line x1="0" y1="0" x2="-15" y2="11" stroke="#E11D48" strokeWidth="4.8" strokeLinecap="round" />
            {/* Center Pin */}
            <circle cx="0" cy="0" r="4" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
          <rect x="36" y="168" width="154" height="23" rx="11.5" fill="#FEF9C3" stroke="#EAB308" strokeWidth="2" />
          <text x="113" y="183.5" textAnchor="middle" fill="#854D0E" fontSize="11.5" fontWeight="900">Half past seven (07:30)</text>

          {/* Right Card: Land · Air · Sea Vector Vehicles */}
          <rect x="216" y="48" width="182" height="154" rx="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />

          {/* AIR: Cute Airplane + Cloud (top) */}
          <g transform="translate(308, 79)">
            {/* Fluffy mini cloud */}
            <g fill="#FFFFFF" opacity="0.9">
              <circle cx="-54" cy="4" r="8" />
              <circle cx="-44" cy="1" r="10" />
              <circle cx="-34" cy="5" r="7" />
            </g>
            {/* Airplane */}
            <path d="M -10 2 L 26 2 C 34 2 38 6 34 10 L -10 10 L -22 14 L -26 10 L -16 6 L -24 -6 L -16 -6 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M 2 2 L 12 -11 L 20 -11 L 14 2 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="14" cy="6" r="2" fill="#0284C7" />
            <circle cx="22" cy="6" r="2" fill="#0284C7" />
          </g>

          {/* LAND: Cute Yellow Bus (bottom-left) */}
          <g transform="translate(264, 134)">
            <rect x="-32" y="-16" width="64" height="28" rx="7" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
            <rect x="-25" y="-11" width="13" height="10" rx="2.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <rect x="-8" y="-11" width="13" height="10" rx="2.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <rect x="9" y="-11" width="15" height="10" rx="2.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <circle cx="-17" cy="13" r="6.5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="17" cy="13" r="6.5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="29" cy="4" r="2.5" fill="#EF4444" />
          </g>

          {/* SEA: Cute Coral Sailboat + Waves (bottom-right) */}
          <g transform="translate(348, 136)">
            {/* Mast & Sails */}
            <line x1="0" y1="-24" x2="0" y2="2" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
            <polygon points="0,-24 22,0 0,0" fill="#FB7185" stroke="#BE123C" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="-2,-20 -16,0 -2,0" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
            {/* Hull */}
            <path d="M -24 2 L 24 2 L 17 13 L -17 13 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
            {/* Waves */}
            <path d="M -28 16 Q -18 11 -8 16 T 12 16 T 30 16" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Right Label Pill */}
          <rect x="246" y="168" width="122" height="23" rx="11.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <text x="307" y="183.5" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="900">Land · Air · Sea</text>

          <text x="210" y="236" textAnchor="middle" fill="#713F12" fontSize="17" fontWeight="900">Telling the Time &amp; Transportation! ⏰🚆</text>
        </svg>
      );

    case 'sd5-tri-trap':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#EEF2FF" />
          {/* Left: Triangle Area */}
          <rect x="24" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3.5" />
          <polygon points="56,154 174,154 115,74" fill="#A5B4FC" stroke="#4338CA" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="115" y1="74" x2="115" y2="154" stroke="#E11D48" strokeWidth="3" strokeDasharray="4 4" />
          <text x="114" y="180" textAnchor="middle" fill="#312E81" fontSize="13" fontWeight="900">L = 1/2 × alas × tinggi</text>

          {/* Right: Bar Chart */}
          <rect x="216" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#10B981" strokeWidth="3.5" />
          <rect x="244" y="114" width="24" height="50" rx="6" fill="#38BDF8" />
          <rect x="280" y="84" width="24" height="80" rx="6" fill="#34D399" />
          <rect x="316" y="100" width="24" height="64" rx="6" fill="#FACC15" />
          <rect x="352" y="128" width="24" height="36" rx="6" fill="#FB7185" />
          <line x1="234" y1="164" x2="384" y2="164" stroke="#334155" strokeWidth="3" />
          <text x="306" y="184" textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="900">Diagram Batang &amp; Sudut</text>

          <text x="210" y="232" textAnchor="middle" fill="#312E81" fontSize="16.5" fontWeight="900">Luas Segitiga, Sudut &amp; Diagram Batang! 📐📊</text>
        </svg>
      );

    case 'sd5-light-foodchain':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Left: Light Prism Rainbow */}
          <rect x="24" y="50" width="180" height="148" rx="20" fill="#1E1B4B" stroke="#7C3AED" strokeWidth="3.5" />
          <line x1="36" y1="120" x2="96" y2="120" stroke="#FFFFFF" strokeWidth="5" />
          <polygon points="96,86 142,150 76,150" fill="#E0F2FE" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="3" />
          <line x1="126" y1="114" x2="188" y2="96" stroke="#FB7185" strokeWidth="4" />
          <line x1="130" y1="122" x2="188" y2="122" stroke="#FACC15" strokeWidth="4" />
          <line x1="134" y1="130" x2="188" y2="148" stroke="#38BDF8" strokeWidth="4" />
          <text x="114" y="182" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="900">Cahaya &amp; Bunyi</text>

          {/* Right: Food Chain */}
          <rect x="216" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#10B981" strokeWidth="3.5" />
          <text x="306" y="106" textAnchor="middle" fontSize="26" fill="#1E293B">🌾 → 🐭 → 🐍</text>
          <text x="306" y="144" textAnchor="middle" fontSize="24" fill="#1E293B">→ 🦅 → 🍄</text>
          <text x="306" y="180" textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="900">Rantai Makanan</text>

          <text x="210" y="232" textAnchor="middle" fill="#065F46" fontSize="16.5" fontWeight="900">Sifat Cahaya, Bunyi &amp; Ekosistem! 🌈🌾</text>
        </svg>
      );

    case 'sd5-organs-map':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {/* Left: Lungs & Breathing */}
          <rect x="24" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
          <rect x="108" y="68" width="12" height="34" rx="5" fill="#94A3B8" />
          <ellipse cx="86" cy="126" rx="24" ry="34" fill="#FDA4AF" stroke="#E11D48" strokeWidth="3.5" />
          <ellipse cx="142" cy="126" rx="24" ry="34" fill="#FDA4AF" stroke="#E11D48" strokeWidth="3.5" />
          <text x="114" y="182" textAnchor="middle" fill="#9F1239" fontSize="12.5" fontWeight="900">Paru-Paru &amp; Pencernaan</text>

          {/* Right: Indonesia Archipelago Badge */}
          <rect x="216" y="50" width="180" height="148" rx="20" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
          <text x="306" y="108" textAnchor="middle" fontSize="34" fill="#1E293B">🗺️ 🇮🇩</text>
          <text x="306" y="146" textAnchor="middle" fill="#0369A1" fontSize="13.5" fontWeight="900">Maritim &amp; Agraris</text>
          <text x="306" y="174" textAnchor="middle" fill="#0C4A6E" fontSize="11.5" fontWeight="800">Peta &amp; Legenda</text>

          <text x="210" y="232" textAnchor="middle" fill="#9F1239" fontSize="16.5" fontWeight="900">Organ Tubuh Manusia &amp; Peta Indonesia! 🫁🗺️</text>
        </svg>
      );

    case 'sd5-majas-nonfiksi':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          <rect x="24" y="52" width="180" height="146" rx="20" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="114" y="88" textAnchor="middle" fill="#5B21B6" fontSize="14.5" fontWeight="900">Sinonim = Sama</text>
          <text x="114" y="114" textAnchor="middle" fill="#6D28D9" fontSize="12.5" fontWeight="800">Pintar = Cerdas</text>
          <line x1="48" y1="130" x2="180" y2="130" stroke="#DDD6FE" strokeWidth="2.5" />
          <text x="114" y="156" textAnchor="middle" fill="#BE123C" fontSize="14.5" fontWeight="900">Antonim = Lawan</text>
          <text x="114" y="180" textAnchor="middle" fill="#9F1239" fontSize="12.5" fontWeight="800">Rajin × Malas</text>

          <rect x="216" y="52" width="180" height="146" rx="20" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="306" y="96" textAnchor="middle" fontSize="30" fill="#1E293B">✨ 📚</text>
          <text x="306" y="136" textAnchor="middle" fill="#854D0E" fontSize="14" fontWeight="900">Metafora &amp; Hiperbola</text>
          <text x="306" y="164" textAnchor="middle" fill="#713F12" fontSize="12" fontWeight="800">+ Fiksi vs Nonfiksi</text>

          <text x="210" y="232" textAnchor="middle" fill="#5B21B6" fontSize="16.5" fontWeight="900">Sinonim, Majas &amp; Buku Nonfiksi! 📖✨</text>
        </svg>
      );

    case 'sd5-email-speech':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Left: Email Envelope */}
          <rect x="24" y="54" width="180" height="142" rx="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <rect x="58" y="78" width="112" height="72" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <path d="M58 84 L114 122 L170 84" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="114" y="176" textAnchor="middle" fill="#0369A1" fontSize="13.5" fontWeight="900">Surel (Email) &amp; Akronim</text>

          {/* Right: Speech Mic */}
          <rect x="216" y="54" width="180" height="142" rx="20" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3.5" />
          <text x="306" y="114" textAnchor="middle" fontSize="38" fill="#1E293B">🎤</text>
          <text x="306" y="152" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="900">Pidato Persuasi</text>
          <text x="306" y="174" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="800">Pembuka · Isi · Penutup</text>

          <text x="210" y="232" textAnchor="middle" fill="#0C4A6E" fontSize="16.5" fontWeight="900">Singkatan, Surel &amp; Pidato Hebat! 📧🎤</text>
        </svg>
      );

    case 'sd5-taste-price':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF3C7" />
          <rect x="24" y="52" width="180" height="146" rx="20" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3.5" />
          <text x="114" y="96" textAnchor="middle" fontSize="34" fill="#1E293B">🍜 🍋</text>
          <text x="114" y="138" textAnchor="middle" fill="#92400E" fontSize="13.5" fontWeight="900">Sweet · Sour · Salty</text>
          <text x="114" y="164" textAnchor="middle" fill="#B45309" fontSize="12.5" fontWeight="800">Spicy · Bitter</text>

          <rect x="216" y="52" width="180" height="146" rx="20" fill="#D1FAE5" stroke="#059669" strokeWidth="3.5" />
          <text x="306" y="96" textAnchor="middle" fontSize="30" fill="#1E293B">🏷️ 💰</text>
          <text x="306" y="136" textAnchor="middle" fill="#065F46" fontSize="14.5" fontWeight="900">How much is it?</text>
          <text x="306" y="164" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="800">A bowl of bakso!</text>

          <text x="210" y="232" textAnchor="middle" fill="#78350F" fontSize="16.5" fontWeight="900">Tastes, Quantifiers &amp; Prices! 🍜💰</text>
        </svg>
      );

    case 'sd5-health-compare':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#D1FAE5" />

          {/* Left Card: Body & Health (First-Aid Kit + Stethoscope) */}
          <rect x="22" y="48" width="182" height="154" rx="22" fill="#FFFFFF" stroke="#10B981" strokeWidth="3.5" />
          {/* Cute First Aid Kit */}
          <g transform="translate(82, 112)">
            <path d="M -14 -24 L -14 -31 C -14 -34 -11 -36 -8 -36 L 8 -36 C 11 -36 14 -34 14 -31 L 14 -24" stroke="#059669" strokeWidth="4" fill="none" />
            <rect x="-32" y="-24" width="64" height="48" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="3" />
            <rect x="-7" y="-14" width="14" height="28" rx="3" fill="#FB7185" />
            <rect x="-14" y="-7" width="28" height="14" rx="3" fill="#FB7185" />
          </g>
          {/* Cute Vector Stethoscope */}
          <g transform="translate(154, 114)">
            <path d="M -16 -24 C -16 4 16 4 16 -24" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="-16" cy="-25" r="4" fill="#1E293B" />
            <circle cx="16" cy="-25" r="4" fill="#1E293B" />
            <path d="M 0 -4 L 0 14 C 0 24 14 24 14 14" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="14" cy="12" r="8" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
            <circle cx="14" cy="12" r="3.2" fill="#FFFFFF" />
          </g>
          <rect x="44" y="166" width="138" height="24" rx="12" fill="#D1FAE5" stroke="#10B981" strokeWidth="2" />
          <text x="113" y="182" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="900">Body &amp; Health</text>

          {/* Right Card: Comparative Adjectives (Tall Giraffe vs Cute Bunny) */}
          <rect x="216" y="48" width="182" height="154" rx="22" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="3.5" />
          {/* Height Dashed Line */}
          <line x1="234" y1="68" x2="316" y2="68" stroke="#A78BFA" strokeWidth="2" strokeDasharray="4 4" />
          {/* Cute Vector Giraffe (Tall) */}
          <g transform="translate(268, 120)">
            {/* Legs */}
            <line x1="-10" y1="16" x2="-10" y2="38" stroke="#CA8A04" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="6" y1="16" x2="6" y2="38" stroke="#CA8A04" strokeWidth="4.5" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="-2" cy="14" rx="16" ry="11" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
            {/* Long Neck */}
            <rect x="-1" y="-36" width="12" height="46" rx="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
            {/* Spots */}
            <circle cx="-6" cy="14" r="3" fill="#D97706" />
            <circle cx="4" cy="11" r="2.5" fill="#D97706" />
            <circle cx="5" cy="-12" r="2.6" fill="#D97706" />
            <circle cx="3" cy="-24" r="2.2" fill="#D97706" />
            {/* Ossicones (Horns) */}
            <line x1="2" y1="-44" x2="0" y2="-52" stroke="#CA8A04" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="0" cy="-53" r="2.8" fill="#B45309" />
            <line x1="9" y1="-44" x2="11" y2="-52" stroke="#CA8A04" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="11" cy="-53" r="2.8" fill="#B45309" />
            {/* Head */}
            <ellipse cx="8" cy="-38" rx="11" ry="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
            <circle cx="11" cy="-39" r="1.8" fill="#1E293B" />
          </g>

          {/* > Badge */}
          <circle cx="312" cy="126" r="14" fill="#7C3AED" />
          <text x="312" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">&gt;</text>

          {/* Cute Vector Bunny (Shorter) */}
          <g transform="translate(356, 140)">
            <ellipse cx="-5" cy="-16" rx="4.2" ry="11" transform="rotate(-8 -5 -16)" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
            <ellipse cx="5" cy="-16" rx="4.2" ry="11" transform="rotate(8 5 -16)" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
            <ellipse cx="-5" cy="-15" rx="2" ry="6.5" transform="rotate(-8 -5 -15)" fill="#FBCFE8" />
            <ellipse cx="5" cy="-15" rx="2" ry="6.5" transform="rotate(8 5 -15)" fill="#FBCFE8" />
            <ellipse cx="0" cy="10" rx="12" ry="9" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
            <circle cx="0" cy="-2" r="10.5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
            <circle cx="-3.5" cy="-3" r="1.6" fill="#1E293B" />
            <circle cx="3.5" cy="-3" r="1.6" fill="#1E293B" />
            <circle cx="0" cy="0" r="1.6" fill="#FB7185" />
          </g>

          <rect x="236" y="166" width="142" height="24" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
          <text x="307" y="182" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="900">Taller · Bigger</text>

          <text x="210" y="236" textAnchor="middle" fill="#065F46" fontSize="16.5" fontWeight="900">Health &amp; Comparative Adjectives! 🩺🦒</text>
        </svg>
      );

    case 'sd6-ratio-fraction':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF9C3" />
          {/* Left: Ratio 2 : 3 */}
          <rect x="24" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="114" y="88" textAnchor="middle" fontSize="26" fill="#1E293B">🍎 🍎</text>
          <text x="114" y="124" textAnchor="middle" fontSize="26" fill="#1E293B">🍊 🍊 🍊</text>
          <rect x="52" y="146" width="124" height="34" rx="12" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <text x="114" y="168" textAnchor="middle" fill="#713F12" fontSize="15" fontWeight="900">Rasio 2 : 3</text>

          {/* Right: Fraction Multiply */}
          <rect x="216" y="50" width="180" height="148" rx="20" fill="#FAF5FF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="306" y="106" textAnchor="middle" fill="#5B21B6" fontSize="24" fontWeight="900">2/3 × 3/4</text>
          <text x="306" y="144" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="900">= 6/12 = 1/2</text>
          <text x="306" y="178" textAnchor="middle" fill="#6D28D9" fontSize="12.5" fontWeight="800">Kali &amp; Bagi Pecahan</text>

          <text x="210" y="232" textAnchor="middle" fill="#713F12" fontSize="16.5" fontWeight="900">Pecahan &amp; Rahasia Rasio Proporsi! ⚖️🍕</text>
        </svg>
      );

    case 'sd6-cube-chance':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />
          {/* Left: Cuboid Volume */}
          <rect x="24" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <rect x="58" y="88" width="84" height="62" rx="6" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
          <polygon points="58,88 80,70 164,70 142,88" fill="#7DD3FC" stroke="#0369A1" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="142,88 164,70 164,132 142,150" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3" strokeLinejoin="round" />
          <text x="114" y="180" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="900">V = p × l × t</text>

          {/* Right: Dice Probability */}
          <rect x="216" y="50" width="180" height="148" rx="20" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3.5" />
          <rect x="272" y="72" width="68" height="68" rx="14" fill="#FFFFFF" stroke="#E11D48" strokeWidth="4" />
          <circle cx="290" cy="90" r="5" fill="#E11D48" />
          <circle cx="322" cy="90" r="5" fill="#E11D48" />
          <circle cx="306" cy="106" r="5" fill="#E11D48" />
          <circle cx="290" cy="122" r="5" fill="#E11D48" />
          <circle cx="322" cy="122" r="5" fill="#E11D48" />
          <text x="306" y="166" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">Skala Peluang</text>
          <text x="306" y="184" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="800">Mustahil · Mungkin · Pasti</text>

          <text x="210" y="232" textAnchor="middle" fill="#0C4A6E" fontSize="16.5" fontWeight="900">Volume Kubus-Balok &amp; Peluang! 🎲📦</text>
        </svg>
      );

    case 'sd6-skeleton-solar':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />
          {/* Left: Skeleton & Joints */}
          <rect x="24" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="114" y="106" textAnchor="middle" fontSize="38" fill="#1E293B">🦴💪</text>
          <text x="114" y="144" textAnchor="middle" fill="#5B21B6" fontSize="13.5" fontWeight="900">Rangka, Sendi &amp; Otot</text>
          <text x="114" y="170" textAnchor="middle" fill="#6D28D9" fontSize="11.5" fontWeight="800">Sistem Gerak Manusia</text>

          {/* Right: Renewable Energy */}
          <rect x="216" y="50" width="180" height="148" rx="20" fill="#FEF9C3" stroke="#10B981" strokeWidth="3.5" />
          <text x="306" y="106" textAnchor="middle" fontSize="36" fill="#1E293B">☀️🌬️🌍</text>
          <text x="306" y="144" textAnchor="middle" fill="#065F46" fontSize="13.5" fontWeight="900">Energi Terbarukan</text>
          <text x="306" y="170" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800">Panel Surya &amp; Kincir</text>

          <text x="210" y="232" textAnchor="middle" fill="#065F46" fontSize="16.5" fontWeight="900">Sistem Gerak &amp; Energi Terbarukan! 🦴🌍</text>
        </svg>
      );

    case 'sd6-form-eksplanasi':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {/* Left: Form */}
          <rect x="24" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
          <text x="114" y="80" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="900">📋 FORMULIR</text>
          <rect x="42" y="92" width="144" height="16" rx="6" fill="#FFE4E6" />
          <rect x="42" y="116" width="144" height="16" rx="6" fill="#FFE4E6" />
          <rect x="42" y="140" width="108" height="16" rx="6" fill="#FFE4E6" />
          <text x="114" y="180" textAnchor="middle" fill="#BE123C" fontSize="12" fontWeight="800">Nama · Alamat · TTD</text>

          {/* Right: Eksplanasi */}
          <rect x="216" y="50" width="180" height="148" rx="20" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
          <text x="306" y="102" textAnchor="middle" fontSize="34" fill="#1E293B">🌧️⚡🌈</text>
          <text x="306" y="142" textAnchor="middle" fill="#0369A1" fontSize="13.5" fontWeight="900">Teks Eksplanasi</text>
          <text x="306" y="168" textAnchor="middle" fill="#0C4A6E" fontSize="11.5" fontWeight="800">Proses Sebab–Akibat</text>

          <text x="210" y="232" textAnchor="middle" fill="#9F1239" fontSize="16.5" fontWeight="900">Formulir, Surat Resmi &amp; Eksplanasi! 📋🌧️</text>
        </svg>
      );

    case 'sd6-bio-argument':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />
          <rect x="24" y="50" width="180" height="148" rx="20" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="114" y="104" textAnchor="middle" fontSize="36" fill="#1E293B">🏅📖</text>
          <text x="114" y="142" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="900">Teks Biografi</text>
          <text x="114" y="168" textAnchor="middle" fill="#6D28D9" fontSize="11.5" fontWeight="800">Kisah Inspiratif Tokoh</text>

          <rect x="216" y="50" width="180" height="148" rx="20" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="3.5" />
          <text x="306" y="104" textAnchor="middle" fontSize="36" fill="#1E293B">💬⭐</text>
          <text x="306" y="142" textAnchor="middle" fill="#854D0E" fontSize="14" fontWeight="900">Argumentasi &amp; Resensi</text>
          <text x="306" y="168" textAnchor="middle" fill="#713F12" fontSize="11.5" fontWeight="800">Pendapat + Alasan Kuat</text>

          <text x="210" y="232" textAnchor="middle" fill="#5B21B6" fontSize="16.5" fontWeight="900">Biografi, Argumentasi &amp; Resensi Buku! 🏅💬</text>
        </svg>
      );

    case 'sd6-past-holiday':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />

          {/* Left Scene: Sunny Beach Vacation Card */}
          <rect x="22" y="48" width="176" height="154" rx="22" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.5" />
          {/* Sun */}
          <circle cx="58" cy="82" r="16" fill="#FDE047" stroke="#F59E0B" strokeWidth="2.8" />
          {/* Sea & Sand */}
          <path d="M 24 146 Q 68 136 112 146 T 196 144 L 196 176 L 24 176 Z" fill="#38BDF8" />
          <path d="M 24 166 Q 110 154 196 168 L 196 184 C 196 194 188 200 178 200 L 42 200 C 32 200 24 194 24 184 Z" fill="#FDE68A" />
          {/* Swaying Palm Tree */}
          <path d="M 152 174 Q 144 134 156 96" stroke="#92400E" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M 156 96 Q 130 82 118 96 Q 138 98 156 96 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <path d="M 156 96 Q 142 70 162 66 Q 160 84 156 96 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <path d="M 156 96 Q 182 82 188 100 Q 170 98 156 96 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          {/* Beach Umbrella */}
          <line x1="78" y1="176" x2="72" y2="124" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 42 132 A 32 24 0 0 1 102 126 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M 58 130 A 16 20 0 0 1 86 127 Z" fill="#FEF08A" />

          {/* Right Card: Cute Camera + Verb-2 Timeline Pills */}
          <rect x="210" y="48" width="188" height="154" rx="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          {/* Cute Vector Camera */}
          <g transform="translate(264, 86)">
            <rect x="-26" y="-14" width="52" height="34" rx="9" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.6" />
            <rect x="-12" y="-21" width="24" height="8" rx="3" fill="#0284C7" />
            <circle cx="0" cy="3" r="11" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
            <circle cx="0" cy="3" r="6" fill="#0C4A6E" />
            <circle cx="2" cy="1" r="2" fill="#BAE6FD" />
            <circle cx="17" cy="-6" r="3" fill="#FDE047" />
          </g>
          {/* Rewind Badge */}
          <rect x="304" y="68" width="80" height="32" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
          <text x="344" y="89" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="900">VERB-2</text>

          {/* Past Tense Pills */}
          <rect x="224" y="118" width="160" height="24" rx="12" fill="#FEF9C3" stroke="#EAB308" strokeWidth="2" />
          <text x="304" y="134" textAnchor="middle" fill="#854D0E" fontSize="12" fontWeight="900">go → went · eat → ate</text>

          <rect x="224" y="150" width="160" height="24" rx="12" fill="#DCFCE7" stroke="#10B981" strokeWidth="2" />
          <text x="304" y="166" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="900">play → played</text>

          <text x="304" y="192" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="800">Yesterday · Last Holiday</text>

          <text x="210" y="236" textAnchor="middle" fill="#0369A1" fontSize="16.5" fontWeight="900">My Holiday Story! (Past Tense) 🏖️⏪</text>
        </svg>
      );

    case 'sd6-future-dreams':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />

          {/* Left Scene: Starry Space & Launching Rocket */}
          <rect x="22" y="48" width="166" height="154" rx="22" fill="#312E81" stroke="#7C3AED" strokeWidth="3.5" />
          {/* Twinkling Stars & Saturn */}
          <circle cx="46" cy="74" r="3" fill="#FDE047" />
          <circle cx="158" cy="70" r="3.5" fill="#FDE047" />
          <circle cx="52" cy="170" r="2.5" fill="#BAE6FD" />
          <circle cx="164" cy="156" r="2.5" fill="#FBCFE8" />
          <g transform="translate(56, 118)">
            <circle cx="0" cy="0" r="11" fill="#38BDF8" />
            <ellipse cx="0" cy="1" rx="20" ry="5" transform="rotate(-18 0 1)" stroke="#FDE047" strokeWidth="2.5" fill="none" />
          </g>
          {/* Cute Vector Rocket */}
          <g transform="translate(118, 122) rotate(24)">
            {/* Flame */}
            <path d="M -8 24 Q 0 48 8 24 Z" fill="#FB923C" />
            <path d="M -4 24 Q 0 38 4 24 Z" fill="#FDE047" />
            {/* Fins */}
            <polygon points="-14,10 -24,26 -10,22" fill="#FB7185" stroke="#BE123C" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="14,10 24,26 10,22" fill="#FB7185" stroke="#BE123C" strokeWidth="2" strokeLinejoin="round" />
            {/* Body */}
            <path d="M 0 -34 C 14 -20 15 4 12 24 L -12 24 C -15 4 -14 -20 0 -34 Z" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.6" />
            {/* Nose Cone */}
            <path d="M 0 -34 C 7 -27 10 -19 11 -14 L -11 -14 C -10 -19 -7 -27 0 -34 Z" fill="#FB7185" />
            {/* Window */}
            <circle cx="0" cy="-1" r="7" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.4" />
            <circle cx="-2" cy="-3" r="2" fill="#FFFFFF" />
          </g>

          {/* Right Card: Future Tense & Dream Professions */}
          <rect x="200" y="48" width="198" height="154" rx="22" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          {/* WILL + VERB-1 Header Pill */}
          <rect x="220" y="62" width="158" height="28" rx="14" fill="#7C3AED" />
          <text x="299" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">WILL + VERB-1</text>

          {/* 3 Mini Profession Badges (Doctor · Pilot · Scientist) */}
          {/* Doctor */}
          <g transform="translate(238, 122)">
            <circle cx="0" cy="0" r="20" fill="#FFE4E6" stroke="#FB7185" strokeWidth="2.5" />
            <rect x="-4" y="-11" width="8" height="22" rx="2" fill="#E11D48" />
            <rect x="-11" y="-4" width="22" height="8" rx="2" fill="#E11D48" />
          </g>
          {/* Scientist / Grad */}
          <g transform="translate(299, 122)">
            <circle cx="0" cy="0" r="20" fill="#FEF9C3" stroke="#EAB308" strokeWidth="2.5" />
            <polygon points="0,-13 4,-4 13,-3 6,3 8,12 0,7 -8,12 -6,3 -13,-3 -4,-4" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round" />
          </g>
          {/* Tech / Coder */}
          <g transform="translate(360, 122)">
            <circle cx="0" cy="0" r="20" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
            <rect x="-11" y="-8" width="22" height="14" rx="2.5" fill="#0284C7" />
            <rect x="-8" y="-5" width="16" height="8" rx="1" fill="#BAE6FD" />
            <rect x="-14" y="7" width="28" height="3.5" rx="1.5" fill="#0369A1" />
          </g>

          <text x="299" y="164" textAnchor="middle" fill="#2E1065" fontSize="12.5" fontWeight="900">&quot;I will be a doctor / pilot!&quot;</text>
          <text x="299" y="186" textAnchor="middle" fill="#7C3AED" fontSize="11" fontWeight="800">Tomorrow · Next Year · In the Future</text>

          <text x="210" y="236" textAnchor="middle" fill="#5B21B6" fontSize="16.5" fontWeight="900">My Future Dreams! (Will &amp; Professions) 🚀✨</text>
        </svg>
      );

    case 'sma-sosiologi-interaksi':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FAF5FF" />

          {/* Left Card: ASOSIATIF (Two Smiling People + Heart Harmony) */}
          <rect x="22" y="48" width="182" height="154" rx="22" fill="#ECFDF5" stroke="#10B981" strokeWidth="3.5" />
          <g transform="translate(113, 94)">
            {/* Connecting Harmony Arc + Heart */}
            <path d="M -28 8 Q 0 -10 28 8" stroke="#10B981" strokeWidth="3" strokeDasharray="4 3" />
            <path d="M 0 -10 C -8 -16 -11 -22 -7 -26 C -4 -28 0 -25 0 -22 C 0 -25 4 -28 7 -26 C 11 -22 8 -16 0 -10 Z" fill="#FB7185" />
            {/* Left Person */}
            <circle cx="-34" cy="-6" r="13" fill="#FED7AA" stroke="#059669" strokeWidth="2.4" />
            <path d="M -46 -10 C -40 -20 -28 -20 -22 -10 Z" fill="#065F46" />
            <path d="M -50 22 C -48 8 -20 8 -18 22 Z" fill="#10B981" stroke="#047857" strokeWidth="2.2" />
            {/* Right Person */}
            <circle cx="34" cy="-6" r="13" fill="#FDE68A" stroke="#059669" strokeWidth="2.4" />
            <path d="M 22 -10 C 28 -20 40 -20 46 -10 Z" fill="#065F46" />
            <path d="M 18 22 C 20 8 48 8 50 22 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" />
          </g>
          <rect x="52" y="128" width="122" height="24" rx="12" fill="#10B981" />
          <text x="113" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">ASOSIATIF</text>
          <text x="113" y="170" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800">Kerja Sama · Akomodasi</text>
          <text x="113" y="187" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800">Asimilasi · Akulturasi</text>

          {/* Right Card: DISOSIATIF (Opposing Clouds + Lightning Bolt) */}
          <rect x="216" y="48" width="182" height="154" rx="22" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3.5" />
          <g transform="translate(307, 94)">
            {/* Left Opposing Speech Bubble */}
            <rect x="-66" y="-22" width="44" height="32" rx="12" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.5" />
            <line x1="-54" y1="-10" x2="-34" y2="-10" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
            <line x1="-54" y1="-2" x2="-40" y2="-2" stroke="#FDA4AF" strokeWidth="3" strokeLinecap="round" />
            {/* Right Opposing Speech Bubble */}
            <rect x="22" y="-22" width="44" height="32" rx="12" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.5" />
            <line x1="34" y1="-10" x2="54" y2="-10" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
            <line x1="40" y1="-2" x2="54" y2="-2" stroke="#FDA4AF" strokeWidth="3" strokeLinecap="round" />
            {/* Center Lightning Bolt */}
            <polygon points="4,-26 -10,2 0,2 -6,24 12,-4 2,-4" fill="#FACC15" stroke="#B45309" strokeWidth="2.2" strokeLinejoin="round" />
          </g>
          <rect x="246" y="128" width="122" height="24" rx="12" fill="#E11D48" />
          <text x="307" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">DISOSIATIF</text>
          <text x="307" y="170" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="800">Persaingan · Kontravensi</text>
          <text x="307" y="187" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="800">Konflik Sosial</text>

          <text x="210" y="236" textAnchor="middle" fill="#5B21B6" fontSize="16.5" fontWeight="900">Interaksi &amp; Lembaga Sosial (Sosiologi)! 🤝</text>
        </svg>
      );

    case 'sma-sosiologi-konflik':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FEF3C7" />

          {/* Left Card: Golden Scales of Justice (Resolusi Konflik) */}
          <rect x="22" y="48" width="174" height="154" rx="22" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="3.5" />
          <g transform="translate(109, 114)">
            {/* Base & Pillar */}
            <rect x="-26" y="34" width="52" height="8" rx="4" fill="#CA8A04" />
            <line x1="0" y1="-34" x2="0" y2="34" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
            <circle cx="0" cy="-36" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
            {/* Crossbeam */}
            <line x1="-44" y1="-22" x2="44" y2="-22" stroke="#CA8A04" strokeWidth="4.5" strokeLinecap="round" />
            {/* Left Pan */}
            <line x1="-40" y1="-22" x2="-52" y2="8" stroke="#92400E" strokeWidth="2" />
            <line x1="-40" y1="-22" x2="-28" y2="8" stroke="#92400E" strokeWidth="2" />
            <path d="M -56 8 L -24 8 C -26 20 -54 20 -56 8 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.4" />
            {/* Right Pan */}
            <line x1="40" y1="-22" x2="28" y2="8" stroke="#92400E" strokeWidth="2" />
            <line x1="40" y1="-22" x2="52" y2="8" stroke="#92400E" strokeWidth="2" />
            <path d="M 24 8 L 56 8 C 54 20 26 20 24 8 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.4" />
          </g>
          <rect x="42" y="168" width="134" height="23" rx="11.5" fill="#FEF9C3" stroke="#EAB308" strokeWidth="2" />
          <text x="109" y="183.5" textAnchor="middle" fill="#854D0E" fontSize="11.5" fontWeight="900">Resolusi Konflik</text>

          {/* Right Card: Multicultural Harmony Globe & Diverse Friends */}
          <rect x="208" y="48" width="190" height="154" rx="22" fill="#ECFDF5" stroke="#10B981" strokeWidth="3.5" />
          <g transform="translate(303, 106)">
            {/* Globe */}
            <circle cx="0" cy="0" r="30" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.8" />
            <path d="M -18 -14 Q -4 -22 8 -8 Q 2 8 -14 4 Z" fill="#4ADE80" />
            <path d="M 6 6 Q 20 2 22 14 Q 10 22 2 14 Z" fill="#22C55E" />
            {/* 3 Diverse Mini Avatars around Globe */}
            <g transform="translate(-44, 16)">
              <circle cx="0" cy="-6" r="10" fill="#FED7AA" stroke="#7C3AED" strokeWidth="2" />
              <path d="M -12 14 C -10 4 10 4 12 14 Z" fill="#7C3AED" />
            </g>
            <g transform="translate(44, 16)">
              <circle cx="0" cy="-6" r="10" fill="#FDE68A" stroke="#E11D48" strokeWidth="2" />
              <path d="M -12 14 C -10 4 10 4 12 14 Z" fill="#FB7185" />
            </g>
            <g transform="translate(0, -34)">
              <circle cx="0" cy="0" r="9" fill="#FEF08A" stroke="#059669" strokeWidth="2" />
            </g>
          </g>
          <rect x="224" y="168" width="158" height="23" rx="11.5" fill="#D1FAE5" stroke="#10B981" strokeWidth="2" />
          <text x="303" y="183.5" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="900">Mediasi · Toleransi</text>

          <text x="210" y="236" textAnchor="middle" fill="#713F12" fontSize="16.5" fontWeight="900">Konflik Sosial &amp; Harmoni Multikultural! ⚖️</text>
        </svg>
      );

    case 'sma-geografi-sig':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#E0F2FE" />

          {/* Left Card: Satellite Remote Sensing over Earth Horizon */}
          <rect x="22" y="48" width="182" height="154" rx="22" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="3.5" />
          {/* Twinkling Stars */}
          <circle cx="44" cy="70" r="2.2" fill="#FDE047" />
          <circle cx="176" cy="68" r="2.5" fill="#BAE6FD" />
          <circle cx="52" cy="116" r="1.8" fill="#E0E7FF" />
          <circle cx="184" cy="112" r="2" fill="#FDE047" />

          {/* Translucent Scanning Beam Cone */}
          <polygon points="113,98 62,162 164,162" fill="#38BDF8" opacity="0.22" />
          <path d="M 113 98 L 62 162 M 113 98 L 164 162" stroke="#FDE047" strokeWidth="2.2" strokeDasharray="4 4" />
          {/* Radar Wave Arcs */}
          <path d="M 96 122 Q 113 130 130 122" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
          <path d="M 85 138 Q 113 148 141 138" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />

          {/* Curved Earth Horizon inside Left Card */}
          <path d="M 24 176 Q 113 140 202 176 L 202 182 C 202 193 193 200 182 200 L 44 200 C 33 200 24 193 24 182 Z" fill="#0284C7" />
          <path d="M 54 168 Q 84 156 110 166 Q 94 178 68 176 Z" fill="#34D399" />
          <path d="M 126 164 Q 154 156 176 168 Q 158 178 134 174 Z" fill="#4ADE80" />

          {/* Cute 2D Vector Satellite */}
          <g transform="translate(113, 82) rotate(-14)">
            {/* Left Solar Wing */}
            <rect x="-42" y="-10" width="26" height="20" rx="3" fill="#0284C7" stroke="#BAE6FD" strokeWidth="2" />
            <line x1="-29" y1="-10" x2="-29" y2="10" stroke="#BAE6FD" strokeWidth="1.4" />
            <line x1="-42" y1="0" x2="-16" y2="0" stroke="#BAE6FD" strokeWidth="1.4" />
            {/* Right Solar Wing */}
            <rect x="16" y="-10" width="26" height="20" rx="3" fill="#0284C7" stroke="#BAE6FD" strokeWidth="2" />
            <line x1="29" y1="-10" x2="29" y2="10" stroke="#BAE6FD" strokeWidth="1.4" />
            <line x1="16" y1="0" x2="42" y2="0" stroke="#BAE6FD" strokeWidth="1.4" />
            {/* Center Hub */}
            <rect x="-12" y="-12" width="24" height="24" rx="5" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.2" />
            <circle cx="0" cy="0" r="5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.6" />
            {/* Sensor Dish */}
            <path d="M -7 13 Q 0 21 7 13" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>

          <rect x="44" y="172" width="138" height="22" rx="11" fill="#0F172A" opacity="0.85" />
          <text x="113" y="187" textAnchor="middle" fill="#BAE6FD" fontSize="11.5" fontWeight="900">Penginderaan Jauh</text>

          {/* Right Card: Detailed Isometric GIS Overlay Layers */}
          <rect x="216" y="48" width="182" height="154" rx="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />

          {/* Bottom Layer: Urban & Road Grid (Amber) */}
          <g>
            <polygon points="244,148 307,126 370,148 307,170" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.6" strokeLinejoin="round" />
            <line x1="276" y1="137" x2="338" y2="159" stroke="#D97706" strokeWidth="2" opacity="0.7" />
            <line x1="276" y1="159" x2="338" y2="137" stroke="#D97706" strokeWidth="2" opacity="0.7" />
          </g>

          {/* Middle Layer: Hydrology / River (Cyan) */}
          <g>
            <polygon points="244,122 307,100 370,122 307,144" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M 272 122 Q 296 112 308 122 T 342 120" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>

          {/* Top Layer: Vegetation / Forest (Mint) */}
          <g>
            <polygon points="244,96 307,74 370,96 307,118" fill="#86EFAC" stroke="#059669" strokeWidth="2.6" strokeLinejoin="round" />
            {/* Tiny stylized contour & trees */}
            <circle cx="286" cy="94" r="5" fill="#15803D" />
            <circle cx="326" cy="96" r="5" fill="#15803D" />
            <circle cx="307" cy="103" r="4" fill="#059669" />
          </g>

          {/* Coral Map Pin Hovering on Top */}
          <g transform="translate(307, 74)">
            <path d="M 0 12 C -8 2 -11 -4 -11 -9 A 11 11 0 1 1 11 -9 C 11 -4 8 2 0 12 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.2" />
            <circle cx="0" cy="-9" r="4" fill="#FFFFFF" />
          </g>

          <rect x="242" y="172" width="130" height="22" rx="11" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          <text x="307" y="187" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontWeight="900">Layer Overlay SIG</text>

          <text x="210" y="236" textAnchor="middle" fill="#0C4A6E" fontSize="16.5" fontWeight="900">Konsep Geografi, Inderaja &amp; SIG! 🛰️🗺️</text>
        </svg>
      );

    case 'sma-geografi-mitigasi':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#ECFDF5" />

          {/* Left Card: Wallace & Weber Archipelago Map */}
          <rect x="22" y="48" width="182" height="154" rx="22" fill="#FFFFFF" stroke="#10B981" strokeWidth="3.5" />
          {/* Ocean Box inside Card */}
          <rect x="34" y="60" width="158" height="74" rx="14" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="2" />
          {/* 3 Stylized Nusantara Island Zones */}
          {/* Asiatis (Sumatra-Java-Kalimantan) */}
          <path d="M 44 96 L 62 78 L 76 92 L 70 112 L 48 110 Z" fill="#34D399" stroke="#059669" strokeWidth="2" strokeLinejoin="round" />
          {/* Peralihan (Sulawesi) */}
          <path d="M 102 82 L 118 80 L 122 98 L 112 110 L 98 100 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
          {/* Australis (Papua) */}
          <path d="M 146 86 L 178 90 L 182 110 L 152 112 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2" strokeLinejoin="round" />
          {/* Dashed Wallace & Weber Lines */}
          <line x1="88" y1="64" x2="88" y2="130" stroke="#EA580C" strokeWidth="2.8" strokeDasharray="4 4" />
          <line x1="134" y1="64" x2="134" y2="130" stroke="#7C3AED" strokeWidth="2.8" strokeDasharray="4 4" />
          <text x="113" y="156" textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="900">Garis Wallace &amp; Weber</text>
          <rect x="34" y="168" width="158" height="22" rx="11" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.8" />
          <text x="113" y="183" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="900">Asiatis · Peralihan · Australis</text>

          {/* Right Card: Disaster Mitigation (Volcano + Wave + Safety Shield) */}
          <rect x="216" y="48" width="182" height="154" rx="22" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3.5" />
          {/* Cute Vector Volcano (left side of card) */}
          <g transform="translate(264, 114)">
            {/* Smoke Puffs */}
            <circle cx="0" cy="-34" r="7" fill="#CBD5E1" />
            <circle cx="10" cy="-40" r="9" fill="#E2E8F0" />
            {/* Mountain Cone */}
            <polygon points="-30,18 -8,-20 8,-20 30,18" fill="#78350F" stroke="#451A03" strokeWidth="2.5" strokeLinejoin="round" />
            {/* Lava Cap */}
            <path d="M -8 -20 L 8 -20 L 12 -8 L 4 -12 L 0 -5 L -5 -12 L -12 -8 Z" fill="#FB7185" />
            {/* Blue Wave Accent at Base */}
            <path d="M -32 22 Q -20 14 -8 22 T 16 22 T 34 22" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Protective Safety Shield with Checkmark (right side of card) */}
          <g transform="translate(346, 102)">
            <path d="M 0 -30 L 26 -20 L 24 4 C 22 20 10 28 0 32 C -10 28 -22 20 -24 4 L -26 -20 Z" fill="#10B981" stroke="#065F46" strokeWidth="2.8" strokeLinejoin="round" />
            <polyline points="-10,2 -2,10 12,-6" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="307" y="156" textAnchor="middle" fill="#9F1239" fontSize="12.5" fontWeight="900">Mitigasi Bencana</text>
          <rect x="234" y="168" width="146" height="22" rx="11" fill="#FFE4E6" stroke="#FB7185" strokeWidth="1.8" />
          <text x="307" y="183" textAnchor="middle" fill="#BE123C" fontSize="10.5" fontWeight="900">Pra · Saat · Pasca Bencana</text>

          <text x="210" y="236" textAnchor="middle" fill="#065F46" fontSize="16.5" fontWeight="900">Biosfer Nusantara &amp; Mitigasi Bencana! 🌋🛡️</text>
        </svg>
      );

    case 'sma-jepang-hiragana':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#FFF1F2" />
          {/* Hiragana A I U E O */}
          {[
            { x: 24, ch: 'あ', rm: 'a' },
            { x: 100, ch: 'い', rm: 'i' },
            { x: 176, ch: 'う', rm: 'u' },
            { x: 252, ch: 'え', rm: 'e' },
            { x: 328, ch: 'お', rm: 'o' },
          ].map((k) => (
            <g key={k.rm}>
              <rect x={k.x} y="54" width="68" height="92" rx="18" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3.5" />
              <text x={k.x + 34} y="108" textAnchor="middle" fill="#BE123C" fontSize="36" fontWeight="900">{k.ch}</text>
              <text x={k.x + 34} y="134" textAnchor="middle" fill="#7C3AED" fontSize="14" fontWeight="900">{k.rm}</text>
            </g>
          ))}
          <rect x="34" y="166" width="352" height="54" rx="18" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3.5" />
          <text x="210" y="191" textAnchor="middle" fill="#5B21B6" fontSize="15.5" fontWeight="900">はじめまして！わたしは ブブ です。</text>
          <text x="210" y="211" textAnchor="middle" fill="#6D28D9" fontSize="12" fontWeight="800">Hajimemashite! Watashi wa Bubu desu. 🌸</text>
        </svg>
      );

    case 'sma-jepang-masu-te':
      return (
        <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} fill="none">
          <rect width="420" height="260" rx="28" fill="#F3E8FF" />
          <rect x="28" y="48" width="364" height="150" rx="22" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
          <text x="210" y="86" textAnchor="middle" fill="#BE123C" fontSize="19" fontWeight="900">🌸 将来の夢 (Shourai no Yume)</text>
          <text x="210" y="120" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="900">～てください · ～てもいいです</text>
          <text x="210" y="150" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="900">～と思います (To omoimasu)</text>
          <text x="210" y="180" textAnchor="middle" fill="#059669" fontSize="12.5" fontWeight="800">Bentuk ～て · Izin &amp; Larangan · Pendapat</text>
          <text x="210" y="232" textAnchor="middle" fill="#5B21B6" fontSize="16.5" fontWeight="900">Bahasa Jepang SMA: Cita-Cita &amp; ～て! 🇯🇵🌸</text>
        </svg>
      );
  }
};
