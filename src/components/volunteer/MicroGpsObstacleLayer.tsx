'use client';

import React, { useState } from 'react';
import { SEED_MICRO_GPS_OBSTACLES } from '@/lib/seed-data';
import { MicroGpsObstacle } from '@/types';
import { MapPin, AlertCircle, ThumbsUp, PlusCircle, Navigation, Anchor } from 'lucide-react';

export default function MicroGpsObstacleLayer() {
  const [obstacles, setObstacles] = useState<MicroGpsObstacle[]>(SEED_MICRO_GPS_OBSTACLES);

  const criticalBlocks = obstacles.filter(o => o.severity === 'CRITICAL_BLOCK').length;
  const totalConfirmations = obstacles.reduce((s, o) => s + o.confirmationsCount, 0);

  const handleConfirm = (id: string) => {
    setObstacles(prev =>
      prev.map(o => (o.id === id ? { ...o, confirmationsCount: o.confirmationsCount + 1 } : o))
    );
  };

  const severityBadge = (s: string) => {
    if (s === 'CRITICAL_BLOCK') return 'bg-red-600 text-white';
    if (s === 'PASSABLE_BOAT_ONLY') return 'bg-amber-100 text-amber-800 border border-amber-300';
    return 'bg-blue-100 text-blue-800 border border-blue-300';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <Navigation className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Crowdsourced Micro-GPS Obstacle & Culvert Live Layer</h2>
              <p className="text-xs text-slate-500">Live spatial pins for collapsed bridges, washed-away culverts & submerged obstacles</p>
            </div>
          </div>
          <button className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-2 transition">
            <PlusCircle className="w-4 h-4" />
            <span>Pin New Hazard Obstacle</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-amber-600">{obstacles.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">REPORTED OBSTACLES</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-red-600">{criticalBlocks}</div>
            <div className="text-[10px] text-slate-500 font-medium">CRITICAL ROAD BLOCKS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-blue-600">{totalConfirmations}</div>
            <div className="text-[10px] text-slate-500 font-medium">FIELD CONFIRMATIONS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-emerald-600">GPS Live</div>
            <div className="text-[10px] text-slate-500 font-medium">SPATIAL SYNC</div>
          </div>
        </div>

        {/* List of Obstacles */}
        <div className="space-y-4">
          {obstacles.map(item => (
            <div key={item.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-sm transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-500" />
                    <h3 className="font-bold text-slate-900 text-sm">{item.locationName}</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.district} District | {item.coordinates} | Reported by {item.reportedByCallsign}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${severityBadge(item.severity)}`}>
                  {item.severity.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 flex-wrap text-xs bg-slate-50 p-2.5 rounded-lg mt-3">
                <div className="flex items-center gap-2 text-slate-700">
                  <Anchor className="w-3.5 h-3.5 text-slate-400" />
                  <span>Obstacle: <strong className="text-slate-900">{item.obstacleType}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 text-[11px]">{item.confirmationsCount} squad confirmations</span>
                  <button
                    onClick={() => handleConfirm(item.id)}
                    className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold rounded-lg transition flex items-center gap-1.5 text-[11px]"
                  >
                    <ThumbsUp className="w-3 h-3 text-amber-500" />
                    <span>Confirm Hazard</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
