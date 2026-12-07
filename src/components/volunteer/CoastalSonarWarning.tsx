'use client';

import React, { useState } from 'react';
import { SEED_COASTAL_SONAR_ALERTS } from '@/lib/seed-data';
import { CoastalSonarAlert } from '@/types';
import { Waves, AlertTriangle, Radio, Activity, MapPin } from 'lucide-react';

export default function CoastalSonarWarning() {
  const [alerts] = useState<CoastalSonarAlert[]>(SEED_COASTAL_SONAR_ALERTS);

  const hasRedAlert = alerts.some(a => a.tsunamiOrSurgeLevel === 'Tsunami Red Alert');
  const hasSurgeWarning = alerts.some(a => a.tsunamiOrSurgeLevel === 'Surge Warning');
  const sirensTriggered = alerts.filter(a => a.sirenBroadcastTriggered).length;
  const maxMagnitude = alerts.length > 0 ? Math.max(...alerts.map(a => a.seismicMagnitude)) : 0;
  const maxWaveSpeed = alerts.length > 0 ? Math.max(...alerts.map(a => a.waveSpeedKph)) : 0;

  const levelColor = (l: string) => {
    if (l === 'Tsunami Red Alert') return 'bg-red-600 text-white animate-pulse';
    if (l === 'Surge Warning') return 'bg-amber-100 text-amber-700';
    return 'bg-emerald-100 text-emerald-700';
  };

  return (
    <div className="space-y-6">
      {(hasRedAlert || hasSurgeWarning) && (
        <div className={`${hasRedAlert ? 'bg-red-600' : 'bg-amber-500'} text-white rounded-2xl p-4 flex items-center gap-3 shadow-lg ${hasRedAlert ? 'animate-pulse' : ''}`}>
          <AlertTriangle className="w-6 h-6" />
          <div>
            <div className="font-black text-sm">{hasRedAlert ? 'TSUNAMI RED ALERT ACTIVE' : 'STORM SURGE WARNING'}</div>
            <div className="text-xs opacity-90">Coastal siren broadcasts have been triggered. Evacuate immediately from low-lying areas.</div>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
            <Waves className="w-5 h-5 text-cyan-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Coastal Storm Surge Acoustic Sonar Warning</h2>
            <p className="text-xs text-slate-500">Deep-sea acoustic buoy sensors detecting seismic activity and coastal water recedence</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-cyan-600">{alerts.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">ACTIVE BUOYS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-red-600">{maxMagnitude}</div>
            <div className="text-[10px] text-slate-500 font-medium">MAX SEISMIC MAG</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{maxWaveSpeed} km/h</div>
            <div className="text-[10px] text-slate-500 font-medium">MAX WAVE SPEED</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-emerald-600">{sirensTriggered}</div>
            <div className="text-[10px] text-slate-500 font-medium">SIRENS TRIGGERED</div>
          </div>
        </div>

        <div className="space-y-4">
          {alerts.map(a => (
            <div key={a.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900">{a.buoyStationName}</h3>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
                    <MapPin className="w-3 h-3" /> {a.coastalDistrict}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black ${levelColor(a.tsunamiOrSurgeLevel)}`}>
                  {a.tsunamiOrSurgeLevel}
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-red-500" />
                  <span className={`font-bold ${a.seismicMagnitude > 6 ? 'text-red-600' : 'text-slate-700'}`}>
                    Mag {a.seismicMagnitude}
                  </span>
                </div>
                <div className="text-slate-600">Recedence: <span className="font-bold">{a.waterRecedenceMeters}m</span></div>
                <div className="text-slate-600">Wave: <span className="font-bold">{a.waveSpeedKph} km/h</span></div>
                <div className="flex items-center gap-1.5">
                  <Radio className={`w-3.5 h-3.5 ${a.sirenBroadcastTriggered ? 'text-red-500' : 'text-slate-400'}`} />
                  <span className={a.sirenBroadcastTriggered ? 'text-red-600 font-bold' : 'text-slate-500'}>
                    Siren {a.sirenBroadcastTriggered ? 'ACTIVE' : 'Standby'}
                  </span>
                </div>
              </div>
              <div className="text-[10px] text-slate-400 mt-2">Updated: {a.updatedAt}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Radio className="w-4 h-4" /> Test All Sirens
          </button>
          <button className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <AlertTriangle className="w-4 h-4" /> Acknowledge Alert
          </button>
        </div>
      </div>
    </div>
  );
}
