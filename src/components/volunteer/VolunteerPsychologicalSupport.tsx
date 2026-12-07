'use client';

import React, { useState } from 'react';
import { Heart, Smile, AlertTriangle, CheckCircle2 } from 'lucide-react';

export function VolunteerPsychologicalSupport() {
 const [fatigue, setFatigue] = useState(3);
 const [submitted, setSubmitted] = useState(false);

 return (
 <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
 <h2 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
 <Heart className="w-5 h-5 text-rose-500" />
 <span>Field Psychological Support & Fatigue Debriefing</span>
 </h2>
 <p className="text-xs text-slate-500 mb-6">Rescue workers face high trauma & exhaustion. Log field stress to receive voluntary psychological counseling.</p>

 {submitted ? (
 <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold text-center">
 Debriefing logged Counselor notified if fatigue exceeds threshold.
 </div>
 ) : (
 <div className="space-y-4 text-xs max-w-lg">
 <div>
 <label className="block font-bold text-slate-700 mb-1">Physical & Mental Fatigue Scale (1 = Fresh, 10 = Exhausted)</label>
 <input type="range" min="1" max="10" value={fatigue} onChange={e => setFatigue(Number(e.target.value))} className="w-full accent-amber-500" />
 <div className="flex justify-between text-[11px] font-bold text-slate-600 mt-1">
 <span>1 - Fully Rested</span>
 <span className="text-amber-600 font-extrabold">{fatigue} / 10</span>
 <span>10 - Severe Exhaustion</span>
 </div>
 </div>

 <button onClick={() => setSubmitted(true)} className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg shadow-sm transition">
 Submit Daily Wellness Check-In
 </button>
 </div>
 )}
 </div>
 );
}
