'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const EMOJIS = ['🏙️', '🎭', '🍜', '🎨', '🌿', '🗼', '🏯', '🎸', '🌊', '🏔️', '🎪', '🌺'];

interface Particle {
  id: number;
  emoji: string;
  x: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
}

export default function EmojiParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        emoji: EMOJIS[i % EMOJIS.length],
        x: (i / 14) * 100 + (Math.random() * 8 - 4),
        delay: Math.random() * 5,
        duration: 10 + Math.random() * 8,
        size: 20 + Math.random() * 20,
        drift: (Math.random() - 0.5) * 120,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            bottom: -60,
            fontSize: p.size,
            lineHeight: 1,
          }}
          animate={{
            y: [-60, -900],
            x: [0, p.drift],
            rotate: [0, p.drift * 2],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
            times: [0, 0.15, 0.85, 1],
          }}
        >
          {p.emoji}
        </motion.div>
      ))}
    </div>
  );
}
