'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Search, X, Loader2 } from 'lucide-react';
import { City } from '@/lib/types';
import { searchCities, reverseGeocode } from '@/lib/nominatim';
import { fetchWeather } from '@/lib/weather';

const POPULAR_CITIES: Omit<City, 'weather'>[] = [
  { name: 'Paris', country: 'France', countryFlag: '🇫🇷', lat: 48.8566, lon: 2.3522 },
  { name: 'New York', country: 'United States', countryFlag: '🇺🇸', lat: 40.7128, lon: -74.006 },
  { name: 'Tokyo', country: 'Japan', countryFlag: '🇯🇵', lat: 35.6762, lon: 139.6503 },
  { name: 'London', country: 'United Kingdom', countryFlag: '🇬🇧', lat: 51.5074, lon: -0.1278 },
  { name: 'Barcelona', country: 'Spain', countryFlag: '🇪🇸', lat: 41.3851, lon: 2.1734 },
  { name: 'Rome', country: 'Italy', countryFlag: '🇮🇹', lat: 41.9028, lon: 12.4964 },
];

interface CityStepProps {
  cities: City[];
  onCitiesChange: (cities: City[]) => void;
  onMiloMessage: (msg: string, expression?: 'happy' | 'excited' | 'thinking') => void;
}

export default function CityStep({ cities, onCitiesChange, onMiloMessage }: CityStepProps) {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<City[]>([]);
  const [detecting, setDetecting] = useState(false);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();
  const citiesRef = useRef(cities);
  citiesRef.current = cities;

  const fetchWeatherForCity = useCallback(
    async (city: City) => {
      try {
        const weather = await fetchWeather(city.lat, city.lon);
        onCitiesChange(
          citiesRef.current.map((c) => (c.name === city.name ? { ...c, weather } : c))
        );
      } catch {
        // Weather fetch failed silently — not critical
      }
    },
    [onCitiesChange]
  );

  const addCity = useCallback(
    async (city: Omit<City, 'weather'>) => {
      if (citiesRef.current.length >= 5) {
        onMiloMessage("That's a packed trip! Let's find you the best of each 🎒", 'excited');
        return;
      }
      if (citiesRef.current.some((c) => c.name === city.name)) return;

      const newCity: City = { ...city };
      const updated = [...citiesRef.current, newCity];
      onCitiesChange(updated);
      setQuery('');
      setSearchResults([]);
      setShowDropdown(false);

      // Fetch weather in background
      fetchWeatherForCity(newCity);

      if (updated.length === 5) {
        onMiloMessage("That's a packed trip! Let's find you the best of each 🎒", 'excited');
      }
    },
    [onCitiesChange, onMiloMessage, fetchWeatherForCity]
  );

  const removeCity = (cityName: string) => {
    onCitiesChange(cities.filter((c) => c.name !== cityName));
  };

  const detectLocation = async () => {
    if (!navigator.geolocation) {
      onMiloMessage("Your browser doesn't support location detection 😔", 'thinking');
      return;
    }
    setDetecting(true);
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          timeout: 10000,
          maximumAge: 60000,
        });
      });
      const { latitude, longitude } = position.coords;
      const city = await reverseGeocode(latitude, longitude);
      await addCity(city);
      onMiloMessage(
        `Found you in ${city.name}! Want to explore more cities too? 🗺️`,
        'excited'
      );
    } catch {
      onMiloMessage("Couldn't detect your location — try searching instead! 🔍", 'thinking');
    } finally {
      setDetecting(false);
    }
  };

  useEffect(() => {
    if (query.length < 2) {
      setSearchResults([]);
      setShowDropdown(false);
      setSearching(false);
      return;
    }

    setSearching(true);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      const found = await searchCities(query);
      setSearchResults(found.filter((r) => !cities.some((c) => c.name === r.name)));
      setShowDropdown(true);
      setSearching(false);
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query, cities]);

  const availableQuickPicks = POPULAR_CITIES.filter(
    (c) => !cities.some((added) => added.name === c.name)
  );

  return (
    <div className="space-y-4">
      {/* Detect location */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={detectLocation}
        disabled={detecting || cities.length >= 5}
        className={`w-full p-4 rounded-2xl border-2 border-dashed flex items-center justify-center gap-3
          font-semibold transition-all min-h-[56px] ${
            detecting || cities.length >= 5
              ? 'border-gray-300 text-gray-400 bg-gray-50/50 cursor-not-allowed'
              : 'border-indigo-300 bg-indigo-50/60 text-indigo-700 hover:bg-indigo-100/60'
          }`}
      >
        {detecting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Detecting your location…
          </>
        ) : (
          <>
            <motion.div
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            >
              <MapPin className="w-5 h-5" />
            </motion.div>
            Use my current location
          </>
        )}
      </motion.button>

      {/* Search */}
      <div className="relative">
        <div
          className={`flex items-center gap-2 bg-white/70 rounded-2xl border-2 px-4 py-3 transition-all ${
            showDropdown ? 'border-indigo-300 rounded-b-none' : 'border-white/70'
          }`}
        >
          {searching ? (
            <Loader2 className="w-5 h-5 text-indigo-400 animate-spin shrink-0" />
          ) : (
            <Search className="w-5 h-5 text-gray-400 shrink-0" />
          )}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any city in the world…"
            disabled={cities.length >= 5}
            className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400 disabled:opacity-50"
          />
          {query && (
            <button onClick={() => { setQuery(''); setShowDropdown(false); }}>
              <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        <AnimatePresence>
          {showDropdown && searchResults.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute z-20 left-0 right-0 bg-white/95 backdrop-blur rounded-b-2xl
                         shadow-xl border-2 border-t-0 border-indigo-300 overflow-hidden"
            >
              {searchResults.map((city, i) => (
                <motion.button
                  key={city.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => addCity(city)}
                  className="w-full px-4 py-3 flex items-center gap-3 hover:bg-indigo-50 transition-colors text-left border-b border-gray-100 last:border-0"
                >
                  <span className="text-2xl leading-none">{city.countryFlag}</span>
                  <div>
                    <div className="font-semibold text-gray-900">{city.name}</div>
                    <div className="text-xs text-gray-400">{city.country}</div>
                  </div>
                  <span className="ml-auto text-indigo-400 text-sm">+ Add</span>
                </motion.button>
              ))}
            </motion.div>
          )}
          {showDropdown && searchResults.length === 0 && !searching && query.length >= 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute z-20 left-0 right-0 bg-white/95 backdrop-blur rounded-b-2xl
                         shadow-xl border-2 border-t-0 border-indigo-300 px-4 py-3 text-sm text-gray-500"
            >
              No cities found for &quot;{query}&quot;
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick picks */}
      {availableQuickPicks.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Quick picks
          </p>
          <div className="flex flex-wrap gap-2">
            {availableQuickPicks.map((city) => (
              <motion.button
                key={city.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addCity(city)}
                disabled={cities.length >= 5}
                className="px-3 py-2 bg-white/60 hover:bg-white/90 rounded-xl border border-white/60
                           text-sm font-medium text-gray-700 flex items-center gap-1.5 transition-all
                           min-h-[40px] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span className="text-base leading-none">{city.countryFlag}</span>
                <span>{city.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Selected cities */}
      <AnimatePresence>
        {cities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-1.5"
          >
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Your cities ({cities.length}/5)
            </p>
            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {cities.map((city) => (
                  <motion.div
                    key={city.name}
                    layout
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className="flex items-center gap-2 pl-3 pr-2 py-2 bg-indigo-100 rounded-xl
                               border border-indigo-200 text-sm font-semibold"
                  >
                    <span className="text-base leading-none">{city.countryFlag}</span>
                    <span className="text-indigo-800">{city.name}</span>
                    {city.weather && (
                      <span className="text-indigo-500 text-xs font-normal">
                        {city.weather.emoji} {city.weather.temperature}°
                      </span>
                    )}
                    {!city.weather && (
                      <Loader2 className="w-3 h-3 text-indigo-300 animate-spin" />
                    )}
                    <button
                      onClick={() => removeCity(city.name)}
                      className="ml-0.5 text-indigo-400 hover:text-indigo-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
