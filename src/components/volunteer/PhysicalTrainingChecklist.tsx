'use client';

import React, { useState } from 'react';
import { Award, CheckCircle2, ShieldCheck, Activity } from 'lucide-react';

export function PhysicalTrainingChecklist() {
  const [items, setItems] = useState([
    { id: '1', title: '200m Swift Water Swim Test', desc: 'Sustained swimming in 4kt current with full safety vest', done: true },
    { id: '2', title: 'Stamina & 25kg Equipment Load Carrying', desc: 'Carry emergency supply crates 500 meters across muddy terrain', done: true },
    { id: '3', title: 'Engine Boat Emergency Steering', desc: 'Steering 15HP engine boat through narrow flooded alleys', done: false },
    { id: '4', title: 'High Altitude Roof Rigging & Ladders', desc: 'Deploying climbing ropes & rescue harnesses to 3rd floor roofs', done: false },
    { id: '5', title: '24-Hour Field Survival Protocol', desc: 'Field water purification, shelter erection, & emergency rations', done: false }
  ]);

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  const completedCount = items.filter(i => i.done).length;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-amber-500" />
            <span>Physical Field Training & Endurance Verification</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">Physical agility and survival tests evaluated by ResQ Master Trainers.</p>
        </div>
        <span className="text-xs font-extrabold px-3 py-1 bg-amber-100 text-amber-900 border border-amber-300 rounded-full">
          {completedCount} / {items.length} Passed
        </span>
      </div>

      <div className="space-y-3">
        {items.map(item => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className={`p-4 rounded-xl border cursor-pointer transition flex items-center justify-between ${
              item.done ? 'bg-emerald-50/60 border-emerald-200' : 'bg-slate-50 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="space-y-0.5">
              <p className={`text-xs font-bold ${item.done ? 'text-emerald-900' : 'text-slate-800'}`}>{item.title}</p>
              <p className="text-[11px] text-slate-500">{item.desc}</p>
            </div>
            <div className="shrink-0 ml-3">
              {item.done ? (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Passed
                </span>
              ) : (
                <span className="text-xs text-slate-400 border border-slate-300 px-2.5 py-1 rounded-full">Pending Evaluation</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
