'use client';

import React, { useState } from 'react';
import { Satellite, Waves, AlertTriangle, ArrowUpRight, TrendingUp, TrendingDown, Clock, ShieldAlert, X } from 'lucide-react';
import { SatelliteInundationForecast } from '@/types';
import { SEED_SATELLITE_INUNDATION } from '@/lib/seed-data';

interface SatelliteInundationModalProps {
  isOpen: boolean;
  onClose: () => void;
  userDistrict?: string;
}

export const SatelliteInundationModal: React.FC<SatelliteInundationModalProps> = ({
  isOpen,
  onClose,
  userDistrict = 'Feni'
}) => {
  const [forecasts] = useState<SatelliteInundationForecast[]>(SEED_SATELLITE_INUNDATION);
  const [selectedDistrict, setSelectedDistrict] = useState(userDistrict);

  if (!isOpen) return null;

  const filteredForecasts = forecasts.filter((f) => {
    if (selectedDistrict === 'All Districts') return true;
    return f.district.toLowerCase() === selectedDistrict.toLowerCase();
  });

  const active = filteredForecasts[0] || forecasts[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
              <Satellite className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-cyan-600 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
                SAR SATELLITE TELEMETRY RADAR
              </div>
              <h2 className="text-xl font-black text-gray-900">Satellite Flood Inundation AI</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Predicts floodwater surge depth and arrival timeline for your street over the next 6-12 hours.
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

        {/* District Selector & Satellite Source */}
        <div className="flex items-center justify-between gap-3 flex-wrap bg-gray-50 p-3 rounded-2xl border border-gray-200">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-600">Monitored Sector:</span>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="text-xs font-bold text-gray-900 bg-white border border-gray-200 rounded-xl px-3 py-1.5 focus:outline-none"
            >
              {['All Districts', 'Feni', 'Sylhet', 'Noakhali', 'Cumilla', 'Sunamganj'].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <span className="text-[11px] font-mono text-cyan-800 bg-cyan-100/70 border border-cyan-200 px-2.5 py-1 rounded-lg">
            ESA Sentinel-1 SAR Live Telemetry
          </span>
        </div>

        {/* Visual Inundation Surge Timeline */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-zinc-900 to-cyan-950 text-white space-y-4 shadow-md">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-cyan-400">
                {active.subDistrict}, {active.district}
              </span>
              <h3 className="text-base font-black text-white mt-0.5">Projected Water Depth Trend</h3>
            </div>
            <div className={`flex items-center gap-1.5 text-xs font-black uppercase px-3 py-1 rounded-full border ${
              active.riskTrend === 'SURGING_RAPIDLY'
                ? 'bg-rose-950/80 border-rose-600 text-rose-300 animate-pulse'
                : active.riskTrend === 'STABLE_ELEVATED'
                ? 'bg-amber-950/80 border-amber-600 text-amber-300'
                : 'bg-emerald-950/80 border-emerald-600 text-emerald-300'
            }`}>
              {active.riskTrend === 'SURGING_RAPIDLY' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{active.riskTrend.replace('_', ' ')}</span>
            </div>
          </div>

          {/* 3-Step Depth Barometer */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {/* Current */}
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[10px] text-gray-400 uppercase font-bold">Current Depth</span>
              <div className="text-xl font-black text-cyan-300">{active.currentWaterDepthCm} cm</div>
              <span className="text-[10px] text-gray-300">{(active.currentWaterDepthCm / 30.48).toFixed(1)} ft level</span>
            </div>

            {/* +6 Hours */}
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 space-y-1">
              <span className="text-[10px] text-rose-300 uppercase font-bold">+6 Hours (AI Forecast)</span>
              <div className="text-xl font-black text-rose-400">{active.projectedWaterDepth6hCm} cm</div>
              <span className="text-[10px] text-rose-200">{(active.projectedWaterDepth6hCm / 30.48).toFixed(1)} ft level</span>
            </div>

            {/* +12 Hours */}
            <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-500/30 space-y-1">
              <span className="text-[10px] text-amber-300 uppercase font-bold">+12 Hours Peak</span>
              <div className="text-xl font-black text-amber-300">{active.projectedWaterDepth12hCm} cm</div>
              <span className="text-[10px] text-amber-200">{(active.projectedWaterDepth12hCm / 30.48).toFixed(1)} ft level</span>
            </div>
          </div>

          <div className="p-3 bg-white/10 rounded-xl text-xs text-cyan-100 font-medium leading-relaxed border border-white/10">
            <span className="font-bold text-white">AI Flood Advisory: </span>
            {active.safetyAdvisory}
          </div>

          <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1">
            <span>Satellite Pass: {active.lastSatellitePass}</span>
            <span>Critical Timeline: {active.criticalFloodHours}</span>
          </div>
        </div>

        {/* Instructions */}
        <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-2xl text-xs text-cyan-950 space-y-1.5">
          <div className="font-bold flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-cyan-700" />
            Ground Displacement &amp; Flood Rise Survival Rules
          </div>
          <ul className="list-disc list-inside space-y-1 text-cyan-900">
            <li>If projected depth exceeds 150 cm (5 feet), move all children, medicine, and food to the roof or 2nd floor immediately.</li>
            <li>Never walk through moving water deeper than 15 cm (6 inches); strong current can sweep away adults.</li>
            <li>Secure clean drinking water in sealed plastic drums elevated above the +12h flood peak.</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 pt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-gray-800 transition"
          >
            Close Radar
          </button>
        </div>
      </div>
    </div>
  );
};
