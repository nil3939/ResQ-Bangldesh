'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import {
  Navigation,
  ShieldCheck,
  AlertTriangle,
  Building2,
  Phone,
  Clock,
  MapPin,
  CheckCircle2,
  X,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  Waves,
  Compass,
  Download,
  AlertOctagon,
  Footprints,
  Ship,
  Truck
} from 'lucide-react';
import { EvacuationRoute, EvacuationTravelMode, RouteHazardAvoided } from '@/types';

// Dynamically import Leaflet Map to avoid SSR issues
const EvacuationMapView = dynamic(
  () => import('./EvacuationMapInner').then((mod) => mod.EvacuationMapInner),
  { ssr: false, loading: () => <div className="h-72 w-full bg-gray-100 animate-pulse rounded-2xl flex items-center justify-center text-xs text-gray-500 font-bold">Loading Interactive Evacuation Route GIS...</div> }
);

interface SafeRouteModalProps {
  isOpen: boolean;
  onClose: () => void;
  userDistrict?: string;
  userAddress?: string;
  userName?: string;
  userPhone?: string;
}

export const SafeRouteModal: React.FC<SafeRouteModalProps> = ({
  isOpen,
  onClose,
  userDistrict = 'Feni',
  userAddress = 'Feni Sadar, Ward 4',
  userName = 'Citizen User',
  userPhone = '+880 1700-000001'
}) => {
  const [mode, setMode] = useState<EvacuationTravelMode>('foot');
  const [route, setRoute] = useState<EvacuationRoute | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedOffline, setCopiedOffline] = useState(false);

  // Stranded Distress State
  const [strandedSubmitting, setStrandedSubmitting] = useState(false);
  const [strandedSuccess, setStrandedSuccess] = useState(false);

  const fetchRoute = async (selectedMode: EvacuationTravelMode) => {
    setLoading(true);
    try {
      const res = await fetch('/api/evacuation/safest-route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          district: userDistrict,
          origin: userAddress,
          mode: selectedMode
        })
      });
      const data = await res.json();
      if (data.route) {
        setRoute(data.route);
      }
    } catch (err) {
      console.error('Error fetching evacuation route:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchRoute(mode);
    }
  }, [isOpen, mode, userDistrict]);

  const handleCopyOffline = () => {
    if (!route) return;
    const text = `RESQ BANGLADESH &bull; EMERGENCY OFFLINE EVACUATION GUIDE
From: ${route.originName}
To: ${route.destinationShelterName} (${route.shelterFreeBeds} free beds)
Travel Mode: ${route.travelMode.toUpperCase()} | Distance: ${route.distanceKm} km | Est: ${route.estimatedMinutes} mins
Elevation: ${route.elevationProfile}
Shelter Hotline: ${route.shelterPhone}

LANDMARK WAYPOINTS:
${route.waypoints.map((w) => `Step ${w.step}: ${w.instruction} (Landmark: ${w.landmark}, ${w.distanceMeters}m, Elev: ${w.elevation})`).join('\n')}

HAZARDS SUCCESSFULLY BYPASSED:
${route.avoidedHazards.map((h) => `- ${h.name}: ${h.reason}`).join('\n')}

SUMMARY: ${route.offlineGuideSummary}`;

    navigator.clipboard.writeText(text);
    setCopiedOffline(true);
    setTimeout(() => setCopiedOffline(false), 3000);
  };

  const handleStrandedPing = async () => {
    if (!route) return;
    setStrandedSubmitting(true);
    try {
      const res = await fetch('/api/evacuation/stranded', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          citizenName: userName,
          citizenPhone: userPhone,
          district: userDistrict,
          routeId: route.id,
          currentCoords: route.originCoords,
          notes: `Stranded midway on ${route.originName} while navigating to ${route.destinationShelterName}. Water is rising.`
        })
      });
      const data = await res.json();
      if (data.success) {
        setStrandedSuccess(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setStrandedSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-5xl w-full shadow-2xl border border-gray-100 overflow-hidden my-auto max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-gray-900 via-kutir-charcoal to-[#002b1c] text-white p-5 flex items-center justify-between gap-4 border-b border-gray-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-kutir-green flex items-center justify-center text-white font-black shadow-md">
              <Navigation className="w-6 h-6 text-kutir-mint animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  AI Dynamic Evacuation Engine
                </span>
                <span className="text-xs text-gray-300 font-mono">Sector: {userDistrict}</span>
              </div>
              <h2 className="text-lg font-black text-white">
                Safest Escape Route to Nearest Open Shelter
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Travel Mode Switcher & Key Metrics Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-700">Evacuation Mode:</span>
              <div className="flex items-center bg-gray-100 p-1 rounded-2xl text-xs font-bold">
                <button
                  onClick={() => setMode('foot')}
                  className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 ${
                    mode === 'foot'
                      ? 'bg-kutir-green text-white shadow-xs'
                      : 'text-gray-700 hover:text-gray-950'
                  }`}
                >
                  <Footprints className="w-4 h-4" />
                  <span>Foot / Walking</span>
                </button>

                <button
                  onClick={() => setMode('boat')}
                  className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 ${
                    mode === 'boat'
                      ? 'bg-kutir-green text-white shadow-xs'
                      : 'text-gray-700 hover:text-gray-950'
                  }`}
                >
                  <Ship className="w-4 h-4" />
                  <span>Rescue Boat</span>
                </button>

                <button
                  onClick={() => setMode('vehicle')}
                  className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 ${
                    mode === 'vehicle'
                      ? 'bg-kutir-green text-white shadow-xs'
                      : 'text-gray-700 hover:text-gray-950'
                  }`}
                >
                  <Truck className="w-4 h-4" />
                  <span>High-Clearance Vehicle</span>
                </button>
              </div>
            </div>

            {/* Offline Save & Stranded Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyOffline}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition"
              >
                {copiedOffline ? <Check className="w-4 h-4 text-emerald-600" /> : <Download className="w-4 h-4" />}
                <span>{copiedOffline ? 'Saved Offline!' : 'Save Route Offline'}</span>
              </button>

              <button
                onClick={handleStrandedPing}
                disabled={strandedSubmitting || strandedSuccess}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white rounded-xl text-xs font-black transition shadow-xs"
              >
                <AlertOctagon className="w-4 h-4" />
                <span>{strandedSuccess ? 'Distress Dispatched!' : strandedSubmitting ? 'Pinging...' : 'I Am Stranded'}</span>
              </button>
            </div>
          </div>

          {strandedSuccess && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-red-900 text-xs font-semibold flex items-center gap-2.5 animate-in fade-in">
              <AlertOctagon className="w-5 h-5 text-red-600 shrink-0" />
              <span>EMERGENCY DISPATCH: Your stranded GPS coordinates have been sent to Army and Red Crescent speedboat rescue teams. Stay on elevated high ground and hold your Rescue Beacon upward.</span>
            </div>
          )}

          {route && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Route Analytics, AI Rationale & Shelter Details */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Target Shelter Match Card */}
                <div className="p-5 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-kutir-mint/20 to-transparent border border-emerald-200 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        MATCHED DESTINATION &bull; OPEN CAPACITY
                      </span>
                      <h3 className="text-base font-black text-gray-900 mt-1">
                        {route.destinationShelterName}
                      </h3>
                      <p className="text-xs text-gray-600 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span>Distance: <strong>{route.distanceKm} km</strong> &bull; Est. Time: <strong className="text-emerald-700">{route.estimatedMinutes} mins</strong></span>
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-base font-black text-emerald-700 block">
                        {route.shelterFreeBeds} Free Beds
                      </span>
                      <span className="text-[10px] font-bold text-gray-500 bg-white px-2 py-0.5 rounded-full border border-gray-200">
                        Condition: {route.shelterCondition}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-emerald-200/60 flex items-center justify-between text-xs">
                    <span className="text-gray-600">Shelter Intake Hotline:</span>
                    <a
                      href={`tel:${route.shelterPhone}`}
                      className="text-kutir-green font-bold flex items-center gap-1 hover:underline"
                    >
                      <Phone className="w-3 h-3" />
                      {route.shelterPhone}
                    </a>
                  </div>
                </div>

                {/* AI Rationale Box */}
                <div className="p-5 rounded-3xl bg-gray-900 text-white space-y-2.5 shadow-md border border-gray-800">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-kutir-mint/20 flex items-center justify-center text-kutir-mint">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black tracking-wider uppercase text-kutir-mint">
                      AI Dynamic Route Rationale
                    </span>
                  </div>

                  <p className="text-xs text-gray-200 leading-relaxed">
                    {route.aiRationale}
                  </p>

                  <div className="pt-2 border-t border-gray-800 text-[11px] text-gray-400 flex items-center justify-between">
                    <span>Elevation Profile: <strong className="text-white">{route.elevationProfile}</strong></span>
                    <span className="text-emerald-400 font-bold">&bull; Verified Open Path</span>
                  </div>
                </div>

                {/* Avoided Hazards List */}
                <div className="space-y-2">
                  <h4 className="text-xs font-black text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span>Dangerous Hazards Avoided on this Path ({route.avoidedHazards.length})</span>
                  </h4>

                  <div className="space-y-2">
                    {route.avoidedHazards.map((haz, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-red-50/70 border border-red-200 text-xs flex items-start justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-red-950">{haz.name}</span>
                            <span className="text-[10px] font-black uppercase bg-red-200 text-red-900 px-2 py-0.2 rounded-md">
                              {haz.hazardType}
                            </span>
                          </div>
                          <p className="text-[11px] text-red-800 mt-0.5">{haz.reason}</p>
                        </div>
                        {haz.waterDepthFeet && (
                          <span className="text-[10px] font-mono font-bold bg-white text-red-700 px-2 py-0.5 rounded-full border border-red-200 shrink-0">
                            {haz.waterDepthFeet} ft water
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Interactive Route Map & Landmark Waypoints */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Interactive Leaflet Route Map */}
                <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-soft h-64 sm:h-72">
                  <EvacuationMapView
                    safePathCoords={route.safePathCoords}
                    blockedPathCoords={route.blockedPathCoords}
                    originCoords={route.originCoords}
                    destinationCoords={route.destinationCoords}
                    avoidedHazards={route.avoidedHazards}
                    shelterName={route.destinationShelterName}
                  />
                </div>

                {/* Landmark Waypoints List */}
                <div className="p-4 rounded-3xl bg-gray-50 border border-gray-200 space-y-3">
                  <h4 className="text-xs font-black text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-kutir-green" />
                    <span>Turn-by-Turn Landmark Waypoints</span>
                  </h4>

                  <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                    {route.waypoints.map((wp) => (
                      <div
                        key={wp.step}
                        className="flex items-start gap-2.5 text-xs bg-white p-2.5 rounded-xl border border-gray-200/80"
                      >
                        <span className="w-6 h-6 rounded-full bg-kutir-green text-white font-black text-[11px] flex items-center justify-center shrink-0">
                          {wp.step}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-gray-900">{wp.instruction}</p>
                          <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-500 font-mono">
                            <span className="bg-gray-100 px-1.5 py-0.5 rounded">{wp.landmark}</span>
                            <span>{wp.distanceMeters} m</span>
                            <span className="text-emerald-700 font-bold">{wp.elevation}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 shrink-0">
          <span>Official evacuation path generated based on verified district hydrological status.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold rounded-xl transition"
          >
            Close Route Engine
          </button>
        </div>

      </div>
    </div>
  );
};
