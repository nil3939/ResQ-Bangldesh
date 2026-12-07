'use client';

import React, { useState } from 'react';
import { SEED_WEATHER_LIGHTNING } from '@/lib/seed-data';
import { WeatherLightningAlert } from '@/types';
import { CloudRain, Zap, Wind, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function HyperLocalWeatherRadar() {
  const [alerts] = useState<WeatherLightningAlert[]>(SEED_WEATHER_LIGHTNING);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8 font-sans">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
            <CloudRain className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-lg">Hyper-Local Weather & Lightning Strike Radar</h3>
              <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-red-200">
                Live Storm Warning
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              Real-time thunderstorm prediction, cloud-to-ground lightning locator, and river surge warnings for rescue boats.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {alerts.map(item => (
          <div key={item.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-amber-400 transition-all">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.district} District Sector</span>
                <h4 className="font-bold text-slate-900 text-base">{item.locationSector}</h4>
              </div>
              <span className="bg-red-600 text-white font-black text-xs px-2.5 py-1 rounded-md border border-red-700 animate-pulse flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {item.stormSeverity}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs font-semibold my-4">
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-center">
                <span className="text-slate-400 block text-[10px] flex items-center justify-center gap-1">
                  <Zap className="w-3 h-3 text-amber-500" /> Lightning Strikes
                </span>
                <span className="text-amber-600 font-black text-base">{item.lightningStrikeCount} strikes/hr</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-center">
                <span className="text-slate-400 block text-[10px] flex items-center justify-center gap-1">
                  <Wind className="w-3 h-3 text-blue-500" /> Wind Gusts
                </span>
                <span className="text-slate-900 font-black text-base">{item.windSpeedKph} km/h</span>
              </div>
              <div className="p-2.5 bg-cyan-50 rounded-xl border border-cyan-200 text-center">
                <span className="text-cyan-800 block text-[10px]">River Surge</span>
                <span className="text-cyan-900 font-black text-base">+{item.riverSurgeMeters}m</span>
              </div>
            </div>

            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-900 font-bold flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{item.safetyAdvice}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
