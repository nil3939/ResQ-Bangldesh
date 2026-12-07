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
  Package,
  Activity,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  Bot,
  Lock,
  UserCheck,
  Sun,
  Moon,
  ChevronRight,
  HeartPulse,
} from 'lucide-react';
import { EmergencyRequest, Shelter, Hospital, ReliefResource } from '@/types';
import AiMedicalDoctorAssistant from '@/components/medical/AiMedicalDoctorAssistant';

export default function HomePage() {
  const { currentUser, selectedDistrict } = useApp();
  const [requests, setRequests] = useState<EmergencyRequest[]>([]);
  const [shelters, setShelters] = useState<Shelter[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [resources, setResources] = useState<ReliefResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Synchronize and persist warm dark mode
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('resq_theme');
      if (savedTheme === 'dark') {
        setIsDarkMode(true);
        document.documentElement.classList.add('dark');
      } else if (savedTheme === 'light') {
        setIsDarkMode(false);
        document.documentElement.classList.remove('dark');
      } else {
        // System preference default
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
          setIsDarkMode(true);
          document.documentElement.classList.add('dark');
        }
      }
    } catch {
      // Ignore localStorage security restriction in sandboxes
    }
  }, []);

  const toggleTheme = () => {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    try {
      if (nextMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('resq_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('resq_theme', 'light');
      }
    } catch {
      // Ignore
    }
  };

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

  const activeMissionsCount = requests.filter((r) => r.status === 'In Progress' || r.status === 'Volunteer Assigned').length;
  const criticalRequestsCount = requests.filter((r) => r.finalPriority === 'Critical' && r.status !== 'Completed').length;
  const totalShelterCapacity = shelters.reduce((acc, s) => acc + s.capacity, 0);
  const totalShelterOccupancy = shelters.reduce((acc, s) => acc + s.currentOccupancy, 0);

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isDarkMode ? 'bg-[#151311] text-[#f5f0eb]' : 'bg-[#faf7f2] text-[#292524]'
      } space-y-12 pb-24`}
    >
      {/* ================= 1. HERO SECTION (Warm 3D Tactile Aesthetic) ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#1e1915] via-[#171310] to-[#110e0c] text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8 border-b-4 border-[#332b24] shadow-2xl">
        {/* Subtle warm ambient lighting & depth grid */}
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-amber-600/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] rounded-full bg-orange-600/10 blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10 space-y-8">
          {/* Top Bar inside Hero: Mode Switcher & Live Pulse */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="inline-flex items-center gap-2.5 bg-[#2a241f]/90 border border-amber-900/40 px-4 py-1.5 rounded-full text-xs font-semibold text-amber-200/90 shadow-inner">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
              <span>National Disaster Coordination Network &bull; 24/7 Live Command</span>
            </div>

            {/* Tactile 3D Dark/Light Mode Pill Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-150 bg-[#2b2520] hover:bg-[#383029] text-amber-100 border border-amber-800/40 border-b-2 border-b-black/60 shadow-md active:translate-y-0.5 active:border-b-0 cursor-pointer"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Warm Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-amber-300" />
                  <span>Warm Dark</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Mission Headline & SOS Triggers */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] text-[#fbf8f5]">
                Rapid Relief, <br />
                <span className="text-amber-400 drop-shadow-[0_2px_10px_rgba(245,158,11,0.3)]">
                  When Every Second
                </span>{' '}
                Counts.
              </h1>

              <p className="text-base sm:text-lg text-[#ded3c5] max-w-2xl leading-relaxed font-normal">
                ResQ Bangladesh connects stranded citizens, volunteer speedboat rescue units, shelter command centers,
                and relief supply lines across flood and cyclone zones with instant AI triage.
              </p>

              {/* 3D Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/citizen/request"
                  className="btn-3d-red inline-flex items-center gap-3 font-extrabold text-sm px-6 py-3.5 rounded-2xl cursor-pointer"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
                  <span>SUBMIT EMERGENCY SOS</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/citizen/map"
                  className="btn-3d-dark inline-flex items-center gap-2 font-bold text-sm px-5 py-3.5 rounded-2xl cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>Open GIS Disaster Map</span>
                </Link>

                <Link
                  href="/volunteer"
                  className="btn-3d-amber inline-flex items-center gap-2 font-bold text-sm px-5 py-3.5 rounded-2xl cursor-pointer"
                >
                  <Users className="w-4 h-4 text-white" />
                  <span>Volunteer Duty</span>
                </Link>
              </div>

              {/* Quick Emergency Phone Chips */}
              <div className="pt-4 flex flex-wrap items-center gap-2.5 text-xs text-[#cfc2b2]">
                <span className="font-semibold text-amber-100">Emergency Call Center:</span>
                <a
                  href="tel:999"
                  className="bg-[#2a241f] hover:bg-[#362f28] px-3.5 py-1.5 rounded-xl text-white font-mono font-bold flex items-center gap-1.5 border border-amber-900/30 border-b-2 border-b-black/50 transition shadow-sm"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-rose-400" /> 999 (National)
                </a>
                <a
                  href="tel:1090"
                  className="bg-[#2a241f] hover:bg-[#362f28] px-3.5 py-1.5 rounded-xl text-white font-mono font-bold flex items-center gap-1.5 border border-amber-900/30 border-b-2 border-b-black/50 transition shadow-sm"
                >
                  <Radio className="w-3.5 h-3.5 text-amber-400" /> 1090 (Disaster)
                </a>
                <a
                  href="tel:333"
                  className="bg-[#2a241f] hover:bg-[#362f28] px-3.5 py-1.5 rounded-xl text-white font-mono font-bold flex items-center gap-1.5 border border-amber-900/30 border-b-2 border-b-black/50 transition shadow-sm"
                >
                  <LifeBuoy className="w-3.5 h-3.5 text-orange-400" /> 333 (Govt Relief)
                </a>
              </div>
            </div>

            {/* Right Column: Live Relief KPI Snapshot Card with 3D Depth */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[#26201a] to-[#1c1814] border border-[#3e342b] border-b-[5px] border-b-[#110e0c] rounded-3xl p-6 sm:p-7 space-y-5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)]">
              <div className="flex items-center justify-between border-b border-[#3e342b] pb-3.5">
                <div>
                  <h3 className="text-base font-extrabold text-[#fdfaf5]">Live Disaster Metrics</h3>
                  <p className="text-xs text-amber-400/90 font-medium">National Command Room Data</p>
                </div>
                <span className="bg-red-950/80 text-red-300 border border-red-700/50 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-inner">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  Live Feed
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {/* Metric 1 */}
                <div className="bg-[#1b1713] p-3.5 rounded-2xl border border-[#382f26] border-b-2 border-b-[#100d0a] shadow-inner">
                  <div className="flex items-center justify-between text-xs text-[#b8a998]">
                    <span className="font-medium">Critical SOS</span>
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  </div>
                  <div className="text-2xl font-black text-red-400 mt-1">{criticalRequestsCount}</div>
                  <span className="text-[10px] text-[#9c8d7c] block mt-0.5">Speedboat / Evac Priority</span>
                </div>

                {/* Metric 2 */}
                <div className="bg-[#1b1713] p-3.5 rounded-2xl border border-[#382f26] border-b-2 border-b-[#100d0a] shadow-inner">
                  <div className="flex items-center justify-between text-xs text-[#b8a998]">
                    <span className="font-medium">Active Missions</span>
                    <Activity className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-black text-amber-300 mt-1">{activeMissionsCount}</div>
                  <span className="text-[10px] text-amber-400/80 block mt-0.5">Volunteers Deployed</span>
                </div>

                {/* Metric 3 */}
                <div className="bg-[#1b1713] p-3.5 rounded-2xl border border-[#382f26] border-b-2 border-b-[#100d0a] shadow-inner">
                  <div className="flex items-center justify-between text-xs text-[#b8a998]">
                    <span className="font-medium">Shelter Capacity</span>
                    <Building2 className="w-4 h-4 text-orange-400" />
                  </div>
                  <div className="text-lg font-black text-white mt-1">
                    {totalShelterOccupancy} / {totalShelterCapacity}
                  </div>
                  <span className="text-[10px] text-[#9c8d7c] block mt-0.5">
                    {Math.round((totalShelterOccupancy / (totalShelterCapacity || 1)) * 100)}% Occupied
                  </span>
                </div>

                {/* Metric 4 */}
                <div className="bg-[#1b1713] p-3.5 rounded-2xl border border-[#382f26] border-b-2 border-b-[#100d0a] shadow-inner">
                  <div className="flex items-center justify-between text-xs text-[#b8a998]">
                    <span className="font-medium">Available Beds</span>
                    <LifeBuoy className="w-4 h-4 text-amber-300" />
                  </div>
                  <div className="text-lg font-black text-white mt-1">
                    {hospitals.reduce((acc, h) => acc + h.availableBeds, 0)} Beds
                  </div>
                  <span className="text-[10px] text-amber-300/80 block mt-0.5">
                    {hospitals.reduce((acc, h) => acc + h.availableIcuBeds, 0)} ICU Available
                  </span>
                </div>
              </div>

              {/* AI Triage Banner */}
              <div className="bg-gradient-to-r from-[#2c241c] to-[#201a14] p-3.5 rounded-2xl border border-amber-800/40 border-b-2 border-b-[#14110d] flex items-center gap-3 shadow-md">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 flex-shrink-0 border border-amber-500/30">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <strong className="text-amber-300 font-bold block">OpenRouter AI Automated Triage</strong>
                  <span className="text-[#c2b4a3] text-[11px] leading-tight">
                    Analyzes headcount, water surge levels & urgency keywords in &lt; 2.5s.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ROLE PORTALS ACCESS MATRIX (STRICT AUTHENTICATION) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`rounded-3xl p-6 sm:p-8 space-y-6 ${
            isDarkMode ? 'card-3d-dark' : 'card-3d-light'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 border-stone-200/60 dark:border-stone-800">
            <div>
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                Role-Protected Operations Portals
              </span>
              <h2 className="text-xl sm:text-2xl font-black mt-0.5 text-stone-900 dark:text-stone-100">
                Citizen, Volunteer &amp; Admin Command Access
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                All portals are locked by default. Sign up or sign in with your verified role to unlock your dashboard.
              </p>
            </div>
            {!currentUser && (
              <Link
                href="/auth?mode=signup"
                className="btn-3d-amber px-4 py-2.5 font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer"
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
                accentLight: 'bg-emerald-50 text-emerald-800 border-emerald-200',
                accentDark: 'bg-emerald-950/40 text-emerald-300 border-emerald-800/50',
              },
              {
                role: 'volunteer' as const,
                title: 'Volunteer Command Portal',
                desc: 'Field rescue dispatch, shift matrix, anti-venom tracker, ham radio relay, and medical triage.',
                href: '/volunteer',
                icon: Users,
                accentLight: 'bg-amber-50 text-amber-900 border-amber-200',
                accentDark: 'bg-amber-950/40 text-amber-300 border-amber-800/50',
              },
              {
                role: 'admin' as const,
                title: 'Admin Command Center',
                desc: 'National alert broadcasts, relief stockpile inventory, volunteer verification, and cyber defense.',
                href: '/admin',
                icon: Shield,
                accentLight: 'bg-stone-100 text-stone-800 border-stone-300',
                accentDark: 'bg-stone-900 text-amber-400 border-stone-700',
              },
            ].map((portal) => {
              const Icon = portal.icon;
              const isUnlocked = currentUser?.role === portal.role;
              return (
                <div
                  key={portal.role}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all duration-200 ${
                    isUnlocked
                      ? isDarkMode
                        ? 'bg-amber-950/20 border-amber-700/60 border-b-4 border-b-amber-800 shadow-md'
                        : 'bg-amber-50/50 border-amber-300 border-b-4 border-b-amber-400 shadow-sm'
                      : isDarkMode
                      ? 'bg-[#1e1a17] border-[#332b24] border-b-4 border-b-[#110e0c]'
                      : 'bg-[#faf6f0] border-[#e2d8cb] border-b-4 border-b-[#cdbfad]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow-inner ${
                          isDarkMode ? portal.accentDark : portal.accentLight
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      {isUnlocked ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 text-[10px] font-extrabold uppercase shadow-sm">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                          Unlocked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[10px] font-extrabold uppercase border border-stone-300 dark:border-stone-700 shadow-inner">
                          <Lock className="w-3 h-3 text-stone-500" />
                          Locked
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-stone-900 dark:text-stone-100">
                        {portal.title}
                      </h3>
                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                        {portal.desc}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={
                      isUnlocked
                        ? portal.href
                        : `/auth?mode=signin&role=${portal.role}&redirect=${encodeURIComponent(portal.href)}`
                    }
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition ${
                      isUnlocked
                        ? 'btn-3d-amber'
                        : isDarkMode
                        ? 'btn-3d-dark'
                        : 'btn-3d-warm'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <span>Enter {portal.title}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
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

      {/* ================= 2. EMERGENCY CATEGORIES QUICK REQUISITION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-7 space-y-1.5">
          <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
            Immediate Dispatch Routing
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100">
            Emergency Relief Categories
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Select an emergency category to immediately route your request to nearby specialized field teams.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {[
            {
              name: 'Rescue',
              icon: '🚤',
              desc: 'Speedboat & Evac',
              light: 'border-red-200 bg-red-50/70 hover:bg-red-100/70 text-red-900 border-b-red-300',
              dark: 'border-red-900/50 bg-red-950/30 hover:bg-red-950/50 text-red-200 border-b-red-950',
            },
            {
              name: 'Water',
              icon: '💧',
              desc: 'Pure Water & Tablets',
              light: 'border-blue-200 bg-blue-50/70 hover:bg-blue-100/70 text-blue-900 border-b-blue-300',
              dark: 'border-blue-900/50 bg-blue-950/30 hover:bg-blue-950/50 text-blue-200 border-b-blue-950',
            },
            {
              name: 'Food',
              icon: '🍚',
              desc: 'Dry Rations & Meals',
              light: 'border-amber-200 bg-amber-50/70 hover:bg-amber-100/70 text-amber-900 border-b-amber-300',
              dark: 'border-amber-900/50 bg-amber-950/30 hover:bg-amber-950/50 text-amber-200 border-b-amber-950',
            },
            {
              name: 'Medicine',
              icon: '💊',
              desc: 'Saline & Anti-Venom',
              light: 'border-purple-200 bg-purple-50/70 hover:bg-purple-100/70 text-purple-900 border-b-purple-300',
              dark: 'border-purple-900/50 bg-purple-950/30 hover:bg-purple-950/50 text-purple-200 border-b-purple-950',
            },
            {
              name: 'Shelter',
              icon: '⛺',
              desc: 'High Ground & Tents',
              light: 'border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/70 text-emerald-900 border-b-emerald-300',
              dark: 'border-emerald-900/50 bg-emerald-950/30 hover:bg-emerald-950/50 text-emerald-200 border-b-emerald-950',
            },
            {
              name: 'Clothing',
              icon: '👕',
              desc: 'Dry Cloth & Blankets',
              light: 'border-teal-200 bg-teal-50/70 hover:bg-teal-100/70 text-teal-900 border-b-teal-300',
              dark: 'border-teal-900/50 bg-teal-950/30 hover:bg-teal-950/50 text-teal-200 border-b-teal-950',
            },
            {
              name: 'Transportation',
              icon: '🚚',
              desc: 'Heavy Cargo / Truck',
              light: 'border-stone-300 bg-stone-100/80 hover:bg-stone-200/80 text-stone-900 border-b-stone-400',
              dark: 'border-stone-800 bg-stone-900/50 hover:bg-stone-900 text-stone-200 border-b-black',
            },
            {
              name: 'Other',
              icon: '🆘',
              desc: 'General Crisis',
              light: 'border-orange-200 bg-orange-50/70 hover:bg-orange-100/70 text-orange-900 border-b-orange-300',
              dark: 'border-orange-900/50 bg-orange-950/30 hover:bg-orange-950/50 text-orange-200 border-b-orange-950',
            },
          ].map((cat) => (
            <Link
              key={cat.name}
              href={`/citizen/request?category=${cat.name}`}
              className={`p-3.5 rounded-2xl border border-b-[3.5px] transition-all duration-150 text-center flex flex-col items-center justify-center gap-2 group hover:-translate-y-1 active:translate-y-0.5 active:border-b shadow-sm cursor-pointer ${
                isDarkMode ? cat.dark : cat.light
              }`}
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-150">
                {cat.icon}
              </span>
              <div>
                <span className="text-xs font-black block">{cat.name}</span>
                <span className="text-[10px] opacity-80 hidden sm:block font-medium mt-0.5">
                  {cat.desc}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= 3. 24/7 AI MEDICAL DOCTOR & TELE-TRIAGE CHATBOT ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-6 space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-800/60 px-4 py-1 rounded-full text-xs font-bold text-amber-900 dark:text-amber-300 shadow-sm">
            <Bot className="w-4 h-4 text-amber-600 dark:text-amber-400 animate-pulse" />
            <span>24/7 Live AI Medical Consultation &amp; Triage</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100">
            AI Medical Doctor & Emergency Tele-Triage
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Instant first-aid advice, medicine dosage guidance, symptom triage, and prescription support for disaster victims and volunteers.
          </p>
        </div>

        <div className={`rounded-3xl p-1 sm:p-2 ${isDarkMode ? 'card-3d-dark' : 'card-3d-light'}`}>
          <AiMedicalDoctorAssistant />
        </div>
      </section>

      {/* ================= 4. LIVE GIS DISASTER MAP SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>Interactive GIS Mapping</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-100">
              Live National Disaster &amp; Relief Map
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              Showing shelters, emergency hospitals, citizen SOS requests, and flood hazard zones.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/citizen/map"
              className="btn-3d-amber inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
            >
              <span>Full Screen GIS Map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Map Container with 3D Bevel Frame */}
        <div
          className={`rounded-3xl p-2 sm:p-3 border ${
            isDarkMode ? 'card-3d-dark' : 'card-3d-light'
          }`}
        >
          <DisasterMap
            requests={filteredRequests}
            shelters={shelters}
            hospitals={hospitals}
            center={[23.6, 91.2]}
            zoom={9}
          />
        </div>
      </section>

      {/* ================= 5. RECENT EMERGENCY SOS TICKER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-stone-100">
              Recent Emergency Requisitions
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Live feed of verified citizen requests and assigned responders
            </p>
          </div>
          <Link
            href="/citizen/track"
            className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
          >
            <span>View All & Track Status</span> &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredRequests.slice(0, 4).map((req) => (
            <div
              key={req.id}
              className={`p-5 rounded-3xl border flex flex-col justify-between space-y-4 ${
                isDarkMode ? 'card-3d-dark' : 'card-3d-light'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                      req.finalPriority === 'Critical'
                        ? 'bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 border-red-300 dark:border-red-800'
                        : req.finalPriority === 'High'
                        ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                        : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700'
                    }`}
                  >
                    {req.finalPriority} Priority
                  </span>
                  <span className="text-[11px] text-stone-500 dark:text-stone-400 font-medium">
                    {req.location.district}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100 line-clamp-1">
                  {req.category} SOS &bull; {req.affectedPeople} Persons
                </h4>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 line-clamp-2 leading-relaxed">
                  "{req.description}"
                </p>
              </div>

              <div className="pt-3 border-t border-stone-200/70 dark:border-stone-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-500 dark:text-stone-400">Status:</span>
                  <span className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {req.status}
                  </span>
                </div>

                {req.assignedVolunteerName && (
                  <div className="text-[11px] bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 p-2 rounded-xl text-amber-900 dark:text-amber-300 font-medium">
                    Assigned: <strong>{req.assignedVolunteerName}</strong>
                  </div>
                )}

                <Link
                  href={`/citizen/track?id=${req.id}`}
                  className={`block text-center text-xs font-bold py-2 rounded-xl transition cursor-pointer ${
                    isDarkMode ? 'btn-3d-dark' : 'btn-3d-warm'
                  }`}
                >
                  Track Emergency &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 6. NATIONAL RESOURCE RELIEF STOCK ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`rounded-3xl p-6 sm:p-8 space-y-6 ${
            isDarkMode ? 'card-3d-dark' : 'card-3d-light'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200/70 dark:border-stone-800 pb-4">
            <div>
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                Supply Chain &amp; Warehouses
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-stone-100">
                Emergency Relief Resource Stock
              </h3>
            </div>
            <Link
              href="/admin/resources"
              className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>Manage Inventory (Admin)</span> &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((res) => {
              const pct = Math.round((res.remaining / (res.quantity || 1)) * 100);
              return (
                <div
                  key={res.id}
                  className={`p-4 rounded-2xl border space-y-2.5 ${
                    isDarkMode
                      ? 'bg-[#1e1a17] border-[#362f27] border-b-2 border-b-[#120f0d]'
                      : 'bg-[#fcfaf7] border-[#e7dfd3] border-b-2 border-b-[#d5c8b5]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-900 dark:text-stone-100 line-clamp-1">
                      {res.name}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                        res.status === 'In Stock'
                          ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                          : res.status === 'Low Stock'
                          ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                          : 'bg-red-100 dark:bg-red-950/80 text-red-800 dark:text-red-300 border-red-300 dark:border-red-700'
                      }`}
                    >
                      {res.status}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-stone-500 dark:text-stone-400">Remaining:</span>
                    <strong className="text-sm font-bold text-amber-700 dark:text-amber-400">
                      {res.remaining.toLocaleString()} / {res.quantity.toLocaleString()} {res.unit}
                    </strong>
                  </div>

                  {/* Tactile progress bar */}
                  <div className="w-full bg-stone-200 dark:bg-stone-800 h-2.5 rounded-full overflow-hidden p-0.5 shadow-inner">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        pct > 50
                          ? 'bg-emerald-500'
                          : pct > 20
                          ? 'bg-amber-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-stone-500 dark:text-stone-400 block">
                    Warehouse: {res.districtWarehouse}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 7. ENTERPRISE CYBERSECURITY SHIELD BANNER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#241c16] via-[#1c1612] to-[#14100c] rounded-3xl p-6 sm:p-8 text-white border border-amber-900/40 border-b-4 border-b-black shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-wider bg-amber-950/60 border border-amber-800/40 px-3 py-1 rounded-full">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>Automated Threat Defense Active</span>
            </div>
            <h3 className="text-2xl font-black text-[#faf6f0]">
              AI Network Protection &amp; Cybersecurity Defense
            </h3>
            <p className="text-xs text-[#d1c4b5] leading-relaxed">
              Protecting national disaster communication from malicious traffic and service disruptions. Uses Multi-Signal
              Ensemble detection to identify novel threats and stealth anomalies with continuous adaptive learning.
            </p>
          </div>

          <Link
            href="/admin/security"
            className="btn-3d-amber flex-shrink-0 font-extrabold text-xs px-6 py-3.5 rounded-2xl flex items-center gap-2 cursor-pointer"
          >
            <span>Launch Cyber Command Center</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}