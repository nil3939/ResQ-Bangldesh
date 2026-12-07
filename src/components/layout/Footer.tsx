import React from 'react';
import Link from 'next/link';
import { LifeBuoy, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F4F1EA] text-[#24352F] border-t border-[#E9E6DE] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Platform Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#527563] flex items-center justify-center text-white shadow-sm">
                <LifeBuoy className="w-5 h-5 text-[#EDF4EF]" />
              </div>
              <span className="text-base font-bold tracking-tight text-[#24352F]">
                ResQ <span className="text-[#527563]">Bangladesh</span>
              </span>
            </div>
            <p className="text-xs text-[#636E66] leading-relaxed">
              Real-time National Disaster Relief Coordination, GIS Emergency Triage, and AI Open-World Intrusion Protection System.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#527563] bg-[#E8EFE7] border border-[#D4E0D2] px-3 py-1.5 rounded-lg font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>AI Network Defense Active</span>
            </div>
          </div>

          {/* Col 2: Emergency Helplines */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#527563]">
              National 24/7 Helplines
            </h4>
            <ul className="text-xs space-y-2.5 text-[#636E66]">
              <li className="flex items-center justify-between gap-2">
                <span>National Emergency:</span>
                <a
                  href="tel:999"
                  className="text-[#B8433B] font-mono font-semibold bg-[#FCECEB] border border-[#F2C6C3] px-2 py-0.5 rounded-md hover:bg-[#F9D9D7] transition-colors"
                >
                  999
                </a>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Disaster Warning (IVR):</span>
                <a
                  href="tel:1090"
                  className="text-[#24352F] font-mono font-semibold bg-white border border-[#E9E6DE] px-2 py-0.5 rounded-md hover:border-[#A7B9A5] transition-colors"
                >
                  1090
                </a>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Govt Services &amp; Relief:</span>
                <a
                  href="tel:333"
                  className="text-[#24352F] font-mono font-semibold bg-white border border-[#E9E6DE] px-2 py-0.5 rounded-md hover:border-[#A7B9A5] transition-colors"
                >
                  333
                </a>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Red Crescent Society:</span>
                <a
                  href="tel:0249354246"
                  className="text-[#24352F] font-mono font-semibold bg-white border border-[#E9E6DE] px-2 py-0.5 rounded-md hover:border-[#A7B9A5] transition-colors"
                >
                  02-49354246
                </a>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Fire Service &amp; Rescue:</span>
                <a
                  href="tel:102"
                  className="text-[#24352F] font-mono font-semibold bg-white border border-[#E9E6DE] px-2 py-0.5 rounded-md hover:border-[#A7B9A5] transition-colors"
                >
                  102
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Portals */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#527563]">
              Relief Portals
            </h4>
            <ul className="text-xs space-y-2.5 text-[#636E66]">
              <li>
                <Link href="/citizen/request" className="hover:text-[#24352F] transition-colors inline-flex items-center gap-1 font-medium">
                  <span>Submit Emergency SOS Request</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link href="/citizen/track" className="hover:text-[#24352F] transition-colors inline-flex items-center gap-1 font-medium">
                  <span>Live SOS Status Tracking</span>
                </Link>
              </li>
              <li>
                <Link href="/citizen/map" className="hover:text-[#24352F] transition-colors inline-flex items-center gap-1 font-medium">
                  <span>Bangladesh Flood &amp; Cyclone GIS Map</span>
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="hover:text-[#24352F] transition-colors inline-flex items-center gap-1 font-medium">
                  <span>Volunteer Missions &amp; Availability</span>
                </Link>
              </li>
              <li>
                <Link href="/admin/security" className="hover:text-[#24352F] transition-colors inline-flex items-center gap-1 text-[#527563] font-semibold">
                  <span>Cyber Defense Command Hub</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: High Risk Zones */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#527563]">
              Priority Divisions
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {['Feni', 'Noakhali', 'Sylhet', 'Sunamganj', 'Chittagong', 'Kurigram', 'Comilla', "Cox's Bazar"].map((d) => (
                <span
                  key={d}
                  className="bg-white border border-[#E9E6DE] text-[#24352F] text-[11px] px-2.5 py-1 rounded-lg font-medium"
                >
                  {d}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-[#778078] leading-relaxed pt-1">
              Integrated with Flood Forecasting and Warning Centre (FFWC) &amp; Bangladesh Meteorological Dept.
            </p>
          </div>
        </div>

        <div className="border-t border-[#E9E6DE] mt-10 pt-6 flex flex-wrap items-center justify-between text-xs text-[#778078] gap-4">
          <p>&copy; {new Date().getFullYear()} ResQ Bangladesh. Developed for humanitarian relief &amp; national resilience.</p>
          <div className="flex items-center gap-3 text-[#636E66]">
            <span>Powered by Next.js, Node, Leaflet &amp; OpenRouter AI</span>
            <span aria-hidden="true">&bull;</span>
            <span className="text-[#527563] font-semibold">AI Security Shield Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
