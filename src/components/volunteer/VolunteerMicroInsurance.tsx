'use client';

import React, { useState } from 'react';
import { ShieldCheck, DollarSign, CheckCircle2 } from 'lucide-react';

export function VolunteerMicroInsurance() {
 const [claimed, setClaimed] = useState(false);

 return (
 <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
 <div className="flex items-center justify-between mb-4">
 <div>
 <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
 <ShieldCheck className="w-5 h-5 text-emerald-600" />
 <span>Volunteer Injury Micro-Insurance & Medical Fund</span>
 </h2>
 <p className="text-xs text-slate-500 mt-0.5">Active coverage policy covering field injuries, hospital admission & emergency family stipends.</p>
 </div>
 <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-extrabold text-xs rounded-full border border-emerald-300">
 Active Policy Coverage</span>
 </div>

 {claimed ? (
 <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold text-center">
 Medical Claim Submitted BDT 7,500 disbursement approved for Feni Sadar Hospital treatment.
 </div>
 ) : (
 <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
 <div>
 <p className="font-bold text-slate-900">Need to file a field injury medical claim?</p>
 <p className="text-slate-500">Instant approval up to BDT 25,000 for emergency treatment received during official rescue duty.</p>
 </div>
 <button onClick={() => setClaimed(true)} className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg shadow-2xs transition">
 File Injury Claim
 </button>
 </div>
 )}
 </div>
 );
}
