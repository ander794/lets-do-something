'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Globe, Settings } from 'lucide-react';
import { OnboardingData, Activity, TimeOfDay } from '@/lib/types';
import EmojiParticles from '@/components/EmojiParticles';
import Milo from '@/components/Milo';
import OnboardingFlow from '@/components/onboarding/OnboardingFlow';
import ResultsScreen from '@/components/results/ResultsScreen';
import { ApiKeyProvider, useApiKey } from '@/lib/apiKeyContext';
import SettingsModal from '@/components/SettingsModal';

type Screen = 'landing' | 'onboarding' | 'results';

const TIME_GRADIENTS: Record<TimeOfDay, string> = {
  morning: 'from-amber-100 via-orange-50 to-yellow-50',
  afternoon: 'from-sky-100 via-blue-50 to-cyan-50',
  evening: 'from-orange-100 via-rose-50 to-amber-50',
  night: 'from-indigo-950 via-violet-950 to-slate-900',
};

const DEFAULT_GRADIENT = 'from-violet-100 via-indigo-50 to-blue-50';

function HomeContent() {
  const { apiKey, hasKey } = useApiKey();
  const [screen, setScreen] = useState<Screen>('landing');
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    groupType: null,
    vibes: [],
    cities: [],
    date: new Date().toISOString().split('T')[0],
    timeOfDay: null,
  });
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const timeOfDay = onboardingData.timeOfDay;
  const gradient = timeOfDay ? TIME_GRADIENTS[timeOfDay] : DEFAULT_GRADIENT;
  const isNight = timeOfDay === 'night';

  // Apply time theme to body
  useEffect(() => {
    document.body.setAttribute('data-time', timeOfDay || '');
  }, [timeOfDay]);

  const fetchActivities = async (data: OnboardingData) => {
    setLoading(true);
    try {
      const res = await fetch('/api/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          groupType: data.groupType,
          vibes: data.vibes,
          cities: data.cities,
          date: data.date,
          timeOfDay: data.timeOfDay,
          apiKey,
        }),
      });
      const json = await res.json();
      setActivities(json.activities ?? []);
    } catch {
      setActivities([]);
    } finally {
      setLoading(false);
    }
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    setOnboardingData(data);
    setScreen('results');
    fetchActivities(data);
  };

  const handleSurpriseMe = async () => {
    await fetchActivities(onboardingData);
  };

  const handleBack = () => {
    setScreen('onboarding');
    setActivities([]);
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${gradient} transition-all duration-1000 ${
        isNight ? 'text-indigo-50' : ''
      }`}
    >
      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
          >
            <EmojiParticles />

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, type: 'spring', stiffness: 200 }}
              className="flex flex-col items-center gap-6 text-center z-10"
            >
              {/* Milo hero */}
              <Milo expression="wave" size={100} />

              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 justify-center mb-1">
                  <Globe className="w-7 h-7 text-indigo-500" />
                  <h1 className="font-display text-5xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                    Wandr
                  </h1>
                </div>
                <p className="text-gray-600 text-lg font-medium">
                  Your AI-powered city companion
                </p>
              </div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col gap-2 text-sm text-gray-500"
              >
                {[
                  '🗺️ Smart activity suggestions for any city',
                  '🌤️ Real-time weather for every pick',
                  '🤖 Tailored to your vibe — by AI',
                ].map((feat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + i * 0.12 }}
                    className="flex items-center gap-2"
                  >
                    {feat}
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, type: 'spring', stiffness: 300 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setScreen('onboarding')}
                className="mt-2 px-10 py-4 bg-gradient-to-r from-indigo-500 to-violet-500
                           text-white font-display font-bold text-xl rounded-2xl shadow-lg
                           shadow-indigo-200 flex items-center gap-2 min-h-[60px]"
              >
                <Sparkles className="w-5 h-5" />
                Start exploring
              </motion.button>

              <p className="text-xs text-gray-400 mt-1">No sign-up · Free to use</p>
            </motion.div>
          </motion.div>
        )}

        {screen === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="min-h-screen"
          >
            <OnboardingFlow onComplete={handleOnboardingComplete} />
          </motion.div>
        )}

        {screen === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="min-h-screen"
          >
            <ResultsScreen
              activities={activities}
              loading={loading}
              onboardingData={onboardingData}
              onSurpriseMe={handleSurpriseMe}
              onBack={handleBack}
              onActivitiesUpdate={setActivities}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gear button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 15 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowSettings(true)}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-2xl bg-white/80 backdrop-blur shadow-lg"
        aria-label="Open settings"
      >
        <Settings className="w-5 h-5 text-gray-600" />
        {hasKey && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full" />
        )}
      </motion.button>

      {/* Settings modal */}
      <AnimatePresence>
        {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  return (
    <ApiKeyProvider>
      <HomeContent />
    </ApiKeyProvider>
  );
}
