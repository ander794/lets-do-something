'use client';

import { motion } from 'framer-motion';

interface ProgressDotsProps {
  total: number;
  current: number;
}

export default function ProgressDots({ total, current }: ProgressDotsProps) {
  return (
    <div className="flex gap-2 justify-center items-center">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            width: i === current ? 28 : 8,
            backgroundColor:
              i === current ? '#6366F1' : i < current ? '#A5B4FC' : 'rgba(255,255,255,0.5)',
          }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="h-2 rounded-full"
        />
      ))}
    </div>
  );
}
