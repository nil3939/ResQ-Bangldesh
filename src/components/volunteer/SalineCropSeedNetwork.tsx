'use client';

import React, { useState } from 'react';
import { SEED_SALINE_CROP_GRANTS } from '@/lib/seed-data';
import { SalineCropSeedGrant } from '@/types';
import { Sprout, Leaf, Phone, MapPin, Package } from 'lucide-react';

export default function SalineCropSeedNetwork() {
  const [grants] = useState<SalineCropSeedGrant[]>(SEED_SALINE_CROP_GRANTS);

  const totalSeedKg = grants.reduce((s, g) => s + g.seedQuantityKg, 0);
  const totalGrantBdt = grants.reduce((s, g) => s + g.rehabilitationGrantAmountBdt, 0);
  const varieties = new Set(grants.map(g => g.assignedSeedVariety)).size;

  const statusColor = (s: string) => {
    if (s === 'RECEIVED') return 'bg-emerald-100 text-emerald-700';
    if (s === 'DISPATCHED') return 'bg-amber-100 text-amber-700';
    return 'bg-blue-100 text-blue-700';
  };

  const varietyColor = (v: string) => {
    if (v.includes('Dhan-47')) return 'bg-emerald-100 text-emerald-700';
    if (v.includes('Dhan-67')) return 'bg-blue-100 text-blue-700';
    return 'bg-purple-100 text-purple-700';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
            <Sprout className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Post-Cyclone Saline Crop & Salt-Tolerant Seed Supply Network</h2>
            <p className="text-xs text-slate-500">Salt-tolerant seed variety distribution and rehabilitation grants for coastal farmers</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-green-600">{grants.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">FARMERS REGISTERED</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{totalSeedKg} kg</div>
            <div className="text-[10px] text-slate-500 font-medium">SEED DISTRIBUTED</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-blue-600">{totalGrantBdt.toLocaleString()} BDT</div>
            <div className="text-[10px] text-slate-500 font-medium">TOTAL GRANTS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-purple-600">{varieties}</div>
            <div className="text-[10px] text-slate-500 font-medium">SEED VARIETIES</div>
          </div>
        </div>

        <div className="space-y-4">
          {grants.map(g => (
            <div key={g.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900">{g.farmerName}</h3>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
                    <MapPin className="w-3 h-3" /> {g.coastalDistrict}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${statusColor(g.status)}`}>
                  {g.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs mb-3">
                <div className="bg-slate-50 rounded-lg p-2 text-center">
                  <div className="text-sm font-black text-green-600">{g.floodedPaddyAreaDecimals}</div>
                  <div className="text-[10px] text-slate-500">Flooded Area (Decimals)</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-2 text-center">
                  <div className="text-sm font-black text-amber-600">{g.seedQuantityKg} kg</div>
                  <div className="text-[10px] text-slate-500">Seed Quantity</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-2 text-center">
                  <div className="text-sm font-black text-blue-600">{g.rehabilitationGrantAmountBdt.toLocaleString()} BDT</div>
                  <div className="text-[10px] text-slate-500">Rehabilitation Grant</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${varietyColor(g.assignedSeedVariety)}`}>
                    {g.assignedSeedVariety}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <Phone className="w-3.5 h-3.5 text-emerald-500" />
                <span className="font-medium">{g.contactPhone}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Leaf className="w-4 h-4" /> Register New Farmer
          </button>
          <button className="flex-1 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Package className="w-4 h-4" /> Dispatch Seed Package
          </button>
        </div>
      </div>
    </div>
  );
}
