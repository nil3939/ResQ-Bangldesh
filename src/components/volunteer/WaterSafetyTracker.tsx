'use client';

import React, { useState } from 'react';
import { SEED_TUBE_WELL_RECORDS } from '@/lib/seed-data';
import { TubeWellSafetyRecord } from '@/types';
import { Droplets, CheckCircle2, AlertTriangle, Plus, ShieldCheck, MapPin } from 'lucide-react';

export default function WaterSafetyTracker() {
 const [records, setRecords] = useState<TubeWellSafetyRecord[]>(SEED_TUBE_WELL_RECORDS);
 const [showLogModal, setShowLogModal] = useState(false);

 // Form
 const [tubeWellId, setTubeWellId] = useState('');
 const [areaLocation, setAreaLocation] = useState('');
 const [district, setDistrict] = useState('Feni');
 const [status, setStatus] = useState<'Safe Drinking' | 'High Salinity' | 'Contaminated (Cholera/Arsenic)'>('Safe Drinking');
 const [phLevel, setPhLevel] = useState('7.1');
 const [turbidity, setTurbidity] = useState('1.2');
 const [tablets, setTablets] = useState('150');

 const handleCreateRecord = (e: React.FormEvent) => {
 e.preventDefault();
 if (!tubeWellId || !areaLocation) return;

 const newRecord: TubeWellSafetyRecord = {
 id: `tw-${Date.now()}`,
 tubeWellId,
 areaLocation,
 district,
 gpsCoords: { lat: 23.1400, lng: 91.4300 },
 waterQualityStatus: status,
 phLevel: parseFloat(phLevel) || 7.0,
 turbidityNtu: parseFloat(turbidity) || 1.0,
 testedByVolunteerName: 'user',
 tabletsDistributedCount: parseInt(tablets) || 0,
 testedDate: new Date().toLocaleDateString()
 };

 setRecords([newRecord, ...records]);
 setShowLogModal(false);
 setTubeWellId('');
 setAreaLocation('');
 };

 return (
 <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600">
 <Droplets className="w-6 h-6 animate-bounce" />
 </div>
 <div>
 <div className="flex items-center gap-2">
 <h3 className="font-bold text-slate-900 text-lg">Community Drinking Water & Tube-Well Safety Map</h3>
 <span className="bg-cyan-100 text-cyan-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-cyan-200">
 Epidemic Prevention</span>
 </div>
 <p className="text-slate-500 text-sm">
 Field water quality testing log for tube-wells, salinity monitoring, and chlorine purification tablet distribution.
 </p>
 </div>
 </div>

 <button
 onClick={() => setShowLogModal(true)}
 className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-sm rounded-lg transition-colors shadow-sm flex items-center gap-2 shrink-0"
 >
 <Plus className="w-4 h-4" /> Log Tube-Well Test
 </button>
 </div>

 <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
 {records.map(rec => (
 <div key={rec.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-cyan-400 transition-all">
 <div className="flex items-start justify-between gap-2 mb-3">
 <div>
 <span className="text-xs font-mono font-bold text-slate-500">{rec.tubeWellId}</span>
 <h4 className="font-bold text-slate-900 text-base">{rec.areaLocation}</h4>
 <p className="text-xs text-slate-500 font-medium">District: {rec.district} • Date: {rec.testedDate}</p>
 </div>
 <span className={`text-xs font-black px-2.5 py-1 rounded-md border flex items-center gap-1 ${
 rec.waterQualityStatus === 'Safe Drinking' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' :
 rec.waterQualityStatus === 'High Salinity' ? 'bg-amber-100 text-amber-800 border-amber-300' :
 'bg-red-100 text-red-800 border-red-300'
 }`}>
 {rec.waterQualityStatus === 'Safe Drinking' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
 {rec.waterQualityStatus}</span>
 </div>

 <div className="grid grid-cols-3 gap-2 text-xs font-semibold my-3">
 <div className="p-2 bg-white rounded-lg border border-slate-200 text-center">
 <span className="text-slate-400 block text-[10px]">pH Level</span>
 <span className="text-slate-900 font-bold text-sm">{rec.phLevel}</span>
 </div>
 <div className="p-2 bg-white rounded-lg border border-slate-200 text-center">
 <span className="text-slate-400 block text-[10px]">Turbidity (NTU)</span>
 <span className="text-slate-900 font-bold text-sm">{rec.turbidityNtu}</span>
 </div>
 <div className="p-2 bg-cyan-50 rounded-lg border border-cyan-200 text-center">
 <span className="text-cyan-700 block text-[10px]">AquaTabs Given</span>
 <span className="text-cyan-900 font-extrabold text-sm">{rec.tabletsDistributedCount} tbls</span>
 </div>
 </div>

 <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-medium">
 <span>Tested by: <b>{rec.testedByVolunteerName}</b></span>
 <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-cyan-600" /> Lat/Lng Verified</span>
 </div>
 </div>
 ))}
 </div>

 {/* Log Modal */}
 {showLogModal && (
 <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
 <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 animate-in fade-in zoom-in duration-200">
 <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
 <Droplets className="w-5 h-5 text-cyan-600" /> Log Tube-Well Quality Test
 </h3>
 <form onSubmit={handleCreateRecord} className="space-y-4">
 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Tube-Well ID Tag</label>
 <input
 type="text"
 required
 value={tubeWellId}
 onChange={e => setTubeWellId(e.target.value)}
 placeholder="e.g. TW-FEN-12"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-cyan-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">District</label>
 <input
 type="text"
 value={district}
 onChange={e => setDistrict(e.target.value)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-cyan-500"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Area / Village Location</label>
 <input
 type="text"
 required
 value={areaLocation}
 onChange={e => setAreaLocation(e.target.value)}
 placeholder="e.g. Parshuram Ward 2 Canal Bank"
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-cyan-500"
 />
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Water Quality Result</label>
 <select
 value={status}
 onChange={e => setStatus(e.target.value as any)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-cyan-500"
 >
 <option value="Safe Drinking"> Safe Drinking Water</option>
 <option value="High Salinity"> High Salinity (Brackish)</option>
 <option value="Contaminated (Cholera/Arsenic)"> Contaminated (Cholera / Arsenic Hazard)</option>
 </select>
 </div>

 <div className="grid grid-cols-3 gap-3">
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">pH Level</label>
 <input
 type="text"
 value={phLevel}
 onChange={e => setPhLevel(e.target.value)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-cyan-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">Turbidity (NTU)</label>
 <input
 type="text"
 value={turbidity}
 onChange={e => setTurbidity(e.target.value)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-cyan-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-700 mb-1">AquaTabs Handed</label>
 <input
 type="number"
 value={tablets}
 onChange={e => setTablets(e.target.value)}
 className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-cyan-500"
 />
 </div>
 </div>

 <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
 <button
 type="button"
 onClick={() => setShowLogModal(false)}
 className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-50"
 >
 Cancel
 </button>
 <button
 type="submit"
 className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-lg text-sm"
 >
 Save Test Log
 </button>
 </div>
 </form>
 </div>
 </div>
 )}
 </div>
 );
}
