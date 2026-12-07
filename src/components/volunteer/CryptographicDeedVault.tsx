'use client';

import React, { useState } from 'react';
import { SEED_CRYPTOGRAPHIC_DEEDS } from '@/lib/seed-data';
import { CryptographicDeedRecord } from '@/types';
import { Lock, FileText, Shield, HardDrive, CheckCircle, Upload } from 'lucide-react';

export default function CryptographicDeedVault() {
  const [documents] = useState<CryptographicDeedRecord[]>(SEED_CRYPTOGRAPHIC_DEEDS);

  const backedUp = documents.filter(d => d.isBackedUpOffline).length;
  const totalSizeMB = (documents.reduce((s, d) => s + d.fileSizeBytes, 0) / (1024 * 1024)).toFixed(1);
  const docTypes = new Set(documents.map(d => d.documentType)).size;

  const typeColor = (t: string) => {
    if (t === 'Smart NID') return 'bg-blue-100 text-blue-700';
    if (t === 'Land Ownership Deed') return 'bg-emerald-100 text-emerald-700';
    if (t === 'Emergency Relief Voucher') return 'bg-amber-100 text-amber-700';
    return 'bg-purple-100 text-purple-700';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <Lock className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Offline Cryptographic Identity & Land Deed Vault</h2>
            <p className="text-xs text-slate-500">Encrypted offline storage for NIDs, land deeds, and emergency relief vouchers</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-blue-600">{documents.length}</div>
            <div className="text-[10px] text-slate-500 font-medium">TOTAL DOCUMENTS</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-emerald-600">{backedUp}</div>
            <div className="text-[10px] text-slate-500 font-medium">BACKED UP OFFLINE</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-amber-600">{totalSizeMB} MB</div>
            <div className="text-[10px] text-slate-500 font-medium">TOTAL VAULT SIZE</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xl font-black text-purple-600">{docTypes}</div>
            <div className="text-[10px] text-slate-500 font-medium">DOCUMENT TYPES</div>
          </div>
        </div>

        <div className="space-y-4">
          {documents.map(d => (
            <div key={d.id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-400" />
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${typeColor(d.documentType)}`}>
                    {d.documentType}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {d.isBackedUpOffline ? (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
                      <CheckCircle className="w-3.5 h-3.5" /> Offline Backup Secured
                    </span>
                  ) : (
                    <span className="text-[10px] text-red-500 font-bold">Not Backed Up</span>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs text-slate-600">
                <div><span className="font-medium text-slate-900">Owner:</span> {d.ownerName}</div>
                <div><span className="font-medium text-slate-900">NID:</span> {d.nidNumber.slice(0, 4)}****{d.nidNumber.slice(-3)}</div>
                <div><span className="font-medium text-slate-900">District:</span> {d.district}</div>
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-blue-500" />
                  <span className="font-mono text-[10px]">{d.encryptedHash.slice(0, 18)}...</span>
                </div>
                <div className="flex items-center gap-1">
                  <HardDrive className="w-3 h-3 text-slate-400" />
                  <span>{(d.fileSizeBytes / 1024).toFixed(0)} KB</span>
                </div>
                <div><span className="font-medium text-slate-900">Stored:</span> {d.timestamp}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <Upload className="w-4 h-4" /> Upload New Document
          </button>
          <button className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition">
            <HardDrive className="w-4 h-4" /> Backup All Offline
          </button>
        </div>
      </div>
    </div>
  );
}
