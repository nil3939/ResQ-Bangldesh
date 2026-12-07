'use client';

import React, { useState } from 'react';
import { SEED_GEAR_STORE } from '@/lib/seed-data';
import { GearStoreItem } from '@/types';
import { Award, ShoppingBag, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';

export default function VolunteerGearStore() {
  const [items, setItems] = useState<GearStoreItem[]>(SEED_GEAR_STORE);
  const [userPoints, setUserPoints] = useState(450); // Volunteer earned ResQ Points
  const [redeemedName, setRedeemedName] = useState<string | null>(null);

  const handleRedeem = (item: GearStoreItem) => {
    if (userPoints < item.pointsCost) return;
    setUserPoints(prev => prev - item.pointsCost);
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, stockAvailable: i.stockAvailable - 1 } : i));
    setRedeemedName(item.name);
    setTimeout(() => setRedeemedName(null), 3500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
            <Award className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-lg">Volunteer Points & Rescue Gear Redeem Store</h3>
              <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-200">
                Gamified Gear Procurement
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              Redeem earned ResQ Points from completed missions & shifts for professional waterproof rescue gear.
            </p>
          </div>
        </div>

        <div className="p-3 bg-slate-900 text-amber-400 rounded-xl border border-slate-800 flex items-center gap-3 shadow-md shrink-0">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Balance</div>
            <div className="text-xl font-black">{userPoints} RESQ PTS</div>
          </div>
        </div>
      </div>

      {redeemedName && (
        <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span><b>Redemption Successful!</b> Your order for <b>{redeemedName}</b> has been queued for immediate deployment dispatch to your local sector hub.</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map(item => {
          const canAfford = userPoints >= item.pointsCost;
          return (
            <div key={item.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-amber-400 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="bg-slate-200 text-slate-800 text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-slate-900 text-base mt-1">{item.name}</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-amber-600 font-black text-lg">{item.pointsCost}</span>
                    <span className="text-slate-500 text-xs font-bold block">PTS</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mb-3 bg-white p-2.5 rounded-lg border border-slate-200">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-500 font-medium">Stock: <b>{item.stockAvailable} units left</b></span>
                <button
                  disabled={!canAfford || item.stockAvailable <= 0}
                  onClick={() => handleRedeem(item)}
                  className={`px-4 py-2 font-bold rounded-lg transition-colors flex items-center gap-1.5 ${
                    canAfford && item.stockAvailable > 0
                      ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" /> {canAfford ? 'Redeem Gear' : 'Insufficient Points'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
