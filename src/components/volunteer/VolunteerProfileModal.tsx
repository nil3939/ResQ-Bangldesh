'use client';

import React, { useState } from 'react';
import { X, User, Phone, MapPin, HeartPulse, ShieldCheck, Printer, Save, QrCode } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface VolunteerProfileModalProps {
 isOpen: boolean;
 onClose: () => void;
}

export function VolunteerProfileModal({ isOpen, onClose }: VolunteerProfileModalProps) {
 const { currentUser, login } = useApp();
 const [activeTab, setActiveTab] = useState<'edit' | 'pass'>('edit');

 const [name, setName] = useState(currentUser?.name || 'user');
 const [phone, setPhone] = useState(currentUser?.phone || '+880 1700-112233');
 const [district, setDistrict] = useState(currentUser?.district || 'Dhaka');
 const [address, setAddress] = useState(currentUser?.address || 'House 45, Road 12, Dhaka');
 const [bloodGroup, setBloodGroup] = useState(currentUser?.medicalInfo?.bloodGroup || 'O+');
 const [emergencyContact, setEmergencyContact] = useState(currentUser?.emergencyContact?.phone || '+880 1819-000111');
 const [saved, setSaved] = useState(false);

 if (!isOpen) return null;

 const handleSave = (e: React.FormEvent) => {
 e.preventDefault();
 if (currentUser) {
 login({
 ...currentUser,
 name,
 phone,
 district,
 address,
 medicalInfo: { bloodGroup },
 emergencyContact: { name: 'Emergency Contact', phone: emergencyContact, relation: 'Family' }
 });
 setSaved(true);
 setTimeout(() => setSaved(false), 1500);
 }
 };

 const handlePrintIdCard = () => {
 window.print();
 };

 return (
 <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
 <div className="bg-white border border-slate-300 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden relative my-8 text-slate-900">
 
 {/* Top Header */}
 <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
 <div className="flex items-center gap-3">
 <User className="w-5 h-5 text-amber-400" />
 <h3 className="font-bold text-base">Volunteer Profile & Digital Emergency ID Pass</h3>
 </div>
 <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white"><X className="w-5 h-5" /></button>
 </div>

 {/* Tab Toggle */}
 <div className="flex bg-slate-100 p-1 border-b border-slate-200 print:hidden">
 <button
 onClick={() => setActiveTab('edit')}
 className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition ${
 activeTab === 'edit' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
 }`}
 >
 Edit Profile Details
 </button>
 <button
 onClick={() => setActiveTab('pass')}
 className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition ${
 activeTab === 'pass' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
 }`}
 >
 Digital Emergency ID Pass
 </button>
 </div>

 {/* Tab 1: Edit Profile */}
 {activeTab === 'edit' && (
 <form onSubmit={handleSave} className="p-6 space-y-4 text-xs font-sans">
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <div>
 <label className="block font-bold text-slate-700 mb-1">Full Name</label>
 <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-900 font-semibold" />
 </div>
 <div>
 <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
 <input type="text" required value={phone} onChange={e => setPhone(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-900 font-semibold" />
 </div>
 </div>

 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <div>
 <label className="block font-bold text-slate-700 mb-1">Home District</label>
 <input type="text" required value={district} onChange={e => setDistrict(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-900 font-semibold" />
 </div>
 <div>
 <label className="block font-bold text-slate-700 mb-1">Blood Group</label>
 <select value={bloodGroup} onChange={e => setBloodGroup(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-900 font-semibold">
 <option value="O+">O+</option>
 <option value="O-">O-</option>
 <option value="A+">A+</option>
 <option value="A-">A-</option>
 <option value="B+">B+</option>
 <option value="B-">B-</option>
 <option value="AB+">AB+</option>
 <option value="AB-">AB-</option>
 </select>
 </div>
 </div>

 <div>
 <label className="block font-bold text-slate-700 mb-1">Residential Address</label>
 <input type="text" value={address} onChange={e => setAddress(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-900 font-semibold" />
 </div>

 <div>
 <label className="block font-bold text-slate-700 mb-1">Emergency Contact Phone</label>
 <input type="text" value={emergencyContact} onChange={e => setEmergencyContact(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-900 font-semibold" />
 </div>

 <div className="flex items-center gap-3 pt-2">
 <button type="submit" className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-sm transition">
 <Save className="w-4 h-4" /> Save Profile Changes
 </button>
 {saved && <span className="text-xs font-bold text-emerald-600">Saved Successfully!</span>}
 </div>
 </form>
 )}

 {/* Tab 2: Digital ID Pass */}
 {activeTab === 'pass' && (
 <div className="p-6 space-y-6">
 <div className="flex justify-end print:hidden">
 <button onClick={handlePrintIdCard} className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-2xs">
 <Printer className="w-3.5 h-3.5" /> Print Emergency ID Pass
 </button>
 </div>

 {/* ID Card Visual */}
 <div className="w-full max-w-sm mx-auto bg-slate-900 text-white border-4 border-amber-500 rounded-2xl p-6 shadow-2xl space-y-4 relative overflow-hidden">
 <div className="flex items-center justify-between border-b border-slate-700 pb-3">
 <div className="flex items-center gap-2">
 <div className="w-8 h-8 bg-red-600 text-white font-bold flex items-center justify-center rounded-lg text-base">R</div>
 <div>
 <p className="font-extrabold text-xs tracking-wider uppercase">RESQ BANGLADESH</p>
 <p className="text-[9px] text-amber-400 font-semibold">EMERGENCY FIELD PASS</p>
 </div>
 </div>
 <span className="px-2 py-0.5 bg-emerald-500 text-slate-950 font-black text-[10px] rounded-full uppercase">VERIFIED</span>
 </div>

 <div className="flex items-center gap-4">
 <div className="w-20 h-20 bg-slate-800 border-2 border-amber-400 rounded-xl overflow-hidden flex items-center justify-center text-3xl font-bold text-amber-400">
 {name.charAt(0).toUpperCase()}
 </div>
 <div className="space-y-1 text-xs">
 <h4 className="text-base font-extrabold text-white">{name}</h4>
 <p className="text-[11px] text-slate-300">ID: <strong className="text-amber-400">V7</strong></p>
 <p className="text-[11px] text-slate-300">District: {district}</p>
 <p className="text-[11px] text-slate-300">Blood Group: <strong className="text-red-400 font-bold">{bloodGroup}</strong></p>
 </div>
 </div>

 <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700 flex items-center justify-between text-[10px]">
 <div>
 <p className="text-slate-400">Emergency Contact</p>
 <p className="font-mono text-white font-bold">{emergencyContact}</p>
 </div>
 <img src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=VERIFIED_PASS_V7" alt="QR" className="w-10 h-10 bg-white p-0.5 rounded" />
 </div>

 <div className="text-[9px] text-slate-400 text-center leading-tight font-mono border-t border-slate-800 pt-2">
 OFFICIAL RESQ EMERGENCY PASS • PERMITTED ACCESS AT ALL ARMY / POLICE CHECKPOINTS DURING FLOOD LOCKDOWN
 </div>
 </div>
 </div>
 )}

 </div>
 </div>
 );
}
