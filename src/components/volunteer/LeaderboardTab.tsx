'use client';

import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Award, Flame, Zap, CheckCircle2 } from 'lucide-react';
import { LeaderboardEntry } from '@/types';

export function LeaderboardTab() {
 const [board, setBoard] = useState<LeaderboardEntry[]>([]);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
 fetch('/api/volunteer/leaderboard')
 .then(res => res.json())
 .then(data => {
 if (data.leaderboard) setBoard(data.leaderboard);
 setLoading(false);
 })
 .catch(() => setLoading(false));
 }, []);

 const topThree = board.slice(0, 3);
 const rest = board.slice(3);

 return (
 <div className="space-y-8">
 <div className="text-center max-w-xl mx-auto">
 <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-xs font-semibold mb-3">
 <Trophy className="w-4 h-4" />
 <span>September 2026 ResQ Leaderboard</span>
 </div>
 <h2 className="text-2xl font-extrabold text-white">Monthly Volunteer Honor Roll</h2>
 <p className="text-xs text-slate-400 mt-1">
 Formula: (Missions × 20) + (Hours × 2) + (People Helped × 3) + (Emergency Duties × 30) + (Certificates × 10)
 </p>
 </div>

 {/* Podium for Top 3 */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end max-w-4xl mx-auto">
 {/* Silver #2 */}
 {topThree[1] && (
 <div className="bg-slate-900 border border-slate-700/80 rounded-3xl p-6 text-center shadow-xl order-2 md:order-1">
 <div className="w-12 h-12 bg-slate-700/80 text-slate-300 font-extrabold rounded-2xl flex items-center justify-center mx-auto mb-3 text-lg border border-slate-600">
 2
 </div>
 <img src={topThree[1].avatar} alt={topThree[1].name} className="w-16 h-16 rounded-2xl object-cover mx-auto mb-2 border-2 border-slate-500" />
 <h3 className="font-bold text-white text-base">{topThree[1].name}</h3>
 <p className="text-xs text-slate-400">{topThree[1].district} Base</p>
 <div className="mt-4 p-3 bg-slate-800/80 rounded-2xl border border-slate-700">
 <p className="text-xl font-extrabold text-slate-200">{topThree[1].impactScore} <span className="text-xs text-slate-400">Pts</span></p>
 <p className="text-[11px] text-slate-400 mt-1">{topThree[1].missionsCount} Missions • {topThree[1].hoursCount} Hours</p>
 </div>
 </div>
 )}

 {/* Gold #1 */}
 {topThree[0] && (
 <div className="bg-gradient-to-b from-amber-950/40 via-slate-900 to-slate-900 border-2 border-amber-500/60 rounded-3xl p-6 text-center shadow-2xl order-1 md:order-2 transform md:-translate-y-4">
 <div className="w-14 h-14 bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 font-black rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl shadow-lg shadow-amber-500/30">
 1
 </div>
 <img src={topThree[0].avatar} alt={topThree[0].name} className="w-20 h-20 rounded-2xl object-cover mx-auto mb-2 border-4 border-amber-400/80 shadow-md" />
 <h3 className="font-extrabold text-white text-lg">{topThree[0].name}</h3>
 <p className="text-xs text-amber-400 font-semibold">{topThree[0].district} Base • Champion</p>
 <div className="mt-4 p-3.5 bg-amber-500/10 rounded-2xl border border-amber-500/30">
 <p className="text-2xl font-black text-amber-400">{topThree[0].impactScore} <span className="text-xs text-amber-300">Pts</span></p>
 <p className="text-[11px] text-amber-200/80 mt-1">{topThree[0].missionsCount} Missions • {topThree[0].hoursCount} Hours</p>
 </div>
 </div>
 )}

 {/* Bronze #3 */}
 {topThree[2] && (
 <div className="bg-slate-900 border border-amber-900/40 rounded-3xl p-6 text-center shadow-xl order-3">
 <div className="w-12 h-12 bg-amber-900/60 text-amber-300 font-extrabold rounded-2xl flex items-center justify-center mx-auto mb-3 text-lg border border-amber-800">
 3
 </div>
 <img src={topThree[2].avatar} alt={topThree[2].name} className="w-16 h-16 rounded-2xl object-cover mx-auto mb-2 border-2 border-amber-700" />
 <h3 className="font-bold text-white text-base">{topThree[2].name}</h3>
 <p className="text-xs text-slate-400">{topThree[2].district} Base</p>
 <div className="mt-4 p-3 bg-slate-800/80 rounded-2xl border border-slate-700">
 <p className="text-xl font-extrabold text-amber-200">{topThree[2].impactScore} <span className="text-xs text-slate-400">Pts</span></p>
 <p className="text-[11px] text-slate-400 mt-1">{topThree[2].missionsCount} Missions • {topThree[2].hoursCount} Hours</p>
 </div>
 </div>
 )}
 </div>

 {/* Full Leaderboard List */}
 <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
 <h3 className="text-base font-bold text-white mb-4">Complete Leaderboard Standings</h3>
 <div className="divide-y divide-slate-800">
 {board.map((item) => (
 <div key={item.volunteerId} className="py-3.5 flex items-center justify-between gap-4">
 <div className="flex items-center gap-4">
 <span className="w-8 font-extrabold text-slate-400 text-sm text-center">#{item.rank}</span>
 <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-xl object-cover border border-slate-700" />
 <div>
 <p className="text-sm font-bold text-white">{item.name}</p>
 <p className="text-xs text-slate-400">{item.district} • {item.missionsCount} Missions • {item.hoursCount} Hours</p>
 </div>
 </div>
 <div className="text-right">
 <p className="text-base font-black text-emerald-400">{item.impactScore} pts</p>
 <div className="flex gap-1 justify-end mt-0.5">
 {item.badges.slice(0, 2).map((b, idx) => (
 <span key={idx} className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">{b.split(' ')[0]}</span>
 ))}
 </div>
 </div>
 </div>
 ))}
 </div>
 </div>
 </div>
 );
}
