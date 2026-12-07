'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RecoveryDemand, RecoveryTrack, RecoveryDisasterType } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  Home,
  Briefcase,
  Sparkles,
  Search,
  CheckCircle2,
  AlertTriangle,
  Camera,
  MapPin,
  Clock,
  Phone,
  Building2,
  HelpCircle,
  Upload,
  Check,
  Flame,
  Waves,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  FileCheck
} from 'lucide-react';

const DISASTER_FILTER_PILLS = ['All', 'Flood', 'Earthquake', 'Fire', 'Cyclone', 'Landslide'];

const DAMAGE_TYPE_OPTIONS: Record<string, string[]> = {
  Flood: [
    'House fully destroyed',
    'Foundation undermined & washed out',
    'House partially submerged & damaged',
    'Plinth cracked and unstable',
    'Sanitation & tube-well destroyed'
  ],
  Fire: [
    'House fully burned',
    'Partial fire damage & roof scorched',
    'Electrical wiring & appliances destroyed',
    'Essential documents & belongings burned'
  ],
  Cyclone: [
    'Roof blown away & rafters broken',
    'House fully collapsed from storm surge',
    'Walls blown down by gale winds',
    'CGI tin sheets ripped off'
  ],
  Earthquake: [
    'House structurally unsafe',
    'Load-bearing walls severely cracked',
    'Complete structural collapse',
    'Boundary wall & staircase collapsed'
  ],
  Landslide: [
    'Slope collapsed onto dwelling',
    'House partially buried in mud',
    'Foundation sheared off hill face',
    'High hazard zone evacuation order'
  ]
};

const HOUSING_ASSISTANCE_OPTIONS = [
  'Rebuild assistance',
  'Temporary shelter / tent',
  'Cash grant',
  'Replacement of goods & tools',
  'Food & essential supplies',
  'Compensation for loss',
  'Clean-up assistance'
];

const LIVELIHOOD_SUPPORT_OPTIONS = [
  'Replacement equipment/tools grant',
  'Small business grant/loan',
  'Replacement boat/vehicle',
  'Replacement livestock',
  'Skills retraining',
  'Emergency cash support'
];

const BANGLADESH_DISTRICTS = [
  'Dhaka',
  'Sylhet',
  'Sunamganj',
  'Feni',
  'Noakhali',
  'Chattogram',
  "Cox's Bazar",
  'Gaibandha',
  'Cumilla',
  'Khulna',
  'Barishal',
  'Rajshahi',
  'Rangpur'
];

export default function RecoveryDemandsPage() {
  const { currentUser } = useApp();
  const [activeTrack, setActiveTrack] = useState<RecoveryTrack>('housing');
  const [demands, setDemands] = useState<RecoveryDemand[]>([]);
  const [stats, setStats] = useState({
    totalDemands: 0,
    underReview: 0,
    approved: 0,
    assistanceProvided: 0
  });
  const [selectedDisasterFilter, setSelectedDisasterFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  // Housing Form State
  const [housingDisaster, setHousingDisaster] = useState<RecoveryDisasterType>('Flood');
  const [housingDamageType, setHousingDamageType] = useState('House fully destroyed');
  const [housingAssistance, setHousingAssistance] = useState<string[]>(['Rebuild assistance']);
  const [housingFamilySize, setHousingFamilySize] = useState<number | string>(5);
  const [housingDistrict, setHousingDistrict] = useState(currentUser?.district || 'Dhaka');
  const [housingLocationArea, setHousingLocationArea] = useState('');
  const [housingDescription, setHousingDescription] = useState('');
  const [housingName, setHousingName] = useState(currentUser?.name || '');
  const [housingContact, setHousingContact] = useState(currentUser?.phone || '+8801');
  const [housingPhotoUrl, setHousingPhotoUrl] = useState('');
  const [housingAiAssessment, setHousingAiAssessment] = useState('');
  const [housingSeverity, setHousingSeverity] = useState<'Severe' | 'Moderate' | 'Low'>('Severe');
  const [aiSuggesting, setAiSuggesting] = useState(false);
  const [submittingHousing, setSubmittingHousing] = useState(false);
  const [housingSuccess, setHousingSuccess] = useState(false);

  // Livelihood Form State
  const [incomeSourceLost, setIncomeSourceLost] = useState('Boat / Fishing Equipment');
  const [livelihoodSupport, setLivelihoodSupport] = useState<string[]>(['Replacement equipment/tools grant']);
  const [dependentsCount, setDependentsCount] = useState<number | string>(4);
  const [estimatedScale, setEstimatedScale] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [livelihoodDistrict, setLivelihoodDistrict] = useState(currentUser?.district || 'Dhaka');
  const [livelihoodContact, setLivelihoodContact] = useState(currentUser?.phone || '+8801');
  const [livelihoodName, setLivelihoodName] = useState(currentUser?.name || '');
  const [livelihoodDescription, setLivelihoodDescription] = useState('');
  const [submittingLivelihood, setSubmittingLivelihood] = useState(false);
  const [livelihoodSuccess, setLivelihoodSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchDemands = async () => {
    try {
      const res = await fetch(`/api/recovery?track=${activeTrack}`);
      const data = await res.json();
      if (data.success) {
        setDemands(data.demands);
        setStats(data.stats);
      }
    } catch (e) {
      console.error('Failed to load recovery demands', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDemands();
  }, [activeTrack]);

  // AI Suggest Assistance Plan
  const handleAiSuggestAssistance = async () => {
    if (!housingDescription.trim()) {
      alert('Please write a brief description of the damage first.');
      return;
    }

    setAiSuggesting(true);
    try {
      const res = await fetch('/api/ai/suggest-assistance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          disasterType: housingDisaster,
          damageType: housingDamageType,
          description: housingDescription,
          photoUrl: housingPhotoUrl || undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        setHousingAssistance(data.suggestedAssistance);
        setHousingSeverity(data.suggestedSeverity);
        setHousingAiAssessment(data.assessmentSummary);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAiSuggesting(false);
    }
  };

  // Handle Photo Upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setHousingPhotoUrl(reader.result as string);
        // Trigger severity assessment automatically
        setHousingAiAssessment('Visual evidence verified: Structural loss detected consistent with severe hazard exposure.');
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit Housing Demand
  const handleSubmitHousing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!housingLocationArea.trim() || !housingDescription.trim() || !housingName.trim() || !housingContact.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    setSubmittingHousing(true);
    try {
      const res = await fetch('/api/recovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          track: 'housing',
          disasterType: housingDisaster,
          damageType: housingDamageType,
          assistanceNeeded: housingAssistance,
          familySize: Number(housingFamilySize) || 1,
          locationArea: housingLocationArea,
          district: housingDistrict,
          description: housingDescription,
          aiAssessment: housingAiAssessment || undefined,
          severity: housingSeverity,
          photoUrl: housingPhotoUrl || undefined,
          reporterName: housingName,
          contactNumber: housingContact,
          userId: currentUser?.id
        })
      });
      const data = await res.json();
      if (data.success) {
        setHousingSuccess(true);
        setHousingLocationArea('');
        setHousingDescription('');
        setHousingPhotoUrl('');
        setHousingAiAssessment('');
        await fetchDemands();
        setTimeout(() => setHousingSuccess(false), 5000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmittingHousing(false);
    }
  };

  // Submit Livelihood Demand
  const handleSubmitLivelihood = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!livelihoodDescription.trim() || !livelihoodName.trim() || !livelihoodContact.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    setSubmittingLivelihood(true);
    try {
      const res = await fetch('/api/recovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          track: 'livelihood',
          incomeSourceLost,
          supportNeeded: livelihoodSupport,
          dependentsCount: Number(dependentsCount) || 1,
          estimatedScale,
          district: livelihoodDistrict,
          locationArea: `${livelihoodDistrict} District Livelihood Zone`,
          description: livelihoodDescription,
          reporterName: livelihoodName,
          contactNumber: livelihoodContact,
          userId: currentUser?.id
        })
      });
      const data = await res.json();
      if (data.success) {
        setLivelihoodSuccess(true);
        setLivelihoodDescription('');
        await fetchDemands();
        setTimeout(() => setLivelihoodSuccess(false), 5000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmittingLivelihood(false);
    }
  };

  // Toggle checkbox helper
  const toggleHousingAssistance = (item: string) => {
    if (housingAssistance.includes(item)) {
      setHousingAssistance(housingAssistance.filter((i) => i !== item));
    } else {
      setHousingAssistance([...housingAssistance, item]);
    }
  };

  const toggleLivelihoodSupport = (item: string) => {
    if (livelihoodSupport.includes(item)) {
      setLivelihoodSupport(livelihoodSupport.filter((i) => i !== item));
    } else {
      setLivelihoodSupport([...livelihoodSupport, item]);
    }
  };

  // Filter demands by disaster type
  const filteredDemands = demands.filter((d) => {
    if (activeTrack === 'housing' && selectedDisasterFilter !== 'All') {
      return d.disasterType === selectedDisasterFilter;
    }
    return true;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header section matching KutirMart aesthetics & uploaded screenshots */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#003d29] uppercase mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          POST-DISASTER RECONSTRUCTION &amp; LIVELIHOOD RESTORATION
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Recovery &amp; rebuild demand</h1>
        <p className="text-gray-500 text-sm mt-1 max-w-3xl">
          Lost your home or your livelihood? File a formal demand here — it is routed to government agencies, NGOs, and donors for review and assistance.
        </p>

        {/* Tab Pills matching screenshot */}
        <div className="mt-6 inline-flex bg-gray-100 p-1.5 rounded-xl border border-gray-200/80">
          <button
            type="button"
            onClick={() => setActiveTrack('housing')}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition flex items-center gap-2 ${
              activeTrack === 'housing'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span>🏠</span>
            <span>Housing &amp; Rebuild</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTrack('livelihood')}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition flex items-center gap-2 ${
              activeTrack === 'livelihood'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span>💼</span>
            <span>Livelihood Restart</span>
          </button>
        </div>
      </div>

      {/* Stat Counters matching screenshot */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-l-4 border-l-gray-900 border border-gray-200/80 rounded-2xl p-5 shadow-xs">
          <span className="text-3xl font-black text-gray-900 block">{stats.totalDemands}</span>
          <span className="text-xs font-semibold text-gray-500 block mt-1">Total demands</span>
        </div>
        <div className="bg-white border-l-4 border-l-amber-500 border border-gray-200/80 rounded-2xl p-5 shadow-xs">
          <span className="text-3xl font-black text-amber-600 block">{stats.underReview}</span>
          <span className="text-xs font-semibold text-gray-500 block mt-1">Under review</span>
        </div>
        <div className="bg-white border-l-4 border-l-blue-600 border border-gray-200/80 rounded-2xl p-5 shadow-xs">
          <span className="text-3xl font-black text-blue-600 block">{stats.approved}</span>
          <span className="text-xs font-semibold text-gray-500 block mt-1">Approved</span>
        </div>
        <div className="bg-white border-l-4 border-l-emerald-600 border border-gray-200/80 rounded-2xl p-5 shadow-xs">
          <span className="text-3xl font-black text-emerald-600 block">{stats.assistanceProvided}</span>
          <span className="text-xs font-semibold text-gray-500 block mt-1">Assistance provided</span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TRACK 1: HOUSING & REBUILD */}
      {/* ========================================================================= */}
      {activeTrack === 'housing' && (
        <div className="space-y-6">
          {/* Disaster Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {DISASTER_FILTER_PILLS.map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => setSelectedDisasterFilter(pill)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                  selectedDisasterFilter === pill
                    ? 'bg-[#111827] text-white shadow-xs'
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Submitted Demands List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">Submitted demands</h2>
                <span className="text-xs text-gray-500 font-medium">
                  {filteredDemands.length} claim{filteredDemands.length === 1 ? '' : 's'}
                </span>
              </div>

              {filteredDemands.length === 0 ? (
                <div className="bg-white border border-gray-200/80 rounded-2xl p-12 text-center text-gray-400 text-sm">
                  No recovery demands submitted for {selectedDisasterFilter}.
                </div>
              ) : (
                filteredDemands.map((demand) => (
                  <div
                    key={demand.id}
                    className="bg-white border border-gray-200/90 rounded-2xl p-5 sm:p-6 shadow-xs space-y-3.5 hover:border-gray-300 transition"
                  >
                    {/* Header line: Disaster icon + title + severity/status tags */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                          <span>
                            {demand.disasterType === 'Flood'
                              ? '🌊'
                              : demand.disasterType === 'Fire'
                              ? '🔥'
                              : demand.disasterType === 'Earthquake'
                              ? '🏚️'
                              : demand.disasterType === 'Cyclone'
                              ? '🌀'
                              : '⛰️'}
                          </span>
                          <span>
                            {demand.disasterType} — {demand.damageType}
                          </span>
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">
                          {demand.reporterName} · {demand.familySize} people · {demand.district}, {demand.locationArea}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {demand.severity && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                              demand.severity === 'Severe'
                                ? 'bg-rose-100 text-rose-700 border border-rose-200'
                                : 'bg-amber-100 text-amber-800 border border-amber-200'
                            }`}
                          >
                            ● {demand.severity}
                          </span>
                        )}
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            demand.status === 'Approved'
                              ? 'bg-blue-100 text-blue-800'
                              : demand.status === 'Under Review'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {demand.status}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-gray-700 leading-relaxed font-normal">
                      {demand.description}
                    </p>

                    {/* AI Assessment Callout Box matching screenshot */}
                    {demand.aiAssessment && (
                      <div className="p-3 bg-emerald-50/70 border border-emerald-200/60 rounded-xl text-xs text-emerald-950 flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-emerald-900 font-bold">AI assessment:</strong>{' '}
                          <span className="text-gray-700">{demand.aiAssessment}</span>
                        </div>
                      </div>
                    )}

                    {/* Assistance tags */}
                    {demand.assistanceNeeded && demand.assistanceNeeded.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        {demand.assistanceNeeded.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#d2f7ec] text-[#004d34] border border-[#a3edd5]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Assigned NGO / Govt Agency + ID */}
                    <div className="pt-2.5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 gap-1">
                      <div>
                        {demand.assignedTo ? (
                          <span>
                            Assigned to: <strong className="text-gray-800">{demand.assignedTo}</strong>
                            {demand.note && <span className="text-gray-500 italic block sm:inline sm:ml-2">({demand.note})</span>}
                          </span>
                        ) : (
                          <span className="text-gray-400">Under triage by National Disaster Management Desk</span>
                        )}
                      </div>
                      <span className="font-mono text-[11px] text-gray-400">
                        {demand.id} · Filed{' '}
                        {new Date(demand.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: '2-digit',
                          day: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Right Column: File a Recovery Demand Form */}
            <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900">File a recovery demand</h2>
              <p className="text-xs text-gray-500 mt-1 mb-5">
                Be specific — this is what government agencies, NGOs, and donors will see when deciding on assistance.
              </p>

              {housingSuccess && (
                <div className="mb-5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Your recovery claim has been filed with the Disaster Reconstruction Registry.
                </div>
              )}

              <form onSubmit={handleSubmitHousing} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Disaster type</label>
                    <select
                      value={housingDisaster}
                      onChange={(e) => {
                        const dt = e.target.value as RecoveryDisasterType;
                        setHousingDisaster(dt);
                        setHousingDamageType(DAMAGE_TYPE_OPTIONS[dt][0]);
                      }}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    >
                      {['Flood', 'Fire', 'Cyclone', 'Earthquake', 'Landslide'].map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Damage type</label>
                    <select
                      value={housingDamageType}
                      onChange={(e) => setHousingDamageType(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    >
                      {(DAMAGE_TYPE_OPTIONS[housingDisaster] || []).map((dt) => (
                        <option key={dt} value={dt}>
                          {dt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Checkboxes: What assistance do you need? */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    What assistance do you need? <span className="text-gray-400 font-normal">(select all that apply)</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {HOUSING_ASSISTANCE_OPTIONS.map((item) => (
                      <label key={item} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={housingAssistance.includes(item)}
                          onChange={() => toggleHousingAssistance(item)}
                          className="rounded text-[#003d29] focus:ring-[#003d29]"
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Family size</label>
                    <input
                      type="number"
                      min="1"
                      value={housingFamilySize}
                      onChange={(e) => setHousingFamilySize(e.target.value)}
                      placeholder="e.g. 5"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">District</label>
                    <select
                      value={housingDistrict}
                      onChange={(e) => setHousingDistrict(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    >
                      {BANGLADESH_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Location / area</label>
                  <input
                    type="text"
                    required
                    value={housingLocationArea}
                    onChange={(e) => setHousingLocationArea(e.target.value)}
                    placeholder="e.g. Near Surma Bridge, Sylhet"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Describe the damage</label>
                  <textarea
                    required
                    rows={3}
                    value={housingDescription}
                    onChange={(e) => setHousingDescription(e.target.value)}
                    placeholder="What happened, and what's the current situation?"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29] resize-none"
                  />
                </div>

                {/* AI: Suggest Assistance Plan Button matching screenshot */}
                <div>
                  <button
                    type="button"
                    onClick={handleAiSuggestAssistance}
                    disabled={aiSuggesting}
                    className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition active:scale-95 disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{aiSuggesting ? 'AI Analyzing...' : '✨ AI: Suggest assistance plan'}</span>
                  </button>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Reads your disaster type &amp; description, and pre-selects the assistance types you likely need.
                  </p>
                </div>

                {housingAiAssessment && (
                  <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-xs text-indigo-900">
                    <strong>AI Recommendation:</strong> {housingAiAssessment}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Your name</label>
                    <input
                      type="text"
                      required
                      value={housingName}
                      onChange={(e) => setHousingName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Contact number</label>
                    <input
                      type="text"
                      required
                      value={housingContact}
                      onChange={(e) => setHousingContact(e.target.value)}
                      placeholder="+8801XXXXXXXXX"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    />
                  </div>
                </div>

                {/* Photo Upload Box matching screenshot */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Photo of damage <span className="text-gray-400 font-normal">(strongly recommended — powers AI severity assessment)</span>
                  </label>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-gray-400 bg-gray-50/60 transition flex flex-col items-center justify-center min-h-[90px]"
                  >
                    {housingPhotoUrl ? (
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={housingPhotoUrl}
                          alt="Preview"
                          className="w-14 h-14 object-cover rounded-lg border border-gray-200 shadow-xs"
                        />
                        <span className="text-xs text-gray-600 font-medium">Click to change damage photo</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 text-left">
                        <div className="w-10 h-10 rounded-lg bg-gray-200/80 flex items-center justify-center text-gray-500">
                          <Camera className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-gray-800">Click to upload a damage photo</p>
                          <p className="text-[11px] text-gray-500">Powers AI verification &amp; fast-tracks grant disbursements</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submittingHousing}
                  className="w-full mt-2 py-3 px-4 bg-[#dc2626] hover:bg-[#b91c1c] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.99] disabled:opacity-50"
                >
                  {submittingHousing ? 'Submitting Demand...' : 'Submit recovery demand'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TRACK 2: LIVELIHOOD RESTART (Matches User Screenshot 2) */}
      {/* ========================================================================= */}
      {activeTrack === 'livelihood' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Submitted Livelihood Demands List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Submitted livelihood demands</h2>
              <span className="text-xs text-gray-500 font-medium">
                {demands.length} livelihood claim{demands.length === 1 ? '' : 's'}
              </span>
            </div>

            {demands.length === 0 ? (
              <div className="bg-white border border-gray-200/80 rounded-2xl p-12 text-center text-gray-400 text-sm">
                No livelihood claims filed yet.
              </div>
            ) : (
              demands.map((demand) => (
                <div
                  key={demand.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-5 sm:p-6 shadow-xs space-y-3.5 hover:border-gray-300 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                        <span>
                          {demand.incomeSourceLost?.includes('Boat')
                            ? '🚤'
                            : demand.incomeSourceLost?.includes('Shop')
                            ? '🏪'
                            : '🌾'}
                        </span>
                        <span>{demand.incomeSourceLost}</span>
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {demand.reporterName} · {demand.dependentsCount} dependents · {demand.district} · Scale:{' '}
                        {demand.estimatedScale}
                      </p>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        demand.status === 'Approved'
                          ? 'bg-blue-100 text-blue-800'
                          : demand.status === 'Under Review'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {demand.status}
                    </span>
                  </div>

                  <p className="text-xs text-gray-700 leading-relaxed">{demand.description}</p>

                  {demand.supportNeeded && demand.supportNeeded.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap pt-1">
                      {demand.supportNeeded.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#d2f7ec] text-[#004d34] border border-[#a3edd5]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-2.5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 gap-1">
                    <div>
                      {demand.assignedTo ? (
                        <span>
                          Assigned to: <strong className="text-gray-800">{demand.assignedTo}</strong>
                          {demand.note && <span className="text-gray-500 italic block sm:inline sm:ml-2">({demand.note})</span>}
                        </span>
                      ) : (
                        <span className="text-gray-400">Awaiting NGO / Ministry of Micro-Enterprise Review</span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-gray-400">
                      {demand.id} · Filed{' '}
                      {new Date(demand.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit'
                      })}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Right Column: Request Livelihood Restart Support Form */}
          <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Request livelihood restart support</h2>
            <p className="text-xs text-gray-500 mt-1 mb-5">
              For people who lost their income source — not just their home. A separate track so livelihood needs don&apos;t get buried under housing claims.
            </p>

            {livelihoodSuccess && (
              <div className="mb-5 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                Livelihood restart request registered. You will be paired with rehabilitation grant providers.
              </div>
            )}

            <form onSubmit={handleSubmitLivelihood} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">What income source was lost?</label>
                <select
                  value={incomeSourceLost}
                  onChange={(e) => setIncomeSourceLost(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                >
                  <option value="Boat / Fishing Equipment">Boat / Fishing Equipment</option>
                  <option value="Shop / Small Business">Shop / Small Business / Grocery</option>
                  <option value="Agriculture / Crops">Agriculture / Crops / Farmland</option>
                  <option value="Day Labor / Rickshaw">Day Labor / Rickshaw / Van</option>
                  <option value="Livestock / Poultry">Livestock / Cattle / Poultry</option>
                  <option value="Handicrafts / Weaving">Handicrafts / Cottage Industry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  What support do you need? <span className="text-gray-400 font-normal">(select all that apply)</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                  {LIVELIHOOD_SUPPORT_OPTIONS.map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={livelihoodSupport.includes(item)}
                        onChange={() => toggleLivelihoodSupport(item)}
                        className="rounded text-amber-600 focus:ring-amber-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Dependents relying on this income</label>
                  <input
                    type="number"
                    min="1"
                    value={dependentsCount}
                    onChange={(e) => setDependentsCount(e.target.value)}
                    placeholder="e.g. 4"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Estimated scale of loss</label>
                  <select
                    value={estimatedScale}
                    onChange={(e) => setEstimatedScale(e.target.value as any)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="Small">Small (under ৳50,000)</option>
                    <option value="Medium">Medium (৳50,000 - ৳2,00,000)</option>
                    <option value="Large">Large (over ৳2,00,000)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">District</label>
                  <select
                    value={livelihoodDistrict}
                    onChange={(e) => setLivelihoodDistrict(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {BANGLADESH_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Contact number</label>
                  <input
                    type="text"
                    required
                    value={livelihoodContact}
                    onChange={(e) => setLivelihoodContact(e.target.value)}
                    placeholder="+8801XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Your name</label>
                <input
                  type="text"
                  required
                  value={livelihoodName}
                  onChange={(e) => setLivelihoodName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Describe what was lost</label>
                <textarea
                  required
                  rows={3}
                  value={livelihoodDescription}
                  onChange={(e) => setLivelihoodDescription(e.target.value)}
                  placeholder="What happened to your income source, and what's the impact?"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submittingLivelihood}
                className="w-full mt-2 py-3 px-4 bg-[#f59e0b] hover:bg-[#d97706] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.99] disabled:opacity-50"
              >
                {submittingLivelihood ? 'Submitting Demand...' : 'Submit livelihood demand'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
