'use client';

import React, { useState } from 'react';
import { SEED_ANTI_VENOM_COLD_CHAIN_UNITS } from '@/lib/seed-data';
import { AntiVenomColdChainUnit } from '@/types';
import { Thermometer, BatteryCharging, AlertCircle, Anchor, ShieldCheck, MapPin } from 'lucide-react';

export default function AntiVenomColdChainMonitor() {
 const [units] = useState<AntiVenomColdChainUnit[]>(SEED_ANTI_VENOM_COLD_CHAIN_UNITS);

 const optimalCount = units.filter(u => u.storageStatus === 'OPTIMAL_COLD').length;
 const avgTemp = units.length > 0 
 ? (units.reduce((s, u) => s + u.currentTempCelsius, 0) / units.length).toFixed(1) 
 : '0';

 const statusBadge = (s: string) => {
 if (s === 'OPTIMAL_COLD') return 'bg-emerald-100 text-emerald-800 border border-emerald-300';
 if (s === 'WARNING_WARMING') return 'bg-amber-100 text-amber-800 border border-amber-300';
 return 'bg-red-600 text-white animate-pulse';
 };

 return (
 <div className="space-y-6">
 <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
 <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
 <div className="flex items-center gap-3">
 <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
 <Thermometer className="w-5 h-5 text-cyan-600" />
 </div>
 <div>
 <h2 className="text-lg font-bold text-slate-900">Anti-Venom Cold-Chain IoT Sensor Monitor</h2>
 <p className="text-xs text-slate-500">Real-time IoT thermal sensor monitoring (2–8°C) for boat-mounted anti-venom coolers</p>
 </div>
 </div>
 <span className="px-3 py-1 bg-cyan-100 text-cyan-800 text-xs font-bold rounded-full border border-cyan-200">
 Cold-Chain Active (2-8°C Target)</span>
 </div>

 {/* Stats */}
 <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
 <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
 <div className="text-xl font-black text-slate-900">{units.length}</div>
 <div className="text-[10px] text-slate-500 font-medium">ACTIVE COOLER UNITS</div>
 </div>
 <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
 <div className="text-xl font-black text-emerald-600">{optimalCount}</div>
 <div className="text-[10px] text-slate-500 font-medium">OPTIMAL COLD (2-8°C)</div>
 </div>
 <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
 <div className="text-xl font-black text-cyan-600">{avgTemp}°C</div>
 <div className="text-[10px] text-slate-500 font-medium">AVG COOLER TEMP</div>
 </div>
 <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
 <div className="text-xl font-black text-blue-600">91%</div>
 <div className="text-[10px] text-slate-500 font-medium">AVG BATTERY POWER</div>
 </div>
 </div>

 {/* Cooler Units Grid */}
 <div className="space-y-4">
 {units.map(u => (
 <div key={u.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-sm transition">
 <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
 <div>
 <div className="flex items-center gap-2">
 <Anchor className="w-4 h-4 text-cyan-600" />
 <h3 className="font-bold text-slate-900 text-sm">{u.assignedBoatName}</h3>
 </div>
 <p className="text-xs text-slate-500 mt-0.5">Unit Serial: {u.coolerUnitSerial} | {u.district} District</p>
 </div>
 <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${statusBadge(u.storageStatus)}`}>
 {u.storageStatus.replace(/_/g, ' ')}</span>
 </div>

 <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
 <div className="flex items-center gap-2">
 <Thermometer className="w-4 h-4 text-cyan-600" />
 <div>
 <div className="text-xs font-black text-slate-900">{u.currentTempCelsius}°C</div>
 <div className="text-[10px] text-slate-500">Storage Temp</div>
 </div>
 </div>

 <div className="flex items-center gap-2">
 <BatteryCharging className="w-4 h-4 text-emerald-600" />
 <div>
 <div className="text-xs font-black text-slate-900">{u.batteryPercent}%</div>
 <div className="text-[10px] text-slate-500">Solar Battery</div>
 </div>
 </div>

 <div className="flex items-center gap-2 col-span-2 md:col-span-1">
 <ShieldCheck className="w-4 h-4 text-blue-600" />
 <div>
 <div className="text-xs font-bold text-emerald-700">{u.lastAlertTime}</div>
 <div className="text-[10px] text-slate-500">Status Sync</div>
 </div>
 </div>
 </div>
 </div>
 ))}
 </div>
 </div>
 </div>
 );
}
