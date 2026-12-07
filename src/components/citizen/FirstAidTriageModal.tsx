'use client';

import React, { useState } from 'react';
import {
  HeartPulse,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Droplet,
  Flame,
  ShieldAlert,
  Calculator,
  X
} from 'lucide-react';
import { SEED_FIRST_AID_CARDS } from '@/lib/seed-data';

interface FirstAidTriageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FirstAidTriageModal: React.FC<FirstAidTriageModalProps> = ({ isOpen, onClose }) => {
  const [selectedTopic, setSelectedTopic] = useState<'Snakebite' | 'Drowning & CPR' | 'Water Purification'>('Snakebite');
  const [waterVolume, setWaterVolume] = useState<number>(20);

  if (!isOpen) return null;

  const currentCard = SEED_FIRST_AID_CARDS.find((c) => c.emergencyType === selectedTopic) || SEED_FIRST_AID_CARDS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-7 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <HeartPulse className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                OFFLINE CLINICAL TRIAGE GUIDE
              </div>
              <h2 className="text-xl font-black text-gray-900">AI Emergency First-Aid &amp; Triage</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Immediate life-saving clinical protocols when hospitals are unreachable due to floodwaters.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Topic Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(['Snakebite', 'Drowning & CPR', 'Water Purification'] as const).map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedTopic === topic
                  ? 'bg-[#003d29] text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Selected Protocol Card */}
        <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-base font-black text-gray-900">{currentCard.title}</h3>
            <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-200">
              {currentCard.urgencyLevel}
            </span>
          </div>

          {/* DOs & DONTs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* DOs */}
            <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-black text-emerald-800 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                MANDATORY ACTIONS (DO THIS)
              </div>
              <ul className="space-y-2 text-xs text-emerald-950 font-medium">
                {currentCard.dos.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-bold text-emerald-700">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* DONTs */}
            <div className="bg-rose-50/60 border border-rose-200 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-black text-rose-800 uppercase tracking-wider">
                <XCircle className="w-4 h-4 text-rose-600" />
                FATAL MISTAKES (NEVER DO THIS)
              </div>
              <ul className="space-y-2 text-xs text-rose-950 font-medium">
                {currentCard.donts.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-bold text-rose-700">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Calculator for Water Purification */}
          {selectedTopic === 'Water Purification' && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-black text-blue-900 uppercase">
                <Calculator className="w-4 h-4 text-blue-700" />
                Water Purification Ratio Calculator
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-blue-800">Water Volume (Liters):</label>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={waterVolume}
                    onChange={(e) => setWaterVolume(Math.max(1, Number(e.target.value)))}
                    className="w-20 px-3 py-1 text-sm font-bold bg-white border border-blue-300 rounded-lg text-center"
                  />
                </div>
                <div className="text-xs text-blue-950 font-semibold bg-white/80 px-3 py-1.5 rounded-lg border border-blue-200">
                  Required Halazone / AquaTabs: <span className="font-black text-blue-700 text-sm">{Math.ceil(waterVolume / 4)} tablets</span> (Wait 30 mins)
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Emergency Call */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-xs text-gray-500">
          <span>Saved to offline cache. Usable during zero cellular network.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
