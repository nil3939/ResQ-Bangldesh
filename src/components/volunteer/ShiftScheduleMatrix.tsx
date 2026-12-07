'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Plus, AlertCircle, CheckCircle2 } from 'lucide-react';
import { VolunteerShift } from '@/types';
import { useApp } from '@/context/AppContext';

export function ShiftScheduleMatrix() {
 const { currentUser } = useApp();
 const [shifts, setShifts] = useState<VolunteerShift[]>([]);
 const [selectedMission, setSelectedMission] = useState('Flood Relief — Sylhet');
 const [selectedVolunteer, setSelectedVolunteer] = useState('Rahim Uddin');
 const [conflictError, setConflictError] = useState<string | null>(null);

 useEffect(() => {
 fetch('/api/volunteer/shifts')
 .then(res => res.json())
 .then(data => {
 if (data.shifts) setShifts(data.shifts);
 })
 .catch(console.error);
 }, []);

 const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
 const slots = [
 { name: 'Morning (6–12)', key: '08:00 AM - 10:00 AM' },
 { name: 'Afternoon (12–6)', key: '12:00 PM - 02:00 PM' },
 { name: 'Night (6–12)', key: '02:00 PM - 04:00 PM' }
 ];

 // Map preset booked shifts matching Image 1
 const matrixBookings: Record<string, { volunteer: string; mission: string }[]> = {
 'Mon_Morning (6–12)': [{ volunteer: 'Rahim', mission: 'Flood Relief' }],
 'Mon_Afternoon (12–6)': [{ volunteer: 'Karim', mission: 'Flood Relief' }],
 'Tue_Morning (6–12)': [{ volunteer: 'Farhana', mission: 'Medical Camp' }],
 'Wed_Night (6–12)': [{ volunteer: 'Jamal', mission: 'Shelter Setup' }],
 'Thu_Morning (6–12)': [{ volunteer: 'You', mission: 'Flood Relief' }],
 'Sat_Afternoon (12–6)': [{ volunteer: 'You', mission: 'Shelter Setup' }]
 };

 const [customBookings, setCustomBookings] = useState<Record<string, { volunteer: string; mission: string }[]>>(matrixBookings);

 const handleCellClick = (day: string, slotName: string) => {
 setConflictError(null);
 const key = day + '_' + slotName;

 // Conflict check: If volunteer is already booked in another slot on the same day/slot
 const isUserAlreadyBooked = Object.entries(customBookings).some(([k, list]) => 
 k.startsWith(day) && list.some(item => item.volunteer === 'You' || item.volunteer === selectedVolunteer)
 );

 if (isUserAlreadyBooked) {
 setConflictError('Shift Conflict Detected! ' + selectedVolunteer + ' is already booked in an overlapping shift on ' + day + '.');
 return;
 }

 // Add booking
 setCustomBookings(prev => ({
 ...prev,
 [key]: [...(prev[key] || []), { volunteer: 'You', mission: selectedMission.split('—')[0].trim() }]
 }));
 };

 return (
 <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
 {/* Title & Dropdowns */}
 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
 <h2 className="text-xl font-bold text-slate-900">Shift schedule — this week</h2>

 <div className="flex items-center gap-3">
 <select
 value={selectedMission}
 onChange={e => setSelectedMission(e.target.value)}
 className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm focus:outline-none focus:border-slate-500"
 >
 <option value="Flood Relief — Sylhet">Flood Relief — Sylhet</option>
 <option value="Medical Camp — Cox's Bazar">Medical Camp — Cox's Bazar</option>
 <option value="Shelter Setup — Gaibandha">Shelter Setup — Gaibandha</option>
 </select>

 <select
 value={selectedVolunteer}
 onChange={e => setSelectedVolunteer(e.target.value)}
 className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm focus:outline-none focus:border-slate-500"
 >
 <option value="Rahim Uddin">Rahim Uddin</option>
 <option value="Karim Sheikh">Karim Sheikh</option>
 <option value="Farhana Khatun">Farhana Khatun</option>
 <option value="Jamal Hossain">Jamal Hossain</option>
 <option value="You">You (Current Volunteer)</option>
 </select>
 </div>
 </div>

 {conflictError && (
 <div className="mb-4 bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs font-semibold flex items-center justify-between">
 <span>{conflictError}</span>
 <button onClick={() => setConflictError(null)} className="text-red-500 font-bold ml-2"></button>
 </div>
 )}

 {/* 7-Day Matrix Table Grid */}
 <div className="overflow-x-auto">
 <table className="w-full border-collapse">
 <thead>
 <tr className="bg-slate-900 text-white text-xs font-bold">
 <th className="py-3 px-4 border-r border-slate-800 text-left w-36">Slot</th>
 {days.map(d => (
 <th key={d} className="py-3 px-4 border-r border-slate-800 text-center">{d}</th>
 ))}
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-200 text-xs">
 {slots.map(slot => (
 <tr key={slot.name}>
 <td className="py-4 px-4 bg-slate-50 font-bold text-slate-800 border-r border-slate-200">
 {slot.name}
 </td>
 {days.map(day => {
 const key = day + '_' + slot.name;
 const bookings = customBookings[key] || [];

 return (
 <td key={day} className="p-2 border-r border-slate-200 align-top min-w-[120px] h-24">
 <div className="space-y-1.5 h-full flex flex-col justify-between">
 {bookings.map((b, idx) => (
 <div
 key={idx}
 className={`p-2 rounded-lg border text-[11px] font-semibold leading-tight shadow-2xs ${
 b.volunteer === 'You'
 ? 'bg-blue-100 border-blue-300 text-blue-900'
 : 'bg-slate-100 border-slate-300 text-slate-800'
 }`}
 >
 <p className="font-bold">{b.volunteer}</p>
 <p className="text-[10px] opacity-80">{b.mission}</p>
 </div>
 ))}

 {/* Empty Dotted Slot Button */}
 <button
 onClick={() => handleCellClick(day, slot.name)}
 className="w-full h-12 border-2 border-dashed border-slate-200 rounded-lg hover:border-slate-400 hover:bg-slate-50 flex items-center justify-center text-slate-400 transition"
 >
 <Plus className="w-4 h-4 text-slate-400" />
 </button>
 </div>
 </td>
 );
 })}
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 {/* Caption Matching Image 1 */}
 <p className="text-xs text-slate-600 mt-4 leading-relaxed font-medium">
 Click an empty slot to book a shift for the selected volunteer & mission above. Conflicts (a volunteer already booked in that slot) are flagged in red and blocked automatically.
 </p>
 </div>
 );
}
