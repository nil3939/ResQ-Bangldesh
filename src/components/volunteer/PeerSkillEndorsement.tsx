'use client';

import React from 'react';
import { Star, Award } from 'lucide-react';

export function PeerSkillEndorsement() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
      <h2 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
        <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
        <span>Peer Skill Endorsements & Commander Reviews</span>
      </h2>
      <p className="text-xs text-slate-500 mb-4">Field recommendations written by team squad leaders.</p>

      <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-xs space-y-1">
        <p className="font-bold text-slate-900">Major Rafiqul Islam (Retd.) <span className="text-[10px] text-slate-500 font-normal">(Base Coordinator)</span></p>
        <p className="text-amber-900 font-semibold">Endorsed: Speedboat Navigation under 6kt currents</p>
        <p className="text-slate-600 italic">"Demonstrated exceptional boat handling and calm triage under pressure in Feni floods."</p>
      </div>
    </div>
  );
}
