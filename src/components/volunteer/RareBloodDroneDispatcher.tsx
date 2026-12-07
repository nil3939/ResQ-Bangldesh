'use client';

import React, { useState } from 'react';
import { SEED_RARE_BLOOD_DRONES } from '@/lib/seed-data';
import { RareBloodDroneDispatch } from '@/types';
import { Droplets, Thermometer, MapPin, Clock, Activity, Plus } from 'lucide-react';

export default function RareBloodDroneDispatcher() {
  const [dispatches] = useState<RareBloodDroneDispatch[]>(SEED_RARE_BLOOD_DRONES);

  const delivered = dispatches.filter(d => d.status === 'DELIVERED').length;
  const inFlight = dispatches.filter(d => d.status === 'DRONE_IN_FLIGHT').length;
  const avgTemp = dispatches.length > 0 ? (dispatches.reduce((s, d) => s + d.coldBoxTempCelsius, 0) / dispatches.length).toFixed(1) : '0';
  const avgEta = dispatches.length > 0 ? Math.round(dispatches.reduce((s, d) => s + d.flightEtaMinutes, 0) / dispatches.length) : 0;

  const statusColor = (s: string) => {
    if (s === 'DELIVERED') return 'bg-emerald-100 text-emerald-700';
    if (s === 'DRONE_IN_FLIGHT') return 'bg-amber-100 text-amber-700';
    return 'bg-blue-100 text-blue-700';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
            <Droplets className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">AI Rare Blood Drone Cold-Chain Dispatcher</h2>
            <p className="text-xs text-slate-500">Matches rare blood group donors within 5 km and dispatches temperature-controlled drone cold-boxes</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-red-600">{dispatches.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">TOTAL DISPATCHES</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{inFlight}</div>
            <div className="text-[10px] text-slate-500 font-medium">DRONES IN FLIGHT</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-blue-600">{avgTemp}°C</div>
            <div className="text-[10px] text-slate-500 font-medium">AVG COLD-BOX TEMP</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-emerald-600">{delivered}</div>
            <div className="text-[10px] text-slate-500 font-medium">DELIVERED</div>
          </div>
        </div>

        <div className="space-y-4">
          {dispatches.map(d => (
            <div key={d.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900">{d.patientName}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-0.5 bg-red-600 text-white text-[10px] font-black rounded-full">{d.bloodGroup}</span>
                    <span className="text-xs text-slate-500">{d.unitsNeeded} Units Needed</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${statusColor(d.status)}`}>
                  {d.status.replace(/_/g, ' ')}
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{d.hospitalOrTent}, {d.district}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Activity className="w-3.5 h-3.5 text-slate-400" />
                  <span>{d.distanceKm} km away</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-blue-500" />
                  <span className={d.coldBoxTempCelsius >= 2 && d.coldBoxTempCelsius <= 6 ? 'text-emerald-600 font-bold' : 'text-red-600 font-bold'}>
                    {d.coldBoxTempCelsius}°C
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>ETA: {d.flightEtaMinutes} min | {d.droneSerial}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="mt-6 w-full px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
          <Plus className="w-4 h-4" /> Request New Rare Blood Match
        </button>
      </div>
    </div>
  );
}
