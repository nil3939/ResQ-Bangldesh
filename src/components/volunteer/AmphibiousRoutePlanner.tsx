'use client';

import React, { useState } from 'react';
import { SEED_AMPHIBIOUS_ROUTES } from '@/lib/seed-data';
import { AmphibiousRoute } from '@/types';
import { Waves, Navigation, Anchor, Truck, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function AmphibiousRoutePlanner() {
 const [routes] = useState<AmphibiousRoute[]>(SEED_AMPHIBIOUS_ROUTES);

 return (
 <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8 font-sans">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600">
 <Waves className="w-6 h-6 animate-pulse" />
 </div>
 <div>
 <div className="flex items-center gap-2">
 <h3 className="font-bold text-slate-900 text-lg">Amphibious Water Depth Route Planner</h3>
 <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-blue-200">
 Flood Bathymetry</span>
 </div>
 <p className="text-slate-500 text-sm">
 Real-time flooded street bathymetry measuring water depth to select Speedboats vs Amphibious Trucks vs 4x4s.
 </p>
 </div>
 </div>
 </div>

 <div className="mt-6 space-y-4">
 {routes.map(rt => (
 <div key={rt.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-blue-400 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
 <div className="space-y-1.5">
 <div className="flex items-center gap-2">
 <span className="bg-slate-900 text-white font-mono text-xs font-bold px-2 py-0.5 rounded">
 {rt.district}</span>
 <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
 <Navigation className="w-3.5 h-3.5 text-blue-600" /> {rt.startLocation} → {rt.destination}</span>
 </div>

 <div className="flex items-center gap-3 flex-wrap">
 <span className="text-xs font-extrabold text-blue-900 bg-blue-100 px-3 py-1 rounded-full border border-blue-200">
 Water Depth: {rt.waterDepthFeet} Feet ({rt.roadSubmergedPercent}% Submerged)</span>
 <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 flex items-center gap-1">
 Recommended Vehicle: <b>{rt.recommendedVehicle}</b></span>
 </div>

 <p className="text-xs text-slate-600 italic bg-white p-2.5 rounded-lg border border-slate-200">
 "{rt.notes}"
 </p>
 </div>

 <div className="shrink-0">
 <span className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-sm">
 <CheckCircle2 className="w-4 h-4" /> Route Active</span>
 </div>
 </div>
 ))}
 </div>
 </div>
 );
}
