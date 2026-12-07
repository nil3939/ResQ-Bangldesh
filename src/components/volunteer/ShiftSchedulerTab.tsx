'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, AlertTriangle, CheckCircle2, Lock, X } from 'lucide-react';
import { VolunteerShift } from '@/types';
import { useApp } from '@/context/AppContext';

export function ShiftSchedulerTab() {
 const { currentUser } = useApp();
 const [shifts, setShifts] = useState<VolunteerShift[]>([]);
 const [selectedDate, setSelectedDate] = useState('2026-09-17');
 const [errorMsg, setErrorMsg] = useState<string | null>(null);
 const [successMsg, setSuccessMsg] = useState<string | null>(null);

 useEffect(() => {
 fetch('/api/volunteer/shifts')
 .then(res => res.json())
 .then(data => {
 if (data.shifts) setShifts(data.shifts);
 })
 .catch(console.error);
 }, []);

 const handleBookShift = async (shift: VolunteerShift) => {
 if (!currentUser) return;
 setErrorMsg(null);
 setSuccessMsg(null);

 try {
 const res = await fetch('/api/volunteer/shifts', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 userId: currentUser.id,
 userName: currentUser.name,
 shiftId: shift.id
 })
 });
 const data = await res.json();
 if (!res.ok || !data.success) {
 setErrorMsg(data.message || 'Shift booking failed due to conflict.');
 setShifts(prev => prev.map(s => s.id === shift.id ? { ...s, status: 'Conflict' } : s));
 } else {
 setSuccessMsg('Successfully booked shift slot for ' + shift.timeSlot + '!');
 setShifts(prev => prev.map(s => s.id === shift.id ? data.shift : s));
 }
 } catch (err: any) {
 setErrorMsg('Network error while booking shift.');
 }
 };

 return (
 <div className="space-y-6">
 <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
 <div>
 <h2 className="text-xl font-bold text-white flex items-center gap-2">
 <Calendar className="w-5 h-5 text-emerald-400" />
 <span>Interactive Volunteer Shift Matrix & Conflict Engine</span>
 </h2>
 <p className="text-xs text-slate-400 mt-1">
 Click empty slots to book. If an overlapping shift exists on the same time slot, it will turn <span className="text-red-400 font-bold"> RED</span> and automatically block.
 </p>
 </div>

 <input
 type="date"
 value={selectedDate}
 onChange={e => setSelectedDate(e.target.value)}
 className="bg-slate-800 border border-slate-700 rounded-2xl px-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-emerald-500"
 />
 </div>

 {errorMsg && (
 <div className="bg-red-500/10 border border-red-500/40 p-4 rounded-2xl flex items-center justify-between text-red-300 text-xs font-semibold">
 <div className="flex items-center gap-2">
 <AlertTriangle className="w-4 h-4 text-red-400" />
 <span>{errorMsg}</span>
 </div>
 <button onClick={() => setErrorMsg(null)}><X className="w-4 h-4 text-red-400" /></button>
 </div>
 )}

 {successMsg && (
 <div className="bg-emerald-500/10 border border-emerald-500/40 p-4 rounded-2xl flex items-center justify-between text-emerald-300 text-xs font-semibold">
 <div className="flex items-center gap-2">
 <CheckCircle2 className="w-4 h-4 text-emerald-400" />
 <span>{successMsg}</span>
 </div>
 <button onClick={() => setSuccessMsg(null)}><X className="w-4 h-4 text-emerald-400" /></button>
 </div>
 )}

 {/* Legend */}
 <div className="flex items-center gap-6 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 text-xs">
 <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-emerald-500"></span><span className="text-slate-300"> Available Slot</span></div>
 <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-blue-500"></span><span className="text-slate-300"> Booked Shift</span></div>
 <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-red-500"></span><span className="text-slate-300"> Conflict (Blocked)</span></div>
 </div>

 {/* Shifts Matrix */}
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {shifts.map((s) => {
 const isMyShift = s.volunteerId === currentUser?.id;
 const isConflict = s.status === 'Conflict';
 const isBooked = s.status === 'Booked';

 return (
 <div
 key={s.id}
 className={`p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-3 ${
 isConflict
 ? 'bg-red-950/30 border-red-500/60 shadow-lg shadow-red-950/20'
 : isMyShift
 ? 'bg-blue-950/30 border-blue-500/60 shadow-lg shadow-blue-950/20'
 : isBooked
 ? 'bg-slate-900/60 border-slate-800 opacity-70'
 : 'bg-slate-900 border-emerald-500/40 hover:border-emerald-500 shadow-xl'
 }`}
 >
 <div>
 <div className="flex items-center justify-between gap-2 mb-2">
 <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
 <Clock className="w-3.5 h-3.5 text-emerald-400" />
 {s.timeSlot}</span>
 <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
 isConflict ? 'bg-red-500/20 text-red-400' : isMyShift ? 'bg-blue-500/20 text-blue-300' : isBooked ? 'bg-slate-800 text-slate-400' : 'bg-emerald-500/20 text-emerald-300'
 }`}>
 {isConflict ? ' Conflict Blocked' : isMyShift ? ' My Shift' : isBooked ? 'Booked' : ' Open Slot'}</span>
 </div>

 <h3 className="font-bold text-white text-base">{s.missionTitle}</h3>
 <p className="text-xs text-slate-400 mt-1">Role: <span className="text-slate-200 font-semibold">{s.roleRequired}</span></p>
 {s.volunteerName && (
 <p className="text-xs text-slate-400">Assigned: <span className="text-emerald-400">{s.volunteerName}</span></p>
 )}
 </div>

 {s.status === 'Available' && (
 <button
 onClick={() => handleBookShift(s)}
 className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-lg transition"
 >
 Book Shift Slot
 </button>
 )}
 </div>
 );
 })}
 </div>
 </div>
 );
}
