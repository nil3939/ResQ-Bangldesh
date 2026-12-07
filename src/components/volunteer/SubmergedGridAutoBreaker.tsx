'use client';

import React, { useState } from 'react';
import { SEED_SUBMERGED_GRID_STATUS } from '@/lib/seed-data';
import { SubmergedGridBreakerStatus } from '@/types';
import { Zap, AlertTriangle, Shield, Gauge, Clock } from 'lucide-react';

export default function SubmergedGridAutoBreaker() {
  const [stations] = useState<SubmergedGridBreakerStatus[]>(SEED_SUBMERGED_GRID_STATUS);

  const tripped = stations.filter(s => s.autoBreakerStatus === 'TRIPPED_SAFE').length;
  const normalOn = stations.filter(s => s.autoBreakerStatus === 'NORMAL_ON').length;
  const maxWater = stations.length > 0 ? Math.max(...stations.map(s => s.waterLevelInchesAboveTransformer)) : 0;
  const hasDanger = stations.some(s => s.autoBreakerStatus === 'TRIPPED_SAFE' || s.waterLevelInchesAboveTransformer > 10);

  const breakerColor = (s: string) => {
    if (s === 'NORMAL_ON') return 'bg-emerald-100 text-emerald-700';
    if (s === 'TRIPPED_SAFE') return 'bg-amber-100 text-amber-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <div className="space-y-6">
      {hasDanger && (
        <div className="bg-amber-500 text-white rounded-2xl p-4 flex items-center gap-3 shadow-lg">
          <Zap className="w-6 h-6" />
          <div>
            <div className="font-black text-sm">ELECTROCUTION HAZARD WARNING</div>
            <div className="text-xs opacity-90">Submerged transformers detected. Auto-breakers have tripped to prevent electrocution in flood zones.</div>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Submerged Grid Auto-Breaker & Electrocution Shield</h2>
            <p className="text-xs text-slate-500">Automatic high-voltage line tripping when flood water reaches transformer level</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-yellow-600">{stations.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">TOTAL SUBSTATIONS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{tripped}</div>
            <div className="text-[10px] text-slate-500 font-medium">TRIPPED SAFE</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-emerald-600">{normalOn}</div>
            <div className="text-[10px] text-slate-500 font-medium">NORMAL ON</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-red-600">{maxWater}&quot;</div>
            <div className="text-[10px] text-slate-500 font-medium">MAX WATER LEVEL</div>
          </div>
        </div>

        <div className="space-y-4">
          {stations.map(s => (
            <div key={s.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900">{s.substationName}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500">{s.utilityCompany}</span>
                    <span className="text-xs text-slate-400">|</span>
                    <span className="text-xs text-slate-500">{s.district}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${breakerColor(s.autoBreakerStatus)}`}>
                  {s.autoBreakerStatus.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600">Water Level Above Transformer</span>
                  <span className={`font-black ${s.waterLevelInchesAboveTransformer > 10 ? 'text-red-600' : 'text-amber-600'}`}>
                    {s.waterLevelInchesAboveTransformer} inches
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${s.waterLevelInchesAboveTransformer > 10 ? 'bg-red-500' : 'bg-amber-500'}`}
                    style={{ width: `${Math.min(s.waterLevelInchesAboveTransformer * 3, 100)}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                  <span className="text-red-600 font-medium">Risk Zone: {s.riskElectrocutionZone}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Last Signal: {s.lastSignalTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Zap className="w-4 h-4" /> Manual Override Trip
          </button>
          <button className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Shield className="w-4 h-4" /> Clear Zone Alert
          </button>
        </div>
      </div>
    </div>
  );
}
