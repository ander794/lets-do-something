'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Key, Eye, EyeOff, Trash2, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react';
import { useApiKey } from '@/lib/apiKeyContext';

interface SettingsModalProps {
  onClose: () => void;
}

export default function SettingsModal({ onClose }: SettingsModalProps) {
  const { apiKey, setApiKey, hasKey } = useApiKey();
  const [input, setInput] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  const isDirty = input.trim() !== apiKey;

  const handleSave = () => {
    setApiKey(input.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
      />

      {/* Bottom sheet */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl"
      >
        <div className="p-6 space-y-5 max-w-lg mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-xl text-gray-900 flex items-center gap-2">
              <Key className="w-5 h-5 text-indigo-500" />
              Settings
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Status badge */}
          <div className="flex items-center gap-2">
            {hasKey ? (
              <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                <CheckCircle className="w-4 h-4" />
                API key active
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-sm font-medium text-amber-700 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
                <AlertCircle className="w-4 h-4" />
                No key set
              </span>
            )}
          </div>

          {/* API key input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Anthropic API Key</label>
            <div className="relative flex items-center">
              <input
                type={showKey ? 'text' : 'password'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="sk-ant-..."
                className="w-full pl-4 pr-20 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
              />
              <div className="absolute right-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowKey((v) => !v)}
                  className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors text-gray-500"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                {input && (
                  <button
                    type="button"
                    onClick={() => setInput('')}
                    className="p-1.5 rounded-lg hover:bg-red-100 transition-colors text-gray-400 hover:text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
            <a
              href="https://console.anthropic.com/settings/keys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-700 transition-colors"
            >
              Get an API key from Anthropic Console
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Privacy note */}
          <p className="text-xs text-gray-400 bg-gray-50 rounded-xl px-3 py-2.5 leading-relaxed">
            🔒 Your key is stored only in this browser and is never sent to our servers or logged.
          </p>

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={!isDirty}
            className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
              saved
                ? 'bg-emerald-500 text-white'
                : isDirty
                ? 'bg-indigo-500 hover:bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {saved ? '✓ Saved!' : 'Save'}
          </button>
        </div>
      </motion.div>
    </>
  );
}
