'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Tag, ExternalLink, RefreshCw } from 'lucide-react';
import { Activity, City, OnboardingData } from '@/lib/types';
import { getCityColorByName } from '@/lib/cityColors';
import CitySwapPopover from './CitySwapPopover';
import { useApiKey } from '@/lib/apiKeyContext';

interface ActivityCardProps {
  activity: Activity;
  cities: City[];
  onboardingData: OnboardingData;
  onSwap: (activityId: string, newActivity: Activity) => void;
  index: number;
}

export default function ActivityCard({
  activity,
  cities,
  onboardingData,
  onSwap,
  index,
}: ActivityCardProps) {
  const { apiKey } = useApiKey();
  const [showPopover, setShowPopover] = useState(false);
  const [swapLoading, setSwapLoading] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);

  const cityNames = cities.map((c) => c.name);
  const colors = getCityColorByName(activity.city, cityNames);
  const otherCities = cities.filter((c) => c.name !== activity.city);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    activity.mapSearchQuery
  )}`;

  const handleSwap = async (targetCity: City) => {
    setSwapLoading(true);
    try {
      const res = await fetch('/api/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          groupType: onboardingData.groupType,
          vibes: onboardingData.vibes,
          cities: onboardingData.cities,
          date: onboardingData.date,
          timeOfDay: onboardingData.timeOfDay,
          singleActivity: true,
          activityContext: activity.title,
          targetCity: targetCity.name,
          targetFlag: targetCity.countryFlag,
          apiKey,
        }),
      });
      const json = await res.json();
      if (json.activities?.[0]) {
        setIsSwapping(true);
        setTimeout(() => {
          onSwap(activity.id, json.activities[0]);
          setIsSwapping(false);
          setShowPopover(false);
        }, 300);
      }
    } catch {
      // fail silently
    } finally {
      setSwapLoading(false);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {!isSwapping && (
        <motion.div
          key={activity.id}
          layout
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95, y: -12 }}
          transition={{
            delay: index * 0.06,
            duration: 0.4,
            type: 'spring',
            stiffness: 300,
            damping: 28,
          }}
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
          className="glass-card p-5 space-y-4 relative overflow-visible"
        >
          {/* City badge */}
          <div className="absolute top-4 right-4">
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full border flex items-center gap-1 ${colors.cardBadge}`}
            >
              {activity.countryFlag} {activity.city}
            </span>
          </div>

          {/* Header */}
          <div className="flex items-start gap-3 pr-24">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="w-14 h-14 bg-white/60 rounded-2xl flex items-center justify-center text-3xl shrink-0 shadow-sm"
            >
              {activity.emoji}
            </motion.div>
            <div>
              <h3 className="font-display font-bold text-gray-900 text-lg leading-tight">
                {activity.title}
              </h3>
              <span className="inline-block mt-1 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-white/40 rounded-full px-2 py-0.5">
                {activity.category}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-700 text-sm leading-relaxed">{activity.description}</p>

          {/* Weather note */}
          <div className="flex items-start gap-2 bg-white/40 rounded-xl px-3 py-2.5 text-xs text-gray-600">
            <span className="text-base leading-none mt-0.5">🌤️</span>
            <span className="leading-relaxed">{activity.weatherNote}</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {activity.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 text-xs font-medium text-gray-600
                           bg-white/50 rounded-full px-2.5 py-1 border border-white/60"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activity.duration}
              </span>
              <span className="font-bold text-gray-700">{activity.priceRange}</span>
            </div>
            <motion.a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-1.5 px-3 py-2 bg-indigo-500 text-white
                         text-xs font-semibold rounded-xl hover:bg-indigo-600 transition-colors min-h-[36px]"
            >
              <MapPin className="w-3.5 h-3.5" />
              Open in Maps
              <ExternalLink className="w-3 h-3" />
            </motion.a>
          </div>

          {/* City swap */}
          {otherCities.length > 0 && (
            <div className="relative">
              <div className="border-t border-white/30 pt-3">
                <motion.button
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowPopover((v) => !v)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-indigo-500
                             hover:text-indigo-700 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Try in {otherCities.length === 1 ? otherCities[0].name : 'another city'} →
                </motion.button>
              </div>

              {showPopover && (
                <CitySwapPopover
                  currentCity={activity.city}
                  otherCities={otherCities}
                  allCities={cities}
                  activityTitle={activity.title}
                  loading={swapLoading}
                  onSwap={handleSwap}
                  onClose={() => setShowPopover(false)}
                />
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
