'use client';

import React, { useState } from 'react';
import { SEED_REUNIFICATION_CASES } from '@/lib/seed-data';
import { ReunificationCase } from '@/types';
import { Search, UserCheck, Heart, UserX, Plus, Filter, Phone, CheckCircle } from 'lucide-react';

export default function MissingPersonsHub() {
 const [cases, setCases] = useState<ReunificationCase[]>(SEED_REUNIFICATION_CASES);
 const [filterStatus, setFilterStatus] = useState<'ALL' | 'MISSING' | 'SHELTERED' | 'FOUND_REUNITED'>('ALL');
 const [showAddModal, setShowAddModal] = useState(false);

 // New Case Form
 const [personName, setPersonName] = useState('');
 const [age, setAge] = useState('');
 const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
 const [status, setStatus] = useState<'MISSING' | 'SHELTERED'>('SHELTERED');
 const [district, setDistrict] = useState('Feni');
 const [shelterName, setShelterName] = useState('');
 const [clothing, setClothing] = useState('');
 const [contact, setContact] = useState('');

 const filtered = cases.filter(c => filterStatus === 'ALL' || c.status === filterStatus);

 const handleCreateCase = (e: React.FormEvent) => {
 e.preventDefault();
 if (!personName || !contact) return;

 const newEntry: ReunificationCase = {
 id: `reun-${Date.now()}`,
 personName,
 age: parseInt(age) || 0,
 gender,
 status,
 lastKnownDistrict: district,
 shelterName: shelterName || undefined,
 clothingDescription: clothing || 'N/A',
 reporterContact: contact,
 reportedDate: new Date().toISOString().split('T')[0]
 };

 setCases([newEntry, ...cases]);
 setShowAddModal(false);
 setPersonName('');
 setContact('');
 };

 const markReunited = (id: string) => {
 setCases(prev => prev.map(c => c.id === id ? { ...c, status: 'FOUND_REUNITED' } : c));
 };

 return (
 <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-600">
 <Heart className="w-6 h-6 animate-pulse" />
 </div>
 <div>
 <div className="flex items-center gap-2">
 <h3 className="font-bold text-slate-900 text-lg">Missing Persons & Family Reunification Hub</h3>
 <span className="bg-rose-100 text-rose-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-rose-200">
 Shelter Matching</span>
 </div>
 <p className="text-slate-500 text-sm">
 Cross-reference displaced disaster victims, lost children, and elderly evacuees across rescue shelters.
 </p>
 </div>
 </div>

 <button
 onClick={() => setShowAddModal(true)}
 className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-sm rounded-lg transition-colors shadow-sm flex items-center gap-2 shrink-0"
 >
 <Plus className="w-4 h-4" /> Log Found / Missing Person
 </button>
 </div>

 {/* Filter Tabs */}
 <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-100">
 <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-2">
 <Filter className="w-3.5 h-3.5" /> Status Filter:</span>
 {(['ALL', 'MISSING', 'SHELTERED', 'FOUND_REUNITED'] as const).map(tab => (
 <button
 key={tab}
 onClick={() => setFilterStatus(tab)}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
 filterStatus === tab
 ? 'bg-slate-900 text-white shadow-sm'
 : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
 }`}
 >
 {tab === 'ALL' && 'All Cases'}
 {tab === 'MISSING' && ' Missing Reports'}
 {tab === 'SHELTERED' && ' Sheltered (Unmatched)'}
 {tab === 'FOUND_REUNITED' && ' Reunited Families'}
 </button>
 ))}
 </div>

 {/* Cards Grid */}
 <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
 {filtered.map(c => (
 <div key={c.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-slate-400 transition-all flex flex-col justify-between">
 <div>
 <div className="flex items-start justify-between gap-2 mb-3">
 <div>
 <h4 className="font-bold text-slate-900 text-base">{c.personName}</h4>
 <p className="text-xs text-slate-500 font-medium">Age: {c.age} yrs • {c.gender} • District: <b>{c.lastKnownDistrict}</b></p>
 </div>
 <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full border ${
 c.status === 'MISSING' ? 'bg-red-100 text-red-700 border-red-200' :
 c.status === 'SHELTERED' ? 'bg-blue-100 text-blue-800 border-blue-200' :
 'bg-emerald-100 text-emerald-800 border-emerald-200'
 }`}>
 {c.status}</span>
 </div>

 {c.shelterName && (
 <div className="mb-2 p-2 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900 font-semibold">
 Current Location: {c.shelterName}
 </div>
 )}

 <p className="text-xs text-slate-600 mb-3 bg-white p-2.5 rounded-lg border border-slate-200 italic">
 "{c.clothingDescription}"
 </p>
 </div>

 <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
 <div className="text-slate-600 flex items-center gap-1 font-medium">
 <Phone className="w-3.5 h-3.5 text-slate-400" />
 <span>Contact: <b>{c.reporterContact}</b></span>
 </div>

 {c.status !== 'FOUND_REUNITED' && (
 <button
 onClick={() => markReunited(c.id)}
 className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-md transition-colors flex items-center gap-1 text-xs"
 >
 <CheckCircle className="w-3.5 h-3.5" /> Mark Reunited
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
 Log Person to Reunification Database
 </h3>
 <form onSubmit={handleCreateCase} className="space-y-4">
 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
 <input
 type="text"
 required
 value={personName}
 onChange={e => setPersonName(e.target.value)}
 placeholder="e.g. Tanvir Hossain"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Age</label>
 <input
 type="number"
 value={age}
 onChange={e => setAge(e.target.value)}
 placeholder="e.g. 7"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
 </div>
 </div>

 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
 <select
 value={gender}
 onChange={e => setGender(e.target.value as any)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 >
 <option value="Male">Male</option>
 <option value="Female">Female</option>
 <option value="Other">Other</option>
 </select>
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Record Status</label>
 <select
 value={status}
 onChange={e => setStatus(e.target.value as any)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 >
 <option value="SHELTERED">Sheltered at Refuge</option>
 <option value="MISSING">Missing Report</option>
 </select>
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
 <label className="block text-xs font-semibold text-slate-700 mb-1">Shelter Name (If Sheltered)</label>
 <input
 type="text"
 value={shelterName}
 onChange={e => setShelterName(e.target.value)}
 placeholder="e.g. Feni Pilot High School"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Clothing / Identifying Marks</label>
 <textarea
 rows={2}
 value={clothing}
 onChange={e => setClothing(e.target.value)}
 placeholder="e.g. Blue t-shirt, yellow shorts, mole on left arm..."
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Reporter / Guardian Contact Phone</label>
 <input
 type="text"
 required
 value={contact}
 onChange={e => setContact(e.target.value)}
 placeholder="+880 1700-000000"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
 />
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
 className="px-4 py-2 bg-slate-900 text-amber-400 font-bold rounded-lg text-sm hover:bg-slate-800"
 >
 Save Case
 </button>
 </div>
 </form>
 </div>
 </div>
 )}
 </div>
 );
}
