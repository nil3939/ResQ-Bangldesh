'use client';

import React, { useState, useEffect } from 'react';
import { Anchor, BatteryCharging, CheckCircle2, ShieldAlert, Plus } from 'lucide-react';
import { GearItem } from '@/types';

export function EquipmentInventoryTracker() {
 const [gear, setGear] = useState<GearItem[]>([]);

 useEffect(() => {
 fetch('/api/volunteer/rides') // using seed store
 .then(() => {
 setGear([
 { id: '1', name: 'Rescue Speedboat #04 (15HP)', category: 'Boat', serialNumber: 'BOAT-RESQ-04', status: 'Available', batteryPercent: 95 },
 { id: '2', name: 'High-Pitch VHF Radio #12', category: 'Communication', serialNumber: 'RADIO-VHF-12', status: 'Checked Out', checkedOutTo: 'Rahim Uddin', checkedOutTime: '10:00 AM', batteryPercent: 88 },
 { id: '3', name: 'Heavy-Duty Waterproof Torch', category: 'Lighting', serialNumber: 'TORCH-LED-88', status: 'Available', batteryPercent: 100 },
 { id: '4', name: 'First Aid Medical Kit A1', category: 'First Aid', serialNumber: 'MED-KIT-A1', status: 'Available' }
 ]);
 });
 }, []);

 const handleCheckout = (id: string) => {
 setGear(prev => prev.map(g => g.id === id ? { ...g, status: 'Checked Out', checkedOutTo: 'You', checkedOutTime: 'Just now' } : g));
 };

 return (
 <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
 <h2 className="text-xl font-bold text-slate-900 mb-1">Equipment Inventory & Gear Checkout Locker</h2>
 <p className="text-xs text-slate-500 mb-6">Track life-saving gear, engines, radios, and medical kits checked out by team members.</p>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
 {gear.map(g => (
 <div key={g.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 flex flex-col justify-between">
 <div>
 <div className="flex items-center justify-between mb-2">
 <span className="font-mono text-[10px] font-bold text-slate-500">{g.serialNumber}</span>
 <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
 g.status === 'Available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
 }`}>
 {g.status}</span>
 </div>
 <h3 className="font-bold text-slate-900 text-sm">{g.name}</h3>
 {g.checkedOutTo && <p className="text-slate-500 mt-1">Checked out by: <strong className="text-slate-800">{g.checkedOutTo}</strong> ({g.checkedOutTime})</p>}
 </div>

 {g.status === 'Available' ? (
 <button onClick={() => handleCheckout(g.id)} className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition">
 Check Out Gear
 </button>
 ) : (
 <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 p-1.5 rounded text-center">
 Checked Out 
 </div>
 )}
 </div>
 ))}
 </div>
 </div>
 );
}
