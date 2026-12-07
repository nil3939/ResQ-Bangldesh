'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { RouteGuard } from '@/components/auth/RouteGuard';
import {
  LifeBuoy,
  AlertTriangle,
  Building2,
  Clock,
  Phone,
  Radio,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Send,
  Users,
  Sparkles,
  Package,
  MessageSquare,
  FileText,
  Activity,
  HeartHandshake,
  Droplet,
  UserCheck,
  PhoneCall,
  Flame,
  PlusSquare,
  Shield,
  HelpCircle,
  Check,
  Hammer,
  Heart,
  BookOpen,
  Map,
  Smartphone,
  Navigation,
  Flashlight,
  QrCode,
  Waves,
  Filter,
  Volume2
} from 'lucide-react';
import {
  EmergencyRequest,
  Shelter,
  Hospital,
  HazardReport,
  ReliefDemandRequest,
  SafetyCheckIn,
  MissingPersonReport,
  BloodDonationRequest,
  EmergencyContactEntry,
  RecoveryDemand,
  RiverGaugeStation,
  WeatherThreatRadar,
  FamilyCircleMember,
  CrowdsourcedWaterDepth,
  ReliefAidVoucher,
  CashAidDisbursement,
  WaterDepthTag,
  DisasterAlert
} from '@/types';
import { RescueBeaconModal } from '@/components/citizen/RescueBeaconModal';
import { ThreatRadarRibbon } from '@/components/citizen/ThreatRadarRibbon';
import { FamilyCircleCard } from '@/components/citizen/FamilyCircleCard';
import { WaterDepthReporter } from '@/components/citizen/WaterDepthReporter';
import { AidVoucherWallet } from '@/components/citizen/AidVoucherWallet';
import { VerifiedAlertsBanner } from '@/components/citizen/VerifiedAlertsBanner';
import { SafeRouteModal } from '@/components/citizen/SafeRouteModal';
import { BatterySaverBar } from '@/components/citizen/BatterySaverBar';
import { FirstAidTriageModal } from '@/components/citizen/FirstAidTriageModal';
import { GoBagChecklistModal } from '@/components/citizen/GoBagChecklistModal';
import { VoiceSosModal } from '@/components/citizen/VoiceSosModal';
import { FactCheckFeedModal } from '@/components/citizen/FactCheckFeedModal';
import { ChargingHubRadarModal } from '@/components/citizen/ChargingHubRadarModal';
import { VulnerabilityTagModal } from '@/components/citizen/VulnerabilityTagModal';
import { LivestockShelterModal } from '@/components/citizen/LivestockShelterModal';
import { NeighborAidRadar } from '@/components/citizen/NeighborAidRadar';
import { SatelliteInundationModal } from '@/components/citizen/SatelliteInundationModal';
import { DroneDropSafetyModal } from '@/components/citizen/DroneDropSafetyModal';
import { Satellite, Plane } from 'lucide-react';
import { Zap, HeartPulse, ShieldAlert, Mic, HelpCircle as HelpIcon, Moon } from 'lucide-react';

export default function CitizenDashboardPage() {
  const { currentUser } = useApp();

  // Core data states
  const [requests, setRequests] = useState<EmergencyRequest[]>([]);
  const [shelters, setShelters] = useState<Shelter[]>([]);
  const [hazards, setHazards] = useState<HazardReport[]>([]);
  const [safetyCheckIns, setSafetyCheckIns] = useState<SafetyCheckIn[]>([]);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContactEntry[]>([]);
  const [recoveryDemands, setRecoveryDemands] = useState<RecoveryDemand[]>([]);

  // 5 New Advanced Feature States
  const [riverGauges, setRiverGauges] = useState<RiverGaugeStation[]>([]);
  const [weatherRadar, setWeatherRadar] = useState<WeatherThreatRadar | null>(null);
  const [familyMembers, setFamilyMembers] = useState<FamilyCircleMember[]>([]);
  const [waterReports, setWaterReports] = useState<CrowdsourcedWaterDepth[]>([]);
  const [reliefVouchers, setReliefVouchers] = useState<ReliefAidVoucher[]>([]);
  const [cashAid, setCashAid] = useState<CashAidDisbursement[]>([]);

  // Modals and View Controllers
  const [alerts, setAlerts] = useState<DisasterAlert[]>([]);
  const [beaconOpen, setBeaconOpen] = useState(false);
  const [safeRouteOpen, setSafeRouteOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<DisasterAlert | null>(null);
  const [personalTab, setPersonalTab] = useState<'family' | 'vouchers' | 'water' | 'requests'>('family');
  const [serviceFilter, setServiceFilter] = useState<'all' | 'emergency' | 'shelter' | 'recovery'>('all');
  // 10 Advanced Life-Saving Feature Modal States
  const [isAmoledMode, setIsAmoledMode] = useState(false);
  const [firstAidOpen, setFirstAidOpen] = useState(false);
  const [goBagOpen, setGoBagOpen] = useState(false);
  const [voiceSosOpen, setVoiceSosOpen] = useState(false);
  const [factCheckOpen, setFactCheckOpen] = useState(false);
  const [chargingRadarOpen, setChargingRadarOpen] = useState(false);
  const [vulnerabilityOpen, setVulnerabilityOpen] = useState(false);
  const [livestockOpen, setLivestockOpen] = useState(false);
  const [neighborAidOpen, setNeighborAidOpen] = useState(false);
  const [satelliteModalOpen, setSatelliteModalOpen] = useState(false);
  const [droneDropModalOpen, setDroneDropModalOpen] = useState(false);

  // Quick check-in inline state
  const [quickLocation, setQuickLocation] = useState('');
  const [quickCheckInSuccess, setQuickCheckInSuccess] = useState(false);
  const [quickCheckInSubmitting, setQuickCheckInSubmitting] = useState(false);

  const userDistrict = currentUser?.district || 'Feni';

  const loadData = () => {
    if (!currentUser) return;

    Promise.all([
      fetch('/api/requests').then((r) => r.json()).catch(() => ({ requests: [] })),
      fetch('/api/shelters').then((r) => r.json()).catch(() => ({ shelters: [] })),
      fetch('/api/hazards').then((r) => r.json()).catch(() => ({ hazards: [] })),
      fetch('/api/safety').then((r) => r.json()).catch(() => ({ checkIns: [] })),
      fetch('/api/recovery').then((r) => r.json()).catch(() => ({ demands: [] })),
      fetch(`/api/contacts?district=${userDistrict}`).then((r) => r.json()).catch(() => ({ contacts: [] })),
      // 5 New Features API calls
      fetch(`/api/threat-radar?district=${userDistrict}`).then((r) => r.json()).catch(() => ({})),
      fetch('/api/family-circle').then((r) => r.json()).catch(() => ({})),
      fetch(`/api/water-depth?district=${userDistrict}`).then((r) => r.json()).catch(() => ({})),
      fetch('/api/aid-vouchers').then((r) => r.json()).catch(() => ({}))
    ]).then(([reqD, shlD, hazD, safD, recD, cntD, threatD, famD, waterD, aidD]) => {
      if (reqD.requests) setRequests(reqD.requests);
      if (shlD.shelters) setShelters(shlD.shelters);
      if (hazD.hazards) setHazards(hazD.hazards);
      if (safD.checkIns) setSafetyCheckIns(safD.checkIns);
      if (recD.demands) setRecoveryDemands(recD.demands);
      if (cntD.contacts) setEmergencyContacts(cntD.contacts);

      if (threatD.riverGauges) setRiverGauges(threatD.riverGauges);
      if (threatD.weatherRadar) setWeatherRadar(threatD.weatherRadar);
      if (famD.members) setFamilyMembers(famD.members);
      if (waterD.reports) setWaterReports(waterD.reports);
      if (aidD.vouchers) setReliefVouchers(aidD.vouchers);
      if (aidD.cashAid) setCashAid(aidD.cashAid);
    });
  };

  useEffect(() => {
    loadData();
  }, [currentUser?.id, userDistrict]);

  // Family Member Action Handlers
  const handleAddFamilyMember = async (member: Omit<FamilyCircleMember, 'id' | 'lastUpdated'>) => {
    const res = await fetch('/api/family-circle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(member)
    });
    const data = await res.json();
    if (data.success && data.member) {
      setFamilyMembers((prev) => [data.member, ...prev]);
    }
  };

  const handleUpdateFamilyStatus = async (id: string, status: FamilyCircleMember['status'], lastLocation?: string) => {
    const res = await fetch('/api/family-circle', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status, lastLocation })
    });
    const data = await res.json();
    if (data.success && data.member) {
      setFamilyMembers((prev) => prev.map((m) => (m.id === id ? data.member : m)));
    }
  };

  // Water Depth Action Handler
  const handleWaterDepthReport = async (report: {
    locationArea: string;
    depthTag: WaterDepthTag;
    trend: 'Rising' | 'Falling' | 'Steady';
    notes?: string;
  }) => {
    const res = await fetch('/api/water-depth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        citizenName: currentUser?.name || 'Citizen',
        district: userDistrict,
        ...report
      })
    });
    const data = await res.json();
    if (data.success && data.report) {
      setWaterReports((prev) => [data.report, ...prev]);
    }
  };

  // Quick Safety Check-in Submit
  const handleQuickCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !quickLocation.trim()) return;

    setQuickCheckInSubmitting(true);
    try {
      const res = await fetch('/api/safety', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: currentUser.name,
          currentLocation: quickLocation,
          district: userDistrict,
          phoneNumber: currentUser.phone,
          status: 'SAFE'
        })
      });
      const data = await res.json();
      if (data.success) {
        setQuickCheckInSuccess(true);
        setQuickLocation('');
        const updated = await fetch('/api/safety').then((r) => r.json());
        if (updated.checkIns) setSafetyCheckIns(updated.checkIns);
        setTimeout(() => setQuickCheckInSuccess(false), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setQuickCheckInSubmitting(false);
    }
  };

  const myRequests = requests.filter(
    (r) => r.citizenId === currentUser?.id || r.citizenPhone === currentUser?.phone
  );

  const nearbyShelters = shelters.filter(
    (s) => s.district.toLowerCase() === userDistrict.toLowerCase()
  );

  const nearbyHazards = hazards.filter(
    (h) => h.district.toLowerCase() === userDistrict.toLowerCase()
  );

  // All 12 Core Services Definitions (100% Intact)
  const allServices = [
    {
      id: 'guidelines',
      number: '1',
      title: 'Disaster Preparedness Guidelines',
      category: 'emergency',
      tag: 'Life Saving',
      tagColor: 'bg-purple-100 text-purple-800',
      icon: BookOpen,
      iconBg: 'bg-purple-50 text-purple-700',
      desc: 'Before, during & after protocols for Flood, Cyclone, Fire, Earthquake, Landslide & Medical CPR in English.',
      href: '/guidelines',
      actionText: 'View Survival Guides'
    },
    {
      id: 'shelters',
      number: '2',
      title: 'Shelters & Resource Management',
      category: 'shelter',
      tag: `${nearbyShelters.length} in ${userDistrict}`,
      tagColor: 'bg-amber-100 text-amber-800',
      icon: Building2,
      iconBg: 'bg-amber-50 text-amber-700',
      desc: 'Physical building condition, live bed capacity, AI smart allocation & relief goods requisition (food, tents).',
      href: '/citizen/shelters',
      actionText: 'Find Shelters & Stock'
    },
    {
      id: 'safety',
      number: '3',
      title: 'Safety Board & Missing Persons',
      category: 'emergency',
      tag: 'Family Safety',
      tagColor: 'bg-emerald-100 text-emerald-800',
      icon: UserCheck,
      iconBg: 'bg-emerald-50 text-emerald-700',
      desc: 'Post I\'m Safe check-in, search missing relatives, report missing persons with photos & mark found.',
      href: '/citizen/safety',
      actionText: 'Open Safety Board'
    },
    {
      id: 'recovery',
      number: '4',
      title: 'Recovery & Rebuild Demand',
      category: 'recovery',
      tag: 'Post-Disaster Aid',
      tagColor: 'bg-orange-100 text-orange-800',
      icon: Hammer,
      iconBg: 'bg-orange-50 text-orange-700',
      desc: 'Submit housing damage or lost livelihood claims with photo evidence, AI assistance suggestions & NGO review.',
      href: '/citizen/recovery',
      actionText: 'File Damage Claim'
    },
    {
      id: 'blood',
      number: '5',
      title: 'Emergency Blood Bank',
      category: 'shelter',
      tag: 'Universal Hub',
      tagColor: 'bg-rose-100 text-rose-800',
      icon: Droplet,
      iconBg: 'bg-rose-50 text-rose-700',
      desc: `Post blood requisitions, match donors by ABO/Rh group in ${userDistrict}, or register as an on-call blood donor.`,
      href: '/blood',
      actionText: 'Blood Match & Donors'
    },
    {
      id: 'donate',
      number: '6',
      title: 'Donate to Disaster Relief',
      category: 'recovery',
      tag: 'Public Ledger',
      tagColor: 'bg-teal-100 text-teal-800',
      icon: Heart,
      iconBg: 'bg-teal-50 text-teal-700',
      desc: 'Transparent donations via bKash/Nagad/Card, instant receipt generation, and real-time public expenditure ledger.',
      href: '/donate',
      actionText: 'Donate & View Ledger'
    },
    {
      id: 'contacts',
      number: '7',
      title: 'Emergency Contacts Directory',
      category: 'shelter',
      tag: `${userDistrict} Directory`,
      tagColor: 'bg-blue-100 text-blue-800',
      icon: PhoneCall,
      iconBg: 'bg-blue-50 text-blue-700',
      desc: 'Verified desk contacts for Police Station OC, Fire & River Rescue, 250-bed Hospitals & Red Crescent.',
      href: '/citizen/contacts',
      actionText: 'View Verified Directory'
    },
    {
      id: 'incident',
      number: '8',
      title: 'Incident Reporting with AI',
      category: 'emergency',
      tag: 'AI Verified',
      tagColor: 'bg-cyan-100 text-cyan-800',
      icon: Radio,
      iconBg: 'bg-cyan-50 text-cyan-700',
      desc: 'Report road blocks or waterlogging. AI suggests type & severity, verifies photo evidence, and logs GPS.',
      href: '/citizen/community',
      actionText: 'Report Incident with AI'
    },
    {
      id: 'sms',
      number: '9',
      title: 'Report via SMS (16263)',
      category: 'emergency',
      tag: 'Zero Internet',
      tagColor: 'bg-indigo-100 text-indigo-800',
      icon: Smartphone,
      iconBg: 'bg-indigo-50 text-indigo-700',
      desc: 'Offline SMS emergency reporting gateway simulation. Sends short text format directly into national dispatch.',
      href: '/citizen/community',
      actionText: 'Launch SMS Gateway'
    },
    {
      id: 'map',
      number: '10',
      title: 'Live GIS Relief Map',
      category: 'shelter',
      tag: 'Interactive GIS',
      tagColor: 'bg-emerald-100 text-emerald-800',
      icon: Map,
      iconBg: 'bg-emerald-50 text-emerald-700',
      desc: 'Interactive national map displaying high-ground shelter markers, flood inundation layers & roadblock alerts.',
      href: '/citizen/map',
      actionText: 'Open GIS Map'
    },
    {
      id: 'request',
      number: '11',
      title: 'Citizen SOS & Details',
      category: 'emergency',
      tag: 'SOS Dispatch',
      tagColor: 'bg-red-100 text-red-800',
      icon: LifeBuoy,
      iconBg: 'bg-red-50 text-red-700',
      desc: 'AI priority calculation, emergency category selection, vulnerable headcount & live GPS broadcast.',
      href: '/citizen/request',
      actionText: 'Request Rescue SOS'
    },
    {
      id: 'track',
      number: '12',
      title: 'Track Requisitions',
      category: 'emergency',
      tag: `${myRequests.length} Active`,
      tagColor: 'bg-blue-100 text-blue-800',
      icon: Navigation,
      iconBg: 'bg-blue-50 text-blue-700',
      desc: 'Real-time ticket tracker for submitted emergency requests, assigned volunteer contact & responder chat.',
      href: '/citizen/track',
      actionText: 'View Status & Responders'
    },
  ];

  const filteredServices = allServices.filter((s) => {
    if (serviceFilter === 'all') return true;
    return s.category === serviceFilter;
  });

  return (
    <RouteGuard allowedRoles={['citizen']} pageTitle="Citizen Disaster Operations Hub">
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 transition-colors duration-300 ${isAmoledMode ? "bg-black text-white min-h-screen" : ""}`}>

        
                {/* FEATURE 2: ULTRA LOW-POWER AMOLED BATTERY SAVER & SMS FALLBACK */}
        <BatterySaverBar
          isAmoledMode={isAmoledMode}
          onToggleAmoled={() => setIsAmoledMode(!isAmoledMode)}
          userDistrict={userDistrict}
        />

        {/* VERIFIED LOCATION-SCOPED DISASTER ALERT BANNER */}
        <VerifiedAlertsBanner
          alerts={alerts}
          userDistrict={userDistrict}
          onOpenSafeRoute={(alt) => {
            if (alt) setSelectedAlert(alt);
            setSafeRouteOpen(true);
          }}
        />

        {/* 1. ADVANCED FEATURE: LIVE RIVER GAUGE & WEATHER THREAT RADAR */}
        <ThreatRadarRibbon
          riverGauges={riverGauges}
          weatherRadar={weatherRadar}
          userDistrict={userDistrict}
        />

        {/* 2. EXECUTIVE HERO COMMAND BANNER & 1-TAP ACTION BAR */}
        <div className="bg-gradient-to-r from-kutir-green via-[#003d29] to-[#002417] text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-kutir-mint/20 relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-96 h-96 bg-kutir-mint/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-kutir-mint/20 text-kutir-mint text-xs font-bold px-3 py-1 rounded-full border border-kutir-mint/30">
                <ShieldCheck className="w-4 h-4" />
                <span>Executive Citizen Disaster Command Center</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome back, {currentUser?.name}
              </h1>
              <p className="text-xs sm:text-sm text-gray-200 flex flex-wrap items-center gap-2">
                <span>District Sector: <strong className="text-white bg-white/10 px-2 py-0.5 rounded-md">{userDistrict}</strong></span>
                <span>&bull;</span>
                <span>Address: <strong>{currentUser?.address || 'Sector Center'}</strong></span>
                <span>&bull;</span>
                <span>Contact: <strong>{currentUser?.phone}</strong></span>
              </p>
            </div>

            {/* High-Impact 1-Tap Action Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* SOS Rescue Button */}
              <Link
                href="/citizen/request"
                className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-extrabold text-xs px-4 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
                <span>REQUEST SOS</span>
              </Link>

              {/* AI Safest Escape Route Trigger */}
              <button
                onClick={() => setSafeRouteOpen(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs px-4 py-3 rounded-2xl shadow-md transition transform hover:-translate-y-0.5"
              >
                <Navigation className="w-4 h-4 text-kutir-mint animate-pulse" />
                <span>SAFEST ESCAPE ROUTE</span>
              </button>

              {/* 3. ADVANCED FEATURE: RESCUE STROBE & SIREN MODAL TRIGGER */}
              <button
                onClick={() => setBeaconOpen(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-gray-950 font-black text-xs px-4 py-3 rounded-2xl shadow-md transition transform hover:-translate-y-0.5"
              >
                <Flashlight className="w-4 h-4" />
                <span>RESCUE BEACON</span>
              </button>

              {/* Direct Link to Recovery Demands */}
              <Link
                href="/citizen/recovery"
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold text-xs px-4 py-3 rounded-2xl border border-white/20 transition"
              >
                <Hammer className="w-4 h-4 text-amber-300" />
                <span>Recovery Claims</span>
              </Link>

              {/* Donate Relief */}
              <Link
                href="/donate"
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-3 rounded-2xl shadow-sm transition"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>Donate Relief</span>
              </Link>
            </div>
          </div>
        </div>

        
        {/* 10 ADVANCED DISASTER LIFE-SAVING RADARS & CLINICAL TOOLS */}
        <div className="bg-white border border-gray-200/90 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-600">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                RAPID FIELD RESILIENCE SUITE
              </div>
              <h2 className="text-lg font-black text-gray-900">10 Life-Saving Emergency Field Tools</h2>
            </div>
            <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full self-start sm:self-auto">
              Offline Ready &bull; Medical Triage &bull; High-Priority
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {/* 1. Voice SOS */}
            <button
              type="button"
              onClick={() => setVoiceSosOpen(true)}
              className="p-3.5 rounded-2xl bg-rose-50/70 hover:bg-rose-100/80 border border-rose-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black text-rose-950">1-Tap Voice SOS</div>
                <p className="text-[10px] text-rose-800 font-medium">Hands-free speech beacon</p>
              </div>
            </button>

            {/* 2. AI First Aid */}
            <button
              type="button"
              onClick={() => setFirstAidOpen(true)}
              className="p-3.5 rounded-2xl bg-red-50/70 hover:bg-red-100/80 border border-red-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black text-red-950">First-Aid &amp; CPR</div>
                <p className="text-[10px] text-red-800 font-medium">Snakebite &amp; water purification</p>
              </div>
            </button>

            {/* 3. Vulnerability Tag */}
            <button
              type="button"
              onClick={() => setVulnerabilityOpen(true)}
              className="p-3.5 rounded-2xl bg-purple-50/70 hover:bg-purple-100/80 border border-purple-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-purple-700 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="text-xs font-black text-purple-950">Vulnerability Tag</div>
                <p className="text-[10px] text-purple-800 font-medium">Maternal, infant &amp; dialysis</p>
              </div>
            </button>

            {/* 4. Solar Charging Radar */}
            <button
              type="button"
              onClick={() => setChargingRadarOpen(true)}
              className="p-3.5 rounded-2xl bg-amber-50/70 hover:bg-amber-100/80 border border-amber-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="text-xs font-black text-amber-950">Solar &amp; Power Hubs</div>
                <p className="text-[10px] text-amber-800 font-medium">Active phone charging points</p>
              </div>
            </button>

            {/* 5. Go-Bag & Vault */}
            <button
              type="button"
              onClick={() => setGoBagOpen(true)}
              className="p-3.5 rounded-2xl bg-blue-50/70 hover:bg-blue-100/80 border border-blue-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black text-blue-950">Go-Bag &amp; Doc Vault</div>
                <p className="text-[10px] text-blue-800 font-medium">Essential packer &amp; NID locker</p>
              </div>
            </button>

            {/* 6. Neighbor & Boat Radar */}
            <button
              type="button"
              onClick={() => setNeighborAidOpen(true)}
              className="p-3.5 rounded-2xl bg-teal-50/70 hover:bg-teal-100/80 border border-teal-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black text-teal-950">Neighbor Boat Radar</div>
                <p className="text-[10px] text-teal-800 font-medium">Local boats &amp; rooftop mutual aid</p>
              </div>
            </button>

            {/* 7. Fact-Check & Scam Buster */}
            <button
              type="button"
              onClick={() => setFactCheckOpen(true)}
              className="p-3.5 rounded-2xl bg-indigo-50/70 hover:bg-indigo-100/80 border border-indigo-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-700 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black text-indigo-950">Fact-Check Feed</div>
                <p className="text-[10px] text-indigo-800 font-medium">Rumor buster &amp; scam warning</p>
              </div>
            </button>

            {/* 8. Livestock Safe Zones */}
            <button
              type="button"
              onClick={() => setLivestockOpen(true)}
              className="p-3.5 rounded-2xl bg-emerald-50/70 hover:bg-emerald-100/80 border border-emerald-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black text-emerald-950">Livestock Evacuation</div>
                <p className="text-[10px] text-emerald-800 font-medium">Cattle mounds &amp; vet support</p>
              </div>
            </button>

            {/* 9. Satellite Ground Displacement & Offline Inundation AI */}
            <button
              type="button"
              onClick={() => setSatelliteModalOpen(true)}
              className="p-3.5 rounded-2xl bg-cyan-50/70 hover:bg-cyan-100/80 border border-cyan-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-cyan-700 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <Satellite className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black text-cyan-950">Satellite Inundation AI</div>
                <p className="text-[10px] text-cyan-800 font-medium">6h-12h flood surge forecast</p>
              </div>
            </button>

            {/* 10. Drone Drop Zone & Post-Flood Home Re-Entry Safety */}
            <button
              type="button"
              onClick={() => setDroneDropModalOpen(true)}
              className="p-3.5 rounded-2xl bg-teal-50/70 hover:bg-teal-100/80 border border-teal-200 text-left transition flex flex-col justify-between space-y-2 group shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-teal-800 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition">
                <Plane className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black text-teal-950">Air Drop &amp; Re-Entry</div>
                <p className="text-[10px] text-teal-800 font-medium">Rooftop mark &amp; electric safety</p>
              </div>
            </button>
          </div>
        </div>

        {/* 3. DUAL-ZONE ARCHITECTURE: ZONE A (PERSONAL COMMAND & HOUSEHOLD HUB) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-gray-900 tracking-tight">
                Household &amp; Personal Operations Center
              </h2>
              <p className="text-xs text-gray-500">
                Manage your immediate family circle, digital aid vouchers, submitted requests &amp; street water level
              </p>
            </div>

            {/* Personal Hub Tab Switcher */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-2xl text-xs font-bold self-start sm:self-auto">
              <button
                onClick={() => setPersonalTab('family')}
                className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
                  personalTab === 'family'
                    ? 'bg-kutir-green text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Family Circle ({familyMembers.length})</span>
              </button>

              <button
                onClick={() => setPersonalTab('vouchers')}
                className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
                  personalTab === 'vouchers'
                    ? 'bg-kutir-green text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>Aid Vouchers &amp; Grants ({reliefVouchers.length + cashAid.length})</span>
              </button>

              <button
                onClick={() => setPersonalTab('water')}
                className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
                  personalTab === 'water'
                    ? 'bg-kutir-green text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Waves className="w-3.5 h-3.5" />
                <span>Water Depth ({waterReports.length})</span>
              </button>

              <button
                onClick={() => setPersonalTab('requests')}
                className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
                  personalTab === 'requests'
                    ? 'bg-kutir-green text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>My Requisitions ({myRequests.length})</span>
              </button>
            </div>
          </div>

          {/* Active Tab Panel */}
          <div>
            {personalTab === 'family' && (
              <FamilyCircleCard
                members={familyMembers}
                onAddMember={handleAddFamilyMember}
                onUpdateStatus={handleUpdateFamilyStatus}
                userDistrict={userDistrict}
              />
            )}

            {personalTab === 'vouchers' && (
              <AidVoucherWallet
                vouchers={reliefVouchers}
                cashAid={cashAid}
                userName={currentUser?.name}
                userPhone={currentUser?.phone}
              />
            )}

            {personalTab === 'water' && (
              <WaterDepthReporter
                reports={waterReports}
                onReportSubmit={handleWaterDepthReport}
                userDistrict={userDistrict}
              />
            )}

            {personalTab === 'requests' && (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div>
                    <h3 className="text-base font-extrabold text-gray-900">
                      My Active Emergency Requisitions
                    </h3>
                    <p className="text-xs text-gray-500">
                      Live status, assigned volunteer responders &amp; real-time field communication
                    </p>
                  </div>
                  <Link
                    href="/citizen/track"
                    className="text-xs font-bold text-kutir-green hover:underline flex items-center gap-1"
                  >
                    <span>Full Live Tracker</span> &rarr;
                  </Link>
                </div>

                <div className="space-y-3">
                  {myRequests.length === 0 ? (
                    <div className="p-8 text-center bg-gray-50 rounded-2xl space-y-3 border border-dashed border-gray-200">
                      <p className="text-xs text-gray-500">
                        You do not have any pending emergency requests at the moment.
                      </p>
                      <Link
                        href="/citizen/request"
                        className="inline-block bg-kutir-green hover:bg-[#002b1c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition"
                      >
                        Submit SOS Rescue Request
                      </Link>
                    </div>
                  ) : (
                    myRequests.map((r) => (
                      <div
                        key={r.id}
                        className="p-4 rounded-2xl border border-gray-100 bg-gray-50/70 hover:bg-white transition space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                              r.finalPriority === 'Critical'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {r.finalPriority} Priority
                          </span>
                          <span className="text-xs font-bold text-kutir-green flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {r.status}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-gray-900">
                          {r.category} Request &bull; {r.affectedPeople} Persons in Need
                        </h4>
                        <p className="text-xs text-gray-600 line-clamp-2">&quot;{r.description}&quot;</p>

                        {r.assignedVolunteerName && (
                          <div className="text-[11px] bg-emerald-50 text-emerald-950 p-2.5 rounded-xl flex items-center justify-between border border-emerald-100">
                            <span>Assigned Responder: <strong>{r.assignedVolunteerName}</strong></span>
                            <a href={`tel:${r.assignedVolunteerPhone}`} className="text-kutir-green font-bold flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              Call Responder
                            </a>
                          </div>
                        )}

                        <div className="pt-2 border-t border-gray-200/60 flex items-center justify-between">
                          <span className="text-[10px] text-gray-400">
                            Submitted: {new Date(r.createdAt).toLocaleDateString()}
                          </span>
                          <Link
                            href={`/citizen/track?id=${r.id}`}
                            className="text-xs font-bold text-kutir-green hover:underline flex items-center gap-1"
                          >
                            <span>View Live Status &amp; Chat</span> &rarr;
                          </Link>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 4. DUAL-ZONE ARCHITECTURE: ZONE B (ALL 12 CORE PLATFORM MODULES INTACT) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-gray-900 tracking-tight">
                Disaster Response &amp; Community Services Catalog
              </h2>
              <p className="text-xs text-gray-500">
                All 12 national emergency, shelter, relief, medical &amp; recovery modules (100% Intact)
              </p>
            </div>

            {/* Categorical Filters */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-2xl text-xs font-bold self-start sm:self-auto">
              <button
                onClick={() => setServiceFilter('all')}
                className={`px-3 py-1.5 rounded-xl transition ${
                  serviceFilter === 'all'
                    ? 'bg-kutir-green text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                All (12)
              </button>
              <button
                onClick={() => setServiceFilter('emergency')}
                className={`px-3 py-1.5 rounded-xl transition ${
                  serviceFilter === 'emergency'
                    ? 'bg-kutir-green text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Emergency &amp; SOS
              </button>
              <button
                onClick={() => setServiceFilter('shelter')}
                className={`px-3 py-1.5 rounded-xl transition ${
                  serviceFilter === 'shelter'
                    ? 'bg-kutir-green text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Shelter &amp; Medical
              </button>
              <button
                onClick={() => setServiceFilter('recovery')}
                className={`px-3 py-1.5 rounded-xl transition ${
                  serviceFilter === 'recovery'
                    ? 'bg-kutir-green text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Recovery &amp; Aid
              </button>
            </div>
          </div>

          {/* Grid of All 12 Services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredServices.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.id}
                  href={srv.href}
                  className="p-5 rounded-3xl bg-white border border-gray-100 shadow-soft hover:shadow-elevated transition space-y-3 group hover:border-gray-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold group-hover:scale-105 transition ${srv.iconBg}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${srv.tagColor}`}>
                        {srv.tag}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-kutir-green transition">
                        {srv.number}. {srv.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        {srv.desc}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs font-bold text-kutir-green flex items-center gap-1 pt-2 border-t border-gray-50">
                    <span>{srv.actionText}</span> &rarr;
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 5. ZONE C: LOCAL OPERATIONS DECK & LIVE DISTRICT WIDGETS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Quick "I'm Safe" Check-In & Local Desks */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Quick Safe Widget */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-100 shadow-soft space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                    <UserCheck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Quick Safety Check-In</h3>
                    <p className="text-xs text-gray-500">Notify family, responders &amp; publish on national board</p>
                  </div>
                </div>
                <Link href="/citizen/safety" className="text-xs font-bold text-kutir-green hover:underline shrink-0">
                  Safety Board &rarr;
                </Link>
              </div>

              {quickCheckInSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Marked Safe in {userDistrict}! Broadcasted on the national Safety Board.</span>
                </div>
              )}

              <form onSubmit={handleQuickCheckIn} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={quickLocation}
                  onChange={(e) => setQuickLocation(e.target.value)}
                  placeholder="Where are you safe? (e.g. Feni Govt College shelter)"
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-kutir-green"
                />
                <button
                  type="submit"
                  disabled={quickCheckInSubmitting}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shrink-0 transition active:scale-95 disabled:opacity-50 flex items-center gap-1.5 shadow-xs"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  {quickCheckInSubmitting ? 'Posting...' : "I'm Safe"}
                </button>
              </form>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>Confirmed Safe in {userDistrict}:</span>
                <span className="font-bold text-gray-800">
                  {safetyCheckIns.filter((c) => c.district.toLowerCase() === userDistrict.toLowerCase()).length} Citizens
                </span>
              </div>
            </div>

            {/* Direct Emergency Desks */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-100 shadow-soft space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                    <PhoneCall className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Direct Emergency Desks ({userDistrict})</h3>
                    <p className="text-xs text-gray-500">1-tap direct hotlines to local first responders</p>
                  </div>
                </div>
                <Link href="/citizen/contacts" className="text-xs font-bold text-kutir-green hover:underline shrink-0">
                  All Contacts &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {emergencyContacts.slice(0, 4).map((contact) => (
                  <div
                    key={contact.id}
                    className="p-3 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between gap-2 hover:bg-gray-100/70 transition"
                  >
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 truncate">{contact.name}</h4>
                      <p className="text-[10px] text-gray-500 truncate">{contact.area} &bull; {contact.category}</p>
                    </div>
                    <a
                      href={`tel:${contact.phone}`}
                      className="px-3 py-1.5 bg-kutir-green hover:bg-[#002b1c] text-white rounded-xl text-[11px] font-bold shrink-0 flex items-center gap-1 shadow-xs transition"
                    >
                      <Phone className="w-3 h-3" />
                      Call
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Shelters in Citizen's District */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-7 rounded-3xl border border-gray-100 shadow-soft space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-kutir-green" />
                  <span>Nearby Shelters in {userDistrict}</span>
                </h3>
                <p className="text-xs text-gray-500">Live bed capacity &amp; physical building condition</p>
              </div>
              <Link href="/citizen/shelters" className="text-xs font-bold text-kutir-green hover:underline">
                View All ({nearbyShelters.length})
              </Link>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {nearbyShelters.map((s) => {
                const free = s.capacity - s.currentOccupancy;
                const occPercent = Math.round((s.currentOccupancy / s.capacity) * 100);
                const condition = s.condition || 'Good';
                const status = s.status || 'Open';

                return (
                  <div key={s.id} className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2 hover:bg-gray-100/50 transition">
                    <div className="flex items-start justify-between gap-2">
                      <strong className="text-xs font-bold text-gray-900 block">{s.name}</strong>
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0">
                        {free} beds free
                      </span>
                    </div>

                    {/* Capacity meter */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
                        <span>Occupancy: {s.currentOccupancy} / {s.capacity}</span>
                        <span>{occPercent}% Full</span>
                      </div>
                      <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            occPercent > 90 ? 'bg-red-500' : occPercent > 70 ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${occPercent}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[10px]">
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold ${
                          condition === 'Good'
                            ? 'bg-emerald-100 text-emerald-800'
                            : condition === 'Fair'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        Condition: {condition}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold ${
                          status === 'Open'
                            ? 'bg-blue-100 text-blue-800'
                            : status === 'Nearly Full'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-500">{s.location.address}</p>

                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-gray-200/50">
                      <span className="text-gray-600">{s.contactPerson}</span>
                      <a href={`tel:${s.contactPhone}`} className="text-kutir-green font-bold flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {s.contactPhone}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* 6. DISTRICT ROADBLOCKS & INUNDATION WARNINGS */}
        {nearbyHazards.length > 0 && (
          <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-amber-950 font-bold text-sm">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span>Active Road Blocks &amp; Inundations in {userDistrict}</span>
              </div>
              <Link href="/citizen/map" className="text-xs font-bold text-amber-800 hover:underline">
                View on Map &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {nearbyHazards.map((h) => (
                <div key={h.id} className="bg-white p-4 rounded-2xl border border-amber-200 text-xs space-y-1.5 shadow-2xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-amber-900 font-extrabold">{h.type} ({h.severity})</span>
                    <span className="text-gray-400 font-mono text-[10px]">
                      {new Date(h.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{h.description}</p>
                  <span className="text-[10px] text-gray-500 block font-mono">{h.location.address}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* FULLSCREEN HARDWARE-ASSISTED RESCUE BEACON MODAL */}
      <RescueBeaconModal
        isOpen={beaconOpen}
        onClose={() => setBeaconOpen(false)}
        userLocation={{ lat: 23.0159, lng: 91.3976 }}
        userDistrict={userDistrict}
        userAddress={currentUser?.address || 'Feni Sadar, Ward 4'}
      />

      {/* AI SAFEST ESCAPE ROUTE MODAL */}
      <SafeRouteModal
        isOpen={safeRouteOpen}
        onClose={() => setSafeRouteOpen(false)}
        userDistrict={userDistrict}
        userAddress={currentUser?.address || 'Feni Sadar, Ward 4'}
        userName={currentUser?.name || 'Citizen User'}
        userPhone={currentUser?.phone || '+880 1700-000001'}
      />

      {/* 10 ADVANCED LIFE-SAVING MODAL WINDOWS */}
      <FirstAidTriageModal
        isOpen={firstAidOpen}
        onClose={() => setFirstAidOpen(false)}
      />

      <GoBagChecklistModal
        isOpen={goBagOpen}
        onClose={() => setGoBagOpen(false)}
      />

      <VoiceSosModal
        isOpen={voiceSosOpen}
        onClose={() => setVoiceSosOpen(false)}
        userDistrict={userDistrict}
        onDispatchSos={async (data) => {
          try {
            await fetch('/api/requests', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                citizenName: currentUser?.name || 'Voice SOS Caller',
                citizenPhone: currentUser?.phone || '+8801',
                district: userDistrict,
                location: { lat: 23.0159, lng: 91.3976, address: currentUser?.address || 'Current Geo Location' },
                emergencyType: 'Flash Flood Rescue',
                severity: 'Hazardous',
                peopleCount: 4,
                description: `[VOICE SOS RECORDED]: ${data.transcript}`,
                contactNumber: currentUser?.phone || '+8801'
              })
            });
            loadData();
          } catch (e) {
            console.error(e);
          }
        }}
      />

      <FactCheckFeedModal
        isOpen={factCheckOpen}
        onClose={() => setFactCheckOpen(false)}
      />

      <ChargingHubRadarModal
        isOpen={chargingRadarOpen}
        onClose={() => setChargingRadarOpen(false)}
        userDistrict={userDistrict}
      />

      <VulnerabilityTagModal
        isOpen={vulnerabilityOpen}
        onClose={() => setVulnerabilityOpen(false)}
        userDistrict={userDistrict}
        userName={currentUser?.name}
        userPhone={currentUser?.phone}
      />

      <LivestockShelterModal
        isOpen={livestockOpen}
        onClose={() => setLivestockOpen(false)}
        userDistrict={userDistrict}
      />

      <SatelliteInundationModal
        isOpen={satelliteModalOpen}
        onClose={() => setSatelliteModalOpen(false)}
        userDistrict={userDistrict}
      />

      <DroneDropSafetyModal
        isOpen={droneDropModalOpen}
        onClose={() => setDroneDropModalOpen(false)}
        userDistrict={userDistrict}
        userName={currentUser?.name}
        userPhone={currentUser?.phone}
      />

      <NeighborAidRadar
        isOpen={neighborAidOpen}
        onClose={() => setNeighborAidOpen(false)}
        userDistrict={userDistrict}
      />

    </RouteGuard>
  );
}
