'use client';

import React from 'react';
import { SEED_VOLUNTEER_CV } from '@/lib/seed-data';
import { Award, Printer, ShieldCheck, Download, X, CheckCircle2, User, Star } from 'lucide-react';

interface VolunteerCvExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VolunteerCvExportModal({ isOpen, onClose }: VolunteerCvExportModalProps) {
  if (!isOpen) return null;

  const cv = SEED_VOLUNTEER_CV;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full p-8 animate-in fade-in zoom-in duration-200 my-8">
        
        {/* Action Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-200 print:hidden">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-500" />
            <h2 className="text-xl font-bold text-slate-900">Official Volunteer Service Record & Resume (CV)</h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded-xl transition flex items-center gap-2 shadow-sm"
            >
              <Printer className="w-4 h-4" /> Print / Save as PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE OFFICIAL CV BODY */}
        <div className="pt-6 font-serif space-y-6 text-slate-900">
          
          {/* Header Section */}
          <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-black tracking-wide uppercase text-slate-900">{cv.volunteerName}</h1>
              <p className="text-sm font-sans font-bold text-slate-600 mt-1">
                Volunteer Badge ID: <span className="font-mono text-slate-900">{cv.volunteerId}</span> • {cv.district}
              </p>
              <p className="text-xs font-sans text-emerald-700 font-extrabold mt-0.5">{cv.nidVerifiedStatus}</p>
            </div>
            <div className="text-right font-sans text-xs space-y-1">
              <span className="px-3 py-1 bg-slate-900 text-amber-400 font-bold rounded-md inline-block">
                OFFICIAL RESQ BANGLADESH CERTIFIED RECORD
              </span>
              <p className="text-slate-500 font-mono">Date Issued: 2026-09-16</p>
            </div>
          </div>

          {/* Key Impact Stats */}
          <div className="grid grid-cols-4 gap-3 font-sans text-center">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Missions</span>
              <span className="text-xl font-black text-slate-900">{cv.totalMissionsCompleted}</span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Field Hours</span>
              <span className="text-xl font-black text-slate-900">{cv.totalFieldHours} hrs</span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Citizens Assisted</span>
              <span className="text-xl font-black text-slate-900">{cv.peopleRescuedCount}</span>
            </div>
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
              <span className="text-[10px] text-emerald-800 font-bold uppercase block">Reliability</span>
              <span className="text-xl font-black text-emerald-700">{cv.reliabilityScorePercent}%</span>
            </div>
          </div>

          {/* Narrative Summary */}
          <div>
            <h3 className="text-sm font-sans font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
              1. Field Service Performance & Narrative
            </h3>
            <p className="text-xs font-sans text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 italic">
              "{cv.serviceHistorySummary}"
            </p>
          </div>

          {/* Certifications & Badges */}
          <div className="grid grid-cols-2 gap-6 font-sans">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                2. Accredited Certifications
              </h3>
              <ul className="space-y-1.5 text-xs">
                {cv.certifications.map((cert, i) => (
                  <li key={i} className="flex items-center gap-2 font-medium text-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                3. Badges & Field Skills
              </h3>
              <ul className="space-y-1.5 text-xs">
                {cv.skills.map((sk, i) => (
                  <li key={i} className="flex items-center gap-2 font-medium text-slate-800">
                    <Star className="w-3.5 h-3.5 text-amber-500 shrink-0 fill-amber-400" />
                    <span>{sk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Official Endorsement Signature */}
          <div className="pt-8 border-t-2 border-slate-900 flex justify-between items-end font-sans text-xs">
            <div>
              <p className="font-bold text-slate-900">Verification Authority</p>
              <p className="text-slate-600">Ministry of Disaster Management & ResQ Bangladesh Command</p>
            </div>
            <div className="text-right">
              <div className="font-serif italic font-bold text-base text-slate-900">Rudra Arindom Niloy</div>
              <p className="text-slate-600 font-bold">Director of Volunteer Operations</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
