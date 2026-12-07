'use client';

import React, { useState } from 'react';
import { Users, Car, Phone, Plus, CheckCircle2, MessageSquare } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function TeamsAndRideSharingSection() {
 const { currentUser } = useApp();

 // Squad state
 const [squads, setSquads] = useState([
 { id: '1', name: 'Sylhet Rapid Response', mission: 'Flood Relief — Sylhet', members: 'Rahim Uddin, Karim Sheikh, You' }
 ]);
 const [teamName, setTeamName] = useState('');
 const [teamMission, setTeamMission] = useState('Flood Relief — Sylhet');

 // Rides state matching Image 3
 const [rides, setRides] = useState([
 {
 id: '1',
 route: "Dhaka → Cox's Bazar Cyclone Center",
 time: 'Today, 3:00 PM',
 driver: 'Tanvir Ahmed',
 seats: 2,
 riding: 'Farhana Khatun',
 requested: false
 }
 ]);

 const [fromLocation, setFromLocation] = useState('');
 const [toLocation, setToLocation] = useState('');
 const [depTime, setDepTime] = useState('Today, 5:00 PM');
 const [seatsAvail, setSeatsAvail] = useState(3);

 // SMS preference state
 const [smsPhone, setSmsPhone] = useState('+8801XXXXXXXXX');
 const [enableSms, setEnableSms] = useState(false);
 const [smsSaved, setSmsSaved] = useState(false);

 const handleCreateTeam = (e: React.FormEvent) => {
 e.preventDefault();
 if (!teamName) return;
 setSquads(prev => [
 ...prev,
 { id: Date.now().toString(), name: teamName, mission: teamMission, members: (currentUser?.name || 'You') }
 ]);
 setTeamName('');
 };

 const handlePostRide = (e: React.FormEvent) => {
 e.preventDefault();
 if (!fromLocation || !toLocation) return;
 setRides(prev => [
 ...prev,
 {
 id: Date.now().toString(),
 route: fromLocation + ' → ' + toLocation,
 time: depTime,
 driver: currentUser?.name || 'You',
 seats: seatsAvail,
 riding: 'None yet',
 requested: false
 }
 ]);
 setFromLocation('');
 setToLocation('');
 };

 const handleRequestSeat = (rideId: string) => {
 setRides(prev => prev.map(r => r.id === rideId ? { ...r, requested: true, seats: Math.max(0, r.seats - 1) } : r));
 };

 return (
 <div className="space-y-6 mb-8">
 {/* 2-Column Grid */}
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
 {/* Left Box: Teams / squads */}
 <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
 <div>
 <div className="flex items-center justify-between mb-1">
 <h2 className="text-lg font-bold text-slate-900">Teams / squads</h2>
 <span className="px-2.5 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 font-semibold text-[11px] rounded-full">
 Grouped by incident</span>
 </div>
 <p className="text-xs text-slate-500 mb-4">Coordinators message one team instead of chasing individuals.</p>

 {/* Squad Cards */}
 <div className="space-y-3 mb-6">
 {squads.map(sq => (
 <div key={sq.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
 <div className="flex items-center justify-between">
 <h3 className="font-bold text-slate-900 text-sm">{sq.name}</h3>
 <span className="px-2.5 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 font-semibold text-[11px] rounded-full">
 {sq.mission}</span>
 </div>
 <p className="text-xs text-slate-600">3 members: {sq.members}</p>
 <div className="flex gap-2 pt-1">
 <button className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-semibold text-xs rounded-lg shadow-2xs">
 Join team
 </button>
 <button className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-semibold text-xs rounded-lg shadow-2xs">
 Message team
 </button>
 </div>
 </div>
 ))}
 </div>
 </div>

 {/* Create a Team Form */}
 <div className="pt-4 border-t border-slate-200">
 <h3 className="font-bold text-slate-900 text-sm mb-3">Create a team</h3>
 <form onSubmit={handleCreateTeam} className="space-y-3 text-xs">
 <div>
 <label className="block text-slate-600 font-semibold mb-1">Team name</label>
 <input
 type="text"
 required
 placeholder="e.g. Gaibandha Shelter Crew"
 value={teamName}
 onChange={e => setTeamName(e.target.value)}
 className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-slate-500"
 />
 </div>

 <div>
 <label className="block text-slate-600 font-semibold mb-1">Mission</label>
 <select
 value={teamMission}
 onChange={e => setTeamMission(e.target.value)}
 className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-slate-500 font-semibold"
 >
 <option value="Flood Relief — Sylhet">Flood Relief — Sylhet</option>
 <option value="Medical Camp — Cox's Bazar">Medical Camp — Cox's Bazar</option>
 <option value="Shelter Setup — Gaibandha">Shelter Setup — Gaibandha</option>
 </select>
 </div>

 <button
 type="submit"
 className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg shadow-sm transition"
 >
 Create team
 </button>
 </form>
 </div>
 </div>

 {/* Right Box: Ride / carpool coordination */}
 <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
 <div>
 <div className="flex items-center justify-between mb-1">
 <h2 className="text-lg font-bold text-slate-900">Ride / carpool coordination</h2>
 <span className="px-2.5 py-0.5 bg-amber-50 border border-amber-200 text-amber-700 font-semibold text-[11px] rounded-full">
 Live offers</span>
 </div>
 <p className="text-xs text-slate-500 mb-4">Heading to the same shelter or site? Share a ride instead of taking separate transport.</p>

 {/* Ride Offer Cards */}
 <div className="space-y-3 mb-6">
 {rides.map(r => (
 <div key={r.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
 <h3 className="font-bold text-slate-900 text-sm">{r.route}</h3>
 <p className="text-xs text-slate-600">
 {r.time} - Driver: {r.driver} - {r.seats} seats left
 </p>
 <p className="text-xs text-slate-500">Riding: {r.riding}</p>

 <button
 onClick={() => handleRequestSeat(r.id)}
 disabled={r.requested || r.seats <= 0}
 className={`px-4 py-2 font-bold text-xs rounded-lg shadow-2xs transition ${
 r.requested
 ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
 : 'bg-amber-500 hover:bg-amber-600 text-white'
 }`}
 >
 {r.requested ? 'Seat Requested ' : 'Request a seat'}
 </button>
 </div>
 ))}
 </div>
 </div>

 {/* Offer a Ride Form */}
 <div className="pt-4 border-t border-slate-200">
 <h3 className="font-bold text-slate-900 text-sm mb-3">Offer a ride</h3>
 <form onSubmit={handlePostRide} className="space-y-3 text-xs">
 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-slate-600 font-semibold mb-1">From</label>
 <input
 type="text"
 required
 placeholder="e.g. Dhaka"
 value={fromLocation}
 onChange={e => setFromLocation(e.target.value)}
 className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
 />
 </div>
 <div>
 <label className="block text-slate-600 font-semibold mb-1">To</label>
 <input
 type="text"
 required
 placeholder="e.g. Sylhet Govt. College Shelter"
 value={toLocation}
 onChange={e => setToLocation(e.target.value)}
 className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
 />
 </div>
 </div>

 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-slate-600 font-semibold mb-1">Departure time</label>
 <input
 type="text"
 value={depTime}
 onChange={e => setDepTime(e.target.value)}
 className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
 />
 </div>
 <div>
 <label className="block text-slate-600 font-semibold mb-1">Seats available</label>
 <input
 type="number"
 min="1"
 max="10"
 value={seatsAvail}
 onChange={e => setSeatsAvail(Number(e.target.value))}
 className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800"
 />
 </div>
 </div>

 <button
 type="submit"
 className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg shadow-sm transition"
 >
 Post ride offer
 </button>
 </form>
 </div>
 </div>
 </div>

 {/* Bottom Box: Urgent nearby-need alerts (Matching Image 3) */}
 <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
 <div className="flex items-center justify-between mb-1">
 <h2 className="text-lg font-bold text-slate-900">Urgent nearby-need alerts</h2>
 <span className="px-2.5 py-0.5 bg-red-100 text-red-700 font-semibold text-[11px] rounded-full">
 SMS fallback</span>
 </div>
 <p className="text-xs text-slate-500 mb-4">
 Get notified of urgent needs near you by SMS as well as in-app — useful when data connectivity drops during a disaster.
 </p>

 <div className="space-y-4 max-w-lg">
 <div>
 <label className="block text-xs font-semibold text-slate-600 mb-1">Phone number</label>
 <input
 type="text"
 value={smsPhone}
 onChange={e => setSmsPhone(e.target.value)}
 className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 font-mono"
 />
 </div>

 <label className="flex items-center gap-2 text-xs text-slate-700 font-medium cursor-pointer">
 <input
 type="checkbox"
 checked={enableSms}
 onChange={e => setEnableSms(e.target.checked)}
 className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
 />
 <span>Enable SMS alerts for urgent needs near me</span>
 </label>

 <div className="flex items-center gap-3">
 <button
 type="button"
 onClick={() => setSmsSaved(true)}
 className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 font-bold text-xs rounded-lg shadow-2xs transition"
 >
 Save alert preference
 </button>
 {smsSaved && <span className="text-xs font-semibold text-emerald-600">Saved</span>}
 </div>
 </div>
 </div>
 </div>
 );
}
