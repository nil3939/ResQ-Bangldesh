'use client';

import React from 'react';
import { Radio, Signal, MapPin } from 'lucide-react';

export function WalkieTalkieFrequencyMap() {
  const channels = [
    { name: 'VHF Channel 16', freq: '156.800 MHz', usage: 'National Emergency SOS & Army Relay', status: 'Active' },
    { name: 'UHF Channel 4', freq: '462.5625 MHz', usage: 'Sylhet & Sunamganj Boat Fleet Control', status: 'Active' },
    { name: 'UHF Channel 8', freq: '467.5625 MHz', usage: 'Feni Parshuram Base Camp Dispatch', status: 'Active' },
    { name: 'P2P Mesh Node #02', freq: 'Digital LoRa 868 MHz', usage: 'Offline Text & Location Relay', status: 'Online' }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Radio className="w-5 h-5 text-blue-600" />
            <span>Off-Grid Walkie-Talkie & VHF Frequency Channel Map</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">Assigned radio channels when cellular networks collapse during floods.</p>
        </div>
        <span className="text-xs font-bold px-3 py-1 bg-blue-100 text-blue-900 border border-blue-300 rounded-full flex items-center gap-1">
          <Signal className="w-3.5 h-3.5 text-blue-600 animate-pulse" /> 4 Radio Channels Online
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
        {channels.map((c, idx) => (
          <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">{c.name}</h3>
              <span className="font-mono text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">{c.freq}</span>
            </div>
            <p className="text-slate-600">{c.usage}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
