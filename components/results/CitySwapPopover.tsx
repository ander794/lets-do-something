'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2 } from 'lucide-react';
import { City } from '@/lib/types';
import { getCityColor } from '@/lib/cityColors';

interface CitySwapPopoverProps {
  currentCity: string;
  otherCities: City[];
  allCities: City[];
  activityTitle: string;
  loading: boolean;
  onSwap: (city: City) => void;
  onClose: () => void;
}

export default function CitySwapPopover({
  currentCity,
  otherCities,
  allCities,
  activityTitle,
  loading,
  onSwap,
  onClose,
}: CitySwapPopoverProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.9, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 8 }}
        transition={{ duration: 0.2, type: 'spring', stiffness: 400, damping: 30 }}
        className="absolute bottom-full left-0 right-0 mb-2 z-30 bg-white/95 backdrop-blur-lg
                   rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Try in another city →
          </p>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-6 gap-2 text-indigo-500">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm font-medium">Reimagining for you…</span>
          </div>
        ) : (
          <div className="p-2">
            <p className="text-xs text-gray-400 px-2 pb-2 leading-relaxed">
              Reimagine &ldquo;{activityTitle}&rdquo; in:
            </p>
            {otherCities.map((city) => {
              const idx = allCities.findIndex((c) => c.name === city.name);
              const colors = getCityColor(idx >= 0 ? idx : 0);
              return (
                <motion.button
                  key={city.name}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSwap(city)}
                  className="w-full px-3 py-2.5 rounded-xl flex items-center gap-2.5
                             hover:bg-gray-50 transition-colors text-left"
                >
                  <span className="text-xl leading-none">{city.countryFlag}</span>
                  <span className="font-semibold text-gray-800 text-sm">{city.name}</span>
                  {city.weather && (
                    <span className="ml-auto text-xs text-gray-400">
                      {city.weather.emoji} {city.weather.temperature}°
                    </span>
                  )}
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors.cardBadge}`}>
                    →
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
