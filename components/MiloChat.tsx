'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Milo from './Milo';

type MiloExpression = 'happy' | 'thinking' | 'excited' | 'wave';

interface MiloChatProps {
  message: string;
  expression?: MiloExpression;
  className?: string;
}

export default function MiloChat({
  message,
  expression = 'happy',
  className = '',
}: MiloChatProps) {
  const [phase, setPhase] = useState<'typing' | 'message'>('typing');

  useEffect(() => {
    setPhase('typing');
    const timer = setTimeout(() => setPhase('message'), 1100);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className={`flex items-end gap-3 ${className}`}>
      <div className="shrink-0">
        <Milo expression={phase === 'typing' ? 'thinking' : expression} size={56} />
      </div>
      <div className="relative max-w-xs">
        <AnimatePresence mode="wait">
          {phase === 'typing' ? (
            <motion.div
              key="typing"
              initial={{ opacity: 0, scale: 0.8, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 8 }}
              transition={{ duration: 0.2 }}
              className="bg-white/90 backdrop-blur rounded-2xl rounded-bl-none px-4 py-3 shadow-lg"
            >
              <div className="flex gap-1 items-center h-5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 bg-indigo-400 rounded-full"
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.55,
                      delay: i * 0.15,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ opacity: 0, scale: 0.8, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25, type: 'spring', stiffness: 300, damping: 24 }}
              className="bg-white/90 backdrop-blur rounded-2xl rounded-bl-none px-4 py-3 shadow-lg"
            >
              <p className="text-gray-800 text-sm font-medium leading-relaxed">{message}</p>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Chat bubble tail */}
        <div className="absolute -left-2 bottom-3 w-3 h-3 bg-white/90 clip-tail" />
      </div>
    </div>
  );
}
