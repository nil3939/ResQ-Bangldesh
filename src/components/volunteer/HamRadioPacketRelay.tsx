'use client';

import React, { useState } from 'react';
import { SEED_HAM_RADIO_MESSAGES } from '@/lib/seed-data';
import { HamRadioPacketMessage } from '@/types';
import { Radio, Signal, Send, MapPin, Clock } from 'lucide-react';

export default function HamRadioPacketRelay() {
  const [messages] = useState<HamRadioPacketMessage[]>(SEED_HAM_RADIO_MESSAGES);

  const modes = new Set(messages.map(m => m.mode)).size;

  const modeColor = (m: string) => {
    if (m === 'Winlink HF') return 'bg-blue-100 text-blue-700';
    if (m === 'APRS VHF') return 'bg-emerald-100 text-emerald-700';
    return 'bg-purple-100 text-purple-700';
  };

  const signalColor = (rsi: number) => {
    if (rsi > -80) return 'text-emerald-600';
    if (rsi > -90) return 'text-amber-600';
    return 'text-red-600';
  };

  const signalBars = (rsi: number) => {
    if (rsi > -70) return 5;
    if (rsi > -80) return 4;
    if (rsi > -85) return 3;
    if (rsi > -90) return 2;
    return 1;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
            <Radio className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Ham Radio Digital Packet Relay (Winlink / APRS)</h2>
            <p className="text-xs text-slate-500">Amateur radio digital packet relay for emergency communications when internet is down</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-indigo-600">{messages.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">ACTIVE CHANNELS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-emerald-600">{messages.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">MESSAGES RELAYED</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">
              {messages.length > 0 ? Math.round(messages.reduce((s, m) => s + m.signalStrengthRsi, 0) / messages.length) : 0} dBm
            </div>
            <div className="text-[10px] text-slate-500 font-medium">AVG SIGNAL</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-purple-600">{modes}</div>
            <div className="text-[10px] text-slate-500 font-medium">ACTIVE MODES</div>
          </div>
        </div>

        <div className="space-y-4">
          {messages.map(m => (
            <div key={m.id} className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition">
              <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-amber-400 font-black text-xs">{m.callsign}</span>
                  <span className="text-slate-400 text-[10px]">{m.frequencyMhz} MHz</span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${modeColor(m.mode)}`}>{m.mode}</span>
              </div>
              <div className="p-4">
                <div className="bg-slate-900 rounded-lg p-3 mb-3">
                  <p className="font-mono text-xs text-emerald-400 leading-relaxed">{m.payloadText}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{m.originDistrict}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Send className="w-3.5 h-3.5 text-slate-400" />
                    <span>To: {m.targetCallsign}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Signal className={`w-3.5 h-3.5 ${signalColor(m.signalStrengthRsi)}`} />
                    <span className={`font-bold ${signalColor(m.signalStrengthRsi)}`}>
                      {m.signalStrengthRsi} dBm
                    </span>
                    <span className="text-slate-400">
                      {'█'.repeat(signalBars(m.signalStrengthRsi))}{'░'.repeat(5 - signalBars(m.signalStrengthRsi))}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{m.timestamp}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Send className="w-4 h-4" /> Compose New Packet Message
          </button>
          <button className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Signal className="w-4 h-4" /> Scan Frequencies
          </button>
        </div>
      </div>
    </div>
  );
}
