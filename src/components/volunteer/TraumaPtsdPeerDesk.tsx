'use client';

import React, { useState } from 'react';
import { SEED_TRAUMA_PTSD_SESSIONS } from '@/lib/seed-data';
import { TraumaPtsdSession } from '@/types';
import { HeartHandshake, ShieldCheck, UserCheck, MessageSquare, Clock, Calendar, CheckCircle } from 'lucide-react';

export default function TraumaPtsdPeerDesk() {
 const [sessions] = useState<TraumaPtsdSession[]>(SEED_TRAUMA_PTSD_SESSIONS);
 const [selfAssessmentDone, setSelfAssessmentDone] = useState(false);

 const activeCounseling = sessions.filter(s => s.sessionStatus === 'COUNSELING_ACTIVE').length;

 return (
 <div className="space-y-6">
 <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
 <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
 <div className="flex items-center gap-3">
 <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
 <HeartHandshake className="w-5 h-5 text-purple-600" />
 </div>
 <div>
 <h2 className="text-lg font-bold text-slate-900">Post-Disaster Trauma PTSD & Mental Health Peer Desk</h2>
 <p className="text-xs text-slate-500">Confidential psychological debriefing, trauma assessment & peer counselor support</p>
 </div>
 </div>
 <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-bold rounded-full border border-purple-200">
 100% Confidential Desk</span>
 </div>

 {/* Stats */}
 <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
 <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
 <div className="text-xl font-black text-purple-600">{sessions.length}</div>
 <div className="text-[10px] text-slate-500 font-medium">DEBRIEFING SESSIONS</div>
 </div>
 <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
 <div className="text-xl font-black text-amber-600">{activeCounseling}</div>
 <div className="text-[10px] text-slate-500 font-medium">ACTIVE PEER SESSIONS</div>
 </div>
 <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
 <div className="text-xl font-black text-emerald-600">100%</div>
 <div className="text-[10px] text-slate-500 font-medium">ANONYMITY PROTECTED</div>
 </div>
 <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
 <div className="text-xl font-black text-blue-600">24/7</div>
 <div className="text-[10px] text-slate-500 font-medium">PEER HELPLINE</div>
 </div>
 </div>

 {/* Confidential Self Assessment Box */}
 <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-6">
 <div className="flex items-center justify-between gap-4 flex-wrap">
 <div>
 <h3 className="text-xs font-bold text-purple-900">Confidential Post-Mission Stress Check</h3>
 <p className="text-xs text-purple-700 mt-0.5">
 Experienced severe trauma during recent rescue operations? Take a 1-minute confidential self-assessment.
 </p>
 </div>
 {selfAssessmentDone ? (
 <span className="px-3 py-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-lg border border-emerald-300 flex items-center gap-1">
 <CheckCircle className="w-3.5 h-3.5" /> Self Assessment Submitted</span>
 ) : (
 <button
 onClick={() => setSelfAssessmentDone(true)}
 className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-sm transition"
 >
 Start 1-Min Assessment
 </button>
 )}
 </div>
 </div>

 {/* Sessions List */}
 <div className="space-y-4">
 {sessions.map(s => (
 <div key={s.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-sm transition">
 <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
 <div>
 <h4 className="font-bold text-slate-900 text-sm">{s.volunteerInitials}</h4>
 <p className="text-xs text-slate-500 mt-0.5">Recent Duty: {s.recentIncident}</p>
 </div>
 <span className="px-3 py-1 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-full border border-amber-300">
 {s.sessionStatus.replace(/_/g, ' ')}</span>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-50 p-2.5 rounded-lg mt-3">
 <div className="flex items-center gap-2 text-slate-700">
 <UserCheck className="w-4 h-4 text-purple-600" />
 <span>Assigned Counselor: <strong className="text-slate-900">{s.assignedPeerCounselor}</strong></span>
 </div>
 <div className="flex items-center gap-2 text-slate-700">
 <Calendar className="w-4 h-4 text-slate-400" />
 <span>Next Confidential Session: <strong className="text-slate-900">{s.nextCheckInDate}</strong></span>
 </div>
 </div>

 <div className="mt-3 flex justify-end">
 <button className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs rounded-lg transition flex items-center gap-1.5">
 <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
 <span>Chat With Assigned Psychologist</span>
 </button>
 </div>
 </div>
 ))}
 </div>
 </div>
 </div>
 );
}
