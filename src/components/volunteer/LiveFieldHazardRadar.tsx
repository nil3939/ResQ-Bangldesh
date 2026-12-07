'use client';

import React from 'react';
import { AlertTriangle, MapPin, Zap } from 'lucide-react';

export function LiveFieldHazardRadar() {
  const hazards = [
    { title: 'Submerged High-Voltage Cable Line', loc: 'Parshuram Bridge (23.1360, 91.4361)', district: 'Feni', type: 'Critical' },
    { title: 'Submerged Fallen Concrete Electric Pole', loc: 'Fulgazi Canal Crossing', district: 'Feni', type: 'High' },
    { title: 'Venomous Cobra Infestation Hotspot', loc: 'Sylhet Companiganj School Ground', district: 'Sylhet', type: 'Critical' }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
      <h2 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-red-600" />
        <span>Live Submerged Hazard & Electrical Obstruction Radar</span>
      </h2>
      <p className="text-xs text-slate-500 mb-4">Real-time hazards reported by rescue boats to avoid underwater collisions & electrocution.</p>

      <div className="space-y-3 text-xs">
        {hazards.map((h, idx) => (
          <div key={idx} className="p-3.5 bg-red-50/60 border border-red-200 rounded-xl flex items-center justify-between">
            <div>
              <p className="font-bold text-red-900 text-sm">{h.title}</p>
              <p className="text-slate-600 mt-0.5 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-red-500" /> {h.loc} ({h.district})</p>
            </div>
            <span className="px-2.5 py-1 bg-red-600 text-white font-black text-[10px] rounded-full uppercase">{h.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
