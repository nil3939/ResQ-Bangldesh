'use client';

import React from 'react';
import { Navigation, Plane, CheckCircle2 } from 'lucide-react';

export function DroneAirDropCoordinator() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
      <h2 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
        <Plane className="w-5 h-5 text-indigo-600" />
        <span>Drone Air-Drop & Helicopter Winch Relay Coordinator</span>
      </h2>
      <p className="text-xs text-slate-500 mb-4">Ground volunteers relaying rooftop bedsheet X markers to Army rescue air crews.</p>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">Masterpara Flat 4A Rooftop Marker</h3>
          <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded-full">VERIFIED DROP ZONE</span>
        </div>
        <p className="text-slate-600">24 evacuees awaiting dry food drop • Marked with 3x3m white bedsheet X</p>
      </div>
    </div>
  );
}
