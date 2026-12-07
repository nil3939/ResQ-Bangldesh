'use client';

import React from 'react';
import { ShieldCheck, Award, Printer, Edit, Star, MapPin, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface WarmVolunteerHeaderProps {
  onOpenReport: () => void;
  onOpenCertificate: () => void;
  onOpenEditProfile: () => void;
  onOpenAdminNid: () => void;
}

export function WarmVolunteerHeader({
  onOpenReport,
  onOpenCertificate,
  onOpenEditProfile,
  onOpenAdminNid,
}: WarmVolunteerHeaderProps) {
  const { currentUser } = useApp();

  const userName = currentUser?.name || 'user';
  const volunteerId = currentUser?.id || 'V7';
  const district = currentUser?.district || 'Dhaka';
  const skills = currentUser?.skills || ['General Support', 'First Aid'];
  const badges = currentUser?.badges || ['First Aid Certified'];

  return (
    <div className="bg-white border border-[#E9E6DE] rounded-2xl p-6 shadow-card mb-6 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#E8EFE7] border border-[#D4E0D2] text-[#527563] flex items-center justify-center font-bold text-xl flex-shrink-0">
            {userName.charAt(0).toUpperCase()}
          </div>

          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl font-bold text-[#24352F] tracking-tight">{userName}</h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EBF3ED] border border-[#CBE0D1] rounded-lg text-xs font-semibold text-[#3F6B4E]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#648B70]" />
                Available for deployment
              </span>
              <button
                onClick={onOpenAdminNid}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#F4F1EA] border border-[#E9E6DE] hover:border-[#A7B9A5] rounded-lg text-[11px] font-semibold text-[#24352F] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#527563]" />
                Admin Verified NID
              </button>
            </div>

            <p className="text-xs text-[#636E66] mt-1.5 flex items-center gap-2.5 flex-wrap">
              <span>
                ID: <strong className="text-[#24352F]">{volunteerId}</strong>
              </span>
              <span className="text-[#DCD7CC]">&bull;</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#668B78]" /> {district}
              </span>
              <span className="text-[#DCD7CC]">&bull;</span>
              <span className="flex items-center gap-1 text-[#9E6B1E] font-semibold">
                <Star className="w-3.5 h-3.5 fill-[#D69A45] text-[#D69A45]" /> 4.8 / 5.0 Rating
              </span>
              <span className="text-[#DCD7CC]">&bull;</span>
              <span className="text-[#527563] font-semibold">100% Reliability Score</span>
            </p>

            {/* Skills & Badges */}
            <div className="flex items-center gap-1.5 flex-wrap mt-3">
              <span className="text-[11px] font-semibold text-[#778078]">Skills:</span>
              {skills.map((s, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 bg-[#FAF8F4] border border-[#E9E6DE] text-[#24352F] rounded-md text-xs font-medium"
                >
                  {s}
                </span>
              ))}
              <span className="text-[11px] font-semibold text-[#778078] ml-2">Badges:</span>
              {badges.map((b, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 bg-[#E8EFE7] border border-[#D4E0D2] text-[#24352F] rounded-md text-xs font-medium"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={onOpenEditProfile}
            className="px-3.5 py-2 bg-white border border-[#E9E6DE] hover:bg-[#F4F1EA] hover:border-[#A7B9A5] text-[#24352F] font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors"
          >
            <Edit className="w-3.5 h-3.5 text-[#668B78]" />
            <span>Edit Profile &amp; Pass</span>
          </button>

          <button
            onClick={onOpenCertificate}
            className="px-3.5 py-2 bg-[#E8EFE7] hover:bg-[#DCE7DA] border border-[#D4E0D2] text-[#24352F] font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors"
          >
            <Award className="w-3.5 h-3.5 text-[#527563]" />
            <span>View Certificate</span>
          </button>

          <button
            onClick={onOpenReport}
            className="px-3.5 py-2 bg-[#527563] hover:bg-[#436152] text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}
