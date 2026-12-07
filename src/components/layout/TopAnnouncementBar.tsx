'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Phone, AlertTriangle, ShieldCheck, MapPin, ShieldAlert, Lock, ArrowRight } from 'lucide-react';

const BANGLADESH_DISTRICTS = [
  'All Districts',
  'Feni',
  'Noakhali',
  'Sylhet',
  'Sunamganj',
  'Chittagong',
  'Kurigram',
  'Dhaka',
  'Comilla',
  "Cox's Bazar",
];

export const TopAnnouncementBar: React.FC = () => {
  const { currentUser, selectedDistrict, setSelectedDistrict } = useApp();

  return (
    <div className="bg-[#F4F1EA] text-[#24352F] text-xs py-2 px-4 border-b border-[#E9E6DE] select-none">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Emergency Hotlines */}
        <div className="flex items-center gap-3.5">
          <a
            href="tel:999"
            className="flex items-center gap-1.5 font-medium text-[#24352F] hover:text-[#D85B52] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#D85B52]" />
            <span>
              National SOS: <strong className="font-semibold text-[#D85B52]">999</strong>
            </span>
          </a>
          <span className="text-[#DCD7CC]" aria-hidden="true">|</span>
          <a
            href="tel:1090"
            className="hidden sm:flex items-center gap-1.5 font-medium text-[#636E66] hover:text-[#24352F] transition-colors"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-[#D69A45]" />
            <span>
              Disaster Warning: <strong className="font-semibold text-[#24352F]">1090</strong>
            </span>
          </a>
        </div>

        {/* Center: Live Ticker Banner */}
        <div className="hidden md:flex items-center gap-2 bg-white px-3 py-1 rounded-lg border border-[#E9E6DE]">
          <span className="w-2 h-2 rounded-full bg-[#D85B52] animate-pulse" aria-hidden="true" />
          <span className="font-medium text-[#636E66] text-[11px]">
            Active Cyclone &amp; Flood Relief Mobilization: Feni, Noakhali &amp; Sylhet
          </span>
          <Link
            href="/citizen/map"
            className="inline-flex items-center gap-1 text-[#527563] font-semibold hover:text-[#24352F] ml-1 transition-colors"
          >
            <span>Live GIS Map</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Right: District Selector & Auth Status */}
        <div className="flex items-center gap-2.5 ml-auto sm:ml-0">
          {/* District Selector */}
          <div className="flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-[#E9E6DE] hover:border-[#A7B9A5] transition-colors">
            <MapPin className="w-3.5 h-3.5 text-[#668B78]" />
            <select
              aria-label="Select district"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="bg-transparent text-[#24352F] text-xs font-medium focus:outline-none cursor-pointer"
            >
              {BANGLADESH_DISTRICTS.map((d) => (
                <option key={d} value={d} className="text-[#24352F] bg-white">
                  {d}
                </option>
              ))}
            </select>
          </div>

          <span className="text-[#DCD7CC]" aria-hidden="true">|</span>

          {/* Authenticated Role Badge or Locked Sign-In Link */}
          {currentUser ? (
            <div className="flex items-center gap-1.5 bg-[#E8EFE7] text-[#24352F] px-2.5 py-1 rounded-lg border border-[#D4E0D2] text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#527563]" />
              <span className="font-semibold uppercase tracking-wide">{currentUser.role}</span>
              <span className="text-[#636E66] hidden sm:inline">&bull; Verified</span>
            </div>
          ) : (
            <Link
              href="/auth"
              className="bg-[#E8EFE7] hover:bg-[#DCE7DA] text-[#24352F] border border-[#D4E0D2] font-semibold px-2.5 py-1 rounded-lg text-[11px] transition-colors flex items-center gap-1.5"
            >
              <Lock className="w-3 h-3 text-[#527563]" />
              <span>Sign In / Sign Up</span>
            </Link>
          )}

          {/* Direct Cybersecurity Hub Link for Admin */}
          {currentUser?.role === 'admin' && (
            <Link
              href="/admin/security"
              className="hidden lg:flex items-center gap-1 bg-[#FCECEB] hover:bg-[#F9D9D7] text-[#B8433B] border border-[#F2C6C3] px-2.5 py-1 rounded-lg font-semibold transition-colors text-[11px]"
              title="National Cyber Security & Threat Defense"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#D85B52]" />
              <span>Cyber Shield</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
