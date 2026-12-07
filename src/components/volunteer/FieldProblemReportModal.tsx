'use client';

import React, { useState } from 'react';
import { AlertTriangle, Upload, CheckCircle2, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface FieldProblemReportModalProps {
 isOpen: boolean;
 onClose: () => void;
}

export function FieldProblemReportModal({ isOpen, onClose }: FieldProblemReportModalProps) {
 const { currentUser } = useApp();
 const [category, setCategory] = useState<'Medical' | 'Transport' | 'Food' | 'Rescue' | 'Equipment' | 'Safety' | 'Other'>('Equipment');
 const [description, setDescription] = useState('');
 const [location, setLocation] = useState('Parshuram Bridge (23.1360, 91.4361)');
 const [urgency, setUrgency] = useState<'Critical' | 'High' | 'Medium' | 'Low'>('High');
 const [submitted, setSubmitted] = useState(false);

 if (!isOpen) return null;

 const handleSubmit = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!currentUser) return;

 try {
 await fetch('/api/volunteer/reports', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 volunteerId: currentUser.id,
 volunteerName: currentUser.name,
 volunteerPhone: currentUser.phone,
 category,
 description,
 location,
 district: currentUser.district || 'Chittagong',
 urgency
 })
 });
 setSubmitted(true);
 setTimeout(() => {
 setSubmitted(false);
 onClose();
 }, 1500);
 } catch (err) {
 console.error(err);
 }
 };

 return (
 <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
 <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-5 text-slate-100">
 <div className="flex items-center justify-between border-b border-slate-800 pb-3">
 <h3 className="font-bold text-white text-base flex items-center gap-2">
 <AlertTriangle className="w-5 h-5 text-red-400" />
 <span>Submit Urgent Field Incident Report</span>
 </h3>
 <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
 </div>

 {submitted ? (
 <div className="text-center py-8 space-y-2">
 <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
 <h4 className="text-lg font-bold text-white">Report Sent to Base Camp!</h4>
 <p className="text-xs text-slate-400">Coordinators have received your incident details.</p>
 </div>
 ) : (
 <form onSubmit={handleSubmit} className="space-y-4 text-xs">
 <div>
 <label className="block text-slate-400 mb-1 font-semibold">Incident Category</label>
 <select value={category} onChange={e => setCategory(e.target.value as any)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white">
 <option value="Equipment">Equipment Breakdown</option>
 <option value="Medical">Medical / Shortage</option>
 <option value="Transport">Transport / Fuel</option>
 <option value="Rescue">Rescue Obstruction</option>
 <option value="Food">Food / Saline Shortage</option>
 <option value="Safety">Volunteer Safety Risk</option>
 </select>
 </div>

 <div>
 <label className="block text-slate-400 mb-1 font-semibold">Urgency Level</label>
 <select value={urgency} onChange={e => setUrgency(e.target.value as any)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white">
 <option value="Critical"> Critical (Life Threatening)</option>
 <option value="High"> High Urgency</option>
 <option value="Medium"> Medium Urgency</option>
 <option value="Low"> Low</option>
 </select>
 </div>

 <div>
 <label className="block text-slate-400 mb-1 font-semibold">GPS Location Tag</label>
 <input type="text" required value={location} onChange={e => setLocation(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white" />
 </div>

 <div>
 <label className="block text-slate-400 mb-1 font-semibold">Incident Description</label>
 <textarea required rows={3} placeholder="Describe the problem..." value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white" />
 </div>

 <button type="submit" className="w-full py-3.5 bg-red-600 hover:bg-red-500 font-bold text-white rounded-xl shadow-lg transition">
 Submit Field Report to Coordinators
 </button>
 </form>
 )}
 </div>
 </div>
 );
}
