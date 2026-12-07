'use client';

import React, { useState } from 'react';
import { SEED_RIVER_EROSION_PREDICTIONS } from '@/lib/seed-data';
import { RiverErosionPrediction } from '@/types';
import { Mountain, TrendingUp, AlertTriangle, Home, Cpu } from 'lucide-react';

export default function RiverErosionPredictor() {
  const [predictions] = useState<RiverErosionPrediction[]>(SEED_RIVER_EROSION_PREDICTIONS);

  const highRisk = predictions.filter(p => p.slumpingRiskPercent > 80).length;
  const totalHouseholds = predictions.reduce((s, p) => s + p.affectedHouseholdsCount, 0);
  const avgConfidence = predictions.length > 0 ? Math.round(predictions.reduce((s, p) => s + p.aiConfidenceScore, 0) / predictions.length) : 0;

  const evacColor = (s: string) => {
    if (s === 'EVACUATION_ORDERED') return 'bg-red-100 text-red-700';
    if (s === 'MONITORING') return 'bg-blue-100 text-blue-700';
    return 'bg-slate-200 text-slate-600';
  };

  const riverColor = (r: string) => {
    if (r === 'Jamuna') return 'bg-cyan-100 text-cyan-700';
    if (r === 'Padma') return 'bg-blue-100 text-blue-700';
    if (r === 'Meghna') return 'bg-teal-100 text-teal-700';
    return 'bg-indigo-100 text-indigo-700';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
            <Mountain className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">River Erosion & Bank Slumping Predictive AI</h2>
            <p className="text-xs text-slate-500">Satellite SAR imagery and river flow velocity sensor predictions</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-orange-600">{predictions.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">ACTIVE MONITORS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-red-600">{highRisk}</div>
            <div className="text-[10px] text-slate-500 font-medium">HIGH-RISK SECTORS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{totalHouseholds}</div>
            <div className="text-[10px] text-slate-500 font-medium">AFFECTED HOUSEHOLDS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-blue-600">{avgConfidence}%</div>
            <div className="text-[10px] text-slate-500 font-medium">AVG AI CONFIDENCE</div>
          </div>
        </div>

        <div className="space-y-4">
          {predictions.map(p => (
            <div key={p.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${riverColor(p.riverName)}`}>{p.riverName}</span>
                    <h3 className="font-bold text-slate-900 text-sm">{p.embankmentSector}</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{p.district}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${evacColor(p.evacuationStatus)}`}>
                  {p.evacuationStatus.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600">Slumping Risk</span>
                  <span className={`font-black ${p.slumpingRiskPercent > 80 ? 'text-red-600' : p.slumpingRiskPercent > 50 ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {p.slumpingRiskPercent}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${p.slumpingRiskPercent > 80 ? 'bg-red-500' : p.slumpingRiskPercent > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${p.slumpingRiskPercent}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                  <span className="text-red-600 font-black">{p.hoursUntilCollapse}h until collapse</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Home className="w-3.5 h-3.5 text-slate-400" />
                  <span>{p.affectedHouseholdsCount} households</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Cpu className="w-3.5 h-3.5 text-blue-500" />
                  <span>AI Confidence: <span className="font-bold">{p.aiConfidenceScore}%</span></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <TrendingUp className="w-3.5 h-3.5 text-orange-500" />
                  <span>SAR Satellite Active</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="mt-6 w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
          <AlertTriangle className="w-4 h-4" /> Order Emergency Evacuation
        </button>
      </div>
    </div>
  );
}
