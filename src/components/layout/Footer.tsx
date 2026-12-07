import React from 'react';
import Link from 'next/link';
import { LifeBuoy, Phone, ShieldCheck, Heart, ExternalLink, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-kutir-greenDark text-white border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Platform Overview */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-kutir-green flex items-center justify-center text-white shadow-sm">
                <LifeBuoy className="w-6 h-6 text-kutir-mint" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                RESQ <span className="text-kutir-mint">BANGLADESH</span>
              </span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Real-time National Disaster Relief Coordination, GIS Emergency Triage, and AI Open-World Intrusion Protection System.
            </p>
            <div className="flex items-center gap-2 text-xs text-kutir-mint font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>AI Network Defense Active</span>
            </div>
          </div>

          {/* Col 2: Emergency Helplines */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-kutir-mint">
              National 24/7 Helplines
            </h4>
            <ul className="text-xs space-y-2 text-gray-300">
              <li className="flex items-center justify-between">
                <span>National Emergency:</span>
                <strong className="text-white font-mono bg-white/10 px-2 py-0.5 rounded">999</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Disaster Warning (IVR):</span>
                <strong className="text-white font-mono bg-white/10 px-2 py-0.5 rounded">1090</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Govt Services & Relief:</span>
                <strong className="text-white font-mono bg-white/10 px-2 py-0.5 rounded">333</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Red Crescent Society:</span>
                <strong className="text-white font-mono bg-white/10 px-2 py-0.5 rounded">02-49354246</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>Fire Service & Rescue:</span>
                <strong className="text-white font-mono bg-white/10 px-2 py-0.5 rounded">102</strong>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Portals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-kutir-mint">
              Relief Portals
            </h4>
            <ul className="text-xs space-y-2 text-gray-300">
              <li>
                <Link href="/citizen/request" className="hover:text-kutir-mint transition flex items-center gap-1.5">
                  <span>Submit Emergency SOS Request</span>
                </Link>
              </li>
              <li>
                <Link href="/citizen/track" className="hover:text-kutir-mint transition flex items-center gap-1.5">
                  <span>Live SOS Status Tracking</span>
                </Link>
              </li>
              <li>
                <Link href="/citizen/map" className="hover:text-kutir-mint transition flex items-center gap-1.5">
                  <span>Bangladesh Flood & Cyclone GIS Map</span>
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="hover:text-kutir-mint transition flex items-center gap-1.5">
                  <span>Volunteer Missions & Availability</span>
                </Link>
              </li>
              <li>
                <Link href="/admin/security" className="hover:text-kutir-mint transition flex items-center gap-1.5 text-amber-300 font-medium">
                  <span>Cyber Defense Command Hub</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: High Risk Zones */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-kutir-mint">
              Priority Divisions
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {['Feni', 'Noakhali', 'Sylhet', 'Sunamganj', 'Chittagong', 'Kurigram', 'Comilla', 'Cox\'s Bazar'].map((d) => (
                <span
                  key={d}
                  className="bg-white/10 text-white/90 text-[11px] px-2.5 py-1 rounded-lg font-medium"
                >
                  {d}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-gray-400 mt-2">
              Integrated with Flood Forecasting and Warning Centre (FFWC) & Bangladesh Meteorological Dept.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-wrap items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} ResQ Bangladesh. Developed for humanitarian relief & national resilience.</p>
          <div className="flex items-center gap-4 text-gray-300">
            <span>Powered by Next.js, Node, Leaflet & OpenRouter AI</span>
            <span>&bull;</span>
            <span className="text-kutir-mint font-medium">AI Security Shield Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
