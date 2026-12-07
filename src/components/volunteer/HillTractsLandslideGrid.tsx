'use client';

import React, { useState } from 'react';
import { SEED_HILL_TRACT_SENSORS } from '@/lib/seed-data';
import { HillTractLandslideSensor } from '@/types';
import { Mountain, AlertTriangle, Activity, Radio, Timer } from 'lucide-react';

export default function HillTractsLandslideGrid() {
  const [sensors] = useState<HillTractLandslideSensor[]>(SEED_HILL_TRACT_SENSORS);

  const critical = sensors.filter(s => s.status === 'EVACUATE_IMMEDIATELY').length;
  const avgMoisture = sensors.length > 0 ? Math.round(sensors.reduce((s, d) => s + d.soilMoisturePercent, 0) / sensors.length) : 0;
  const sirensActive = sensors.filter(s => s.sirenActivated).length;
  const hasEvacuate = sensors.some(s => s.status === 'EVACUATE_IMMEDIATELY');

  const statusColor = (s: string) => {
    if (s === 'EVACUATE_IMMEDIATELY') return 'bg-red-600 text-white animate-pulse';
    if (s === 'WARNING') return 'bg-amber-100 text-amber-700';
    return 'bg-emerald-100 text-emerald-700';
  };

  return (
    <div className="space-y-6">
      {hasEvacuate && (
        <div className="bg-red-600 text-white rounded-2xl p-4 flex items-center gap-3 shadow-lg animate-pulse">
          <AlertTriangle className="w-6 h-6" />
          <div>
            <div className="font-black text-sm">LANDSLIDE EVACUATION ALERT</div>
            <div className="text-xs opacity-90">Critical landslide probability detected in hill sectors. Evacuate immediately from hillside settlements.</div>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center">
            <Mountain className="w-5 h-5 text-stone-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Chittagong Hill Tracts Landslide Early-Warning Grid</h2>
            <p className="text-xs text-slate-500">Soil moisture and vibration sensors across hill tract slopes for landslide prediction</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-stone-600">{sensors.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">ACTIVE SENSORS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-red-600">{critical}</div>
            <div className="text-[10px] text-slate-500 font-medium">CRITICAL ZONES</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-blue-600">{avgMoisture}%</div>
            <div className="text-[10px] text-slate-500 font-medium">AVG SOIL MOISTURE</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{sirensActive}</div>
            <div className="text-[10px] text-slate-500 font-medium">SIRENS ACTIVE</div>
          </div>
        </div>

        <div className="space-y-4">
          {sensors.map(s => (
            <div key={s.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900">{s.hillSectorName}</h3>
                  <span className="text-xs text-slate-500">{s.district}</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black ${statusColor(s.status)}`}>
                  {s.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600">Soil Moisture</span>
                    <span className={`font-bold ${s.soilMoisturePercent > 85 ? 'text-red-600' : 'text-blue-600'}`}>{s.soilMoisturePercent}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={`h-2 rounded-full ${s.soilMoisturePercent > 85 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${s.soilMoisturePercent}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600">Landslide Probability</span>
                    <span className={`font-bold ${s.landslideProbabilityPercent > 70 ? 'text-red-600' : 'text-amber-600'}`}>{s.landslideProbabilityPercent}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={`h-2 rounded-full ${s.landslideProbabilityPercent > 70 ? 'bg-red-500' : 'bg-amber-500'}`} style={{ width: `${s.landslideProbabilityPercent}%` }} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-slate-600">Vibration: <span className="font-bold">{s.vibrationHz} Hz</span></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Timer className="w-3.5 h-3.5 text-red-500" />
                  <span className="text-red-600 font-black">{s.hoursUntilSlide}h until slide</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Radio className={`w-3.5 h-3.5 ${s.sirenActivated ? 'text-red-500' : 'text-slate-400'}`} />
                  <span className={s.sirenActivated ? 'text-red-600 font-bold' : 'text-slate-500'}>
                    Siren {s.sirenActivated ? 'ACTIVE' : 'Standby'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Radio className="w-4 h-4" /> Activate All Sirens
          </button>
          <button className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Mountain className="w-4 h-4" /> Deploy Rescue Team
          </button>
        </div>
      </div>
    </div>
  );
}
