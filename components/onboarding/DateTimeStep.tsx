'use client';

import { motion } from 'framer-motion';
import { TimeOfDay } from '@/lib/types';

interface DateTimeStepProps {
  date: string;
  timeOfDay: TimeOfDay | null;
  onDateChange: (date: string) => void;
  onTimeChange: (time: TimeOfDay) => void;
}

const TIMES: { id: TimeOfDay; label: string; emoji: string; desc: string; gradient: string }[] = [
  {
    id: 'morning',
    label: 'Morning',
    emoji: '🌅',
    desc: '6am – noon',
    gradient: 'from-amber-100 to-orange-100',
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    emoji: '☀️',
    desc: 'Noon – 5pm',
    gradient: 'from-sky-100 to-blue-100',
  },
  {
    id: 'evening',
    label: 'Evening',
    emoji: '🌇',
    desc: '5pm – 9pm',
    gradient: 'from-orange-100 to-red-100',
  },
  {
    id: 'night',
    label: 'Night',
    emoji: '🌙',
    desc: '9pm – late',
    gradient: 'from-indigo-200 to-violet-200',
  },
];

export default function DateTimeStep({
  date,
  timeOfDay,
  onDateChange,
  onTimeChange,
}: DateTimeStepProps) {
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="space-y-5">
      {/* Date picker */}
      <div>
        <label className="block text-sm font-semibold text-gray-600 mb-2">Trip date</label>
        <input
          type="date"
          value={date || today}
          min={today}
          onChange={(e) => onDateChange(e.target.value)}
          className="w-full px-4 py-3.5 rounded-2xl border-2 border-white/70 bg-white/70
                     text-gray-900 outline-none focus:border-indigo-400 focus:bg-white/90
                     transition-all font-medium text-base min-h-[52px]"
        />
      </div>

      {/* Time of day */}
      <div>
        <label className="block text-sm font-semibold text-gray-600 mb-2">
          Time of day
        </label>
        <div className="grid grid-cols-2 gap-3">
          {TIMES.map((time, i) => (
            <motion.button
              key={time.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onTimeChange(time.id)}
              className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition-all
                min-h-[100px] ${
                  timeOfDay === time.id
                    ? 'border-indigo-500 bg-gradient-to-br ' +
                      time.gradient +
                      ' shadow-lg shadow-indigo-100'
                    : 'border-white/50 bg-white/50 hover:bg-white/70'
                }`}
            >
              <span className="text-3xl leading-none">{time.emoji}</span>
              <span className="font-display font-bold text-gray-900 text-base">{time.label}</span>
              <span className="text-xs text-gray-500">{time.desc}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
