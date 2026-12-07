'use client';

import React, { useState } from 'react';
import { ShieldCheck, UserCheck, Lock, Upload, Phone, Mail, MapPin, Award, HeartPulse } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface VolunteerAuthGatewayProps {
 onSuccess?: () => void;
}

export function VolunteerAuthGateway({ onSuccess }: VolunteerAuthGatewayProps) {
 const { login } = useApp();
 const [mode, setMode] = useState<'login' | 'register'>('register');
 const [email, setEmail] = useState('volunteer@resq.gov.bd');
 const [password, setPassword] = useState('password123');
 const [name, setName] = useState('');
 const [phone, setPhone] = useState('');
 const [district, setDistrict] = useState('Chittagong');
 const [nidNumber, setNidNumber] = useState('');
 const [skills, setSkills] = useState<string[]>(['First Aid', 'Boat Operator']);
 const [equipment, setEquipment] = useState<string[]>(['VHF Radio', 'Torch']);
 const [bloodGroup, setBloodGroup] = useState('O+');
 const [nidFileUploaded, setNidFileUploaded] = useState(false);
 const [loading, setLoading] = useState(false);

 const availableSkills = ['First Aid', 'Swimming', 'Driving', 'Boat Operator', 'Fire Rescue', 'Supply Distribution'];
 const availableEquipment = ['Boat', 'First-Aid Kit', 'VHF Radio', 'Torch', 'Life Jacket', 'Chainsaw'];

 const toggleSkill = (skill: string) => {
 setSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
 };

 const toggleEquipment = (item: string) => {
 setEquipment(prev => prev.includes(item) ? prev.filter(e => e !== item) : [...prev, item]);
 };

 const handleAuth = async (e: React.FormEvent) => {
 e.preventDefault();
 setLoading(true);

 setTimeout(() => {
 setLoading(false);
 const volunteerUser = {
 id: 'usr-vol-' + Date.now(),
 name: mode === 'register' ? (name || 'Rudra Arindom Niloy') : 'Verified ResQ Volunteer',
 email,
 phone: phone || '+880 1700-112233',
 role: 'volunteer' as const,
 district: district || 'Chittagong',
 address: 'House 45, Road 12, Chittagong',
 isVerified: true,
 nidNumber: nidNumber || '1995159102938475',
 verificationStatus: 'Verified' as const,
 skills,
 equipmentInventory: equipment,
 availability: 'Available' as const,
 reliabilityScore: 98,
 medicalInfo: { bloodGroup },
 stats: {
 missionsCompleted: 14,
 peopleHelped: 68,
 rating: 4.9,
 hoursContributed: 92
 },
 badges: [' Active Volunteer', '⏱ 50 Hours Volunteer', ' Flood Response Specialist', ' Certified First Responder']
 };

 login(volunteerUser);
 if (onSuccess) onSuccess();
 }, 800);
 };

 return (
 <div className="max-w-3xl mx-auto p-6 my-8 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl text-slate-100">
 <div className="text-center mb-8">
 <div className="inline-flex items-center justify-center p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 mb-3">
 <ShieldCheck className="w-10 h-10" />
 </div>
 <h2 className="text-3xl font-extrabold text-white tracking-tight">Verified Volunteer Gateway</h2>
 <p className="text-slate-400 mt-2 max-w-md mx-auto text-sm">
 Access to the Volunteer Command Center requires official registration, NID identity verification, and security screening.
 </p>
 </div>

 <div className="flex bg-slate-800/80 p-1.5 rounded-xl mb-6 max-w-md mx-auto">
 <button
 onClick={() => setMode('register')}
 className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
 mode === 'register'
 ? 'bg-emerald-600 text-white shadow-lg'
 : 'text-slate-400 hover:text-slate-200'
 }`}
 >
 New Registration & NID
 </button>
 <button
 onClick={() => setMode('login')}
 className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
 mode === 'login'
 ? 'bg-emerald-600 text-white shadow-lg'
 : 'text-slate-400 hover:text-slate-200'
 }`}
 >
 Volunteer Sign In
 </button>
 </div>

 <form onSubmit={handleAuth} className="space-y-5">
 {mode === 'register' && (
 <>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <div>
 <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
 <input
 type="text"
 required
 placeholder="e.g. Rudra Arindom Niloy"
 value={name}
 onChange={e => setName(e.target.value)}
 className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-400 mb-1">Phone Number</label>
 <input
 type="text"
 required
 placeholder="+880 17XX-XXXXXX"
 value={phone}
 onChange={e => setPhone(e.target.value)}
 className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
 />
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <div>
 <label className="block text-xs font-semibold text-slate-400 mb-1">National ID (NID) Number</label>
 <input
 type="text"
 required
 placeholder="10 or 17 digit NID"
 value={nidNumber}
 onChange={e => setNidNumber(e.target.value)}
 className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-400 mb-1">Home District</label>
 <select
 value={district}
 onChange={e => setDistrict(e.target.value)}
 className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
 >
 <option value="Chittagong">Chittagong</option>
 <option value="Feni">Feni</option>
 <option value="Sylhet">Sylhet</option>
 <option value="Noakhali">Noakhali</option>
 <option value="Sunamganj">Sunamganj</option>
 <option value="Dhaka">Dhaka</option>
 </select>
 </div>
 </div>

 <div className="bg-slate-800/40 p-4 border border-dashed border-slate-700 rounded-2xl">
 <label className="block text-xs font-semibold text-slate-300 mb-2">Upload NID / Identity Document Copy</label>
 <div className="flex items-center justify-between bg-slate-800 p-3 rounded-xl">
 <div className="flex items-center gap-3">
 <Upload className="w-5 h-5 text-emerald-400" />
 <span className="text-xs text-slate-300">
 {nidFileUploaded ? 'nid_scanned_verified.pdf (Uploaded)' : 'Upload NID Smart Card / PDF copy'}</span>
 </div>
 <button
 type="button"
 onClick={() => setNidFileUploaded(!nidFileUploaded)}
 className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-lg transition"
 >
 {nidFileUploaded ? 'Change' : 'Choose File'}
 </button>
 </div>
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-400 mb-2">Specialized Rescue Skills</label>
 <div className="flex flex-wrap gap-2">
 {availableSkills.map(skill => (
 <button
 key={skill}
 type="button"
 onClick={() => toggleSkill(skill)}
 className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
 skills.includes(skill)
 ? 'bg-emerald-600/30 border-emerald-500 text-emerald-300'
 : 'bg-slate-800 border-slate-700 text-slate-400'
 }`}
 >
 {skill}
 </button>
 ))}
 </div>
 </div>

 <div>
 <label className="block text-xs font-semibold text-slate-400 mb-2">Equipment Owned / Carrying</label>
 <div className="flex flex-wrap gap-2">
 {availableEquipment.map(item => (
 <button
 key={item}
 type="button"
 onClick={() => toggleEquipment(item)}
 className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
 equipment.includes(item)
 ? 'bg-blue-600/30 border-blue-500 text-blue-300'
 : 'bg-slate-800 border-slate-700 text-slate-400'
 }`}
 >
 {item}
 </button>
 ))}
 </div>
 </div>
 </>
 )}

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <div>
 <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
 <input
 type="email"
 required
 placeholder="volunteer@resq.gov.bd"
 value={email}
 onChange={e => setEmail(e.target.value)}
 className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-slate-400 mb-1">Password</label>
 <input
 type="password"
 required
 placeholder="••••••••"
 value={password}
 onChange={e => setPassword(e.target.value)}
 className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
 />
 </div>
 </div>

 <button
 type="submit"
 disabled={loading}
 className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-2xl shadow-xl shadow-emerald-950/40 transition text-sm flex items-center justify-center gap-2"
 >
 {loading ? (
 <span>Verifying NID & Credentials...</span>
 ) : (
 <>
 <ShieldCheck className="w-5 h-5" />
 <span>{mode === 'register' ? 'Submit NID & Register as Volunteer' : 'Sign In to Volunteer Portal'}</span>
 </>
 )}
 </button>
 </form>
 </div>
 );
}
