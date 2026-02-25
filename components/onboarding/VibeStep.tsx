'use client';

import { motion } from 'framer-motion';

interface VibeStepProps {
  selected: string[];
  onToggle: (vibe: string) => void;
}

const VIBES = [
  { label: 'Adventure', emoji: '🧗' },
  { label: 'Relaxed', emoji: '🧘' },
  { label: 'Cultural', emoji: '🏛️' },
  { label: 'Foodie', emoji: '🍽️' },
  { label: 'Outdoors', emoji: '🌲' },
  { label: 'Nightlife', emoji: '🎉' },
  { label: 'Budget-friendly', emoji: '💰' },
  { label: 'Hidden gems', emoji: '💎' },
  { label: 'Rainy day', emoji: '☔' },
  { label: 'Romantic', emoji: '💕' },
  { label: 'Educational', emoji: '📚' },
  { label: 'Active', emoji: '🏃' },
];

export default function VibeStep({ selected, onToggle }: VibeStepProps) {
  return (
    <div>
      {selected.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-sm text-indigo-600 font-medium mb-4"
        >
          {selected.length} selected · pick 2–3 for best results
        </motion.p>
      )}
      <div className="flex flex-wrap gap-2.5 justify-center">
        {VIBES.map((vibe, i) => {
          const isSelected = selected.includes(vibe.label);
          return (
            <motion.button
              key={vibe.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => onToggle(vibe.label)}
              className={`px-4 py-2.5 rounded-full border-2 font-medium text-sm transition-all duration-200
                flex items-center gap-1.5 min-h-[44px] ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-500 text-white shadow-md shadow-indigo-200'
                    : 'border-white/60 bg-white/50 text-gray-700 hover:bg-white/80 hover:border-white/80'
                }`}
            >
              <span className="text-base">{vibe.emoji}</span>
              <span>{vibe.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
