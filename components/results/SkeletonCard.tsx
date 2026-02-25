'use client';

import { motion } from 'framer-motion';

export default function SkeletonCard({ index = 0 }: { index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="glass-card p-5 space-y-4"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/40 animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 w-32 bg-white/40 rounded-lg animate-pulse" />
            <div className="h-3 w-20 bg-white/30 rounded-lg animate-pulse" />
          </div>
        </div>
        <div className="h-6 w-20 bg-white/30 rounded-full animate-pulse" />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <div className="h-3 w-full bg-white/30 rounded-lg animate-pulse" />
        <div className="h-3 w-5/6 bg-white/30 rounded-lg animate-pulse" />
        <div className="h-3 w-4/6 bg-white/30 rounded-lg animate-pulse" />
      </div>

      {/* Tags */}
      <div className="flex gap-2">
        <div className="h-6 w-16 bg-white/30 rounded-full animate-pulse" />
        <div className="h-6 w-20 bg-white/30 rounded-full animate-pulse" />
        <div className="h-6 w-14 bg-white/30 rounded-full animate-pulse" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex gap-3">
          <div className="h-4 w-16 bg-white/30 rounded-lg animate-pulse" />
          <div className="h-4 w-8 bg-white/30 rounded-lg animate-pulse" />
        </div>
        <div className="h-9 w-32 bg-white/30 rounded-xl animate-pulse" />
      </div>
    </motion.div>
  );
}
