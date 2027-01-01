'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { DisasterMap } from '@/components/map/DisasterMap';
import {
  LifeBuoy,
  AlertTriangle,
  MapPin,
  Users,
  Camera,
  Bot,
  Sparkles,
  Send,
  CheckCircle2,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { EmergencyCategory, PriorityLevel } from '@/types';

function RequestFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentUser } = useApp();

  const initialCat = (searchParams.get('category') as EmergencyCategory) || 'Rescue';

  const [category, setCategory] = useState<EmergencyCategory>(initialCat);
  const [initialPriority, setInitialPriority] = useState<PriorityLevel>('High');
  const [affectedPeople, setAffectedPeople] = useState<number>(4);
  const [hasChildrenOrElderly, setHasChildrenOrElderly] = useState<boolean>(true);
  const [district, setDistrict] = useState<string>(currentUser?.district || 'Feni');
  const [address, setAddress] = useState<string>('Feni Sadar, near Girls Pilot High School');
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number }>({
    lat: 23.0159,
    lng: 91.3976,
  });
  const [description, setDescription] = useState<string>(
    'Flood water entering ground floor. 4 family members including an elderly grandmother unable to walk. Need dry food and evacuation boat if water rises another foot.'
  );
  const [citizenName, setCitizenName] = useState<string>(currentUser?.name || 'Citizen');
  const [citizenPhone, setCitizenPhone] = useState<string>(currentUser?.phone || '+880 1700-000000');
  const [evidenceUrl, setEvidenceUrl] = useState<string>(
    'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=600&auto=format&fit=crop&q=80'
  );

  // AI Triage State
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<{
    score: number;
    calculatedPriority: PriorityLevel;
    confidence: number;
    reasoning: string;
    factors: string[];
  } | null>(null);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [gpsLoading, setGpsLoading] = useState<boolean>(false);

  const handleUseCurrentLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      alert('GPS location is not supported by your browser.');
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        setCoordinates({ lat, lng });
        setAddress(`Live GPS: ${lat}, ${lng} (${district})`);
        setGpsLoading(false);
      },
      () => {
        alert('Could not access GPS location. Please allow location permission or pin on the map.');
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Auto-run AI triage when key fields change
  const triggerAiTriage = async () => {
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          affectedPeople,
          description,
          district,
          locationAddress: address,
          hasChildrenOrElderly,
        }),
      });
      const data = await res.json();
      if (data.result) {
        setAiResult(data.result);
      }
    } catch (err) {
      console.error('AI Triage error', err);
    } finally {
      setAiLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      triggerAiTriage();
    }, 600);
    return () => clearTimeout(timer);
  }, [category, affectedPeople, description, district, hasChildrenOrElderly]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        citizenId: currentUser?.id || 'usr-anon',
        citizenName,
        citizenPhone,
        category,
        initialPriority,
        affectedPeople: Number(affectedPeople),
        hasChildrenOrElderly,
        location: {
          lat: coordinates.lat,
          lng: coordinates.lng,
          address,
          district,
        },
        description,
        evidenceUrls: evidenceUrl ? [evidenceUrl] : [],
      };

      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.request) {
        setSuccessId(data.request.id);
        setTimeout(() => {
          router.push(`/citizen/track?id=${data.request.id}`);
        }, 1800);
      }
    } catch (err) {
      alert('Failed to submit request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLocationSelect = (lat: number, lng: number) => {
    setCoordinates({ lat, lng });
    setAddress(`Pinned Coordinates: ${lat}, ${lng} (${district})`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-rose-700 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full w-fit">
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <span>Emergency Relief Hotline</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black">
          Submit Emergency Disaster Request
        </h1>
        <p className="text-xs sm:text-sm text-red-100 max-w-2xl leading-relaxed">
          Your request is analyzed in real-time by the OpenRouter AI priority triage engine and dispatched
          to local Red Crescent, Fire Service, and Volunteer units in your district.
        </p>
      </div>

      {successId ? (
        <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl text-center space-y-4 animate-in fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-2xl font-black">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-emerald-950">
            Emergency SOS Submitted Successfully!
          </h2>
          <p className="text-sm text-emerald-800 max-w-md mx-auto">
            Request ID: <strong className="font-mono">{successId}</strong>. AI Priority:{' '}
            <strong>{aiResult?.calculatedPriority || 'High'}</strong>. Redirecting to live tracking...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Form Inputs */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E6DE] shadow-soft space-y-6">
            <h3 className="text-lg font-bold text-[#24352F] border-b border-[#E9E6DE] pb-3">
              1. Citizen & Emergency Details
            </h3>

            {/* Category selection */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">Emergency Category</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  'Rescue',
                  'Water',
                  'Food',
                  'Medicine',
                  'Shelter',
                  'Clothing',
                  'Transportation',
                  'Other',
                ].map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setCategory(cat as EmergencyCategory)}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition ${
                      category === cat
                        ? 'bg-[#527563] text-white border-kutir-green shadow-xs'
                        : 'bg-[#FAF8F4] text-gray-700 hover:bg-gray-100 border-[#E9E6DE]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Headcount & Vulnerability */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Number of Affected People
                </label>
                <input
                  type="number"
                  min="1"
                  max="5000"
                  value={affectedPeople}
                  onChange={(e) => setAffectedPeople(Number(e.target.value))}
                  className="w-full bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl px-3 py-2.5 text-sm font-semibold text-[#24352F] focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  required
                />
              </div>

              <div className="flex items-center pt-6">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasChildrenOrElderly}
                    onChange={(e) => setHasChildrenOrElderly(e.target.checked)}
                    className="w-4 h-4 rounded text-[#527563] accent-kutir-green"
                  />
                  <span>Infants, elderly or sick persons present</span>
                </label>
              </div>
            </div>

            {/* District and Detailed Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">District / Division</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl px-3 py-2.5 text-sm font-semibold text-[#24352F] focus:outline-none focus:ring-2 focus:ring-kutir-green"
                >
                  {['Feni', 'Noakhali', 'Sylhet', 'Sunamganj', 'Chittagong', 'Kurigram', 'Dhaka', 'Comilla'].map(
                    (d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Citizen Contact Phone
                </label>
                <input
                  type="tel"
                  value={citizenPhone}
                  onChange={(e) => setCitizenPhone(e.target.value)}
                  className="w-full bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl px-3 py-2.5 text-sm font-semibold text-[#24352F] focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <label className="block text-xs font-bold text-gray-700">
                  Detailed Location / Landmark
                </label>
                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  disabled={gpsLoading}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#E8EFE7] hover:bg-[#DCE7DA] text-[#24352F] border border-[#D4E0D2] px-2.5 py-1 rounded-lg transition-colors disabled:opacity-60"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#527563]" />
                  <span>{gpsLoading ? 'Getting GPS...' : 'Use My Current Location'}</span>
                </button>
              </div>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Near Fulgazi Union Parishad, Ward 3"
                className="w-full bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl px-3 py-2.5 text-sm text-[#24352F] focus:outline-none focus:ring-2 focus:ring-kutir-green"
                required
              />
            </div>

            {/* Emergency Description */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Emergency Situation Description
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe current water height, hazards, health conditions..."
                className="w-full bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl p-3 text-sm text-[#24352F] focus:outline-none focus:ring-2 focus:ring-kutir-green"
                required
              />
            </div>

            {/* Photo / Evidence Upload */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
                <Camera className="w-3.5 h-3.5" />
                <span>Evidence Photo URL (Optional)</span>
              </label>
              <input
                type="url"
                value={evidenceUrl}
                onChange={(e) => setEvidenceUrl(e.target.value)}
                placeholder="Paste image URL or preview link"
                className="w-full bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl px-3 py-2 text-xs text-[#24352F] focus:outline-none focus:ring-2 focus:ring-kutir-green"
              />
              {evidenceUrl && (
                <div className="mt-2 w-full h-32 rounded-xl overflow-hidden border border-[#E9E6DE]">
                  <img src={evidenceUrl} alt="Evidence preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-extrabold text-sm py-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'DISPATCHING EMERGENCY REQUEST...' : 'SUBMIT SOS DISPATCH REQUEST'}</span>
            </button>
          </div>

          {/* Right Column: Interactive Map Pinpoint & AI Priority Engine */}
          <div className="lg:col-span-5 space-y-6">
            {/* AI Priority Scoring Card */}
            <div className="bg-gradient-to-b from-kutir-green to-[#002b1c] text-white p-6 rounded-3xl shadow-soft space-y-4 border border-kutir-mint/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-kutir-mint/20 flex items-center justify-center text-kutir-mint">
                    <Bot className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-white">AI Emergency Triage Engine</h4>
                </div>
                {aiLoading && (
                  <span className="text-[10px] text-kutir-mint animate-pulse font-semibold">
                    Calculating...
                  </span>
                )}
              </div>

              {aiResult ? (
                <div className="space-y-3 pt-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-gray-300">AI Urgency Score:</span>
                    <strong className="text-2xl font-black text-kutir-mint">
                      {aiResult.score} <span className="text-xs text-gray-300">/ 100</span>
                    </strong>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-300">Recommended Priority:</span>
                    <span
                      className={`text-xs font-black px-2.5 py-1 rounded-full ${
                        aiResult.calculatedPriority === 'Critical'
                          ? 'bg-red-500 text-white'
                          : aiResult.calculatedPriority === 'High'
                          ? 'bg-amber-400 text-[#24352F]'
                          : 'bg-blue-400 text-[#24352F]'
                      }`}
                    >
                      {aiResult.calculatedPriority}
                    </span>
                  </div>

                  <p className="text-xs text-gray-200 bg-white/10 p-3 rounded-xl leading-relaxed">
                    {aiResult.reasoning}
                  </p>

                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-kutir-mint block">Identified Risk Factors:</span>
                    <div className="flex flex-wrap gap-1">
                      {aiResult.factors.map((f, i) => (
                        <span
                          key={i}
                          className="bg-black/30 text-[10px] px-2 py-0.5 rounded-md text-gray-200 font-medium"
                        >
                          &bull; {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-300">Enter request parameters to compute instant triage score.</p>
              )}
            </div>

            {/* Pinpoint Location on Leaflet Map */}
            <div className="bg-white p-5 rounded-3xl border border-[#E9E6DE] shadow-soft space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#527563]" />
                  <span>Pinpoint Exact GPS Location</span>
                </h4>
                <span className="text-[10px] text-[#778078] font-mono">
                  {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
                </span>
              </div>

              <div className="h-[280px] rounded-2xl overflow-hidden border border-[#E9E6DE]">
                <DisasterMap
                  center={[coordinates.lat, coordinates.lng]}
                  zoom={11}
                  onLocationSelect={handleLocationSelect}
                  selectedCoordinates={coordinates}
                />
              </div>
              <p className="text-[11px] text-[#778078] italic">
                Click anywhere on the map or press "My GPS" to pin your stranded location for rescue speedboats.
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

export default function EmergencyRequestPage() {
  return (
    <React.Suspense fallback={<div className="p-12 text-center text-xs text-[#778078]">Loading emergency SOS requisition...</div>}>
      <RequestFormContent />
    </React.Suspense>
  );
}
