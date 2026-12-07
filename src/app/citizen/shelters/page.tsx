'use client';

import React, { useState, useEffect } from 'react';
import { Shelter, ReliefDemandRequest } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  Building2,
  Sparkles,
  Search,
  CheckCircle2,
  AlertCircle,
  Package,
  ArrowRight,
  Send,
  HelpCircle,
  Clock,
  ShieldCheck
} from 'lucide-react';

export default function SheltersDirectoryPage() {
  const { selectedDistrict } = useApp();
  const [shelters, setShelters] = useState<Shelter[]>([]);
  const [demands, setDemands] = useState<ReliefDemandRequest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // AI Smart Shelter Allocation State
  const [aiAllocating, setAiAllocating] = useState(false);
  const [aiAllocationResult, setAiAllocationResult] = useState<{
    recommendations: {
      shelterId: string;
      shelterName: string;
      district: string;
      action: string;
      allocatedVictims: number;
      recommendedResources: string[];
      rationale: string;
    }[];
    summary: string;
  } | null>(null);

  // Request Help Form State (Matches User Screenshot 4)
  const [requestingFor, setRequestingFor] = useState<'family' | 'shelter'>('family');
  const [yourName, setYourName] = useState('');
  const [familySize, setFamilySize] = useState<number | string>(5);
  const [shelterName, setShelterName] = useState('');
  const [district, setDistrict] = useState('Dhaka');
  const [contactNumber, setContactNumber] = useState('+8801XXXXXXXXX');
  const [locationArea, setLocationArea] = useState('Near Surma Bridge');
  const [resourceNeeded, setResourceNeeded] = useState('Food Packets');
  const [quantity, setQuantity] = useState<number | string>(5);
  const [submittingHelp, setSubmittingHelp] = useState(false);
  const [helpSubmittedSuccess, setHelpSubmittedSuccess] = useState(false);

  const fetchData = async () => {
    try {
      const [shlRes, demRes] = await Promise.all([
        fetch('/api/shelters').then((r) => r.json()),
        fetch('/api/demands').then((r) => r.json()),
      ]);
      if (shlRes.shelters) setShelters(shlRes.shelters);
      if (demRes.demands) setDemands(demRes.demands);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter shelters by search query
  const filteredShelters = shelters.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.district.toLowerCase().includes(q) ||
      (s.status && s.status.toLowerCase().includes(q)) ||
      (s.condition && s.condition.toLowerCase().includes(q))
    );
  });

  // Trigger AI Smart Shelter Allocation
  const handleRecommendAllocation = async () => {
    setAiAllocating(true);
    setAiAllocationResult(null);
    try {
      const res = await fetch('/api/ai/shelter-allocation', {
        method: 'POST',
      });
      const data = await res.json();
      if (data.result) {
        setAiAllocationResult(data.result);
      }
    } catch (err) {
      alert('AI allocation recommendation error');
    } finally {
      setAiAllocating(false);
    }
  };

  // Submit Request Help (Food, Medicine, Tents & Goods)
  const handleSubmitHelp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!yourName.trim()) {
      alert('Please enter your name');
      return;
    }
    setSubmittingHelp(true);
    try {
      const payload = {
        requestingFor,
        requesterName: yourName,
        familySize: requestingFor === 'family' ? Number(familySize) : undefined,
        shelterName: requestingFor === 'shelter' ? shelterName : undefined,
        district,
        contactNumber,
        locationArea,
        resourceNeeded,
        quantity: Number(quantity) || 1,
      };

      const res = await fetch('/api/demands', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.demand) {
        setDemands((prev) => [data.demand, ...prev]);
        setHelpSubmittedSuccess(true);
        setTimeout(() => setHelpSubmittedSuccess(false), 5000);
      }
    } catch (err) {
      alert('Failed to submit relief request');
    } finally {
      setSubmittingHelp(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* 1. Shelter & resource management Header & Table (Matches User Screenshot 3) */}
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
            Shelter & resource management
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Live capacity and inventory across all active shelters.
          </p>
        </div>

        {/* Search by district input */}
        <div className="relative max-w-sm">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by district..."
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green shadow-xs"
          />
        </div>

        {/* Shelters Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-4 px-6">Shelter</th>
                  <th className="py-4 px-6">District</th>
                  <th className="py-4 px-6">Capacity</th>
                  <th className="py-4 px-6">Occupied</th>
                  <th className="py-4 px-6">Condition</th>
                  <th className="py-4 px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-gray-700">
                {filteredShelters.map((shelter) => {
                  const condition = shelter.condition || (shelter.status === 'Active' ? 'Good' : 'Fair');
                  return (
                    <tr key={shelter.id} className="hover:bg-gray-50/70 transition">
                      <td className="py-4 px-6 font-bold text-gray-900">{shelter.name}</td>
                      <td className="py-4 px-6 font-medium text-gray-600">{shelter.district}</td>
                      <td className="py-4 px-6 font-semibold">{shelter.capacity}</td>
                      <td className="py-4 px-6 font-semibold">{shelter.currentOccupancy}</td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                            condition === 'Good'
                              ? 'bg-emerald-100 text-emerald-800'
                              : condition === 'Fair'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {condition}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                            shelter.status === 'Open' || shelter.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : shelter.status === 'Nearly Full' || shelter.status === 'Near Capacity'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {shelter.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 2. AI smart shelter allocation Card (Matches User Screenshot 3) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-gray-900">
              AI smart shelter allocation
            </h3>
            <p className="text-xs text-gray-500">
              Weighs each shelter&apos;s population load, distance from active incidents, and physical condition to recommend where to send people and resources next.
            </p>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-bold text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full w-fit">
            <span>✨ Powered by Claude</span>
          </div>
        </div>

        <div>
          <button
            onClick={handleRecommendAllocation}
            disabled={aiAllocating}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{aiAllocating ? 'Calculating Multi-Criteria Weights...' : 'Recommend allocation'}</span>
          </button>
        </div>

        {aiAllocationResult && (
          <div className="mt-4 p-5 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-4 animate-in fade-in">
            <p className="text-xs font-semibold text-indigo-950 leading-relaxed">
              {aiAllocationResult.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {aiAllocationResult.recommendations.map((rec) => (
                <div key={rec.shelterId} className="bg-white p-4 rounded-2xl border border-indigo-100 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <strong className="text-gray-900 font-bold block truncate">{rec.shelterName}</strong>
                    <span className="text-[10px] font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">
                      {rec.district}
                    </span>
                  </div>
                  <div className="text-[11px] text-kutir-green font-bold flex items-center gap-1">
                    <span>Target: {rec.action}</span>
                    {rec.allocatedVictims > 0 && <span>({rec.allocatedVictims} evacuees)</span>}
                  </div>
                  <p className="text-[11px] text-gray-600 leading-snug">{rec.rationale}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {rec.recommendedResources.map((item, idx) => (
                      <span key={idx} className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
                        + {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. Emergency resource inventory Cards (Matches User Screenshot 3 & 4) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-gray-800">
          Emergency resource inventory
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Dry Food Packs */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-soft border-l-4 border-l-emerald-500">
            <div className="text-2xl sm:text-3xl font-black text-emerald-600">
              12,400 units
            </div>
            <span className="text-xs font-semibold text-gray-600 mt-1 block">
              Dry Food Packs
            </span>
          </div>

          {/* Drinking Water */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-soft border-l-4 border-l-blue-500">
            <div className="text-2xl sm:text-3xl font-black text-blue-600">
              8,900 L
            </div>
            <span className="text-xs font-semibold text-gray-600 mt-1 block">
              Drinking Water
            </span>
          </div>

          {/* Medical Kits */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-soft border-l-4 border-l-rose-500">
            <div className="text-2xl sm:text-3xl font-black text-rose-600">
              640 units
            </div>
            <span className="text-xs font-semibold text-gray-600 mt-1 block">
              Medical Kits
            </span>
          </div>

          {/* Rescue Boats / Units */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-soft border-l-4 border-l-amber-500">
            <div className="text-2xl sm:text-3xl font-black text-amber-600">
              38 units
            </div>
            <span className="text-xs font-semibold text-gray-600 mt-1 block">
              Rescue Boats / Units
            </span>
          </div>
        </div>
      </div>

      {/* 4. Request help — food, medicine, tents & goods & Pending requests (Matches User Screenshot 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form: Request help */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-soft space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-gray-900">
              Request help — food, medicine, tents & goods
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              For disaster victims and shelter managers — requests feed directly into the admin Relief Distribution engine as live demand.
            </p>
          </div>

          {helpSubmittedSuccess && (
            <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-amber-600" />
              <span>Relief requisition lodged! Dispatched into live demand queue.</span>
            </div>
          )}

          <form onSubmit={handleSubmitHelp} className="space-y-4">
            {/* Radio selection: Requesting for */}
            <div>
              <span className="block text-xs font-bold text-gray-700 mb-2">Requesting for</span>
              <div className="flex items-center gap-6 text-xs font-semibold text-gray-800">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="requestingFor"
                    value="family"
                    checked={requestingFor === 'family'}
                    onChange={() => setRequestingFor('family')}
                    className="w-4 h-4 text-amber-500 accent-amber-500"
                  />
                  <span>My family / myself</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="requestingFor"
                    value="shelter"
                    checked={requestingFor === 'shelter'}
                    onChange={() => setRequestingFor('shelter')}
                    className="w-4 h-4 text-amber-500 accent-amber-500"
                  />
                  <span>A shelter</span>
                </label>
              </div>
            </div>

            {/* Name and Family size / Shelter name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Your name</label>
                <input
                  type="text"
                  value={yourName}
                  onChange={(e) => setYourName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>

              {requestingFor === 'family' ? (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Family size</label>
                  <input
                    type="number"
                    min="1"
                    value={familySize}
                    onChange={(e) => setFamilySize(e.target.value)}
                    placeholder="e.g. 5"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Shelter name</label>
                  <input
                    type="text"
                    value={shelterName}
                    onChange={(e) => setShelterName(e.target.value)}
                    placeholder="e.g. Sylhet Govt. College Shelter"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              )}
            </div>

            {/* District & Contact number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">District</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {['Dhaka', 'Sylhet', 'Feni', 'Noakhali', 'Sunamganj', 'Chittagong', "Cox's Bazar", 'Rangamati', 'Gaibandha'].map(
                    (d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Contact number</label>
                <input
                  type="text"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="+8801XXXXXXXXX"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>
            </div>

            {/* Location / area */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Location / area</label>
              <input
                type="text"
                value={locationArea}
                onChange={(e) => setLocationArea(e.target.value)}
                placeholder="e.g. Near Surma Bridge"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
            </div>

            {/* Resource needed & Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Resource needed</label>
                <select
                  value={resourceNeeded}
                  onChange={(e) => setResourceNeeded(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Food Packets">Food Packets</option>
                  <option value="Water Bottles / Liters">Drinking Water</option>
                  <option value="Blankets">Blankets</option>
                  <option value="Tents / Shelter Materials">Tents / Shelter Materials</option>
                  <option value="Emergency Medicine">Emergency Medicine</option>
                  <option value="Sanitary Packs">Sanitary Packs</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Quantity</label>
                <input
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 5"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>
            </div>

            {/* Submit request button */}
            <button
              type="submit"
              disabled={submittingHelp}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2 mt-2"
            >
              <span>{submittingHelp ? 'Submitting Requisition...' : 'Submit request'}</span>
            </button>
          </form>
        </div>

        {/* Right List: Pending requests (Matches User Screenshot 4) */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-soft space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="text-base font-extrabold text-gray-900">
              Pending requests
            </h3>
            <span className="text-xs font-bold text-amber-600">{demands.length} in queue</span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1 divide-y divide-gray-50">
            {demands.map((dem) => {
              const displayName = dem.shelterName
                ? `${dem.shelterName} — ${dem.quantity} ${dem.resourceNeeded}`
                : `${dem.requesterName} (${dem.familySize || 4} people) — ${dem.quantity} ${dem.resourceNeeded}`;

              return (
                <div key={dem.id} className="pt-3 first:pt-0 flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-gray-800 leading-snug">
                    {displayName}
                  </span>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 flex-shrink-0">
                    {dem.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
