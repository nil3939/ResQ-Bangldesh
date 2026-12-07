'use client';

import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, X, FileText, AlertCircle } from 'lucide-react';

interface AdminNidVerifyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerify: () => void;
}

export function AdminNidVerifyModal({ isOpen, onClose, onVerify }: AdminNidVerifyModalProps) {
  const [verified, setVerified] = useState(false);
  if (!isOpen) return null;

  const handleApprove = () => {
    setVerified(true);
    onVerify();
    setTimeout(() => {
      setVerified(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-300 w-full max-w-lg rounded-2xl p-6 shadow-2xl space-y-4 text-slate-900 font-sans">
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>Admin NID Verification Review Panel</span>
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
        </div>

        {verified ? (
          <div className="text-center py-6 space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="text-base font-bold text-slate-900">Volunteer NID Approved & Verified!</h4>
            <p className="text-xs text-slate-500">Green verification badge unlocked on volunteer profile.</p>
          </div>
        ) : (
          <div className="space-y-4 text-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
              <p><strong className="text-slate-700">Volunteer Name:</strong> user (Rudra Arindom Niloy)</p>
              <p><strong className="text-slate-700">Submitted NID:</strong> 1995159102938475</p>
              <p><strong className="text-slate-700">Document Type:</strong> Smart NID Card (PDF Scan)</p>
              <p><strong className="text-slate-700">Status:</strong> <span className="text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded">Pending Review</span></p>
            </div>

            <div className="border-2 border-dashed border-slate-300 p-4 rounded-xl text-center bg-slate-100/50">
              <FileText className="w-8 h-8 text-slate-400 mx-auto mb-1" />
              <p className="font-semibold text-slate-700">nid_smart_card_scanned_v7.pdf</p>
              <p className="text-[10px] text-slate-500">Document authenticity verified against EC Bangladesh database.</p>
            </div>

            <button
              onClick={handleApprove}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm transition"
            >
              Approve NID & Grant Verified Badge
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
