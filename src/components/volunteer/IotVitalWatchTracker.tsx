'use client';

import React, { useState } from 'react';
import { SEED_IOT_VOLUNTEER_VITALS } from '@/lib/seed-data';
import { IotVolunteerVital } from '@/types';
import { Activity, Heart, Thermometer, Droplets, AlertTriangle, ShieldCheck, BellOff } from 'lucide-react';

export default function IotVitalWatchTracker() {
  const [vitals] = useState<IotVolunteerVital[]>(SEED_IOT_VOLUNTEER_VITALS);

  const highRiskCount = vitals.filter(v => v.fatigueLevel === 'HIGH_RISK_RECALL').length;
  const avgHeartRate = vitals.length > 0 
    ? Math.round(vitals.reduce((s, v) => s + v.heartRateBpm, 0) / vitals.length) 
    : 0;

  const riskBadge = (alert: string) => {
    if (alert === 'Heatstroke Hazard') return 'bg-red-600 text-white animate-pulse';
    if (alert === 'Hypothermia Risk') return 'bg-blue-600 text-white animate-pulse';
    if (alert === 'Extreme Exhaustion') return 'bg-amber-100 text-amber-800 border border-amber-300';
    return 'bg-emerald-100 text-emerald-800 border border-emerald-300';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Wearable IoT Vital Watch (Heatstroke & Hypothermia Alert)</h2>
              <p className="text-xs text-slate-500">Real-time smartwatch biometrics for volunteer squad fatigue, heatstroke & hypothermia safety</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full border border-emerald-200 flex items-center gap-1.5">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            IoT Watch Feed Syncing
          </span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-slate-900">{vitals.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">MONITORED VOLUNTEERS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-red-600">{highRiskCount}</div>
            <div className="text-[10px] text-slate-500 font-medium">HIGH-RISK RECALLS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-amber-600">{avgHeartRate} BPM</div>
            <div className="text-[10px] text-slate-500 font-medium">AVG HEART RATE</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-emerald-600">36.8°C</div>
            <div className="text-[10px] text-slate-500 font-medium">AVG BODY TEMP</div>
          </div>
        </div>

        {/* Emergency Hazard Banner */}
        {highRiskCount > 0 && (
          <div className="bg-red-600 text-white rounded-xl p-4 mb-6 flex items-center justify-between gap-3 shadow-md animate-pulse">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <div>
                <h4 className="text-xs font-black uppercase">HEATSTROKE HAZARD — IMMEDIATE RECALL ADVISED</h4>
                <p className="text-xs opacity-90">1 field volunteer has reached core temp 38.9°C with high heart rate. Order immediate shift rest.</p>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-white text-red-700 font-black text-xs rounded-lg shadow-sm hover:bg-slate-100 transition shrink-0">
              Recall Volunteer
            </button>
          </div>
        )}

        {/* Volunteers Vitals Grid */}
        <div className="space-y-4">
          {vitals.map(v => (
            <div key={v.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-sm transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{v.volunteerName}</h3>
                  <p className="text-xs text-slate-500">{v.squadRole} | Last Sync: {v.lastSyncTime}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${riskBadge(v.riskAlert)}`}>
                  {v.riskAlert}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="bg-slate-50 rounded-lg p-2.5 text-center border border-slate-100">
                  <div className="flex items-center justify-center gap-1 text-red-600">
                    <Heart className="w-3.5 h-3.5" />
                    <span className="text-sm font-black">{v.heartRateBpm} BPM</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Heart Rate</div>
                </div>

                <div className="bg-slate-50 rounded-lg p-2.5 text-center border border-slate-100">
                  <div className="flex items-center justify-center gap-1 text-amber-600">
                    <Thermometer className="w-3.5 h-3.5" />
                    <span className="text-sm font-black">{v.coreBodyTempCelsius}°C</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Core Temp</div>
                </div>

                <div className="bg-slate-50 rounded-lg p-2.5 text-center border border-slate-100">
                  <div className="flex items-center justify-center gap-1 text-blue-600">
                    <Droplets className="w-3.5 h-3.5" />
                    <span className="text-sm font-black">{v.hydrationPercent}%</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Hydration</div>
                </div>
              </div>

              {v.fatigueLevel === 'HIGH_RISK_RECALL' && (
                <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 flex items-center justify-between">
                  <span className="font-bold">Recommendation: Hydrate & Rest in Shade for 45 Mins</span>
                  <button className="px-2.5 py-1 bg-red-600 text-white font-bold rounded text-[10px]">Send Alert</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
