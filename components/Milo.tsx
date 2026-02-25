'use client';

import { motion } from 'framer-motion';

type MiloExpression = 'happy' | 'thinking' | 'excited' | 'wave';

interface MiloProps {
  expression?: MiloExpression;
  size?: number;
}

export default function Milo({ expression = 'happy', size = 64 }: MiloProps) {
  const isWaving = expression === 'wave';
  const isExcited = expression === 'excited';

  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
      style={{ width: size, height: size, flexShrink: 0 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 72 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Shadow */}
        <ellipse cx="36" cy="76" rx="18" ry="4" fill="#6366F1" opacity="0.15" />

        {/* Body */}
        <rect x="18" y="46" width="36" height="24" rx="10" fill="#4F46E5" />

        {/* Belly screen */}
        <rect x="24" y="50" width="24" height="14" rx="5" fill="#818CF8" opacity="0.5" />
        <motion.rect
          x="27"
          y="53"
          width="6"
          height="6"
          rx="1"
          fill="#C7D2FE"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
        <rect x="36" y="53" width="8" height="2" rx="1" fill="#C7D2FE" opacity="0.7" />
        <rect x="36" y="57" width="5" height="2" rx="1" fill="#C7D2FE" opacity="0.5" />

        {/* Head */}
        <rect x="12" y="8" width="48" height="44" rx="20" fill="#6366F1" />

        {/* Ear bumps */}
        <circle cx="12" cy="28" r="5" fill="#4F46E5" />
        <circle cx="60" cy="28" r="5" fill="#4F46E5" />

        {/* Eye whites */}
        <circle cx="27" cy="26" r="8" fill="white" />
        <circle cx="45" cy="26" r="8" fill="white" />

        {/* Pupils */}
        <motion.circle
          cx="27"
          cy="26"
          r="5"
          fill="#1E1B4B"
          animate={expression === 'thinking' ? { cx: 28, cy: 27 } : { cx: 27, cy: 26 }}
          transition={{ duration: 0.3 }}
        />
        <motion.circle
          cx="45"
          cy="26"
          r="5"
          fill="#1E1B4B"
          animate={expression === 'thinking' ? { cx: 46, cy: 27 } : { cx: 45, cy: 26 }}
          transition={{ duration: 0.3 }}
        />

        {/* Eye shine */}
        <circle cx="30" cy="23" r="2" fill="white" />
        <circle cx="48" cy="23" r="2" fill="white" />

        {/* Blush cheeks (excited/happy) */}
        {(isExcited || expression === 'happy') && (
          <>
            <circle cx="18" cy="34" r="5" fill="#F9A8D4" opacity="0.5" />
            <circle cx="54" cy="34" r="5" fill="#F9A8D4" opacity="0.5" />
          </>
        )}

        {/* Mouth */}
        {isExcited ? (
          <path
            d="M22 37 Q36 48 50 37"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        ) : expression === 'thinking' ? (
          <path
            d="M26 38 Q36 40 46 38"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d="M24 37 Q36 46 48 37"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Antenna */}
        <line x1="36" y1="8" x2="36" y2="2" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" />
        <motion.circle
          cx="36"
          cy="1"
          r="3"
          fill="#FCD34D"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />

        {/* Arms */}
        {isWaving ? (
          <>
            <motion.g
              style={{ transformOrigin: '18px 52px' }}
              animate={{ rotate: [-10, -35, -10] }}
              transition={{ repeat: Infinity, duration: 0.7, ease: 'easeInOut' }}
            >
              <path d="M18 52 L4 40" stroke="#4F46E5" strokeWidth="8" strokeLinecap="round" />
              <circle cx="4" cy="40" r="5" fill="#4F46E5" />
            </motion.g>
            <path d="M54 52 L68 60" stroke="#4F46E5" strokeWidth="8" strokeLinecap="round" />
            <circle cx="68" cy="60" r="5" fill="#4F46E5" />
          </>
        ) : (
          <>
            <path d="M18 52 L8 62" stroke="#4F46E5" strokeWidth="8" strokeLinecap="round" />
            <circle cx="8" cy="62" r="5" fill="#4F46E5" />
            <path d="M54 52 L64 62" stroke="#4F46E5" strokeWidth="8" strokeLinecap="round" />
            <circle cx="64" cy="62" r="5" fill="#4F46E5" />
          </>
        )}

        {/* Legs */}
        <rect x="22" y="68" width="10" height="8" rx="5" fill="#4F46E5" />
        <rect x="40" y="68" width="10" height="8" rx="5" fill="#4F46E5" />
      </svg>
    </motion.div>
  );
}
