'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { DisasterMap } from '@/components/map/DisasterMap';
import {
  LifeBuoy,
  Shield,
  PhoneCall,
  Radio,
  MapPin,
  Users,
  Building2,
  Activity,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Bot,
  Lock,
  UserCheck,
  Droplets,
  Utensils,
  Pill,
  Home,
  Shirt,
  Truck,
  HelpCircle,
} from 'lucide-react';
import { EmergencyRequest, Shelter, Hospital, ReliefResource } from '@/types';
import AiMedicalDoctorAssistant from '@/components/medical/AiMedicalDoctorAssistant';
import { LiveWeatherWidget } from '@/components/weather/LiveWeatherWidget';

export default function HomePage() {
  const { currentUser, selectedDistrict } = useApp();
  const [requests, setRequests] = useState<EmergencyRequest[]>([]);
  const [shelters, setShelters] = useState<Shelter[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [resources, setResources] = useState<ReliefResource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/requests').then((r) => r.json()),
      fetch('/api/shelters').then((r) => r.json()),
      fetch('/api/hospitals').then((r) => r.json()),
      fetch('/api/resources').then((r) => r.json()),
    ])
      .then(([reqData, shlData, hospData, resData]) => {
        if (reqData.requests) setRequests(reqData.requests);
        if (shlData.shelters) setShelters(shlData.shelters);
        if (hospData.hospitals) setHospitals(hospData.hospitals);
        if (resData.resources) setResources(resData.resources);
      })
      .catch((err) => console.error('Data loading error', err))
      .finally(() => setLoading(false));
  }, []);

  const filteredRequests =
    selectedDistrict === 'All Districts'
      ? requests
      : requests.filter((r) => r.location.district.toLowerCase() === selectedDistrict.toLowerCase());

  const activeMissionsCount = requests.filter(
    (r) => r.status === 'In Progress' || r.status === 'Volunteer Assigned'
  ).length;
  const criticalRequestsCount = requests.filter(
    (r) => r.finalPriority === 'Critical' && r.status !== 'Completed'
  ).length;
  const totalShelterCapacity = shelters.reduce((acc, s) => acc + s.capacity, 0);
  const totalShelterOccupancy = shelters.reduce((acc, s) => acc + s.currentOccupancy, 0);

  const reliefCategories = [
    { name: 'Rescue', icon: LifeBuoy, desc: 'Speedboat & Evac', tint: 'bg-[#FCECEB] text-[#D85B52] border-[#F2C6C3]' },
    { name: 'Water', icon: Droplets, desc: 'Pure Water & Tablets', tint: 'bg-[#EDF4EF] text-[#527563] border-[#D4E0D2]' },
    { name: 'Food', icon: Utensils, desc: 'Dry Rations & Meals', tint: 'bg-[#FBF3E4] text-[#B87D29] border-[#EBD5B0]' },
    { name: 'Medicine', icon: Pill, desc: 'Saline & Anti-Venom', tint: 'bg-[#F3EBDD] text-[#636E66] border-[#E2D6C3]' },
    { name: 'Shelter', icon: Home, desc: 'High Ground & Tents', tint: 'bg-[#E8EFE7] text-[#527563] border-[#D4E0D2]' },
    { name: 'Clothing', icon: Shirt, desc: 'Dry Cloth & Blankets', tint: 'bg-[#F4F1EA] text-[#24352F] border-[#E9E6DE]' },
    { name: 'Transportation', icon: Truck, desc: 'Heavy Cargo / Truck', tint: 'bg-[#EDF4EF] text-[#527563] border-[#D4E0D2]' },
    { name: 'Other', icon: HelpCircle, desc: 'General Crisis', tint: 'bg-[#F3EBDD] text-[#24352F] border-[#E2D6C3]' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#24352F] space-y-16 pb-20">
      {/* ================= 1. HERO SECTION (Warm Light Humanitarian Design) ================= */}
      <section className="relative bg-[#F4F1EA] border-b border-[#E9E6DE] pt-12 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Mission Headline & SOS Triggers */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#E8EFE7] border border-[#D4E0D2] px-3.5 py-1.5 rounded-lg text-xs font-semibold text-[#24352F]">
              <span className="w-2 h-2 rounded-full bg-[#648B70] animate-pulse" aria-hidden="true" />
              <span>National Disaster Coordination Network &bull; 24/7 Live</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-[#24352F]">
              Rapid Relief, <br />
              <span className="text-[#527563]">When Every Second</span> Counts.
            </h1>

            <p className="text-base sm:text-lg text-[#636E66] max-w-2xl leading-relaxed">
              Last Hope connects stranded citizens, volunteer speedboat rescue units, shelter command centers,
              and relief supply lines across flood and cyclone zones with instant AI triage.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/citizen/request"
                className="inline-flex items-center gap-2.5 bg-[#D85B52] hover:bg-[#C24A41] text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-sm transition-all active:scale-[0.99]"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
                <span>Submit Emergency SOS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/citizen/map"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF8F4] text-[#24352F] border border-[#E9E6DE] hover:border-[#A7B9A5] font-semibold text-sm px-5 py-3 rounded-xl shadow-xs transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#527563]" />
                <span>Open GIS Disaster Map</span>
              </Link>

              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 bg-[#E8EFE7] hover:bg-[#DCE7DA] text-[#24352F] border border-[#D4E0D2] font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <Users className="w-4 h-4 text-[#527563]" />
                <span>Volunteer Duty</span>
              </Link>
            </div>

            {/* Quick Emergency Phone Chips */}
            <div className="pt-3 flex flex-wrap items-center gap-2.5 text-xs text-[#636E66]">
              <span className="font-semibold text-[#24352F]">Emergency Call Center:</span>
              <a
                href="tel:999"
                className="bg-white hover:bg-[#FCECEB] px-3 py-1.5 rounded-lg text-[#24352F] font-mono font-semibold flex items-center gap-1.5 border border-[#E9E6DE] hover:border-[#F2C6C3] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#D85B52]" /> 999 (National)
              </a>
              <a
                href="tel:1090"
                className="bg-white hover:bg-[#FBF3E4] px-3 py-1.5 rounded-lg text-[#24352F] font-mono font-semibold flex items-center gap-1.5 border border-[#E9E6DE] hover:border-[#EBD5B0] transition-colors"
              >
                <Radio className="w-3.5 h-3.5 text-[#D69A45]" /> 1090 (Disaster)
              </a>
              <a
                href="tel:333"
                className="bg-white hover:bg-[#EDF4EF] px-3 py-1.5 rounded-lg text-[#24352F] font-mono font-semibold flex items-center gap-1.5 border border-[#E9E6DE] hover:border-[#D4E0D2] transition-colors"
              >
                <LifeBuoy className="w-3.5 h-3.5 text-[#527563]" /> 333 (Govt Relief)
              </a>
            </div>
          </div>

          {/* Right Column: Live Relief KPI Snapshot Card */}
          <div className="lg:col-span-5 bg-white border border-[#E9E6DE] rounded-2xl p-6 sm:p-7 space-y-5 shadow-elevated">
            <div className="flex items-center justify-between border-b border-[#E9E6DE] pb-4">
              <div>
                <h2 className="text-base font-bold text-[#24352F]">Live Disaster Metrics</h2>
                <p className="text-xs text-[#778078] font-medium mt-0.5">National Command Room Data</p>
              </div>
              <span className="bg-[#FCECEB] text-[#B8433B] border border-[#F2C6C3] text-[11px] font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D85B52] animate-pulse" aria-hidden="true" />
                Live Feed
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {/* Metric 1 */}
              <div className="bg-[#FAF8F4] p-4 rounded-xl border border-[#E9E6DE]">
                <div className="flex items-center justify-between text-xs text-[#636E66]">
                  <span className="font-medium">Critical SOS</span>
                  <AlertTriangle className="w-4 h-4 text-[#D85B52]" />
                </div>
                <div className="text-2xl font-bold text-[#D85B52] mt-1.5 tabular-nums">
                  {loading ? '—' : criticalRequestsCount}
                </div>
                <span className="text-[11px] text-[#778078] block mt-0.5">Speedboat / Evac Priority</span>
              </div>

              {/* Metric 2 */}
              <div className="bg-[#FAF8F4] p-4 rounded-xl border border-[#E9E6DE]">
                <div className="flex items-center justify-between text-xs text-[#636E66]">
                  <span className="font-medium">Active Missions</span>
                  <Activity className="w-4 h-4 text-[#527563]" />
                </div>
                <div className="text-2xl font-bold text-[#24352F] mt-1.5 tabular-nums">
                  {loading ? '—' : activeMissionsCount}
                </div>
                <span className="text-[11px] text-[#527563] font-medium block mt-0.5">Volunteers Deployed</span>
              </div>

              {/* Metric 3 */}
              <div className="bg-[#FAF8F4] p-4 rounded-xl border border-[#E9E6DE]">
                <div className="flex items-center justify-between text-xs text-[#636E66]">
                  <span className="font-medium">Shelter Capacity</span>
                  <Building2 className="w-4 h-4 text-[#D69A45]" />
                </div>
                <div className="text-lg font-bold text-[#24352F] mt-1.5 tabular-nums">
                  {totalShelterOccupancy} / {totalShelterCapacity}
                </div>
                <span className="text-[11px] text-[#778078] block mt-0.5">
                  {Math.round((totalShelterOccupancy / (totalShelterCapacity || 1)) * 100)}% Occupied
                </span>
              </div>

              {/* Metric 4 */}
              <div className="bg-[#FAF8F4] p-4 rounded-xl border border-[#E9E6DE]">
                <div className="flex items-center justify-between text-xs text-[#636E66]">
                  <span className="font-medium">Available Beds</span>
                  <LifeBuoy className="w-4 h-4 text-[#668B78]" />
                </div>
                <div className="text-lg font-bold text-[#24352F] mt-1.5 tabular-nums">
                  {hospitals.reduce((acc, h) => acc + h.availableBeds, 0)} Beds
                </div>
                <span className="text-[11px] text-[#527563] font-medium block mt-0.5">
                  {hospitals.reduce((acc, h) => acc + h.availableIcuBeds, 0)} ICU Available
                </span>
              </div>
            </div>

            {/* AI Triage Banner */}
            <div className="bg-[#EDF4EF] p-3.5 rounded-xl border border-[#D4E0D2] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white border border-[#D4E0D2] flex items-center justify-center text-[#527563] flex-shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <strong className="text-[#24352F] font-semibold block">OpenRouter AI Automated Triage</strong>
                <span className="text-[#636E66] text-[11px] leading-snug">
                  Analyzes headcount, water surge levels &amp; urgency keywords in &lt; 2.5s.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. ROLE PORTALS ACCESS MATRIX ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E9E6DE] rounded-2xl p-6 sm:p-8 shadow-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9E6DE] pb-5">
            <div>
              <span className="text-xs font-semibold text-[#527563] uppercase tracking-wider">
                Role-Protected Operations Portals
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#24352F] mt-1 tracking-tight">
                Citizen, Volunteer &amp; Admin Command Access
              </h2>
              <p className="text-xs sm:text-sm text-[#636E66] mt-1">
                All portals are locked by default. Sign up or sign in with your verified role to unlock your dashboard.
              </p>
            </div>
            {!currentUser && (
              <Link
                href="/auth?mode=signup"
                className="inline-flex items-center gap-2 bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Sign In / Sign Up</span>
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                role: 'citizen' as const,
                title: 'Citizen Portal',
                desc: 'Emergency SOS requests, shelter capacity, family safety circle, and personal relief vouchers.',
                href: '/citizen',
                icon: UserCheck,
                iconBg: 'bg-[#E8EFE7] text-[#527563] border-[#D4E0D2]',
              },
              {
                role: 'volunteer' as const,
                title: 'Volunteer Command Portal',
                desc: 'Field rescue dispatch, shift matrix, anti-venom tracker, ham radio relay, and medical triage.',
                href: '/volunteer',
                icon: Users,
                iconBg: 'bg-[#FBF3E4] text-[#B87D29] border-[#EBD5B0]',
              },
              {
                role: 'admin' as const,
                title: 'Admin Command Center',
                desc: 'National alert broadcasts, relief stockpile inventory, volunteer verification, and cyber defense.',
                href: '/admin',
                icon: Shield,
                iconBg: 'bg-[#F3EBDD] text-[#24352F] border-[#E2D6C3]',
              },
            ].map((portal) => {
              const Icon = portal.icon;
              const isUnlocked = currentUser?.role === portal.role;
              return (
                <div
                  key={portal.role}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-5 transition-all duration-200 ${
                    isUnlocked
                      ? 'bg-[#EDF4EF]/60 border-[#A7B9A5] shadow-card'
                      : 'bg-[#FAF8F4] border-[#E9E6DE] hover:border-[#D5D0C3]'
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${portal.iconBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      {isUnlocked ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E8EFE7] text-[#24352F] border border-[#D4E0D2] text-[11px] font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#648B70]" />
                          Unlocked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white text-[#778078] border border-[#E9E6DE] text-[11px] font-semibold">
                          <Lock className="w-3 h-3 text-[#778078]" />
                          Locked
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#24352F]">{portal.title}</h3>
                      <p className="text-xs text-[#636E66] mt-1.5 leading-relaxed">{portal.desc}</p>
                    </div>
                  </div>

                  <Link
                    href={
                      isUnlocked
                        ? portal.href
                        : `/auth?mode=signin&role=${portal.role}&redirect=${encodeURIComponent(portal.href)}`
                    }
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                      isUnlocked
                        ? 'bg-[#527563] hover:bg-[#436152] text-white shadow-sm'
                        : 'bg-white hover:bg-[#F4F1EA] text-[#24352F] border border-[#E9E6DE] hover:border-[#A7B9A5]'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <span>Enter {portal.title}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-[#668B78]" />
                        <span>Sign In to Unlock</span>
                      </>
                    )}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 3. EMERGENCY CATEGORIES QUICK REQUISITION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#527563] uppercase tracking-wider">
              Immediate Dispatch Routing
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#24352F] tracking-tight">
              Emergency Relief Categories
            </h2>
            <p className="text-sm text-[#636E66]">
              Select an emergency category to immediately route your request to nearby specialized field teams.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {reliefCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={`/citizen/request?category=${cat.name}`}
                className="bg-white hover:bg-[#FAF8F4] p-4 rounded-2xl border border-[#E9E6DE] hover:border-[#A7B9A5] shadow-card hover:shadow-card-hover transition-all duration-200 text-center flex flex-col items-center justify-center gap-2.5 group"
              >
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${cat.tint}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#24352F] block">{cat.name}</span>
                  <span className="text-[11px] text-[#778078] hidden sm:block mt-0.5 leading-tight">
                    {cat.desc}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= 4. 24/7 AI MEDICAL DOCTOR & TELE-TRIAGE CHATBOT ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 space-y-2">
          <div className="inline-flex items-center gap-2 bg-[#E8EFE7] border border-[#D4E0D2] px-3.5 py-1 rounded-lg text-xs font-semibold text-[#24352F]">
            <Bot className="w-4 h-4 text-[#527563]" />
            <span>24/7 Live AI Medical Consultation &amp; Triage</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#24352F] tracking-tight">
            AI Medical Doctor &amp; Emergency Tele-Triage
          </h2>
          <p className="text-sm text-[#636E66]">
            Instant first-aid advice, medicine dosage guidance, symptom triage, and physician-review support for disaster victims and volunteers.
          </p>
        </div>

        <AiMedicalDoctorAssistant />
      </section>

      {/* ================= LIVE WEATHER & STORM ADVISORY (OPEN-METEO FREE) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LiveWeatherWidget />
      </section>

      {/* ================= 5. LIVE GIS DISASTER MAP SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#527563] uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Interactive GIS Mapping</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#24352F] tracking-tight">
              Live National Disaster &amp; Relief Map
            </h2>
            <p className="text-sm text-[#636E66]">
              Showing shelters, emergency hospitals, citizen SOS requests, and flood hazard zones.
            </p>
          </div>

          <Link
            href="/citizen/map"
            className="inline-flex items-center gap-2 bg-[#527563] hover:bg-[#436152] text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-colors"
          >
            <span>Full Screen GIS Map</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Map Container */}
        <div className="bg-white rounded-2xl p-2.5 sm:p-3 border border-[#E9E6DE] shadow-card">
          <DisasterMap
            requests={filteredRequests}
            shelters={shelters}
            hospitals={hospitals}
            center={[23.6, 91.2]}
            zoom={9}
          />
        </div>
      </section>

      {/* ================= 6. RECENT EMERGENCY SOS TICKER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#24352F] tracking-tight">
              Recent Emergency Requisitions
            </h2>
            <p className="text-xs sm:text-sm text-[#636E66] mt-0.5">
              Live feed of verified citizen requests and assigned responders
            </p>
          </div>
          <Link
            href="/citizen/track"
            className="text-xs font-semibold text-[#527563] hover:text-[#24352F] inline-flex items-center gap-1 transition-colors"
          >
            <span>View All &amp; Track Status</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredRequests.slice(0, 4).map((req) => (
            <div
              key={req.id}
              className="bg-white p-5 rounded-2xl border border-[#E9E6DE] hover:border-[#D5D0C3] shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border ${
                      req.finalPriority === 'Critical'
                        ? 'bg-[#FCECEB] text-[#B8433B] border-[#F2C6C3]'
                        : req.finalPriority === 'High'
                        ? 'bg-[#FBF3E4] text-[#9E6B1E] border-[#EBD5B0]'
                        : 'bg-[#EDF4EF] text-[#527563] border-[#D4E0D2]'
                    }`}
                  >
                    {req.finalPriority} Priority
                  </span>
                  <span className="text-[11px] text-[#778078] font-medium">{req.location.district}</span>
                </div>

                <h3 className="text-sm font-bold text-[#24352F] line-clamp-1">
                  {req.category} SOS &bull; {req.affectedPeople} Persons
                </h3>
                <p className="text-xs text-[#636E66] mt-1.5 line-clamp-2 leading-relaxed">
                  &ldquo;{req.description}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#E9E6DE] space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#778078]">Status:</span>
                  <span className="font-semibold text-[#527563] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {req.status}
                  </span>
                </div>

                {req.assignedVolunteerName && (
                  <div className="text-[11px] bg-[#EDF4EF] border border-[#D4E0D2] px-2.5 py-1.5 rounded-lg text-[#24352F]">
                    Assigned: <strong className="font-semibold">{req.assignedVolunteerName}</strong>
                  </div>
                )}

                <Link
                  href={`/citizen/track?id=${req.id}`}
                  className="block text-center text-xs font-semibold text-[#24352F] bg-[#FAF8F4] hover:bg-[#E8EFE7] border border-[#E9E6DE] hover:border-[#D4E0D2] py-2 rounded-xl transition-colors"
                >
                  Track Emergency &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 7. NATIONAL RESOURCE RELIEF STOCK ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E9E6DE] shadow-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9E6DE] pb-4">
            <div>
              <span className="text-xs font-semibold text-[#527563] uppercase tracking-wider">
                Supply Chain &amp; Warehouses
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#24352F] mt-0.5 tracking-tight">
                Emergency Relief Resource Stock
              </h2>
            </div>
            <Link
              href="/admin/resources"
              className="text-xs font-semibold text-[#527563] hover:text-[#24352F] inline-flex items-center gap-1 transition-colors"
            >
              <span>Manage Inventory (Admin)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((res) => {
              const pct = Math.round((res.remaining / (res.quantity || 1)) * 100);
              return (
                <div
                  key={res.id}
                  className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E9E6DE] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#24352F] line-clamp-1">{res.name}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                        res.status === 'In Stock'
                          ? 'bg-[#EBF3ED] text-[#3F6B4E] border-[#CBE0D1]'
                          : res.status === 'Low Stock'
                          ? 'bg-[#FBF3E4] text-[#9E6B1E] border-[#EBD5B0]'
                          : 'bg-[#FCECEB] text-[#B8433B] border-[#F2C6C3]'
                      }`}
                    >
                      {res.status}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-[#778078]">Remaining:</span>
                    <strong className="text-sm font-bold text-[#24352F] tabular-nums">
                      {res.remaining.toLocaleString()} / {res.quantity.toLocaleString()} {res.unit}
                    </strong>
                  </div>

                  <div className="w-full bg-[#E9E6DE] h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        pct > 50 ? 'bg-[#648B70]' : pct > 20 ? 'bg-[#D69A45]' : 'bg-[#D85B52]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-[#778078] block">
                    Warehouse: {res.districtWarehouse}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 8. ENTERPRISE CYBERSECURITY SHIELD BANNER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F3EBDD]/70 rounded-2xl p-6 sm:p-8 border border-[#E2D6C3] shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#527563] bg-white border border-[#E9E6DE] px-3 py-1 rounded-lg">
              <Shield className="w-3.5 h-3.5 text-[#527563]" />
              <span>Automated Threat Defense Active</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#24352F] tracking-tight">
              AI Network Protection &amp; Cybersecurity Defense
            </h2>
            <p className="text-xs sm:text-sm text-[#636E66] leading-relaxed">
              Protecting national disaster communication from malicious traffic and service disruptions. Uses Multi-Signal
              Ensemble detection to identify novel threats and stealth anomalies with continuous adaptive learning.
            </p>
          </div>

          <Link
            href="/admin/security"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-sm transition-colors"
          >
            <span>Launch Cyber Command Center</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
