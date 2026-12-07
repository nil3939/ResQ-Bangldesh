'use client';

import React, { useState } from 'react';
import { SEED_AI_MATCHES } from '@/lib/seed-data';
import { AiMatchResult } from '@/types';
import { Cpu, Navigation, ShieldCheck, Zap, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function AiResourceMatcher() {
 const [matches, setMatches] = useState<AiMatchResult[]>(SEED_AI_MATCHES);
 const [dispatchedId, setDispatchedId] = useState<string | null>(null);

 const handleSelfDispatch = (id: string) => {
 setMatches(prev => prev.map(m => m.id === id ? { ...m, status: 'Self-Dispatched' } : m));
 setDispatchedId(id);
 setTimeout(() => setDispatchedId(null), 3000);
 };

 return (
 <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
 <Cpu className="w-6 h-6 animate-pulse" />
 </div>
 <div>
 <div className="flex items-center gap-2">
 <h3 className="font-bold text-slate-900 text-lg">AI Emergency Resource & Volunteer Matcher</h3>
 <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-200">
 Live AI Triage</span>
 </div>
 <p className="text-slate-500 text-sm">
 Real-time skill & gear proximity match engine pairing incoming citizen SOS requests with field volunteers.
 </p>
 </div>
 </div>
 <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600 font-medium">
 <Zap className="w-4 h-4 text-amber-500" />
 <span>Active Proximity Index: <b>Sylhet & Feni Sectors</b></span>
 </div>
 </div>

 {dispatchedId && (
 <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm flex items-center gap-2">
 <CheckCircle2 className="w-5 h-5 text-emerald-600" />
 <span><b>Dispatch Confirmed!</b> Command center notified. Live GPS route initialized on your mobile console.</span>
 </div>
 )}

 <div className="mt-6 grid grid-cols-1 gap-4">
 {matches.map((item) => (
 <div key={item.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-amber-400 transition-all">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
 <div className="space-y-2">
 <div className="flex items-center gap-3">
 <span className="bg-slate-900 text-amber-400 font-black text-xs px-2.5 py-1 rounded-md">
 {item.matchScore}% MATCH SCORE</span>
 <h4 className="font-bold text-slate-900 text-base">{item.citizenName}</h4>
 <span className="bg-red-100 text-red-700 font-medium text-xs px-2 py-0.5 rounded-md border border-red-200 flex items-center gap-1">
 <AlertTriangle className="w-3 h-3" /> {item.hazardType}</span>
 </div>
 <p className="text-sm text-slate-600 flex items-center gap-1.5">
 <Navigation className="w-4 h-4 text-amber-600 shrink-0" />
 <span><b>{item.locationArea}</b> ({item.district}) — Approx <b>{item.distanceKm} km</b> away</span>
 </p>

 <div className="flex flex-wrap items-center gap-2 pt-1">
 <span className="text-xs font-semibold text-slate-500">Required Skills:</span>
 {item.requiredSkills.map((sk, i) => (
 <span key={i} className="text-xs bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200 font-medium">
 {sk}</span>
 ))}
 <span className="text-xs font-semibold text-slate-500 ml-2">Required Gear:</span>
 {item.requiredGear.map((gr, i) => (
 <span key={i} className="text-xs bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200 font-medium">
 {gr}</span>
 ))}
 </div>
 </div>

 <div className="shrink-0 flex items-center gap-2">
 {item.status === 'Self-Dispatched' ? (
 <span className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-bold text-sm flex items-center gap-2 shadow-sm">
 <ShieldCheck className="w-4 h-4" /> En Route</span>
 ) : (
 <button
 onClick={() => handleSelfDispatch(item.id)}
 className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded-lg transition-colors shadow-sm flex items-center gap-2"
 >
 <Zap className="w-4 h-4" /> Self-Dispatch Rescue
 </button>
 )}
 </div>
 </div>
 </div>
 ))}
 </div>
 </div>
 );
}
