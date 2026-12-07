'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useApp } from '@/context/AppContext';
import { RouteGuard } from '@/components/auth/RouteGuard';
import {
  Navigation,
  ShieldCheck,
  AlertTriangle,
  Building2,
  Phone,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowLeft,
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
import { EvacuationRoute, EvacuationTravelMode, DisasterAlert } from '@/types';

const EvacuationMapView = dynamic(
  () => import('@/components/citizen/EvacuationMapInner').then((mod) => mod.EvacuationMapInner),
  { ssr: false, loading: () => <div className="h-96 w-full bg-gray-100 animate-pulse rounded-3xl flex items-center justify-center text-xs text-gray-500 font-bold">Loading Satellite Evacuation GIS...</div> }
);

export default function EvacuationPage() {
  const { currentUser } = useApp();
  const [mode, setMode] = useState<EvacuationTravelMode>('foot');
  const [route, setRoute] = useState<EvacuationRoute | null>(null);
  const [alerts, setAlerts] = useState<DisasterAlert[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedOffline, setCopiedOffline] = useState(false);

  // Stranded state
  const [strandedSubmitting, setStrandedSubmitting] = useState(false);
  const [strandedSuccess, setStrandedSuccess] = useState(false);

  const userDistrict = currentUser?.district || 'Feni';
  const userAddress = currentUser?.address || 'Feni Sadar, Ward 4';

  const fetchRouteAndAlerts = async (selectedMode: EvacuationTravelMode) => {
    setLoading(true);
    try {
      const [routeRes, alertRes] = await Promise.all([
        fetch('/api/evacuation/safest-route', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            district: userDistrict,
            origin: userAddress,
            mode: selectedMode
          })
        }).then((r) => r.json()),
        fetch(`/api/alerts?district=${userDistrict}&verified=true`).then((r) => r.json())
      ]);

      if (routeRes.route) setRoute(routeRes.route);
      if (alertRes.alerts) setAlerts(alertRes.alerts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRouteAndAlerts(mode);
  }, [mode, userDistrict]);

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
          citizenName: currentUser?.name || 'Citizen User',
          citizenPhone: currentUser?.phone || '+880 1700-000001',
          district: userDistrict,
          routeId: route.id,
          currentCoords: route.originCoords,
          notes: `Stranded midway on ${route.originName}. Water rose rapidly.`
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

  return (
    <RouteGuard allowedRoles={['citizen']} pageTitle="Emergency Evacuation Engine">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Top Navigation Back */}
        <div className="flex items-center justify-between">
          <Link
            href="/citizen"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-kutir-green transition bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Dashboard</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-red-100 text-red-800 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
              <span>Active Evacuation Route: {userDistrict}</span>
            </span>
          </div>
        </div>

        {/* Verified Alerts Banner if any */}
        {alerts.length > 0 && (
          <div className="p-4 rounded-3xl bg-red-950 text-white border border-red-500/40 shadow-md flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase bg-red-600 text-white px-2 py-0.5 rounded-full">
                  {alerts[0].directiveType || 'Evacuate Now'}
                </span>
                <span className="text-xs text-gray-300 font-bold">Verified by {alerts[0].verifiedByAuthority || alerts[0].issuedBy}</span>
              </div>
              <h3 className="text-sm font-black">{alerts[0].title}</h3>
              <p className="text-xs text-gray-300">{alerts[0].message}</p>
            </div>
          </div>
        )}

        {/* Mode Selector & Actions Bar */}
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black text-gray-700">Evacuation Mode:</span>
            <div className="flex items-center bg-gray-100 p-1 rounded-2xl text-xs font-bold">
              <button
                onClick={() => setMode('foot')}
                className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
                  mode === 'foot'
                    ? 'bg-kutir-green text-white shadow-xs'
                    : 'text-gray-700 hover:text-gray-950'
                }`}
              >
                <Footprints className="w-4 h-4" />
                <span>Foot (Embankment)</span>
              </button>

              <button
                onClick={() => setMode('boat')}
                className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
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
                className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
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

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCopyOffline}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition"
            >
              {copiedOffline ? <Check className="w-4 h-4 text-emerald-600" /> : <Download className="w-4 h-4" />}
              <span>{copiedOffline ? 'Copied Offline!' : 'Save Route Offline'}</span>
            </button>

            <button
              onClick={handleStrandedPing}
              disabled={strandedSubmitting || strandedSuccess}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white rounded-xl text-xs font-black transition shadow-sm"
            >
              <AlertOctagon className="w-4 h-4" />
              <span>{strandedSuccess ? 'Distress Dispatched!' : strandedSubmitting ? 'Pinging...' : 'I Am Stranded'}</span>
            </button>
          </div>
        </div>

        {strandedSuccess && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-3xl text-red-900 text-xs font-semibold flex items-center gap-3 animate-in fade-in">
            <AlertOctagon className="w-6 h-6 text-red-600 shrink-0" />
            <span>EMERGENCY DISPATCH: Your stranded GPS coordinates have been sent to Army and Red Crescent speedboat rescue teams. Stay on elevated high ground and hold your Rescue Beacon upward.</span>
          </div>
        )}

        {route && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left: Map View */}
            <div className="lg:col-span-7 bg-white p-5 rounded-3xl border border-gray-100 shadow-soft space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-gray-900">
                  Dynamic Safe Corridor GIS &bull; Avoids {route.avoidedHazards.length} Critical Hazards
                </h3>
                <span className="text-xs text-gray-400 font-mono">
                  {route.distanceKm} km &bull; {route.estimatedMinutes} mins
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden h-[450px] border border-gray-200">
                <EvacuationMapView
                  safePathCoords={route.safePathCoords}
                  blockedPathCoords={route.blockedPathCoords}
                  originCoords={route.originCoords}
                  destinationCoords={route.destinationCoords}
                  avoidedHazards={route.avoidedHazards}
                  shelterName={route.destinationShelterName}
                />
              </div>

              {/* Map Legend */}
              <div className="flex flex-wrap items-center gap-4 text-xs pt-1 border-t border-gray-100">
                <span className="flex items-center gap-1.5 font-bold text-emerald-700">
                  <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block" />
                  Recommended Safe Corridor
                </span>
                <span className="flex items-center gap-1.5 font-bold text-red-600">
                  <span className="w-3.5 h-3.5 rounded border border-red-500 border-dashed inline-block" />
                  Dangerous Impassable Road (Avoid)
                </span>
                <span className="flex items-center gap-1.5 font-bold text-gray-700">
                  <span>⚠️</span>
                  Active Road Block / Culvert Collapse
                </span>
              </div>
            </div>

            {/* Right: Shelter Details, AI Rationale & Landmarks */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Destination Shelter */}
              <div className="p-5 rounded-3xl bg-emerald-50/80 border border-emerald-200 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                      DESTINATION WITH OPEN CAPACITY
                    </span>
                    <h3 className="text-base font-black text-gray-900 mt-1">
                      {route.destinationShelterName}
                    </h3>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Distance: <strong>{route.distanceKm} km</strong> &bull; Est. Time: <strong className="text-emerald-700">{route.estimatedMinutes} mins</strong>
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
                  <span className="text-gray-600">Duty Officer Hotline:</span>
                  <a
                    href={`tel:${route.shelterPhone}`}
                    className="text-kutir-green font-bold flex items-center gap-1 hover:underline"
                  >
                    <Phone className="w-3 h-3" />
                    {route.shelterPhone}
                  </a>
                </div>
              </div>

              {/* AI Rationale */}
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
                <div className="pt-2 border-t border-gray-800 text-[11px] text-gray-400">
                  Elevation Profile: <strong className="text-white">{route.elevationProfile}</strong>
                </div>
              </div>

              {/* Waypoints */}
              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-soft space-y-3">
                <h4 className="text-xs font-black text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-kutir-green" />
                  <span>Step-by-Step Landmark Navigation</span>
                </h4>

                <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                  {route.waypoints.map((wp) => (
                    <div
                      key={wp.step}
                      className="flex items-start gap-2.5 text-xs bg-gray-50 p-3 rounded-2xl border border-gray-100"
                    >
                      <span className="w-6 h-6 rounded-full bg-kutir-green text-white font-black text-[11px] flex items-center justify-center shrink-0">
                        {wp.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-gray-900">{wp.instruction}</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-500 font-mono">
                          <span className="bg-white px-1.5 py-0.5 rounded border border-gray-200">{wp.landmark}</span>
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
    </RouteGuard>
  );
}
