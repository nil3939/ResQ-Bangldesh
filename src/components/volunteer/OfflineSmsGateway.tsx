'use client';

import React, { useState } from 'react';
import { Smartphone, Radio, Send, CheckCircle2, AlertCircle, Copy, Zap } from 'lucide-react';

export default function OfflineSmsGateway() {
  const [district, setDistrict] = useState('SYLHET_SADAR');
  const [statusAction, setStatusAction] = useState('DISPATCH_READY');
  const [volunteerId, setVolunteerId] = useState('V7');
  const [copied, setCopied] = useState(false);
  const [simulatedSent, setSimulatedSent] = useState(false);

  const generatedSms = `RESQ ${statusAction} ${volunteerId} LOC ${district}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedSms);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulateSms = () => {
    setSimulatedSent(true);
    setTimeout(() => setSimulatedSent(false), 4000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-lg">Offline P2P Mesh & Emergency SMS Shortcode Gateway</h3>
              <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-indigo-200">
                Zero Internet Required
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              Generate formatted SMS shortcodes to send to <b>16123</b> when internet towers are down during severe cyclones or floods.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600 font-medium">
          <Smartphone className="w-4 h-4 text-indigo-600" />
          <span>Shortcode: <b>16123</b> (ResQ Shortcode)</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* SMS Form Generator */}
        <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-4">
          <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" /> Format Offline SMS Command
          </h4>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Action Status Command</label>
            <select
              value={statusAction}
              onChange={e => setStatusAction(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white font-mono font-bold text-slate-900 focus:outline-indigo-500"
            >
              <option value="DISPATCH_READY">DISPATCH_READY (Available for duty)</option>
              <option value="ON_SCENE">ON_SCENE (Arrived at disaster site)</option>
              <option value="NEED_MEDICAL_BACKUP">NEED_MEDICAL_BACKUP (Urgent doctors needed)</option>
              <option value="SHELTER_FULL">SHELTER_FULL (Shelter capacity reached)</option>
              <option value="MISSION_COMPLETE">MISSION_COMPLETE (Mission finished)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Volunteer Badge ID</label>
              <input
                type="text"
                value={volunteerId}
                onChange={e => setVolunteerId(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white font-mono font-bold text-slate-900 focus:outline-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Location Sector Tag</label>
              <input
                type="text"
                value={district}
                onChange={e => setDistrict(e.target.value.toUpperCase().replace(/\s+/g, '_'))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white font-mono font-bold text-slate-900 focus:outline-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* SMS Display Box */}
        <div className="p-5 rounded-xl border border-indigo-200 bg-indigo-50/40 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider block mb-2">
              Generated Standard SMS Text:
            </span>
            <div className="p-4 bg-slate-900 text-amber-400 font-mono text-base font-black rounded-xl border border-slate-800 tracking-wide flex items-center justify-between">
              <span>{generatedSms}</span>
              <button
                onClick={handleCopy}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors text-xs flex items-center gap-1 font-sans"
              >
                <Copy className="w-3.5 h-3.5" /> {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <p className="text-xs text-indigo-800 mt-2">
              Send this exact SMS to <b>16123</b> from any regular 2G/3G mobile phone without internet connection.
            </p>
          </div>

          {simulatedSent ? (
            <div className="p-3 bg-emerald-100 border border-emerald-300 rounded-xl text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Simulated SMS Sent to 16123 Gateway! Server response: "STATUS UPDATED FOR VOLUNTEER {volunteerId}"</span>
            </div>
          ) : (
            <button
              onClick={handleSimulateSms}
              className="mt-4 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Simulate Sending SMS to 16123
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
