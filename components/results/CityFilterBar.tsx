'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { City } from '@/lib/types';
import { getCityColor } from '@/lib/cityColors';

interface CityFilterBarProps {
  cities: City[];
  selected: string | null; // null = All
  onSelect: (city: string | null) => void;
}

export default function CityFilterBar({ cities, selected, onSelect }: CityFilterBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="flex gap-2 overflow-x-auto no-scrollbar py-2 px-4"
    >
      {/* All cities chip */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => onSelect(null)}
        className={`shrink-0 px-4 py-2 rounded-full border-2 font-semibold text-sm transition-all min-h-[40px] ${
          selected === null
            ? 'bg-gray-800 text-white border-gray-800'
            : 'bg-white/50 text-gray-700 border-white/50 hover:bg-white/80'
        }`}
      >
        🌍 All cities
      </motion.button>

      {/* Per-city chips */}
      {cities.map((city, i) => {
        const colors = getCityColor(i);
        const isActive = selected === city.name;
        return (
          <motion.button
            key={city.name}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onSelect(isActive ? null : city.name)}
            className={`shrink-0 px-4 py-2 rounded-full border-2 font-semibold text-sm
              transition-all min-h-[40px] flex items-center gap-1.5 ${
                isActive ? colors.chipActive : colors.chipInactive
              }`}
          >
            <span className="text-base leading-none">{city.countryFlag}</span>
            <span>{city.name}</span>
            {city.weather && (
              <span className={`text-xs font-normal ${isActive ? 'opacity-80' : 'opacity-60'}`}>
                {city.weather.emoji} {city.weather.temperature}°
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
