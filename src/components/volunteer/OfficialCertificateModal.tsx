'use client';

import React from 'react';
import { X, Printer, Award } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface OfficialCertificateModalProps {
  isOpen: boolean;
  moduleTitle?: string;
  onClose: () => void;
}

export function OfficialCertificateModal({ isOpen, moduleTitle = 'First Aid Basics', onClose }: OfficialCertificateModalProps) {
  const { currentUser } = useApp();
  if (!isOpen) return null;

  const userName = currentUser?.name || 'user';
  const volunteerId = currentUser?.id || 'V7';
  const district = currentUser?.district || 'Dhaka';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-300 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden relative my-8 text-slate-900">
        
        {/* Modal Action Top Bar */}
        <div className="bg-slate-900 text-white px-6 py-3 flex items-center justify-between print:hidden">
          <span className="text-xs font-bold flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            Official ResQ Bangladesh Digital Certificate
          </span>
          <div className="flex items-center gap-2">
            <button onClick={handlePrint} className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-2xs">
              <Printer className="w-3.5 h-3.5" /> Print Certificate
            </button>
            <button onClick={onClose} className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white"><X className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Certificate Frame Matching Image 4 */}
        <div className="p-8 bg-[#FAF7F2] border-[12px] border-slate-900 relative">
          <div className="border-2 border-amber-600/70 p-8 relative space-y-6 text-center">
            
            {/* Top Badge & QR */}
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 bg-red-600 text-white font-bold flex items-center justify-center rounded-lg text-lg shadow-sm">
                R
              </div>
              <div className="text-center">
                <p className="text-[10px] font-extrabold tracking-widest text-slate-700 uppercase">RESQ BANGLADESH • DISASTER RESPONSE NETWORK</p>
              </div>
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=VERIFIED_RESQ_CERT_V7"
                alt="Scan to verify"
                className="w-12 h-12 border border-slate-400 p-0.5 bg-white rounded"
              />
            </div>

            {/* Main Certificate Header */}
            <div>
              <h1 className="text-3xl font-extrabold tracking-wider font-serif text-amber-700 uppercase">
                CERTIFICATE OF COMPLETION
              </h1>
              <p className="text-xs font-serif italic text-slate-600 mt-2">This certifies that</p>
            </div>

            {/* Recipient Script Name */}
            <div>
              <p className="text-4xl font-serif italic font-bold text-slate-900 underline decoration-slate-300 underline-offset-8">
                {userName}
              </p>
            </div>

            {/* Body Description */}
            <p className="text-xs text-slate-700 max-w-lg mx-auto leading-relaxed">
              has successfully completed the ResQ Bangladesh volunteer training module <strong className="text-slate-900 font-semibold">"{moduleTitle}"</strong> and passed the required certification assessment.
            </p>

            <p className="text-xs font-serif text-slate-600">Presented to the recipient on this day, 9/16/2026.</p>

            {/* Certification Badge Pill */}
            <div>
              <span className="inline-block px-5 py-1.5 bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-xs rounded-full uppercase tracking-wider">
                FIRST AID CERTIFIED
              </span>
            </div>

            {/* Metadata Table */}
            <div className="grid grid-cols-4 gap-2 border border-slate-300 rounded-lg p-3 bg-white max-w-xl mx-auto text-xs">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">VOLUNTEER ID</p>
                <p className="font-bold text-slate-800">{volunteerId}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">DISTRICT</p>
                <p className="font-bold text-slate-800">{district}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">MODULE</p>
                <p className="font-bold text-slate-800">TM1</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">COMPLETED</p>
                <p className="font-bold text-slate-800">9/16/2026</p>
              </div>
            </div>

            {/* Director Signature */}
            <div className="pt-4 max-w-xs mx-auto text-center border-t border-slate-400">
              <p className="font-serif italic font-bold text-xl text-slate-900">Rudra Arindom Niloy</p>
              <p className="text-[11px] font-bold text-slate-800">Program Director</p>
              <p className="text-[10px] text-slate-500">ResQ Bangladesh</p>
              <p className="text-[9px] text-slate-400 italic">Digitally auto-signed</p>
            </div>

            {/* Footer Verification Code */}
            <div className="pt-4 text-[9px] text-slate-500 font-mono">
              Certificate ID: RESQ-MU44XTBJ-0QIN • Subject: {moduleTitle} • Verify at resqbangladesh.org/verify
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
