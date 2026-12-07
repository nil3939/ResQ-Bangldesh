'use client';

import React, { useState, useEffect } from 'react';
import { PreparednessGuideline, GuidelineDisasterType } from '@/types';
import {
  Waves,
  Flame,
  Wind,
  Activity,
  Mountain,
  HeartPulse,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Phone,
  Printer,
  Share2,
  BookOpen,
  CheckSquare,
  Square,
  Sparkles,
  Info
} from 'lucide-react';

const DISASTER_TABS: { type: GuidelineDisasterType; label: string; icon: any; color: string }[] = [
  { type: 'Flood', label: 'Flood', icon: Waves, color: 'text-blue-600 bg-blue-50 border-blue-200' },
  { type: 'Cyclone', label: 'Cyclone', icon: Wind, color: 'text-teal-600 bg-teal-50 border-teal-200' },
  { type: 'Fire', label: 'Fire', icon: Flame, color: 'text-rose-600 bg-rose-50 border-rose-200' },
  { type: 'Earthquake', label: 'Earthquake', icon: Activity, color: 'text-amber-600 bg-amber-50 border-amber-200' },
  { type: 'Landslide', label: 'Landslide', icon: Mountain, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  { type: 'Medical Emergency', label: 'Medical Emergency', icon: HeartPulse, color: 'text-purple-600 bg-purple-50 border-purple-200' },
];

export default function PreparednessGuidelinesPage() {
  const [selectedType, setSelectedType] = useState<GuidelineDisasterType>('Flood');
  const [guidelines, setGuidelines] = useState<PreparednessGuideline[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch('/api/guidelines')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setGuidelines(data.guidelines);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const activeGuideline = guidelines.find((g) => g.disasterType === selectedType) || guidelines[0];

  const toggleCheckItem = (itemName: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [itemName]: !prev[itemName]
    }));
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header section matching KutirMart aesthetics */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#003d29] uppercase mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            NATIONAL DISASTER PREPAREDNESS &amp; FIRST AID PROTOCOLS
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Disaster Preparedness Guidelines
          </h1>
          <p className="text-gray-500 text-sm mt-1 max-w-2xl">
            Actionable survival protocols, life-saving first aid skills, and essential emergency kit checklists verified by national disaster management and emergency response authorities.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="self-start md:self-auto px-4 py-2.5 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 font-bold text-xs rounded-xl shadow-2xs flex items-center gap-2 transition active:scale-95"
        >
          <Printer className="w-4 h-4 text-gray-500" />
          Print / Save PDF Guide
        </button>
      </div>

      {/* Disaster Selector Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {DISASTER_TABS.map((tab) => {
          const isSelected = selectedType === tab.type;
          const Icon = tab.icon;
          return (
            <button
              key={tab.type}
              type="button"
              onClick={() => setSelectedType(tab.type)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors border ${
                isSelected
                  ? 'bg-[#527563] text-white border-[#527563] shadow-xs'
                  : 'bg-white border-[#E9E6DE] text-[#24352F] hover:bg-[#F4F1EA] hover:border-[#A7B9A5]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-kutir-mint' : 'text-gray-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {loading || !activeGuideline ? (
        <div className="py-24 text-center text-gray-400">Loading comprehensive guidelines...</div>
      ) : (
        <div className="space-y-10">
          {/* Hero Banner with authentic Bangladesh disaster online image */}
          <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-sm bg-gray-900 min-h-[300px] flex items-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeGuideline.imageUrl}
              alt={activeGuideline.titleEnglish}
              className="absolute inset-0 w-full h-full object-cover opacity-45 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

            <div className="relative z-10 p-6 sm:p-8 space-y-3 text-white max-w-3xl">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-red-600 text-white shadow-xs">
                  Severity: {activeGuideline.severityRating}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-xs text-kutir-mint border border-white/20">
                  ResQ Certified Protocol
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                {activeGuideline.titleEnglish}
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed max-w-2xl">{activeGuideline.tagline}</p>

              {/* Hotlines */}
              <div className="flex items-center gap-3 pt-2 flex-wrap text-xs">
                <span className="font-bold text-gray-400">Emergency Hotlines:</span>
                {activeGuideline.hotlines.map((hl) => (
                  <a
                    key={hl.number}
                    href={`tel:${hl.number}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold border border-white/20 transition"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{hl.label}: <strong>{hl.number}</strong></span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 3-PHASE TIMELINE PROTOCOL: BEFORE, DURING, AFTER */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">3-Stage Action Protocol</h3>
                <p className="text-xs text-gray-500">Essential measures before the onset, during impact, and safe aftermath</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Phase 1: Before */}
              <div className="bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                  <span className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 font-extrabold text-xs flex items-center justify-center">
                    1
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Before Disaster Onset</h4>
                    <span className="text-[11px] text-gray-500">Preparation &amp; Mitigation</span>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {activeGuideline.beforeSteps.map((step, idx) => (
                    <div key={idx} className="space-y-1">
                      <p className="text-xs font-bold text-gray-900 flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                        <span>{step.title}</span>
                      </p>
                      <p className="text-xs text-gray-600 pl-3 leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phase 2: During */}
              <div className="bg-white border border-red-200 rounded-2xl p-6 shadow-xs space-y-4 bg-gradient-to-b from-rose-50/20 to-white">
                <div className="flex items-center gap-2 border-b border-rose-100 pb-3">
                  <span className="w-7 h-7 rounded-lg bg-red-100 text-red-700 font-extrabold text-xs flex items-center justify-center">
                    2
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">During Disaster Impact</h4>
                    <span className="text-[11px] text-rose-600 font-semibold">Immediate Survival Actions</span>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {activeGuideline.duringSteps.map((step, idx) => (
                    <div key={idx} className="space-y-1">
                      <p className="text-xs font-bold text-gray-900 flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0 mt-1.5" />
                        <span>{step.title}</span>
                      </p>
                      <p className="text-xs text-gray-700 pl-3 leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phase 3: After */}
              <div className="bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                  <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 font-extrabold text-xs flex items-center justify-center">
                    3
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">After Disaster Subsides</h4>
                    <span className="text-[11px] text-gray-500">Recovery &amp; Disinfection</span>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {activeGuideline.afterSteps.map((step, idx) => (
                    <div key={idx} className="space-y-1">
                      <p className="text-xs font-bold text-gray-900 flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                        <span>{step.title}</span>
                      </p>
                      <p className="text-xs text-gray-600 pl-3 leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* TWO COLUMN SECTION: KNOWLEDGE & SKILLS + EMERGENCY KITS CHECKLIST */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Knowledge & Skills Needed */}
            <div className="lg:col-span-7 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">
                    Knowledge &amp; Life-Saving Skills
                  </h3>
                  <p className="text-xs text-gray-500">Step-by-step techniques every citizen and responder should master</p>
                </div>
              </div>

              <div className="space-y-5">
                {activeGuideline.knowledgeAndSkills.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-gray-50/70 border border-gray-200/80 space-y-2.5">
                    <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-600" />
                      <span>{item.skillName}</span>
                    </h4>
                    <p className="text-xs text-gray-600 italic">{item.description}</p>
                    <ol className="space-y-1.5 pt-1">
                      {item.instructions.map((inst, i) => (
                        <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                          <span className="font-mono text-purple-700 font-bold shrink-0">{i + 1}.</span>
                          <span>{inst}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Emergency Kit Checklist */}
            <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                    <CheckSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Emergency Kit Checklist</h3>
                    <p className="text-xs text-gray-500">Check off items you have packed</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  {Object.values(checkedItems).filter(Boolean).length} / {activeGuideline.emergencyKitList.length} Ready
                </span>
              </div>

              <div className="space-y-2.5">
                {activeGuideline.emergencyKitList.map((kit) => {
                  const isChecked = checkedItems[kit.itemName];
                  return (
                    <div
                      key={kit.itemName}
                      onClick={() => toggleCheckItem(kit.itemName)}
                      className={`p-3 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                        isChecked
                          ? 'bg-emerald-50/50 border-emerald-300'
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <button type="button" className="mt-0.5 shrink-0 text-gray-400">
                        {isChecked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                        ) : (
                          <Square className="w-4 h-4 text-gray-300" />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`text-xs font-bold ${
                              isChecked ? 'text-gray-900 line-through text-gray-500' : 'text-gray-900'
                            }`}
                          >
                            {kit.itemName}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                              kit.priority === 'Critical'
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {kit.priority}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 mt-0.5">{kit.purpose}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 flex items-start gap-2 mt-4">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Keep your emergency grab bag near the front exit where all family members can grab it instantly upon evacuation alerts.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
