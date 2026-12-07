'use client';

import React, { useState } from 'react';
import { Droplet, Sparkles, ArrowRight, ShieldCheck, Heart, Info } from 'lucide-react';
import { BloodGroupType } from '@/types';
import { BLOOD_COMPATIBILITY_MAP } from '@/lib/blood-engine';

const GROUPS: BloodGroupType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const BloodCompatibilityMatrix: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<BloodGroupType>('O-');

  const rule = BLOOD_COMPATIBILITY_MAP[selectedGroup];

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold">
            <Droplet className="w-6 h-6 text-rose-600 fill-current" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-gray-900">
              AI Universal Blood Compatibility Matrix
            </h3>
            <p className="text-xs text-gray-500">
              Select any blood group to inspect safe cross-match receivers and universal donors
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-rose-800 bg-rose-50 px-3 py-1 rounded-full uppercase tracking-wider self-start sm:self-auto">
          Scientific ABO &bull; Rh Grid
        </span>
      </div>

      {/* Interactive Blood Selector Pills */}
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-2">
          Choose Blood Group to Analyze:
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {GROUPS.map((grp) => {
            const isSelected = selectedGroup === grp;
            const isOminus = grp === 'O-';
            const isABplus = grp === 'AB+';

            return (
              <button
                key={grp}
                type="button"
                onClick={() => setSelectedGroup(grp)}
                className={`py-3 px-2 rounded-2xl font-black text-xs transition border flex flex-col items-center justify-center gap-0.5 relative ${
                  isSelected
                    ? 'bg-rose-600 text-white border-rose-600 shadow-md scale-105'
                    : 'bg-gray-50 text-gray-800 hover:bg-rose-50 hover:border-rose-200 border-gray-200'
                }`}
              >
                <span className="text-sm">{grp}</span>
                {isOminus && (
                  <span className={`text-[8px] font-bold uppercase ${isSelected ? 'text-rose-100' : 'text-rose-600'}`}>
                    Universal
                  </span>
                )}
                {isABplus && (
                  <span className={`text-[8px] font-bold uppercase ${isSelected ? 'text-rose-100' : 'text-purple-600'}`}>
                    Receiver
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Group Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Can Receive From */}
        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Can Safely Receive Blood From:</span>
            </span>
            <span className="text-[10px] font-bold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full">
              {rule.canReceiveFrom.length} Groups
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {rule.canReceiveFrom.map((grp) => (
              <span
                key={grp}
                className={`px-3 py-1.5 rounded-xl font-black text-xs border shadow-2xs ${
                  grp === selectedGroup
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-emerald-800 border-emerald-200'
                }`}
              >
                {grp} {grp === selectedGroup ? '(Exact)' : '(Compatible)'}
              </span>
            ))}
          </div>

          {rule.isUniversalReceiver && (
            <p className="text-[11px] text-emerald-800 font-semibold bg-white/70 p-2 rounded-xl border border-emerald-200/60">
              ✨ <strong>Universal Plasma / Blood Receiver:</strong> AB+ patients can receive red blood cells from any ABO blood group!
            </p>
          )}
        </div>

        {/* Can Donate To */}
        <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-rose-900 uppercase tracking-wider flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-600 fill-current" />
              <span>Can Donate Blood To:</span>
            </span>
            <span className="text-[10px] font-bold bg-rose-200 text-rose-900 px-2 py-0.5 rounded-full">
              {rule.canDonateTo.length} Groups
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {rule.canDonateTo.map((grp) => (
              <span
                key={grp}
                className={`px-3 py-1.5 rounded-xl font-black text-xs border shadow-2xs ${
                  grp === selectedGroup
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white text-rose-800 border-rose-200'
                }`}
              >
                {grp} {grp === selectedGroup ? '(Exact)' : '(Recipient)'}
              </span>
            ))}
          </div>

          {rule.isUniversalDonor && (
            <p className="text-[11px] text-rose-800 font-semibold bg-white/70 p-2 rounded-xl border border-rose-200/60">
              🩸 <strong>Universal Red Blood Cell Donor:</strong> O- blood has no A, B, or Rh antigens and can safely be transfused to ANY patient in emergency trauma!
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
