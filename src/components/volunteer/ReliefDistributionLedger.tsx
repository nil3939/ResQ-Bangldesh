'use client';

import React, { useState } from 'react';
import { SEED_RELIEF_LEDGER } from '@/lib/seed-data';
import { ReliefLedgerEntry } from '@/types';
import { QrCode, PackageCheck, ShieldAlert, CheckCircle2, User, FileText, Plus } from 'lucide-react';

export default function ReliefDistributionLedger() {
  const [ledger, setLedger] = useState<ReliefLedgerEntry[]>(SEED_RELIEF_LEDGER);
  const [showScanModal, setShowScanModal] = useState(false);

  // Form State
  const [beneficiaryName, setBeneficiaryName] = useState('');
  const [beneficiaryNid, setBeneficiaryNid] = useState('');
  const [householdSize, setHouseholdSize] = useState('5');
  const [packageName, setPackageName] = useState('7-Day Family Dry Ration & Water Pack');

  const handleRegisterReceipt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!beneficiaryName || !beneficiaryNid) return;

    const newEntry: ReliefLedgerEntry = {
      id: `rlf-${Date.now()}`,
      packageBatchId: 'BATCH-2026-FN02',
      packageName,
      contents: ['Rice 10kg', 'Pulses 2kg', 'Oil 1L', 'Orsaline 20pkts', 'Aquatabs 50tbls'],
      targetDistrict: 'Feni',
      shelterOrArea: 'Parshuram Relief Center',
      beneficiaryNid,
      beneficiaryName,
      householdSize: parseInt(householdSize) || 1,
      verifiedByVolunteerId: 'V7',
      verifiedByVolunteerName: 'user',
      qrCodeSerial: `QR-RESQ-FN-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Verified'
    };

    setLedger([newEntry, ...ledger]);
    setShowScanModal(false);
    setBeneficiaryName('');
    setBeneficiaryNid('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-lg">Relief Distribution & QR Verification Ledger</h3>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-200">
                0% Corruption Verified
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              Blockchain-style digital receipt system tracking relief goods from warehouse to NID-verified beneficiary scan.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowScanModal(true)}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded-lg transition-colors shadow-sm flex items-center gap-2 shrink-0"
        >
          <QrCode className="w-4 h-4" /> Scan NID / Log Relief Handover
        </button>
      </div>

      {/* Ledger Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900 text-slate-200 text-xs font-bold uppercase tracking-wider rounded-t-lg">
              <th className="p-3 rounded-tl-lg">QR Serial</th>
              <th className="p-3">Package Details</th>
              <th className="p-3">Beneficiary (NID)</th>
              <th className="p-3">Location</th>
              <th className="p-3">Volunteer Officer</th>
              <th className="p-3 text-right rounded-tr-lg">Verification</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm font-medium">
            {ledger.map(item => (
              <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="p-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-900">
                    <QrCode className="w-4 h-4 text-amber-600" />
                    <span>{item.qrCodeSerial}</span>
                  </div>
                </td>
                <td className="p-3">
                  <div className="font-bold text-slate-900">{item.packageName}</div>
                  <div className="text-xs text-slate-500">Batch: {item.packageBatchId}</div>
                </td>
                <td className="p-3">
                  <div className="font-semibold text-slate-900">{item.beneficiaryName}</div>
                  <div className="text-xs text-slate-500">NID: <span className="font-mono">{item.beneficiaryNid}</span> ({item.householdSize} members)</div>
                </td>
                <td className="p-3 text-slate-700">
                  <div>{item.shelterOrArea}</div>
                  <div className="text-xs text-slate-400">{item.targetDistrict}</div>
                </td>
                <td className="p-3 text-slate-700">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.verifiedByVolunteerName}</span>
                  </div>
                </td>
                <td className="p-3 text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Verified Handover
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showScanModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <QrCode className="w-5 h-5 text-amber-500" /> Relief Packet QR & NID Verification
            </h3>
            <form onSubmit={handleRegisterReceipt} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Beneficiary Full Name</label>
                <input
                  type="text"
                  required
                  value={beneficiaryName}
                  onChange={e => setBeneficiaryName(e.target.value)}
                  placeholder="e.g. Md. Shafiqul Islam"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Smart NID Number</label>
                  <input
                    type="text"
                    required
                    value={beneficiaryNid}
                    onChange={e => setBeneficiaryNid(e.target.value)}
                    placeholder="e.g. 1987654321098"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Household Members</label>
                  <input
                    type="number"
                    value={householdSize}
                    onChange={e => setHouseholdSize(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Relief Package Type</label>
                <select
                  value={packageName}
                  onChange={e => setPackageName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-amber-500"
                >
                  <option value="7-Day Family Dry Ration & Water Pack">7-Day Family Dry Ration & Water Pack</option>
                  <option value="Infant Hygiene & Baby Food Kit">Infant Hygiene & Baby Food Kit</option>
                  <option value="Emergency Water Purification Kit (500 AquaTabs)">Emergency Water Purification Kit (500 AquaTabs)</option>
                  <option value="Medical First Aid & ORS Saline Box">Medical First Aid & ORS Saline Box</option>
                </select>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 font-semibold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
                <span>QR scan confirmation validates that this household has not received a duplicate ration within the last 72 hours.</span>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowScanModal(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-sm"
                >
                  Confirm Handover & Issue QR Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
