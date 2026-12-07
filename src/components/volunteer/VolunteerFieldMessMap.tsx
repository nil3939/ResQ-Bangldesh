'use client';

import React, { useState } from 'react';
import { SEED_FIELD_MESS_STATIONS, SEED_RESCUE_BUDDIES, SEED_MEDICAL_TRIAGE } from '@/lib/seed-data';
import { FieldMessStation, RescueBuddyPair, MedicalTriageTag } from '@/types';
import { Utensils, Shield, HeartPulse, BatteryCharging, Bed, MapPin, Phone, CheckCircle2, AlertTriangle, Plus } from 'lucide-react';

export default function VolunteerFieldMessMap() {
 const [messStations, setMessStations] = useState<FieldMessStation[]>(SEED_FIELD_MESS_STATIONS);
 const [buddies, setBuddies] = useState<RescueBuddyPair[]>(SEED_RESCUE_BUDDIES);
 const [triageTags, setTriageTags] = useState<MedicalTriageTag[]>(SEED_MEDICAL_TRIAGE);

 const [activeSubTab, setActiveSubTab] = useState<'mess' | 'buddies' | 'triage'>('mess');
 const [showTriageModal, setShowTriageModal] = useState(false);

 // Form State for Triage
 const [patientIdTag, setPatientIdTag] = useState('');
 const [gender, setGender] = useState<'Male' | 'Female' | 'Child'>('Male');
 const [age, setAge] = useState('35');
 const [category, setCategory] = useState<'RED_CRITICAL' | 'YELLOW_URGENT' | 'GREEN_MINOR' | 'BLACK_DECEASED'>('RED_CRITICAL');
 const [injury, setInjury] = useState('');
 const [pulse, setPulse] = useState('110');
 const [spo2, setSpo2] = useState('94');
 const [locationFound, setLocationFound] = useState('');
 const [district, setDistrict] = useState('Feni');

 const handleCreateTriage = (e: React.FormEvent) => {
 e.preventDefault();
 if (!injury || !locationFound) return;

 const newTag: MedicalTriageTag = {
 id: `trg-${Date.now()}`,
 patientIdTag: `TAG-${category.substring(0, 3)}-${Math.floor(1000 + Math.random() * 9000)}`,
 gender,
 estimatedAge: parseInt(age) || 30,
 triageCategory: category,
 primaryInjury: injury,
 pulseRateBpm: parseInt(pulse) || 80,
 spo2Percent: parseInt(spo2) || 98,
 locationFound,
 district,
 loggedByVolunteerName: 'user',
 timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
 };

 setTriageTags([newTag, ...triageTags]);
 setShowTriageModal(false);
 setInjury('');
 setLocationFound('');
 };

 const handleBuddyCheckIn = (id: string) => {
 setBuddies(prev => prev.map(b => b.id === id ? { ...b, lastCheckInTime: 'Just now', safetyStatus: 'SAFE' } : b));
 };

 return (
 <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8 font-sans">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
 <Utensils className="w-6 h-6" />
 </div>
 <div>
 <div className="flex items-center gap-2">
 <h3 className="font-bold text-slate-900 text-lg">Volunteer Field Mess, Rest Camp & Triage Hub</h3>
 <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-200">
 Field Welfare & Medical</span>
 </div>
 <p className="text-slate-500 text-sm">
 Ration & meal stations for field volunteers, 30-min buddy safety watch, and medical triage tagging.
 </p>
 </div>
 </div>

 {/* Sub-tab Navigation */}
 <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200 shrink-0">
 <button
 onClick={() => setActiveSubTab('mess')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
 activeSubTab === 'mess' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
 }`}
 >
 <Utensils className="w-3.5 h-3.5 text-amber-500" /> Field Mess Map
 </button>
 <button
 onClick={() => setActiveSubTab('buddies')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
 activeSubTab === 'buddies' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
 }`}
 >
 <Shield className="w-3.5 h-3.5 text-blue-500" /> Buddy Safety Watch
 </button>
 <button
 onClick={() => setActiveSubTab('triage')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
 activeSubTab === 'triage' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
 }`}
 >
 <HeartPulse className="w-3.5 h-3.5 text-rose-500" /> Medical Triage Tagging
 </button>
 </div>
 </div>

 {/* TAB 1: FIELD MESS STATIONS */}
 {activeSubTab === 'mess' && (
 <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
 {messStations.map(st => (
 <div key={st.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-amber-400 transition-all">
 <div className="flex items-start justify-between gap-2 mb-3">
 <div>
 <h4 className="font-bold text-slate-900 text-base">{st.name}</h4>
 <p className="text-xs text-slate-500 font-medium">{st.locationArea} ({st.district})</p>
 </div>
 <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-2.5 py-1 rounded-md border border-emerald-300">
 {st.status.replace('_', ' ')}</span>
 </div>

 <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-2 mb-4">
 <div className="flex items-center justify-between font-bold text-slate-900">
 <span>Served Ration:</span>
 <span className="text-amber-600 font-extrabold">{st.mealType}</span>
 </div>
 <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center font-semibold">
 <div className="bg-amber-50 p-2 rounded-lg border border-amber-200">
 <span className="text-[10px] text-amber-800 block">Hot Servings</span>
 <span className="text-slate-900 font-black text-sm">{st.currentServingsAvailable} plates</span>
 </div>
 <div className="bg-blue-50 p-2 rounded-lg border border-blue-200">
 <span className="text-[10px] text-blue-800 block flex items-center justify-center gap-1">
 <Bed className="w-3 h-3" /> Rest Beds</span>
 <span className="text-slate-900 font-black text-sm">{st.restBedsAvailable} beds</span>
 </div>
 <div className="bg-purple-50 p-2 rounded-lg border border-purple-200">
 <span className="text-[10px] text-purple-800 block flex items-center justify-center gap-1">
 <BatteryCharging className="w-3 h-3" /> Charging</span>
 <span className="text-slate-900 font-black text-sm">{st.chargingPortsCount} ports</span>
 </div>
 </div>
 </div>

 <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 font-medium">
 <span>Managed by: <b>{st.managedByOrganization}</b></span>
 <span className="flex items-center gap-1 text-slate-900 font-bold"><Phone className="w-3.5 h-3.5 text-amber-500" /> {st.contactPhone}</span>
 </div>
 </div>
 ))}
 </div>
 )}

 {/* TAB 2: RESCUE BUDDY WATCH */}
 {activeSubTab === 'buddies' && (
 <div className="mt-6 space-y-4">
 <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 text-xs font-semibold flex items-center gap-2">
 <Shield className="w-4 h-4 text-blue-600 shrink-0" />
 <span>Buddy System: Every volunteer is paired for safety. If 30 minutes pass without check-in, an automated distress signal alerts the squad leader.</span>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {buddies.map(b => (
 <div key={b.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between gap-4">
 <div>
 <div className="flex items-center gap-2">
 <span className="text-xs font-bold text-slate-500">{b.squadName}</span>
 <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${
 b.safetyStatus === 'SAFE' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-red-100 text-red-800 border-red-300 animate-pulse'
 }`}>
 {b.safetyStatus}</span>
 </div>
 <h4 className="font-bold text-slate-900 text-base mt-1">
 {b.primaryVolunteerName} & {b.buddyVolunteerName}
 </h4>
 <p className="text-xs text-slate-500">District: {b.district} • Last Check-In: <b>{b.lastCheckInTime}</b></p>
 </div>

 <button
 onClick={() => handleBuddyCheckIn(b.id)}
 className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition shadow-sm flex items-center gap-1.5 shrink-0"
 >
 <CheckCircle2 className="w-4 h-4" /> Confirm Safe
 </button>
 </div>
 ))}
 </div>
 </div>
 )}

 {/* TAB 3: MEDICAL TRIAGE TAGGING */}
 {activeSubTab === 'triage' && (
 <div className="mt-6 space-y-4">
 <div className="flex items-center justify-between pb-2 border-b border-slate-100">
 <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
 <HeartPulse className="w-5 h-5 text-rose-600" /> Active Emergency Victim Triage Log
 </h4>
 <button
 onClick={() => setShowTriageModal(true)}
 className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs rounded-lg transition shadow-sm flex items-center gap-1.5"
 >
 <Plus className="w-4 h-4" /> Create Victim Triage Tag
 </button>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {triageTags.map(tg => (
 <div key={tg.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
 <div>
 <div className="flex items-center justify-between gap-2 mb-2">
 <span className="font-mono text-xs font-bold text-slate-900">{tg.patientIdTag}</span>
 <span className={`text-xs font-black px-2.5 py-1 rounded-md border ${
 tg.triageCategory === 'RED_CRITICAL' ? 'bg-red-600 text-white border-red-700 animate-pulse' :
 tg.triageCategory === 'YELLOW_URGENT' ? 'bg-amber-100 text-amber-900 border-amber-300' :
 'bg-emerald-100 text-emerald-800 border-emerald-300'
 }`}>
 {tg.triageCategory.replace('_', ' ')}</span>
 </div>

 <h5 className="font-bold text-slate-900 text-sm">{tg.gender} (Approx {tg.estimatedAge} yrs)</h5>
 <p className="text-xs text-rose-700 font-semibold bg-rose-50 p-2 rounded-lg border border-rose-200 my-2">
 Primary Trauma: {tg.primaryInjury}
 </p>

 <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
 <div className="p-2 bg-white rounded border border-slate-200">
 Pulse: <b>{tg.pulseRateBpm} BPM</b>
 </div>
 <div className="p-2 bg-white rounded border border-slate-200">
 SpO2: <b>{tg.spo2Percent}%</b>
 </div>
 </div>
 </div>

 <div className="pt-3 border-t border-slate-200 mt-3 text-xs text-slate-500 flex items-center justify-between">
 <span>Found: <b>{tg.locationFound}</b></span>
 <span>Logged by: <b>{tg.loggedByVolunteerName}</b></span>
 </div>
 </div>
 ))}
 </div>
 </div>
 )}

 {/* Triage Tag Modal */}
 {showTriageModal && (
 <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
 <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 animate-in fade-in zoom-in duration-200">
 <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
 <HeartPulse className="w-5 h-5 text-rose-600" /> Create Patient Triage Tag
 </h3>
 <form onSubmit={handleCreateTriage} className="space-y-4">
 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Gender / Demographic</label>
 <select
 value={gender}
 onChange={e => setGender(e.target.value as any)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-rose-500"
 >
 <option value="Male">Male</option>
 <option value="Female">Female</option>
 <option value="Child">Child</option>
 </select>
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Age</label>
 <input
 type="number"
 value={age}
 onChange={e => setAge(e.target.value)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-rose-500"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Triage Priority Category</label>
 <select
 value={category}
 onChange={e => setCategory(e.target.value as any)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold focus:outline-rose-500"
 >
 <option value="RED_CRITICAL"> RED CRITICAL (Immediate Life Support)</option>
 <option value="YELLOW_URGENT"> YELLOW URGENT (Delayed Triage)</option>
 <option value="GREEN_MINOR"> GREEN MINOR (Walk-in Care)</option>
 <option value="BLACK_DECEASED">⬛ BLACK (Deceased)</option>
 </select>
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Injury / Clinical Condition</label>
 <input
 type="text"
 required
 value={injury}
 onChange={e => setInjury(e.target.value)}
 placeholder="e.g. Head Trauma & Severe Hypothermia"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-rose-500"
 />
 </div>

 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Pulse Rate (BPM)</label>
 <input
 type="number"
 value={pulse}
 onChange={e => setPulse(e.target.value)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-rose-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">SpO2 Oxygen (%)</label>
 <input
 type="number"
 value={spo2}
 onChange={e => setSpo2(e.target.value)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-rose-500"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Location Victim Was Found</label>
 <input
 type="text"
 required
 value={locationFound}
 onChange={e => setLocationFound(e.target.value)}
 placeholder="e.g. Parshuram Canal Bank"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-rose-500"
 />
 </div>

 <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
 <button
 type="button"
 onClick={() => setShowTriageModal(false)}
 className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-50"
 >
 Cancel
 </button>
 <button
 type="submit"
 className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-sm"
 >
 Save Patient Tag
 </button>
 </div>
 </form>
 </div>
 </div>
 )}
 </div>
 );
}
