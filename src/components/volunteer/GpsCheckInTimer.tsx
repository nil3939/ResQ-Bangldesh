'use client';

import React, { useState, useEffect } from 'react';
import { Play, Square, Clock, MapPin } from 'lucide-react';

export function GpsCheckInTimer() {
  const [active, setActive] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let timer: any;
    if (active) {
      timer = setInterval(() => setSeconds(s => s + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [active]);

  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="space-y-1 text-xs">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-emerald-600" />
          <span>GPS Mission Hours Check-In / Check-Out Timer</span>
        </h2>
        <p className="text-slate-500 flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-slate-400" /> Live GPS Tagged: 23.1360, 91.4361 (Parshuram Relief Zone)
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="font-mono text-2xl font-black text-slate-900 bg-slate-100 px-4 py-2 rounded-xl border border-slate-200">
          {formatTime(seconds)}
        </div>

        {!active ? (
          <button onClick={() => setActive(true)} className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5">
            <Play className="w-4 h-4" /> Start GPS Check-In
          </button>
        ) : (
          <button onClick={() => setActive(false)} className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5 animate-pulse">
            <Square className="w-4 h-4" /> Stop & Check-Out
          </button>
        )}
      </div>
    </div>
  );
}
