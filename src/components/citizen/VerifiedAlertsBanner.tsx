'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ShieldCheck,
  Navigation,
  ChevronRight,
  Clock,
  MapPin,
  X,
  Volume2,
  ExternalLink,
  Flame,
  Waves
} from 'lucide-react';
import { DisasterAlert } from '@/types';

interface VerifiedAlertsBannerProps {
  alerts: DisasterAlert[];
  userDistrict?: string;
  onOpenSafeRoute: (alert?: DisasterAlert) => void;
}

export const VerifiedAlertsBanner: React.FC<VerifiedAlertsBannerProps> = ({
  alerts,
  userDistrict = 'Feni',
  onOpenSafeRoute
}) => {
  const [dismissed, setDismissed] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  // Filter verified alerts for citizen's district
  const verifiedAlerts = alerts.filter(
    (a) => a.active && a.isVerified && a.targetDistricts.some((d) => d.toLowerCase() === userDistrict.toLowerCase())
  );

  if (dismissed || verifiedAlerts.length === 0) return null;

  const currentAlert = verifiedAlerts[currentIdx % verifiedAlerts.length];

  const getDirectiveBadge = (type?: string) => {
    switch (type) {
      case 'Evacuate Now':
        return 'bg-red-600 text-white animate-pulse';
      case 'Avoid Route':
        return 'bg-amber-500 text-gray-950 font-black';
      case 'Boil Water':
        return 'bg-blue-600 text-white';
      default:
        return 'bg-red-700 text-white';
    }
  };

  return (
    <div className="bg-gradient-to-r from-red-950 via-gray-900 to-red-950 text-white p-4 sm:p-5 rounded-3xl border border-red-500/40 shadow-xl relative overflow-hidden animate-in fade-in slide-in-from-top-2">
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none -mr-10 -mt-10" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Left: Authority Verification & Alert Message */}
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>OFFICIAL VERIFIED ALERT</span>
            </span>

            <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${getDirectiveBadge(currentAlert.directiveType)}`}>
              {currentAlert.directiveType || 'Emergency Broadcast'}
            </span>

            <span className="text-[11px] text-gray-300 font-mono flex items-center gap-1">
              <MapPin className="w-3 h-3 text-red-400" />
              <span>Sector: {userDistrict}</span>
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-black text-white leading-snug">
            {currentAlert.title}
          </h3>

          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed line-clamp-2">
            {currentAlert.message}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-[10px] text-gray-400 pt-1">
            <span>Verified by: <strong className="text-gray-200">{currentAlert.verifiedByAuthority || currentAlert.issuedBy}</strong></span>
            <span>&bull;</span>
            <span>Issued: {new Date(currentAlert.broadcastTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            {currentAlert.avoidRoutes && currentAlert.avoidRoutes.length > 0 && (
              <>
                <span>&bull;</span>
                <span className="text-red-400 font-bold">Avoid: {currentAlert.avoidRoutes.join(', ')}</span>
              </>
            )}
          </div>
        </div>

        {/* Right: 1-Tap Safest Escape Route Button */}
        <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
          <button
            onClick={() => onOpenSafeRoute(currentAlert)}
            className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-2xl font-black text-xs tracking-wide shadow-lg transition transform hover:-translate-y-0.5 active:scale-95"
          >
            <Navigation className="w-4 h-4 text-kutir-mint animate-pulse" />
            <span>FIND SAFEST ESCAPE ROUTE</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          {verifiedAlerts.length > 1 && (
            <button
              onClick={() => setCurrentIdx((prev) => prev + 1)}
              className="p-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition text-gray-300"
              title="Next alert"
            >
              {currentIdx + 1}/{verifiedAlerts.length}
            </button>
          )}

          <button
            onClick={() => setDismissed(true)}
            className="p-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-gray-400 hover:text-white transition"
            title="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
