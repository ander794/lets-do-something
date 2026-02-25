'use client';

import { motion } from 'framer-motion';
import { GroupType } from '@/lib/types';

interface GroupTypeStepProps {
  selected: GroupType | null;
  onSelect: (type: GroupType) => void;
}

const GROUP_TYPES: { type: GroupType; emoji: string; label: string; desc: string }[] = [
  { type: 'family', emoji: '👨‍👩‍👧', label: 'Family', desc: 'Fun for all ages, kid-friendly picks' },
  { type: 'couple', emoji: '💑', label: 'Couple', desc: 'Romantic spots & cozy escapes' },
  { type: 'solo', emoji: '🧍', label: 'Solo', desc: 'Your pace, your adventure' },
];

export default function GroupTypeStep({ selected, onSelect }: GroupTypeStepProps) {
  return (
    <div className="space-y-3">
      {GROUP_TYPES.map((item, i) => (
        <motion.button
          key={item.type}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1, duration: 0.35 }}
          whileHover={{ scale: 1.02, x: 4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(item.type)}
          className={`w-full p-5 rounded-2xl border-2 transition-all duration-200 flex items-center gap-4 text-left ${
            selected === item.type
              ? 'border-indigo-500 bg-indigo-50/90 shadow-lg shadow-indigo-100'
              : 'border-white/50 bg-white/50 hover:bg-white/70 hover:border-white/80'
          }`}
        >
          <span className="text-5xl leading-none">{item.emoji}</span>
          <div className="flex-1">
            <div className="font-display font-bold text-gray-900 text-xl">{item.label}</div>
            <div className="text-gray-500 text-sm mt-0.5">{item.desc}</div>
          </div>
          <motion.div
            initial={false}
            animate={
              selected === item.type
                ? { scale: 1, opacity: 1 }
                : { scale: 0.5, opacity: 0 }
            }
            transition={{ duration: 0.2 }}
            className="w-7 h-7 bg-indigo-500 rounded-full flex items-center justify-center shrink-0"
          >
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path
                d="M1 5L5 9L13 1"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.button>
      ))}
    </div>
  );
}
