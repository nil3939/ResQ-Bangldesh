'use client';

import React, { useState } from 'react';
import { SEED_ANTI_VENOM_INVENTORY } from '@/lib/seed-data';
import { AntiVenomInventory } from '@/types';
import { Bug, Phone, Truck, User, MapPin } from 'lucide-react';

export default function AntiVenomTracker() {
  const [facilities] = useState<AntiVenomInventory[]>(SEED_ANTI_VENOM_INVENTORY);

  const totalCobra = facilities.reduce((s, f) => s + f.cobraVialsCount, 0);
  const totalKrait = facilities.reduce((s, f) => s + f.kraitVialsCount, 0);
  const totalVipers = facilities.reduce((s, f) => s + f.vipersVialsCount, 0);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
            <Bug className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Venomous Snakebite & Anti-Venom Reserve Tracker</h2>
            <p className="text-xs text-slate-500">Real-time anti-venom vial inventory across health complexes with courier boat dispatch</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-emerald-600">{facilities.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">HEALTH FACILITIES</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-red-600">{totalCobra}</div>
            <div className="text-[10px] text-slate-500 font-medium">COBRA VIALS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{totalKrait}</div>
            <div className="text-[10px] text-slate-500 font-medium">KRAIT VIALS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-purple-600">{totalVipers}</div>
            <div className="text-[10px] text-slate-500 font-medium">VIPER VIALS</div>
          </div>
        </div>

        <div className="space-y-4">
          {facilities.map(f => (
            <div key={f.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900">{f.healthComplexName}</h3>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
                    <MapPin className="w-3 h-3" /> {f.district}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${f.courierBoatStatus === 'READY' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                  <Truck className="w-3 h-3 inline mr-1" />
                  Boat {f.courierBoatStatus === 'READY' ? 'Ready' : 'En Route'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="bg-red-50 rounded-lg p-2.5 text-center">
                  <div className="text-lg font-black text-red-600">{f.cobraVialsCount}</div>
                  <div className="text-[10px] text-red-500 font-medium">Cobra Anti-Venom</div>
                </div>
                <div className="bg-amber-50 rounded-lg p-2.5 text-center">
                  <div className="text-lg font-black text-amber-600">{f.kraitVialsCount}</div>
                  <div className="text-[10px] text-amber-500 font-medium">Krait Anti-Venom</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-2.5 text-center">
                  <div className="text-lg font-black text-purple-600">{f.vipersVialsCount}</div>
                  <div className="text-[10px] text-purple-500 font-medium">Viper Anti-Venom</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>{f.emergencyDoctorOnDuty}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="font-medium">{f.contactPhone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Truck className="w-4 h-4" /> Request Emergency Anti-Venom Delivery
          </button>
          <button className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Phone className="w-4 h-4" /> Call Doctor
          </button>
        </div>
      </div>
    </div>
  );
}
