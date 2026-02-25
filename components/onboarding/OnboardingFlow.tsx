'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ArrowRight, Sparkles } from 'lucide-react';
import { GroupType, TimeOfDay, City, OnboardingData } from '@/lib/types';
import MiloChat from '@/components/MiloChat';
import ProgressDots from '@/components/ProgressDots';
import GroupTypeStep from './GroupTypeStep';
import VibeStep from './VibeStep';
import CityStep from './CityStep';
import DateTimeStep from './DateTimeStep';

type MiloExpression = 'happy' | 'thinking' | 'excited' | 'wave';

interface StepConfig {
  title: string;
  subtitle: string;
  miloMessage: string;
  miloExpression: MiloExpression;
}

const STEPS: StepConfig[] = [
  {
    title: "Who's going?",
    subtitle: 'Pick your travel crew',
    miloMessage: "Hey there! I'm Milo 👋 Who's coming on this adventure?",
    miloExpression: 'wave',
  },
  {
    title: "What's your vibe?",
    subtitle: 'Pick 2–3 that call to you',
    miloMessage: "Love it! Now tell me — what kind of vibe are you feeling? Pick a few! ✨",
    miloExpression: 'happy',
  },
  {
    title: 'Where to?',
    subtitle: 'Add up to 5 cities',
    miloMessage: "Ooh, exciting! Where are you heading? Add cities or I'll find you 📍",
    miloExpression: 'excited',
  },
  {
    title: 'When?',
    subtitle: 'Pick your date & time',
    miloMessage: "Almost there! When's the big adventure? ✨",
    miloExpression: 'happy',
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
};

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void;
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [groupType, setGroupType] = useState<GroupType | null>(null);
  const [vibes, setVibes] = useState<string[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay | null>(null);
  const [miloOverride, setMiloOverride] = useState<{
    message: string;
    expression: MiloExpression;
  } | null>(null);

  const currentStep = STEPS[step];
  const miloMessage = miloOverride?.message ?? currentStep.miloMessage;
  const miloExpression = miloOverride?.expression ?? currentStep.miloExpression;

  const handleMiloMessage = (msg: string, expression: MiloExpression = 'happy') => {
    setMiloOverride({ message: msg, expression });
    setTimeout(() => setMiloOverride(null), 4000);
  };

  const toggleVibe = (vibe: string) => {
    setVibes((prev) =>
      prev.includes(vibe) ? prev.filter((v) => v !== vibe) : [...prev, vibe]
    );
  };

  const canProceed = () => {
    if (step === 0) return groupType !== null;
    if (step === 1) return vibes.length >= 1;
    if (step === 2) return cities.length >= 1;
    if (step === 3) return timeOfDay !== null;
    return false;
  };

  const goNext = () => {
    if (!canProceed()) return;
    if (step === STEPS.length - 1) {
      onComplete({ groupType: groupType!, vibes, cities, date, timeOfDay: timeOfDay! });
      return;
    }
    setDirection(1);
    setStep((s) => s + 1);
  };

  const goBack = () => {
    if (step === 0) return;
    setDirection(-1);
    setStep((s) => s - 1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center gap-4">
        {step > 0 && (
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goBack}
            className="p-2 bg-white/50 rounded-xl min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </motion.button>
        )}
        <div className="flex-1">
          <ProgressDots total={STEPS.length} current={step} />
        </div>
      </div>

      {/* Milo chat */}
      <div className="px-4 py-3">
        <MiloChat
          key={miloMessage}
          message={miloMessage}
          expression={miloExpression}
        />
      </div>

      {/* Step content */}
      <div className="flex-1 px-4 overflow-hidden relative">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="w-full"
          >
            <div className="mb-5">
              <h1 className="font-display text-2xl font-bold text-gray-900">
                {currentStep.title}
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">{currentStep.subtitle}</p>
            </div>

            {step === 0 && (
              <GroupTypeStep selected={groupType} onSelect={setGroupType} />
            )}
            {step === 1 && (
              <VibeStep selected={vibes} onToggle={toggleVibe} />
            )}
            {step === 2 && (
              <CityStep
                cities={cities}
                onCitiesChange={setCities}
                onMiloMessage={handleMiloMessage}
              />
            )}
            {step === 3 && (
              <DateTimeStep
                date={date}
                timeOfDay={timeOfDay}
                onDateChange={setDate}
                onTimeChange={setTimeOfDay}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Continue button */}
      <div className="p-4 pb-8">
        <motion.button
          whileHover={canProceed() ? { scale: 1.02 } : {}}
          whileTap={canProceed() ? { scale: 0.98 } : {}}
          onClick={goNext}
          disabled={!canProceed()}
          className={`w-full py-4 rounded-2xl font-display font-bold text-lg transition-all
            min-h-[56px] flex items-center justify-center gap-2 ${
              canProceed()
                ? step === STEPS.length - 1
                  ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-200'
                  : 'bg-indigo-500 text-white shadow-md shadow-indigo-200'
                : 'bg-gray-200/60 text-gray-400 cursor-not-allowed'
            }`}
        >
          {step === STEPS.length - 1 ? (
            <>
              <Sparkles className="w-5 h-5" />
              Find my activities!
            </>
          ) : (
            <>
              Continue
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
