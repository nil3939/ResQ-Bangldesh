'use client';

import React from 'react';
import { ShieldCheck, Award, Printer, Edit, UserCheck, Star, MapPin, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface WarmVolunteerHeaderProps {
 onOpenReport: () => void;
 onOpenCertificate: () => void;
 onOpenEditProfile: () => void;
 onOpenAdminNid: () => void;
}

export function WarmVolunteerHeader({
 onOpenReport,
 onOpenCertificate,
 onOpenEditProfile,
 onOpenAdminNid
}: WarmVolunteerHeaderProps) {
 const { currentUser } = useApp();

 const userName = currentUser?.name || 'user';
 const volunteerId = currentUser?.id || 'V7';
 const district = currentUser?.district || 'Dhaka';
 const skills = currentUser?.skills || ['General Support', 'First Aid'];
 const badges = currentUser?.badges || ['First Aid Certified'];

 return (
 <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-6 font-sans">
 <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
 <div className="flex items-start gap-4">
 <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-600 flex items-center justify-center font-bold text-2xl shadow-sm">
 {userName.charAt(0).toUpperCase()}
 </div>

 <div>
 <div className="flex items-center gap-3 flex-wrap">
 <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{userName}</h1>
 <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-xs font-semibold text-emerald-700">
 <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
 Available for deployment</span>
 <button
 onClick={onOpenAdminNid}
 className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-blue-50 border border-blue-200 rounded-full text-[11px] font-bold text-blue-800 hover:bg-blue-100 transition"
 >
 <ShieldCheck className="w-3 h-3 text-blue-600" />
 Admin Verified NID
 </button>
 </div>

 <p className="text-xs text-slate-500 mt-1 flex items-center gap-3 flex-wrap">
 <span>ID: <strong className="text-slate-800">{volunteerId}</strong></span>
 <span>•</span>
 <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {district}</span>
 <span>•</span>
 <span className="flex items-center gap-1 text-amber-600 font-semibold"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> 4.8 / 5.0 Rating</span>
 <span>•</span>
 <span className="text-emerald-700 font-bold">100% Reliability Score</span>
 </p>

 {/* Skills & Badges Pills */}
 <div className="flex items-center gap-2 flex-wrap mt-3">
 <span className="text-[11px] font-semibold text-slate-400">Skills:</span>
 {skills.map((s, idx) => (
 <span key={idx} className="px-2.5 py-0.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-full text-xs font-medium">
 {s}</span>
 ))}
 <span className="text-[11px] font-semibold text-slate-400 ml-2">Badges:</span>
 {badges.map((b, idx) => (
 <span key={idx} className="px-2.5 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full text-xs font-medium">
 {b}</span>
 ))}
 </div>
 </div>
 </div>

 {/* Action Buttons */}
 <div className="flex items-center gap-2.5 flex-wrap">
 <button
 onClick={onOpenEditProfile}
 className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-2xs transition"
 >
 <Edit className="w-3.5 h-3.5 text-slate-600" />
 <span>Edit Profile & Pass</span>
 </button>

 <button
 onClick={onOpenCertificate}
 className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition"
 >
 <Award className="w-3.5 h-3.5 text-amber-400" />
 <span>View Certificate</span>
 </button>

 <button
 onClick={onOpenReport}
 className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition"
 >
 <Printer className="w-3.5 h-3.5" />
 <span>Print Report</span>
 </button>
 </div>
 </div>
 </div>
 );
}
