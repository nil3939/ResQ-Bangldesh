'use client';

import React, { useState } from 'react';
import { SEED_MATERNAL_EMERGENCY_RECORDS } from '@/lib/seed-data';
import { MaternalEmergencyRecord } from '@/types';
import { Heart, Phone, Anchor, MapPin, Clock, UserPlus } from 'lucide-react';

export default function MaternalCareDesk() {
  const [records] = useState<MaternalEmergencyRecord[]>(SEED_MATERNAL_EMERGENCY_RECORDS);

  const boatDispatched = records.filter(r => r.evacuationStatus === 'BOAT_DISPATCHED').length;
  const safeAtWard = records.filter(r => r.evacuationStatus === 'SAFE_AT_MATERNITY_WARD').length;
  const preRegistered = records.filter(r => r.evacuationStatus === 'PRE_REGISTERED').length;

  const evacColor = (s: string) => {
    if (s === 'SAFE_AT_MATERNITY_WARD') return 'bg-emerald-100 text-emerald-700';
    if (s === 'BOAT_DISPATCHED') return 'bg-amber-100 text-amber-700';
    return 'bg-blue-100 text-blue-700';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
            <Heart className="w-5 h-5 text-pink-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">High-Risk Maternal & Infant Emergency Care Desk</h2>
            <p className="text-xs text-slate-500">Emergency boat pre-scheduling for pregnant women in flood-prone char union areas</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-pink-600">{records.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">TOTAL REGISTERED</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{boatDispatched}</div>
            <div className="text-[10px] text-slate-500 font-medium">BOATS DISPATCHED</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-emerald-600">{safeAtWard}</div>
            <div className="text-[10px] text-slate-500 font-medium">SAFE AT WARD</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-blue-600">{preRegistered}</div>
            <div className="text-[10px] text-slate-500 font-medium">PRE-REGISTERED</div>
          </div>
        </div>

        <div className="space-y-4">
          {records.map(r => (
            <div key={r.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900">{r.motherName}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Guardian: {r.husbandOrGuardian}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${evacColor(r.evacuationStatus)}`}>
                  {r.evacuationStatus.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs mb-3">
                <div className="bg-pink-50 rounded-lg p-2 text-center">
                  <div className={`text-lg font-black ${r.pregnancyGestationalWeeks > 36 ? 'text-red-600' : 'text-pink-600'}`}>
                    {r.pregnancyGestationalWeeks}
                  </div>
                  <div className="text-[10px] text-pink-500">Gestational Weeks</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-2 text-center">
                  <div className="text-xs font-bold text-blue-700">{r.expectedDeliveryDate}</div>
                  <div className="text-[10px] text-blue-500">Expected Delivery</div>
                </div>
                <div className="bg-amber-50 rounded-lg p-2 text-center">
                  <div className="text-xs font-bold text-amber-700">{r.assignedEmergencyBoat}</div>
                  <div className="text-[10px] text-amber-500">Emergency Boat</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{r.unionOrVillage}, {r.district}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="font-medium">{r.contactPhone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Anchor className="w-4 h-4" /> Dispatch Emergency Boat
          </button>
          <button className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <UserPlus className="w-4 h-4" /> Register New Mother
          </button>
        </div>
      </div>
    </div>
  );
}
