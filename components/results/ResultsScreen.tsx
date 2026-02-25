'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ChevronLeft, Shuffle, Share2, LayoutGrid, List, Check } from 'lucide-react';
import { Activity, City, OnboardingData } from '@/lib/types';
import { getCityColor } from '@/lib/cityColors';
import MiloChat from '@/components/MiloChat';
import Milo from '@/components/Milo';
import CityFilterBar from './CityFilterBar';
import ActivityCard from './ActivityCard';
import SkeletonCard from './SkeletonCard';

type ViewMode = 'mixed' | 'grouped';
type MiloExpression = 'happy' | 'thinking' | 'excited' | 'wave';

interface ResultsScreenProps {
  activities: Activity[];
  loading: boolean;
  onboardingData: OnboardingData;
  onSurpriseMe: () => void;
  onBack: () => void;
  onActivitiesUpdate: (activities: Activity[]) => void;
}

function getMiloMessage(
  cities: City[],
  loading: boolean
): { message: string; expression: MiloExpression } {
  if (loading) {
    return {
      message: 'Hunting down the best spots just for you… ✨',
      expression: 'thinking',
    };
  }

  const citiesWithWeather = cities.filter((c) => c.weather);
  if (citiesWithWeather.length >= 2) {
    const rainy = citiesWithWeather.filter((c) => (c.weather?.weatherCode ?? 0) >= 50);
    const sunny = citiesWithWeather.filter((c) => (c.weather?.weatherCode ?? 99) <= 2);
    if (rainy.length > 0 && sunny.length > 0) {
      return {
        message: `Heads up — rainy in ${rainy[0].name} but sunny in ${sunny[0].name} ${rainy[0].weather!.emoji}➡️${sunny[0].weather!.emoji}`,
        expression: 'thinking',
      };
    }
  }

  if (cities.length >= 2) {
    const names = cities.map((c) => c.name);
    return {
      message: `${names.join(' AND ')}? Bold choices 🚀 Here's your lineup!`,
      expression: 'excited',
    };
  }

  return {
    message: `Here's what ${cities[0]?.name ?? 'your city'} has in store for you! 🎉`,
    expression: 'happy',
  };
}

export default function ResultsScreen({
  activities,
  loading,
  onboardingData,
  onSurpriseMe,
  onBack,
  onActivitiesUpdate,
}: ResultsScreenProps) {
  const [cityFilter, setCityFilter] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('mixed');
  const [shuffling, setShuffling] = useState(false);
  const [copied, setCopied] = useState(false);

  const { cities } = onboardingData;
  const milo = getMiloMessage(cities, loading);

  const filteredActivities =
    cityFilter === null ? activities : activities.filter((a) => a.city === cityFilter);

  const handleSwap = useCallback(
    (activityId: string, newActivity: Activity) => {
      onActivitiesUpdate(activities.map((a) => (a.id === activityId ? newActivity : a)));
    },
    [activities, onActivitiesUpdate]
  );

  const handleSurpriseMe = async () => {
    setShuffling(true);
    await onSurpriseMe();
    setTimeout(() => setShuffling(false), 800);
  };

  const handleShare = () => {
    const lines = activities.map(
      (a) => `${a.emoji} ${a.title} — ${a.city} (${a.duration} · ${a.priceRange})`
    );
    const text = `My Wandr itinerary 🌍\n\n${lines.join('\n')}\n\nPowered by Wandr`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Group activities by city
  const grouped = cities.map((city) => ({
    city,
    activities: filteredActivities.filter((a) => a.city === city.name),
  }));

  const skeletonCount = cities.length > 0 ? Math.max(4, cities.length * 2) : 6;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-white/10 backdrop-blur-xl border-b border-white/20">
        {/* Nav */}
        <div className="flex items-center gap-3 px-4 pt-4 pb-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="p-2 bg-white/50 rounded-xl min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </motion.button>

          <div className="flex-1">
            <h2 className="font-display font-bold text-gray-900 text-lg">Your Activities</h2>
            <p className="text-xs text-gray-500">
              {loading
                ? 'Finding the best spots…'
                : `${activities.length} picks across ${cities.length} ${cities.length === 1 ? 'city' : 'cities'}`}
            </p>
          </div>

          {/* View toggle */}
          <div className="flex bg-white/50 rounded-xl p-1 gap-1">
            <button
              onClick={() => setViewMode('mixed')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'mixed' ? 'bg-white shadow-sm' : 'opacity-50 hover:opacity-70'
              }`}
            >
              <LayoutGrid className="w-4 h-4 text-gray-700" />
            </button>
            <button
              onClick={() => setViewMode('grouped')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grouped' ? 'bg-white shadow-sm' : 'opacity-50 hover:opacity-70'
              }`}
            >
              <List className="w-4 h-4 text-gray-700" />
            </button>
          </div>
        </div>

        {/* City filter bar */}
        {cities.length > 1 && (
          <CityFilterBar cities={cities} selected={cityFilter} onSelect={setCityFilter} />
        )}
      </div>

      {/* Milo message */}
      <div className="px-4 pt-4">
        <MiloChat key={milo.message} message={milo.message} expression={milo.expression} />
      </div>

      {/* Action buttons */}
      {!loading && activities.length > 0 && (
        <div className="flex gap-3 px-4 pt-3">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSurpriseMe}
            disabled={shuffling}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/50
                       rounded-xl text-sm font-semibold text-gray-700 border border-white/60
                       hover:bg-white/70 transition-all min-h-[44px]"
          >
            <motion.span
              animate={shuffling ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              <Shuffle className="w-4 h-4" />
            </motion.span>
            Surprise me 🎲
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/50
                       rounded-xl text-sm font-semibold text-gray-700 border border-white/60
                       hover:bg-white/70 transition-all min-h-[44px]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-green-600">Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                Share
              </>
            )}
          </motion.button>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 px-4 pb-8 pt-4 space-y-4">
        {loading ? (
          // Skeleton cards
          <>
            {Array.from({ length: skeletonCount }).map((_, i) => (
              <SkeletonCard key={i} index={i} />
            ))}
          </>
        ) : activities.length === 0 ? (
          // Error state
          <div className="text-center py-16 space-y-4">
            <div className="flex justify-center">
              <Milo expression="thinking" size={80} />
            </div>
            <p className="text-gray-600 font-medium">
              Hmm, couldn&apos;t load activities. Try again?
            </p>
            <button onClick={onBack} className="btn-primary">
              Go back
            </button>
          </div>
        ) : viewMode === 'mixed' ? (
          // Mixed view
          <LayoutGroup>
            <AnimatePresence>
              {filteredActivities.map((activity, i) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  cities={cities}
                  onboardingData={onboardingData}
                  onSwap={handleSwap}
                  index={i}
                />
              ))}
            </AnimatePresence>
          </LayoutGroup>
        ) : (
          // Grouped view
          <div className="space-y-8">
            {grouped.map(({ city, activities: cityActivities }, cityIdx) => {
              if (cityActivities.length === 0) return null;
              const colors = getCityColor(cityIdx);
              return (
                <div key={city.name}>
                  {/* Section header */}
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: cityIdx * 0.1 }}
                    className={`flex items-center gap-2 mb-3 pb-2 border-b-2 ${colors.sectionHeader}`}
                  >
                    <span className="text-2xl leading-none">{city.countryFlag}</span>
                    <h3 className={`font-display font-bold text-xl ${colors.sectionHeader}`}>
                      {city.name}
                    </h3>
                    {city.weather && (
                      <span className="text-sm font-medium opacity-70 ml-1">
                        {city.weather.emoji} {city.weather.temperature}°
                      </span>
                    )}
                    <span className="ml-auto text-xs font-semibold opacity-60">
                      {cityActivities.length} picks
                    </span>
                  </motion.div>

                  <div className="space-y-4">
                    <LayoutGroup>
                      <AnimatePresence>
                        {cityActivities.map((activity, i) => (
                          <ActivityCard
                            key={activity.id}
                            activity={activity}
                            cities={cities}
                            onboardingData={onboardingData}
                            onSwap={handleSwap}
                            index={i}
                          />
                        ))}
                      </AnimatePresence>
                    </LayoutGroup>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
