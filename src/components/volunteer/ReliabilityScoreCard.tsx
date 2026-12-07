'use client';

import React from 'react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';

export function ReliabilityScoreCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Volunteer Reliability Score</h2>
        <p className="text-xs text-slate-500">Calculated from 14 accepted missions vs 14 completed missions (0 no-shows).</p>
      </div>

      <div className="text-right">
        <p className="text-3xl font-black text-emerald-600">100%</p>
        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">Flawless Record</span>
      </div>
    </div>
  );
}
