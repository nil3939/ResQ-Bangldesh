'use client';

import React, { useState } from 'react';
import { SEED_TELE_ICU_SESSIONS } from '@/lib/seed-data';
import { TeleIcuSurgerySession } from '@/types';
import { Video, Satellite, Activity, User, Wifi } from 'lucide-react';

export default function TeleIcuSatelliteLink() {
  const [sessions] = useState<TeleIcuSurgerySession[]>(SEED_TELE_ICU_SESSIONS);

  const avgBandwidth = sessions.length > 0 ? Math.round(sessions.reduce((s, ss) => s + ss.satelliteBandwidthMbps, 0) / sessions.length) : 0;
  const surgeryTypes = new Set(sessions.map(s => s.surgeryType)).size;

  const surgeryColor = (t: string) => {
    if (t === 'Trauma Debridement') return 'bg-red-100 text-red-700';
    if (t === 'Emergency Laparotomy') return 'bg-amber-100 text-amber-700';
    return 'bg-blue-100 text-blue-700';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
            <Video className="w-5 h-5 text-violet-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Tele-ICU & Live Field Surgery Satellite Link</h2>
            <p className="text-xs text-slate-500">Encrypted satellite video link between field surgeons and senior hospital surgeons</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-violet-600">{sessions.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">ACTIVE SESSIONS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-emerald-600">{avgBandwidth} Mbps</div>
            <div className="text-[10px] text-slate-500 font-medium">AVG BANDWIDTH</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{surgeryTypes}</div>
            <div className="text-[10px] text-slate-500 font-medium">SURGERY TYPES</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-blue-600">4K</div>
            <div className="text-[10px] text-slate-500 font-medium">CONNECTION QUALITY</div>
          </div>
        </div>

        <div className="space-y-4">
          {sessions.map(s => (
            <div key={s.id} className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition">
              <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-emerald-400 font-black text-xs">LIVE</span>
                  <span className="text-slate-400 text-[10px]">{s.connectionStatus.replace(/_/g, ' ')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Satellite className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-amber-400 text-[10px] font-bold">{s.satelliteBandwidthMbps} Mbps</span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{s.fieldMedicalTentId}</h3>
                    <p className="text-xs text-slate-500">Patient: {s.patientInitials} | {s.district}</p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${surgeryColor(s.surgeryType)}`}>
                    {s.surgeryType}
                  </span>
                </div>

                <div className="bg-violet-50 rounded-lg p-3 flex items-center gap-3">
                  <div className="w-8 h-8 bg-violet-200 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-violet-700" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-violet-900">{s.seniorSurgeonName}</div>
                    <div className="text-[10px] text-violet-600">{s.hospitalAffiliation}</div>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <Wifi className={`w-3.5 h-3.5 ${s.satelliteBandwidthMbps > 30 ? 'text-emerald-500' : 'text-amber-500'}`} />
                    <span className={s.satelliteBandwidthMbps > 30 ? 'text-emerald-600' : 'text-amber-600'}>
                      {s.satelliteBandwidthMbps > 30 ? 'Excellent' : 'Good'} Signal
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-blue-500" />
                    <span className="text-slate-600">Encrypted Channel</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Satellite className="w-4 h-4" /> Initiate New Satellite Link
          </button>
          <button className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <User className="w-4 h-4" /> Request Backup Surgeon
          </button>
        </div>
      </div>
    </div>
  );
}
