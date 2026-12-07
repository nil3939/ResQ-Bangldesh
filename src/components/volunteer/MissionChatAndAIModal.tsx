'use client';

import React, { useState } from 'react';
import { Send, Bot, Users, AlertTriangle, ShieldCheck, Phone } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function MissionChatAndAIModal() {
 const { currentUser } = useApp();
 const [messages, setMessages] = useState([
 { id: '1', sender: 'Rahim Uddin', role: 'Leader', text: 'Speed boat reached Zone B near Parshuram bridge.', time: '10:14 AM' },
 { id: '2', sender: 'Karim Ahmed', role: 'Medic', text: 'Need additional oral saline and tourniquets on site.', time: '10:18 AM' },
 { id: '3', sender: 'AI Emergency Bot', role: 'AI Assistant', text: ' Water depth surging 2.5cm/hr in Zone B. Advise teams to secure life vests.', time: '10:20 AM' }
 ]);
 const [inputText, setInputText] = useState('');
 const [aiQuery, setAiQuery] = useState('');
 const [aiReplies, setAiReplies] = useState<{ reply: string; actions: any[] }[]>([]);
 const [aiLoading, setAiLoading] = useState(false);

 const handleSendMessage = (e: React.FormEvent) => {
 e.preventDefault();
 if (!inputText.trim()) return;
 setMessages(prev => [
 ...prev,
 {
 id: Date.now().toString(),
 sender: currentUser?.name || 'Rudra Arindom Niloy',
 role: 'Volunteer',
 text: inputText,
 time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
 }
 ]);
 setInputText('');
 };

 const handleAskAi = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!aiQuery.trim()) return;
 setAiLoading(true);

 try {
 const res = await fetch('/api/volunteer/ai-assistant', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ query: aiQuery, location: currentUser?.district || 'Chittagong' })
 });
 const data = await res.json();
 if (data.reply) {
 setAiReplies(prev => [...prev, { reply: data.reply, actions: data.actions || [] }]);
 }
 } catch (err) {
 console.error(err);
 }
 setAiLoading(false);
 setAiQuery('');
 };

 return (
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
 {/* Mission Group Chat */}
 <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl flex flex-col h-[550px]">
 <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
 <div className="flex items-center gap-2">
 <Users className="w-5 h-5 text-emerald-400" />
 <h3 className="font-bold text-white text-base">Raozan Flood Mission Group Chat</h3>
 </div>
 <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-full">18 Online</span>
 </div>

 <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4">
 {messages.map(msg => (
 <div key={msg.id} className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/60 text-xs">
 <div className="flex items-center justify-between mb-1">
 <span className="font-bold text-emerald-400">{msg.sender} <span className="text-[10px] text-slate-400">({msg.role})</span></span>
 <span className="text-[10px] text-slate-500">{msg.time}</span>
 </div>
 <p className="text-slate-200">{msg.text}</p>
 </div>
 ))}
 </div>

 <form onSubmit={handleSendMessage} className="flex gap-2">
 <input
 type="text"
 placeholder="Type field message..."
 value={inputText}
 onChange={e => setInputText(e.target.value)}
 className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
 />
 <button type="submit" className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition">
 <Send className="w-4 h-4" />
 </button>
 </form>
 </div>

 {/* AI Disaster Assistant */}
 <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl flex flex-col h-[550px]">
 <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
 <div className="flex items-center gap-2">
 <Bot className="w-5 h-5 text-blue-400" />
 <h3 className="font-bold text-white text-base">AI Mission-Aware Disaster Assistant</h3>
 </div>
 <span className="text-xs text-blue-400 font-semibold bg-blue-500/10 px-2.5 py-1 rounded-full">ResQ AI v2.4</span>
 </div>

 <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4">
 <div className="bg-slate-800/50 p-3 rounded-2xl border border-slate-700/60 text-xs text-slate-300">
 Ask me emergency field questions e.g. <span className="text-emerald-400 font-mono">"Water level rising rapidly"</span> or <span className="text-emerald-400 font-mono">"Boat fuel out"</span>.
 </div>

 {aiReplies.map((r, idx) => (
 <div key={idx} className="bg-blue-950/30 border border-blue-500/40 p-4 rounded-2xl text-xs text-slate-200 space-y-3">
 <p>{r.reply}</p>
 {r.actions.length > 0 && (
 <div className="flex flex-wrap gap-2 pt-1">
 {r.actions.map((act: any, aIdx: number) => (
 <button key={aIdx} className="px-3 py-1.5 bg-blue-600/30 border border-blue-500/50 text-blue-300 rounded-xl text-[11px] font-bold">
 {act.label}
 </button>
 ))}
 </div>
 )}
 </div>
 ))}
 </div>

 <form onSubmit={handleAskAi} className="flex gap-2">
 <input
 type="text"
 placeholder="Ask AI field protocol..."
 value={aiQuery}
 onChange={e => setAiQuery(e.target.value)}
 className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
 />
 <button type="submit" disabled={aiLoading} className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition">
 {aiLoading ? 'Thinking...' : 'Ask AI'}
 </button>
 </form>
 </div>
 </div>
 );
}
