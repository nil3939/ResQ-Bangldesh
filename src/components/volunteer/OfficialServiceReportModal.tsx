'use client';

import React from 'react';
import { X, Printer, FileText } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface OfficialServiceReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OfficialServiceReportModal({ isOpen, onClose }: OfficialServiceReportModalProps) {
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
      <div className="bg-white border border-slate-300 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden relative my-8 text-slate-900">
        
        {/* Action Top Bar */}
        <div className="bg-slate-900 text-white px-6 py-3 flex items-center justify-between print:hidden">
          <span className="text-xs font-bold flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            Official Volunteer Profile & Service Record
          </span>
          <div className="flex items-center gap-2">
            <button onClick={handlePrint} className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-2xs">
              <Printer className="w-3.5 h-3.5" /> Print Service Record
            </button>
            <button onClick={onClose} className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white"><X className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Printable Document Matching Image 5 */}
        <div className="p-8 space-y-6 bg-white font-sans text-xs">
          
          {/* Document Dark Header Bar */}
          <div className="bg-slate-900 text-white p-4 rounded-lg flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold">Volunteer Profile & Service Record</h1>
              <p className="text-[11px] opacity-80">Volunteer Profile & Service Record • Certificate RESQ-MU44YZNB-PFZN • Page 1</p>
            </div>
          </div>

          {/* Section 1: Volunteer Profile */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-amber-800 border-l-4 border-amber-600 pl-2">Volunteer Profile</h2>
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <p><strong className="text-slate-700">Full name:</strong> {userName}</p>
              <p><strong className="text-slate-700">Volunteer ID:</strong> {volunteerId}</p>
              <p><strong className="text-slate-700">District:</strong> {district}</p>
              <p><strong className="text-slate-700">Status:</strong> Available for deployment</p>
              <p><strong className="text-slate-700">Community rating:</strong> 4.8 / 5.0</p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <strong className="text-slate-700">Skills:</strong>
              <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 font-semibold rounded-full">General Support</span>
              <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 font-semibold rounded-full">First Aid</span>
            </div>

            <div className="flex items-center gap-2">
              <strong className="text-slate-700">Certification badges:</strong>
              <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 font-semibold rounded-full">First Aid Certified</span>
            </div>
          </div>

          {/* Section 2: Service Highlights */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-amber-800 border-l-4 border-amber-600 pl-2">Service Highlights</h2>
            <p className="text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
              {userName} has served as a volunteer with ResQ Bangladesh's disaster response network, completing 3 missions and logging 18.5 verified field hours across 3 check-in/check-out sessions. Certified in General Support, First Aid, {userName} has earned 1 certification badge through ResQ's training program and currently supports 1 active response team. This record reflects verified, hands-on commitment to community disaster resilience and rapid emergency response in Bangladesh.
            </p>
          </div>

          {/* Section 3: Mission Participation Table */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-amber-800 border-l-4 border-amber-600 pl-2">Mission Participation</h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-[11px] font-bold">
                  <th className="py-2 px-3 text-left">MISSION</th>
                  <th className="py-2 px-3 text-center">VOLUNTEERS NEEDED</th>
                  <th className="py-2 px-3 text-left">MY STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2 px-3">Flood Relief — Sylhet</td>
                  <td className="py-2 px-3 text-center">24</td>
                  <td className="py-2 px-3 font-semibold text-emerald-700">Joined</td>
                </tr>
                <tr>
                  <td className="py-2 px-3">Medical Camp — Cox's Bazar</td>
                  <td className="py-2 px-3 text-center">8</td>
                  <td className="py-2 px-3 text-slate-500">Not joined</td>
                </tr>
                <tr>
                  <td className="py-2 px-3">Shelter Setup — Gaibandha</td>
                  <td className="py-2 px-3 text-center">15</td>
                  <td className="py-2 px-3 font-semibold text-emerald-700">Joined • Checked in</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section 4: Shift Schedule Table */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-amber-800 border-l-4 border-amber-600 pl-2">Shift Schedule</h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-[11px] font-bold">
                  <th className="py-2 px-3 text-left">DAY</th>
                  <th className="py-2 px-3 text-left">SLOT</th>
                  <th className="py-2 px-3 text-left">MISSION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2 px-3">Thu</td>
                  <td className="py-2 px-3">Morning (6–12)</td>
                  <td className="py-2 px-3">Flood Relief — Sylhet</td>
                </tr>
                <tr>
                  <td className="py-2 px-3">Sat</td>
                  <td className="py-2 px-3">Afternoon (12–6)</td>
                  <td className="py-2 px-3">Shelter Setup — Gaibandha</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section 5: Micro-Training Modules */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-amber-800 border-l-4 border-amber-600 pl-2">Micro-Training Modules</h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-[11px] font-bold">
                  <th className="py-2 px-3 text-left">MODULE</th>
                  <th className="py-2 px-3 text-left">CERTIFICATION BADGE</th>
                  <th className="py-2 px-3 text-left">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2 px-3 font-bold">First Aid Basics</td>
                  <td className="py-2 px-3">First Aid Certified</td>
                  <td className="py-2 px-3 font-semibold text-emerald-700">Completed</td>
                </tr>
                <tr>
                  <td className="py-2 px-3">Search & Rescue Fundamentals</td>
                  <td className="py-2 px-3">Search & Rescue Trained</td>
                  <td className="py-2 px-3 text-slate-500">Not completed</td>
                </tr>
                <tr>
                  <td className="py-2 px-3">Logistics & Distribution Basics</td>
                  <td className="py-2 px-3">Logistics Certified</td>
                  <td className="py-2 px-3 text-slate-500">Not completed</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section 6: Teams / Squads */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-amber-800 border-l-4 border-amber-600 pl-2">Teams / Squads</h2>
            <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-lg space-y-1">
              <p className="font-bold text-slate-900">Sylhet Rapid Response</p>
              <p className="text-slate-600 text-[11px]">Working task: coordinating relief efforts for "Flood Relief — Sylhet"</p>
              <p className="text-slate-500 text-[11px]">Team members (3): Rahim Uddin, Karim Sheikh, You</p>
            </div>
          </div>

          {/* Section 7: Check-In / Check-Out Log */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-amber-800 border-l-4 border-amber-600 pl-2">Check-In / Check-Out Session Log</h2>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-[11px] font-bold">
                  <th className="py-2 px-3 text-left">DATE</th>
                  <th className="py-2 px-3 text-left">CHECK IN</th>
                  <th className="py-2 px-3 text-left">CHECK OUT</th>
                  <th className="py-2 px-3 text-center">HOURS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2 px-3">9/14/2026</td>
                  <td className="py-2 px-3">08:00 AM</td>
                  <td className="py-2 px-3">02:30 PM</td>
                  <td className="py-2 px-3 text-center font-bold">6.5 hrs</td>
                </tr>
                <tr>
                  <td className="py-2 px-3">9/15/2026</td>
                  <td className="py-2 px-3">09:00 AM</td>
                  <td className="py-2 px-3">03:00 PM</td>
                  <td className="py-2 px-3 text-center font-bold">6.0 hrs</td>
                </tr>
                <tr>
                  <td className="py-2 px-3">9/16/2026</td>
                  <td className="py-2 px-3">10:00 AM</td>
                  <td className="py-2 px-3">04:00 PM</td>
                  <td className="py-2 px-3 text-center font-bold">6.0 hrs</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}
