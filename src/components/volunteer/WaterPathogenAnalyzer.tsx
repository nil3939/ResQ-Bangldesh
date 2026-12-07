'use client';

import React, { useState } from 'react';
import { SEED_WATER_PATHOGEN_ANALYSES } from '@/lib/seed-data';
import { WaterPathogenAnalysis } from '@/types';
import { Droplets, Camera, AlertTriangle, CheckCircle2, ShieldAlert, MapPin, RefreshCw } from 'lucide-react';

export default function WaterPathogenAnalyzer() {
  const [analyses] = useState<WaterPathogenAnalysis[]>(SEED_WATER_PATHOGEN_ANALYSES);
  const [scanning, setScanning] = useState(false);

  const contaminatedCount = analyses.filter(a => !a.safeForDrinking).length;
  const safeCount = analyses.filter(a => a.safeForDrinking).length;
  const avgContamination = analyses.length > 0 
    ? Math.round(analyses.reduce((s, a) => s + a.contaminationLevelPercent, 0) / analyses.length) 
    : 0;

  const handleScanDipstick = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
    }, 1500);
  };

  const pathogenBadge = (p: string) => {
    if (p === 'Vibrio Cholerae') return 'bg-red-600 text-white animate-pulse';
    if (p === 'E. Coli') return 'bg-amber-100 text-amber-800 border border-amber-300';
    if (p === 'Arsenic High') return 'bg-purple-100 text-purple-800 border border-purple-300';
    return 'bg-emerald-100 text-emerald-800 border border-emerald-300';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center">
              <Droplets className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Field Waterborne Pathogen & Cholera Dipstick Analyzer</h2>
              <p className="text-xs text-slate-500">Mobile camera dipstick scanner for Vibrio Cholerae, E. Coli & Heavy Metals</p>
            </div>
          </div>
          <button
            onClick={handleScanDipstick}
            disabled={scanning}
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-2 transition disabled:opacity-50"
          >
            {scanning ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Scanning Test Strip...</span>
              </>
            ) : (
              <>
                <Camera className="w-4 h-4" />
                <span>Scan Chemical Dipstick</span>
              </>
            )}
          </button>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-teal-600">{analyses.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">SAMPLES SCANNED</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-red-600">{contaminatedCount}</div>
            <div className="text-[10px] text-slate-500 font-medium">CONTAMINATED SOURCES</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-emerald-600">{safeCount}</div>
            <div className="text-[10px] text-slate-500 font-medium">SAFE DRINKING WELLS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-amber-600">{avgContamination}%</div>
            <div className="text-[10px] text-slate-500 font-medium">AVG RISK INDEX</div>
          </div>
        </div>

        {/* Pathogen Alert Banner if cholera detected */}
        {contaminatedCount > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-red-900">PATHOGEN HAZARD DETECTED IN SHELTER WATER</h4>
              <p className="text-xs text-red-700 mt-0.5">
                Vibrio Cholerae pathogen detected in 1 flood shelter source. Water purification tablets (Halazone) must be dispatched immediately.
              </p>
            </div>
          </div>
        )}

        {/* Scanned Sample List */}
        <div className="space-y-4">
          {analyses.map(item => (
            <div key={item.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-sm transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <h3 className="font-bold text-slate-900 text-sm">{item.waterSourceLocation}</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{item.district} District | Tested: {item.testTimestamp}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${pathogenBadge(item.pathogenType)}`}>
                  {item.pathogenType}
                </span>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium">Microbial Contamination Load</span>
                  <span className={`font-black ${item.contaminationLevelPercent > 50 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {item.contaminationLevelPercent}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${item.contaminationLevelPercent > 50 ? 'bg-red-500' : 'bg-emerald-500'}`}
                    style={{ width: `${item.contaminationLevelPercent}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 flex-wrap text-xs bg-slate-50 p-2.5 rounded-lg">
                <div className="flex items-center gap-1.5">
                  {item.safeForDrinking ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  )}
                  <span className={item.safeForDrinking ? 'text-emerald-700 font-bold' : 'text-red-700 font-bold'}>
                    {item.safeForDrinking ? 'Safe For Drinking' : 'UNSAFE — DO NOT DRINK'}
                  </span>
                </div>
                <span className="text-slate-600 italic text-[11px]">{item.recommendedAction}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
