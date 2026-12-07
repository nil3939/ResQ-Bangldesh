'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Phone, AlertTriangle, ShieldCheck, MapPin, UserCheck, ShieldAlert, Lock } from 'lucide-react';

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
  'Cox\'s Bazar',
];

export const TopAnnouncementBar: React.FC = () => {
  const { currentUser, selectedDistrict, setSelectedDistrict } = useApp();

  return (
    <div className="bg-kutir-green text-white text-xs py-2 px-4 border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Emergency Hotlines */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-medium tracking-wide">
            <Phone className="w-3.5 h-3.5 text-kutir-mint" />
            <span>National SOS: <strong className="text-kutir-mint font-bold">999</strong></span>
          </div>
          <span className="opacity-30">|</span>
          <div className="hidden sm:flex items-center gap-1.5 font-medium">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>Disaster Warning: <strong className="text-amber-300 font-bold">1090</strong></span>
          </div>
        </div>

        {/* Center: Live Ticker Banner */}
        <div className="hidden md:flex items-center gap-2 bg-white/10 px-3 py-0.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
          <span className="font-medium text-white/90 text-[11px]">
            Active Cyclone & Flood Relief Mobilization: Feni, Noakhali & Sylhet
          </span>
          <Link href="/citizen/map" className="text-kutir-mint font-bold hover:underline ml-1">
            View Live GIS Map &rarr;
          </Link>
        </div>

        {/* Right: District Selector & Role Quick Switcher */}
        <div className="flex items-center gap-3 ml-auto sm:ml-0">
          {/* District Selector */}
          <div className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-md hover:bg-white/15 transition cursor-pointer">
            <MapPin className="w-3 h-3 text-kutir-mint" />
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="bg-transparent text-white text-xs font-medium focus:outline-none cursor-pointer"
            >
              {BANGLADESH_DISTRICTS.map((d) => (
                <option key={d} value={d} className="text-gray-900 bg-white">
                  {d}
                </option>
              ))}
            </select>
          </div>

          <span className="opacity-30">|</span>

          {/* Authenticated Role Badge or Locked Sign-In Link */}
          {currentUser ? (
            <div className="flex items-center gap-1.5 bg-black/20 px-3 py-0.5 rounded-full border border-white/15 text-[11px]">
              <ShieldCheck className="w-3 h-3 text-kutir-mint" />
              <span className="font-bold text-kutir-mint uppercase">{currentUser.role}</span>
              <span className="text-white/75 hidden sm:inline">&bull; Verified</span>
            </div>
          ) : (
            <Link
              href="/auth"
              className="bg-kutir-mint text-kutir-green font-bold px-3 py-0.5 rounded-full text-[11px] hover:bg-white transition flex items-center gap-1"
            >
              <Lock className="w-3 h-3" />
              <span>Sign In / Sign Up</span>
            </Link>
          )}

          {/* Direct Cybersecurity Hub Link for Admin */}
          {currentUser?.role === 'admin' && (
            <Link
              href="/admin/security"
              className="hidden lg:flex items-center gap-1 bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/30 px-2.5 py-0.5 rounded-full font-semibold transition text-[11px]"
              title="National Cyber Security & Threat Defense"
            >
              <ShieldAlert className="w-3 h-3 text-rose-400" />
              <span>Cyber Shield</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
