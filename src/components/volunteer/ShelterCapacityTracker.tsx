'use client';

import React, { useState } from 'react';
import { SEED_SHELTER_SENSORS } from '@/lib/seed-data';
import { ShelterSensorData } from '@/types';
import { Home, Users, AlertOctagon, Droplets, Heart, Shield, RefreshCw } from 'lucide-react';

export default function ShelterCapacityTracker() {
 const [shelters, setShelters] = useState<ShelterSensorData[]>(SEED_SHELTER_SENSORS);

 return (
 <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600">
 <Home className="w-6 h-6" />
 </div>
 <div>
 <div className="flex items-center gap-2">
 <h3 className="font-bold text-slate-900 text-lg">Live Shelter Capacity & Inventory Matrix</h3>
 <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-blue-200">
 Real-Time Telemetry</span>
 </div>
 <p className="text-slate-500 text-sm">
 Live capacity monitoring, female-safe room status, water reserves, and infant nutrition inventory across shelters.
 </p>
 </div>
 </div>
 </div>

 <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
 {shelters.map(s => {
 const ratio = Math.round((s.occupancy / s.capacity) * 100);
 const isFull = ratio >= 100;
 return (
 <div key={s.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-blue-400 transition-all">
 <div className="flex items-center justify-between gap-2 mb-3">
 <div>
 <h4 className="font-bold text-slate-900 text-base">{s.shelterName}</h4>
 <p className="text-xs text-slate-500 font-medium">{s.district} Sector • Last updated: {s.lastUpdated}</p>
 </div>
 <span className={`text-xs font-black px-2.5 py-1 rounded-md border ${
 isFull ? 'bg-red-600 text-white border-red-700 animate-pulse' :
 s.status === 'Near Capacity' ? 'bg-amber-100 text-amber-800 border-amber-300' :
 'bg-emerald-100 text-emerald-800 border-emerald-300'
 }`}>
 {ratio}% OCCUPIED ({s.status})</span>
 </div>

 {/* Progress bar */}
 <div className="mb-4">
 <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
 <span>Occupancy: {s.occupancy} Evacuees</span>
 <span>Max Limit: {s.capacity}</span>
 </div>
 <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
 <div
 className={`h-full transition-all duration-500 ${
 isFull ? 'bg-red-600' : ratio > 80 ? 'bg-amber-500' : 'bg-emerald-500'
 }`}
 style={{ width: `${Math.min(100, ratio)}%` }}
 />
 </div>
 </div>

 {/* Inventory Indicators */}
 <div className="grid grid-cols-2 gap-2 text-xs font-semibold mb-4">
 <div className="p-2 bg-white rounded-lg border border-slate-200 flex items-center gap-2">
 <Users className="w-4 h-4 text-blue-600" />
 <span>Sanitation Toilets: <b>{s.toiletCount} units</b></span>
 </div>
 <div className="p-2 bg-white rounded-lg border border-slate-200 flex items-center gap-2">
 <Shield className="w-4 h-4 text-emerald-600" />
 <span>Female Zone: <b>{s.femaleSafeZoneAvailable ? ' Available' : ' Full'}</b></span>
 </div>
 <div className="p-2 bg-white rounded-lg border border-slate-200 flex items-center gap-2">
 <Heart className="w-4 h-4 text-rose-600" />
 <span>Baby Food Stock: <b>{s.infantFoodStockDays} days left</b></span>
 </div>
 <div className="p-2 bg-white rounded-lg border border-slate-200 flex items-center gap-2">
 <Droplets className="w-4 h-4 text-cyan-600" />
 <span>Safe Water: <b>{s.waterSupplyLitres} Litres</b></span>
 </div>
 </div>

 <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
 <span>Medical In-Charge: <b>{s.medicalOfficerName}</b></span>
 {isFull && (
 <span className="text-red-600 font-bold flex items-center gap-1">
 <AlertOctagon className="w-4 h-4" /> Redirect Evacuees</span>
 )}
 </div>
 </div>
 );
 })}
 </div>
 </div>
 );
}
