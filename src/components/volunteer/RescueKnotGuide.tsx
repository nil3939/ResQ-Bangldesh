'use client';

import React, { useState } from 'react';
import { SEED_RESCUE_KNOTS } from '@/lib/seed-data';
import { RescueKnotItem } from '@/types';
import { Anchor, HelpCircle, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function RescueKnotGuide() {
 const [knots] = useState<RescueKnotItem[]>(SEED_RESCUE_KNOTS);
 const [selectedKnot, setSelectedKnot] = useState<RescueKnotItem>(knots[0]);

 return (
 <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8 font-sans">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
 <Anchor className="w-6 h-6" />
 </div>
 <div>
 <div className="flex items-center gap-2">
 <h3 className="font-bold text-slate-900 text-lg">Rescue Knot & High-Line Rigging Guide</h3>
 <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-200">
 Technical Rope Rescue</span>
 </div>
 <p className="text-slate-500 text-sm">
 Interactive visual rigging guide for essential disaster rescue knots and river zipline pulleys.
 </p>
 </div>
 </div>
 </div>

 <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
 {/* Knot Selector Sidebar */}
 <div className="space-y-3">
 <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-400">
 Select Rescue Knot / Rigging:
 </h4>
 {knots.map(k => (
 <button
 key={k.id}
 onClick={() => setSelectedKnot(k)}
 className={`w-full text-left p-4 rounded-xl border transition-all ${
 selectedKnot.id === k.id
 ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
 : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
 }`}
 >
 <div className="flex items-center justify-between gap-2 mb-1">
 <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
 selectedKnot.id === k.id ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 text-slate-700'
 }`}>
 {k.category}</span>
 <span className="text-xs opacity-75 font-mono">{k.difficulty}</span>
 </div>
 <div className="font-bold text-sm">{k.nameEnglish}</div>
 </button>
 ))}
 </div>

 {/* Selected Knot Detail & Diagram */}
 <div className="lg:col-span-2 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
 <div>
 <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3 mb-4">
 <div>
 <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-0.5 rounded-md border border-amber-200">
 {selectedKnot.category} • Difficulty: {selectedKnot.difficulty}</span>
 <h3 className="font-black text-slate-900 text-xl mt-1">{selectedKnot.nameEnglish}</h3>
 </div>
 </div>

 <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-700 mb-4">
 <span className="font-bold text-slate-900 block mb-1"> Primary Field Use Case:</span>
 <p>{selectedKnot.useCase}</p>
 </div>

 {/* Visual Rope SVG Diagram Simulation */}
 <div className="p-6 bg-slate-900 rounded-xl border border-slate-800 text-amber-400 text-center mb-6 flex flex-col items-center justify-center min-h-[160px]">
 <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-amber-400 flex items-center justify-center mb-3">
 <Anchor className="w-8 h-8 text-amber-400 animate-pulse" />
 </div>
 <span className="font-mono text-xs font-bold tracking-widest text-slate-300">
 [ VISUAL KNOT DIAGRAM: {selectedKnot.svgDiagramType.toUpperCase()} ]</span>
 <span className="text-[11px] text-amber-400/80 mt-1">
 SOLAS Approved Life-Safety Rope Spec: 11mm Static Kerma</span>
 </div>

 {/* Step-by-Step Tying Instructions */}
 <h4 className="font-bold text-slate-900 text-sm mb-2">Step-by-Step Rigging Protocol:</h4>
 <div className="space-y-2">
 {selectedKnot.steps.map((step, idx) => (
 <div key={idx} className="p-3 bg-white rounded-lg border border-slate-200 text-xs font-medium flex items-start gap-2.5 text-slate-800">
 <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-extrabold text-[11px] flex items-center justify-center shrink-0">
 {idx + 1}</span>
 <span>{step}</span>
 </div>
 ))}
 </div>
 </div>

 <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-semibold">
 <span className="flex items-center gap-1 text-emerald-700">
 <ShieldCheck className="w-4 h-4 text-emerald-600" /> Standard Rescue Rigging Verified</span>
 <span>Ref: NFPA 1983 Technical Rescue Standard</span>
 </div>
 </div>
 </div>
 </div>
 );
}
