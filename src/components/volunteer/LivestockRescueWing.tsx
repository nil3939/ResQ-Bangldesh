'use client';

import React, { useState } from 'react';
import { SEED_LIVESTOCK_TASKS } from '@/lib/seed-data';
import { LivestockRescueTask } from '@/types';
import { ShieldAlert, Plus, CheckCircle, Navigation, Anchor } from 'lucide-react';

export default function LivestockRescueWing() {
 const [tasks, setTasks] = useState<LivestockRescueTask[]>(SEED_LIVESTOCK_TASKS);
 const [showAddModal, setShowAddModal] = useState(false);

 // Form
 const [farmerName, setFarmerName] = useState('');
 const [contactPhone, setContactPhone] = useState('');
 const [district, setDistrict] = useState('Feni');
 const [locationArea, setLocationArea] = useState('');
 const [animalType, setAnimalType] = useState<'Cattle/Cows' | 'Goats/Sheep' | 'Poultry/Ducks'>('Cattle/Cows');
 const [headCount, setHeadCount] = useState('6');
 const [transportMethod, setTransportMethod] = useState<'Livestock Boat Trailer' | 'Tractor Float' | 'High-Ground Herding'>('Livestock Boat Trailer');

 const handleCreateTask = (e: React.FormEvent) => {
 e.preventDefault();
 if (!farmerName || !contactPhone) return;

 const newTask: LivestockRescueTask = {
 id: `lsk-${Date.now()}`,
 farmerName,
 contactPhone,
 district,
 locationArea: locationArea || 'Disaster Zone',
 animalType,
 headCount: parseInt(headCount) || 1,
 assignedMujibKillaName: `Feni High-Ground Mujib Killa Shelter`,
 transportMethod,
 volunteerSquadAssigned: 'Bravo Rescue Unit',
 status: 'Pending Rescue',
 createdAt: 'Just now'
 };

 setTasks([newTask, ...tasks]);
 setShowAddModal(false);
 setFarmerName('');
 setContactPhone('');
 };

 const markRescued = (id: string) => {
 setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'Safe at Killa' } : t));
 };

 return (
 <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-700">
 <Anchor className="w-6 h-6" />
 </div>
 <div>
 <div className="flex items-center gap-2">
 <h3 className="font-bold text-slate-900 text-lg">Livestock & Agricultural Asset Rescue Wing</h3>
 <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-200">
 Mujib Killa Evacuation</span>
 </div>
 <p className="text-slate-500 text-sm">
 Evacuation dispatch for rural cattle, goats, and poultry to elevated Mujib Killa shelters to protect livelihoods.
 </p>
 </div>
 </div>

 <button
 onClick={() => setShowAddModal(true)}
 className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded-lg transition-colors shadow-sm flex items-center gap-2 shrink-0"
 >
 <Plus className="w-4 h-4" /> Request Livestock Transport
 </button>
 </div>

 <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
 {tasks.map(t => (
 <div key={t.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-amber-400 transition-all flex flex-col justify-between">
 <div>
 <div className="flex items-start justify-between gap-2 mb-3">
 <div>
 <h4 className="font-bold text-slate-900 text-base">{t.farmerName}</h4>
 <p className="text-xs text-slate-500 font-medium">Phone: <b>{t.contactPhone}</b> • {t.district}</p>
 </div>
 <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full border ${
 t.status === 'Pending Rescue' ? 'bg-amber-100 text-amber-800 border-amber-300' :
 t.status === 'In Transit' ? 'bg-blue-100 text-blue-800 border-blue-300' :
 'bg-emerald-100 text-emerald-800 border-emerald-300'
 }`}>
 {t.status}</span>
 </div>

 <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1.5 mb-3">
 <div className="flex items-center justify-between font-bold text-slate-900">
 <span>Animal Asset: {t.animalType}</span>
 <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-mono">{t.headCount} Head</span>
 </div>
 <div className="text-slate-600">
 Transport Fleet: <b>{t.transportMethod}</b>
 </div>
 <div className="text-slate-600">
 Refuge Target: <b>{t.assignedMujibKillaName}</b>
 </div>
 </div>
 </div>

 <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
 <span className="text-slate-500">Squad: <b>{t.volunteerSquadAssigned}</b></span>
 {t.status !== 'Safe at Killa' && (
 <button
 onClick={() => markRescued(t.id)}
 className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-md transition-colors flex items-center gap-1"
 >
 <CheckCircle className="w-3.5 h-3.5" /> Mark Safe at Killa
 </button>
 )}
 </div>
 </div>
 ))}
 </div>

 {/* Add Modal */}
 {showAddModal && (
 <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
 <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 animate-in fade-in zoom-in duration-200">
 <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
 Request Livestock Evacuation & Killa Transport
 </h3>
 <form onSubmit={handleCreateTask} className="space-y-4">
 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Farmer Name</label>
 <input
 type="text"
 required
 value={farmerName}
 onChange={e => setFarmerName(e.target.value)}
 placeholder="e.g. Abul Hashem"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Phone</label>
 <input
 type="text"
 required
 value={contactPhone}
 onChange={e => setContactPhone(e.target.value)}
 placeholder="+880 1700-000000"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
 </div>
 </div>

 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">District</label>
 <input
 type="text"
 value={district}
 onChange={e => setDistrict(e.target.value)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Village / Char Location</label>
 <input
 type="text"
 value={locationArea}
 onChange={e => setLocationArea(e.target.value)}
 placeholder="e.g. Parshuram Char Land"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
 </div>
 </div>

 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Livestock Type</label>
 <select
 value={animalType}
 onChange={e => setAnimalType(e.target.value as any)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 >
 <option value="Cattle/Cows">Cattle / Cows</option>
 <option value="Goats/Sheep">Goats / Sheep</option>
 <option value="Poultry/Ducks">Poultry / Ducks</option>
 </select>
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Head Count</label>
 <input
 type="number"
 value={headCount}
 onChange={e => setHeadCount(e.target.value)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Evacuation Vehicle Needed</label>
 <select
 value={transportMethod}
 onChange={e => setTransportMethod(e.target.value as any)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 >
 <option value="Livestock Boat Trailer">Livestock Boat Trailer (Water Inundated)</option>
 <option value="Tractor Float">Tractor Float (Muddy Road)</option>
 <option value="High-Ground Herding">High-Ground Herding Escort</option>
 </select>
 </div>

 <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
 <button
 type="button"
 onClick={() => setShowAddModal(false)}
 className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-50"
 >
 Cancel
 </button>
 <button
 type="submit"
 className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-sm"
 >
 Submit Rescue Dispatch
 </button>
 </div>
 </form>
 </div>
 </div>
 )}
 </div>
 );
}
