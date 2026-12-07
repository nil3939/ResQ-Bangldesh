'use client';

import React, { useState } from 'react';
import { ShieldCheck, Activity, AlertTriangle, Radio, CheckCircle, Clock, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { AvailabilityStatus } from '@/types';

interface VolunteerHeaderProps {
 onTriggerSos: () => void;
}

export function VolunteerHeader({ onTriggerSos }: VolunteerHeaderProps) {
 const { currentUser, login } = useApp();
 const [availability, setAvailability] = useState<AvailabilityStatus>(currentUser?.availability || 'Available');

 const handleAvailabilityChange = (newStatus: AvailabilityStatus) => {
 setAvailability(newStatus);
 if (currentUser) {
 login({ ...currentUser, availability: newStatus });
 }
 };

 return (
 <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl mb-8">
 <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
 <div className="flex items-center gap-4">
 <div className="relative">
 <img
 src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
 alt={currentUser?.name || 'Volunteer'}
 className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500/50 shadow-md"
 />
 <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-slate-900 rounded-full flex items-center justify-center">
 <CheckCircle className="w-3 h-3 text-slate-950" /></span>
 </div>

 <div>
 <div className="flex items-center gap-3 flex-wrap">
 <h1 className="text-2xl font-bold text-white tracking-tight">{currentUser?.name || 'Rudra Arindom Niloy'}</h1>
 <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-xs font-semibold text-emerald-400">
 <ShieldCheck className="w-3.5 h-3.5" />
 Verified Volunteer</span>
 </div>
 <p className="text-xs text-slate-400 mt-1 flex items-center gap-3">
 <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-500" /> {currentUser?.district || 'Chittagong'} Base Camp</span>
 <span>•</span>
 <span>NID: *******1234</span>
 <span>•</span>
 <span className="text-emerald-400 font-semibold">98% Reliability Score</span>
 </p>
 </div>
 </div>

 <div className="flex items-center gap-3 flex-wrap w-full lg:w-auto">
 {/* Availability status dropdown */}
 <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-1 flex items-center gap-1">
 <button
 onClick={() => handleAvailabilityChange('Available')}
 className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
 availability === 'Available' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
 }`}
 >
 Available
 </button>
 <button
 onClick={() => handleAvailabilityChange('Busy')}
 className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
 availability === 'Busy' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
 }`}
 >
 Busy
 </button>
 <button
 onClick={() => handleAvailabilityChange('On Emergency Duty')}
 className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
 availability === 'On Emergency Duty' ? 'bg-red-600 text-white shadow-md animate-pulse' : 'text-slate-400 hover:text-white'
 }`}
 >
 Emergency Duty
 </button>
 </div>

 <button
 onClick={onTriggerSos}
 className="px-4 py-2.5 bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-400 font-bold rounded-2xl text-xs flex items-center gap-2 transition"
 >
 <AlertTriangle className="w-4 h-4 text-red-400 animate-bounce" />
 <span>Volunteer SOS</span>
 </button>
 </div>
 </div>
 </div>
 );
}
