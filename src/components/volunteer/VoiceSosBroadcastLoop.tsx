'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX, Mic, Play, Square, Radio, ShieldAlert } from 'lucide-react';

export default function VoiceSosBroadcastLoop() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [messageText, setMessageText] = useState(
    'EMERGENCY RESCUE ALERT! Fire Service & Rescue Volunteer Team is operating in this area. Stranded citizens please signal with light or sound!'
  );
  const [repeatCount, setRepeatCount] = useState(0);

  const togglePlay = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      const interval = setInterval(() => {
        setRepeatCount(prev => prev + 1);
      }, 4000);
      (window as any)._voiceSosInterval = interval;
    } else {
      setIsPlaying(false);
      clearInterval((window as any)._voiceSosInterval);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8 font-sans">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-600">
            <Volume2 className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-lg">Hands-Free Emergency Voice Broadcast Loop</h3>
              <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-red-200">
                Night / Fog Operations
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              Continuous emergency audio broadcast loop over boat speakers or handheld megaphones in zero-visibility conditions.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Emergency Broadcast Audio Script</label>
            <textarea
              rows={3}
              value={messageText}
              onChange={e => setMessageText(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-red-500 font-semibold"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className={`px-5 py-3 rounded-xl font-black text-sm flex items-center gap-2 transition shadow-sm ${
                isPlaying ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-900 text-amber-400 hover:bg-slate-800'
              }`}
            >
              {isPlaying ? <Square className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-amber-400" />}
              <span>{isPlaying ? 'STOP BROADCAST LOOP' : 'START CONTINUOUS BROADCAST'}</span>
            </button>
          </div>
        </div>

        <div className="p-5 bg-slate-900 rounded-xl border border-slate-800 text-amber-400 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-slate-800">
              <span>BROADCAST TRANSMITTER: ACTIVE</span>
              <span>RADIUS: 500m</span>
            </div>

            <div className="my-4 text-center">
              <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center border-2 mb-2 ${
                isPlaying ? 'bg-red-500/20 border-red-500 text-red-500 animate-ping' : 'bg-slate-800 border-slate-700 text-slate-500'
              }`}>
                <Radio className="w-8 h-8" />
              </div>
              <span className="font-mono text-xs font-bold block text-slate-300">
                {isPlaying ? `REPEATING LOOP... (${repeatCount} cycles)` : 'IDLE - READY TO BROADCAST'}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 text-center">
            Connect smartphone via AUX or Bluetooth to boat megaphone / siren speaker.
          </p>
        </div>
      </div>
    </div>
  );
}
