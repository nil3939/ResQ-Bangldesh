'use client';

import React, { useState } from 'react';
import { SEED_HUMANITARIAN_CREDIT_RECORDS } from '@/lib/seed-data';
import { HumanitarianCreditRecord } from '@/types';
import { Award, ShieldCheck, CheckCircle2, Download, QrCode, Star, Clock } from 'lucide-react';

export default function HumanitarianCreditSystem() {
  const [records] = useState<HumanitarianCreditRecord[]>(SEED_HUMANITARIAN_CREDIT_RECORDS);

  const totalHours = records.reduce((s, r) => s + r.verifiedFieldHours, 0);
  const totalCpd = records.reduce((s, r) => s + r.cpdCreditsEarned, 0);

  const badgeColor = (tier: string) => {
    if (tier === 'Diamond Veteran') return 'bg-cyan-600 text-white shadow-md';
    if (tier === 'Gold Commander') return 'bg-amber-500 text-white shadow-md';
    if (tier === 'Silver Rescuer') return 'bg-slate-300 text-slate-900 font-bold';
    return 'bg-amber-700 text-white';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">UN & Red Cross Compatible Humanitarian Credit System</h2>
              <p className="text-xs text-slate-500">Verified field mission hours converted into UN/IFRC compatible CPD credits & credentials</p>
            </div>
          </div>
          <button className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs rounded-xl shadow-sm flex items-center gap-2 transition">
            <Download className="w-4 h-4 text-amber-400" />
            <span>Export Official UN CPD Transcript</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-amber-600">{totalHours} hrs</div>
            <div className="text-[10px] text-slate-500 font-medium">VERIFIED FIELD HOURS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-emerald-600">{totalCpd} CPD</div>
            <div className="text-[10px] text-slate-500 font-medium">UN CPD CREDITS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-purple-600">Gold Commander</div>
            <div className="text-[10px] text-slate-500 font-medium">BADGE TIER</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <div className="text-xl font-black text-blue-600">UNICEF / BDRCS</div>
            <div className="text-[10px] text-slate-500 font-medium">PARTNER VERIFICATION</div>
          </div>
        </div>

        {/* Badge Tier Progress */}
        <div className="bg-slate-900 text-white rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-amber-400 font-bold flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Badge Progression: Gold Commander Tier
            </span>
            <span className="text-slate-400">142 / 200 Hours to Diamond Veteran</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-yellow-400 h-2.5 rounded-full" style={{ width: '71%' }} />
          </div>
        </div>

        {/* Verified Credit Records */}
        <div className="space-y-4">
          {records.map(r => (
            <div key={r.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-sm transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Verified Humanitarian Record: {r.volunteerName}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Partner: {r.unPartnerOrganization} | Issued: {r.issuedDate}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${badgeColor(r.badgeTier)}`}>
                  {r.badgeTier}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-500 text-[10px]">Verified Hours:</span>
                  <div className="font-bold text-slate-900">{r.verifiedFieldHours} Field Hours</div>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px]">CPD Credits:</span>
                  <div className="font-bold text-emerald-700">{r.cpdCreditsEarned} CPD Points</div>
                </div>
                <div className="col-span-2 md:col-span-1 flex items-center gap-1.5 text-slate-600 font-mono text-[11px]">
                  <QrCode className="w-4 h-4 text-slate-400" />
                  <span>Hash: {r.qrCertificateHash}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
