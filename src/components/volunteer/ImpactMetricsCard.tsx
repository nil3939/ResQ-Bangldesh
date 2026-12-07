'use client';

import React from 'react';
import { Award, Clock, CheckCircle2, Users, Flame, Star, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function ImpactMetricsCard() {
 const { currentUser } = useApp();

 const missions = currentUser?.stats?.missionsCompleted || 14;
 const hours = currentUser?.stats?.hoursContributed || 92;
 const assisted = currentUser?.stats?.peopleHelped || 68;
 const emergencyMissions = 8;
 const certificatesCount = currentUser?.certificates?.length || 4;

 const impactScore = (missions * 20) + (hours * 2) + (assisted * 3) + (emergencyMissions * 30) + (certificatesCount * 10);

 const badges = [
 { title: ' Active Volunteer', desc: '5+ Missions Completed', color: 'from-amber-500/20 to-yellow-500/20 text-amber-400 border-amber-500/30' },
 { title: ' Mission Warrior', desc: '10+ Missions Completed', color: 'from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30' },
 { title: '⏱ 50 Hours Volunteer', desc: '50+ Hours Contributed', color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30' },
 { title: '⭐ 100 Hours Hero', desc: '100+ Hours Contributed', color: 'from-purple-500/20 to-fuchsia-500/20 text-purple-300 border-purple-500/30' },
 { title: ' Emergency Responder', desc: '10 Emergency Duty Calls', color: 'from-red-500/20 to-rose-500/20 text-red-400 border-red-500/30' },
 { title: ' Flood Response Specialist', desc: 'Water Rescue Certified', color: 'from-cyan-500/20 to-sky-500/20 text-cyan-300 border-cyan-500/30' },
 { title: ' Certified First Responder', desc: 'Triage Exam Passed', color: 'from-emerald-500/20 to-green-500/20 text-emerald-400 border-emerald-500/30' }
 ];

 return (
 <div className="space-y-6">
 <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
 <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex items-center gap-4">
 <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
 <CheckCircle2 className="w-7 h-7" />
 </div>
 <div>
 <p className="text-2xl font-extrabold text-white">{missions}</p>
 <p className="text-xs text-slate-400 font-medium">Total Missions</p>
 </div>
 </div>

 <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex items-center gap-4">
 <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400">
 <Clock className="w-7 h-7" />
 </div>
 <div>
 <p className="text-2xl font-extrabold text-white">{hours} hrs</p>
 <p className="text-xs text-slate-400 font-medium">Field Hours</p>
 </div>
 </div>

 <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex items-center gap-4">
 <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
 <Users className="w-7 h-7" />
 </div>
 <div>
 <p className="text-2xl font-extrabold text-white">{assisted}</p>
 <p className="text-xs text-slate-400 font-medium">People Rescued</p>
 </div>
 </div>

 <div className="bg-slate-900 border border-emerald-500/40 p-5 rounded-2xl shadow-xl flex items-center gap-4 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40">
 <div className="p-3 bg-emerald-500/20 border border-emerald-500/50 rounded-xl text-emerald-300">
 <Zap className="w-7 h-7" />
 </div>
 <div>
 <p className="text-2xl font-extrabold text-emerald-400">{impactScore}</p>
 <p className="text-xs text-emerald-300/80 font-medium">Impact Score</p>
 </div>
 </div>
 </div>

 {/* Badges Section */}
 <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
 <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
 <Award className="w-5 h-5 text-amber-400" />
 <span>Earned Mission Badges & Accreditations</span>
 </h3>
 <p className="text-xs text-slate-400 mb-4">Badges automatically unlock based on verified mission completions, emergency hours, and training exams.</p>

 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
 {badges.map((b, idx) => (
 <div key={idx} className={`p-3.5 border rounded-2xl bg-gradient-to-r ${b.color} flex items-center justify-between`}>
 <div>
 <p className="text-sm font-bold">{b.title}</p>
 <p className="text-xs opacity-80 mt-0.5">{b.desc}</p>
 </div>
 <span className="text-xs font-semibold px-2 py-0.5 bg-black/40 rounded-full border border-white/10">Unlocked</span>
 </div>
 ))}
 </div>
 </div>
 </div>
 );
}
