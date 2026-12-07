'use client';

import React, { useState, useEffect } from 'react';
import { BloodDonationRequest, BloodDonorRegistration, InstitutionalBloodStock, BloodGroupType } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  Droplet,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  MapPin,
  Phone,
  User,
  Heart,
  Users,
  ShieldCheck,
  Building2,
  Share2,
  Moon,
  Sparkles,
  Award,
  Activity,
  Flame,
  Info,
  Calendar
} from 'lucide-react';
import { BloodCompatibilityMatrix } from '@/components/blood/BloodCompatibilityMatrix';
import { BroadcastShareModal } from '@/components/blood/BroadcastShareModal';
import { InstitutionalStockRadar } from '@/components/blood/InstitutionalStockRadar';
import { isBloodCompatible, calculateDonorEligibility, getCompatibleBloodGroups } from '@/lib/blood-engine';

const BLOOD_GROUPS = ['All', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
const SELECTABLE_BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;

const BANGLADESH_DISTRICTS = [
  'All Districts',
  'Dhaka',
  'Feni',
  'Sylhet',
  'Sunamganj',
  'Noakhali',
  'Chattogram',
  "Cox's Bazar",
  'Cumilla',
  'Khulna',
  'Barishal',
  'Rajshahi',
  'Rangpur'
];

export default function BloodDonationBoardPage() {
  const { currentUser } = useApp();
  const [activeTab, setActiveTab] = useState<'requests' | 'donors' | 'stocks' | 'matrix'>('requests');
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All Districts');
  const [requests, setRequests] = useState<BloodDonationRequest[]>([]);
  const [donors, setDonors] = useState<BloodDonorRegistration[]>([]);
  const [stocks, setStocks] = useState<InstitutionalBloodStock[]>([]);
  const [loading, setLoading] = useState(true);

  // Broadcast modal state
  const [broadcastRequest, setBroadcastRequest] = useState<BloodDonationRequest | null>(null);

  // Request form state
  const [reqBloodGroup, setReqBloodGroup] = useState<string>('');
  const [reqUnits, setReqUnits] = useState<number | string>(1);
  const [reqUrgency, setReqUrgency] = useState<'Critical' | 'Urgent' | 'Routine'>('Critical');
  const [reqPatientName, setReqPatientName] = useState('');
  const [reqDistrict, setReqDistrict] = useState(currentUser?.district || 'Dhaka');
  const [reqHospital, setReqHospital] = useState('');
  const [reqContact, setReqContact] = useState(currentUser?.phone || '+8801');
  const [submittingReq, setSubmittingReq] = useState(false);
  const [reqSuccess, setReqSuccess] = useState(false);

  // Donor registration form state
  const [donorName, setDonorName] = useState(currentUser?.name || '');
  const [donorBloodGroup, setDonorBloodGroup] = useState<string>('');
  const [donorDistrict, setDonorDistrict] = useState(currentUser?.district || 'Dhaka');
  const [donorContact, setDonorContact] = useState(currentUser?.phone || '+8801');
  const [donorLastDonation, setDonorLastDonation] = useState('');
  const [donorNightCall, setDonorNightCall] = useState(true);
  const [donorDonationCount, setDonorDonationCount] = useState<number>(1);
  const [submittingDonor, setSubmittingDonor] = useState(false);
  const [donorSuccess, setDonorSuccess] = useState(false);

  // Responding state
  const [respondingId, setRespondingId] = useState<string | null>(null);
  const [respondedModal, setRespondedModal] = useState<BloodDonationRequest | null>(null);

  const fetchBloodData = async () => {
    try {
      const res = await fetch('/api/blood');
      const data = await res.json();
      if (data.success) {
        setRequests(data.requests || []);
        setDonors(data.donors || []);
        setStocks(data.stocks || []);
      }
    } catch (e) {
      console.error('Failed to load blood bank data', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBloodData();
    const interval = setInterval(fetchBloodData, 12000);
    return () => clearInterval(interval);
  }, []);

  // Post blood request
  const handlePostRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqBloodGroup || !reqPatientName.trim() || !reqHospital.trim() || !reqContact.trim()) {
      alert('Please fill out all blood request fields.');
      return;
    }

    setSubmittingReq(true);
    try {
      const res = await fetch('/api/blood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_request',
          bloodGroup: reqBloodGroup,
          unitsNeeded: Number(reqUnits) || 1,
          urgency: reqUrgency,
          patientName: reqPatientName,
          district: reqDistrict,
          hospitalLocation: reqHospital,
          contactNumber: reqContact,
          requesterId: currentUser?.id,
          requesterRole: currentUser?.role
        })
      });
      const data = await res.json();
      if (data.success) {
        setReqSuccess(true);
        setReqPatientName('');
        setReqHospital('');
        setReqBloodGroup('');
        await fetchBloodData();
        setTimeout(() => setReqSuccess(false), 5000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingReq(false);
    }
  };

  // Register donor
  const handleRegisterDonor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorBloodGroup || !donorContact.trim()) {
      alert('Please fill out your name, blood group, and contact number.');
      return;
    }

    setSubmittingDonor(true);
    try {
      const res = await fetch('/api/blood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'register_donor',
          name: donorName,
          bloodGroup: donorBloodGroup,
          district: donorDistrict,
          contactNumber: donorContact,
          availability: 'Available',
          lastDonationDate: donorLastDonation || undefined,
          isAvailableNightCall: donorNightCall,
          totalDonationsCount: Number(donorDonationCount) || 1,
          userId: currentUser?.id
        })
      });
      const data = await res.json();
      if (data.success) {
        setDonorSuccess(true);
        setDonorBloodGroup('');
        setDonorLastDonation('');
        await fetchBloodData();
        setTimeout(() => setDonorSuccess(false), 5000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingDonor(false);
    }
  };

  // I can donate response
  const handleRespondDonate = async (reqItem: BloodDonationRequest) => {
    setRespondingId(reqItem.id);
    try {
      const res = await fetch('/api/blood', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestId: reqItem.id })
      });
      const data = await res.json();
      if (data.success) {
        setRespondedModal(data.request);
        await fetchBloodData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRespondingId(null);
    }
  };

  // Critical ICU ticker requests
  const criticalRequests = requests.filter(r => r.urgency === 'Critical' && r.status === 'active');

  // Filter requests
  const filteredRequests = requests.filter((r) => {
    const matchesGroup = selectedGroup === 'All' || r.bloodGroup === selectedGroup;
    const matchesDistrict = selectedDistrict === 'All Districts' || r.district.toLowerCase() === selectedDistrict.toLowerCase();
    return matchesGroup && matchesDistrict;
  });

  // Filter donors (exact matches + compatible calculation)
  const filteredDonors = donors.filter((d) => {
    const matchesDistrict = selectedDistrict === 'All Districts' || d.district.toLowerCase() === selectedDistrict.toLowerCase();
    if (!matchesDistrict) return false;

    if (selectedGroup === 'All') return true;
    // Show exact matches or compatible donors for this selected blood group
    return isBloodCompatible(d.bloodGroup as BloodGroupType, selectedGroup as BloodGroupType);
  });

  // Split into exact matches and compatible matches
  const exactDonors = filteredDonors.filter(d => selectedGroup === 'All' || d.bloodGroup === selectedGroup);
  const compatibleAlternativeDonors = filteredDonors.filter(d => selectedGroup !== 'All' && d.bloodGroup !== selectedGroup);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* 1. URGENT ICU MARQUEE TICKER */}
      {criticalRequests.length > 0 && (
        <div className="bg-gradient-to-r from-rose-700 via-red-600 to-rose-700 text-white px-4 py-2.5 rounded-2xl shadow-md flex items-center gap-3 overflow-hidden border border-rose-800 animate-pulse">
          <div className="flex items-center gap-1.5 shrink-0 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-black uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 text-yellow-300 animate-bounce" />
            CRITICAL ICU ALERT
          </div>
          <div className="flex-1 overflow-x-auto whitespace-nowrap text-xs font-medium text-white/95 space-x-6 py-0.5 no-scrollbar">
            {criticalRequests.map((req) => (
              <span key={req.id} className="inline-flex items-center gap-1.5">
                <span className="font-black bg-black/30 px-2 py-0.5 rounded text-amber-200">{req.bloodGroup}</span>
                <span>{req.unitsNeeded} units needed for {req.patientName} at {req.hospitalLocation}, {req.district}</span>
                <a
                  href={`tel:${req.contactNumber}`}
                  className="underline font-bold text-white hover:text-amber-200 ml-1"
                >
                  Call {req.contactNumber}
                </a>
                <span className="text-white/40 ml-4">●</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Header & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-rose-600 uppercase mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            INSTANT EMERGENCY MATCH &amp; DISPATCH RADAR
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Blood Donation &amp; Stock Board</h1>
          <p className="text-gray-500 text-sm mt-1">
            AI-assisted universal cross-matching, verified institutional blood bank stock, and 90-day recovery tracking.
          </p>
        </div>

        {/* Action Tabs */}
        <div className="flex items-center gap-1.5 bg-gray-100 p-1.5 rounded-2xl border border-gray-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('requests')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'requests' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Droplet className="w-3.5 h-3.5 text-rose-600 fill-current" />
            Requests ({requests.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('donors')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'donors' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-[#003d29]" />
            Donors ({donors.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('stocks')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'stocks' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-blue-600" />
            Blood Banks ({stocks.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('matrix')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'matrix' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            Compatibility Matrix
          </button>
        </div>
      </div>

      {/* Filter Toolbar: Blood Groups + Districts */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-4">
        {/* Blood Group Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          <span className="text-xs font-bold text-gray-400 uppercase mr-1">Group:</span>
          {BLOOD_GROUPS.map((group) => {
            const isSelected = selectedGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setSelectedGroup(group)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-black transition shrink-0 ${
                  isSelected
                    ? 'bg-[#111827] text-white shadow-xs'
                    : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        {/* District Filter Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <MapPin className="w-3.5 h-3.5 text-gray-400" />
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#003d29]"
          >
            {BANGLADESH_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* VIEW 1: REQUESTS TAB */}
      {activeTab === 'requests' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Requests List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Active Blood Requests</h2>
                <p className="text-xs text-gray-500">
                  Showing requests for {selectedGroup} in {selectedDistrict}
                </p>
              </div>
              <span className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-full">
                {filteredRequests.length} pending
              </span>
            </div>

            {filteredRequests.length === 0 ? (
              <div className="bg-white border border-gray-200/80 rounded-2xl p-8 text-center text-gray-400 text-sm">
                No active blood requests matching the selected filters.
              </div>
            ) : (
              filteredRequests.map((reqItem) => {
                const compatibleGroups = getCompatibleBloodGroups(reqItem.bloodGroup as BloodGroupType);
                return (
                  <div
                    key={reqItem.id}
                    className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-xs transition hover:border-gray-300 relative overflow-hidden"
                  >
                    {reqItem.urgency === 'Critical' && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-rose-600"></div>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-extrabold text-gray-900">
                            {reqItem.bloodGroup} needed — {reqItem.unitsNeeded} unit{reqItem.unitsNeeded > 1 ? 's' : ''}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                              reqItem.urgency === 'Critical'
                                ? 'bg-rose-100 text-rose-700 border border-rose-200'
                                : reqItem.urgency === 'Urgent'
                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                : 'bg-blue-100 text-blue-700 border border-blue-200'
                            }`}
                          >
                            {reqItem.urgency}
                          </span>
                        </div>

                        <p className="text-xs text-gray-700 font-medium mt-1">
                          Patient: <span className="font-bold text-gray-900">{reqItem.patientName}</span> · {reqItem.hospitalLocation}, <span className="text-emerald-700 font-semibold">{reqItem.district}</span>
                        </p>

                        {/* Compatible Blood Matrix Helper */}
                        <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Accepts:</span>
                          {compatibleGroups.map((grp) => (
                            <span
                              key={grp}
                              className={`text-[10px] px-2 py-0.5 rounded-md font-bold ${
                                grp === reqItem.bloodGroup
                                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}
                            >
                              {grp} {grp !== reqItem.bloodGroup && '(Universal/Alt)'}
                            </span>
                          ))}
                        </div>

                        <p className="text-[11px] text-gray-400 mt-2">
                          {reqItem.id} · Posted{' '}
                          {new Date(reqItem.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit'
                          })}
                          {reqItem.respondedDonorsCount > 0 && (
                            <span className="ml-2 font-bold text-emerald-700">
                              · {reqItem.respondedDonorsCount} donor{reqItem.respondedDonorsCount > 1 ? 's' : ''} responded
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Actions Row */}
                    <div className="mt-4 pt-3.5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={respondingId === reqItem.id}
                          onClick={() => handleRespondDonate(reqItem)}
                          className="px-4 py-2 bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition active:scale-95 disabled:opacity-50"
                        >
                          <Droplet className="w-3.5 h-3.5 fill-current" />
                          {respondingId === reqItem.id ? 'Connecting...' : 'I can donate'}
                        </button>

                        <button
                          type="button"
                          onClick={() => setBroadcastRequest(reqItem)}
                          className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-1.5 transition active:scale-95"
                          title="Generate WhatsApp, SMS & Social SOS Broadcast"
                        >
                          <Share2 className="w-3.5 h-3.5 text-emerald-600" />
                          1-Tap SOS Broadcast
                        </button>
                      </div>

                      <a
                        href={`tel:${reqItem.contactNumber}`}
                        className="text-xs font-bold text-gray-700 hover:text-gray-900 flex items-center gap-1.5 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg"
                      >
                        <Phone className="w-3.5 h-3.5 text-gray-500" />
                        {reqItem.contactNumber}
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Post Blood Request Form */}
          <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <Droplet className="w-5 h-5 text-rose-600 fill-current" />
              <h2 className="text-lg font-bold text-gray-900">Post a Blood Request</h2>
            </div>
            <p className="text-xs text-gray-500 mb-5">
              Instantly notifies matching volunteer donors in your hospital district.
            </p>

            {reqSuccess && (
              <div className="mb-5 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0" />
                Emergency blood request published across all volunteer and hospital networks.
              </div>
            )}

            <form onSubmit={handlePostRequest} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Blood Group</label>
                  <select
                    value={reqBloodGroup}
                    required
                    onChange={(e) => setReqBloodGroup(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500 font-bold"
                  >
                    <option value="">Select</option>
                    {SELECTABLE_BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Units Needed</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    required
                    value={reqUnits}
                    onChange={(e) => setReqUnits(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Urgency</label>
                  <select
                    value={reqUrgency}
                    onChange={(e) => setReqUrgency(e.target.value as any)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500 font-semibold"
                  >
                    <option value="Critical">Critical (ICU/OT)</option>
                    <option value="Urgent">Urgent (24h)</option>
                    <option value="Routine">Routine</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Patient Name</label>
                  <input
                    type="text"
                    required
                    value={reqPatientName}
                    onChange={(e) => setReqPatientName(e.target.value)}
                    placeholder="Patient's full name"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">District</label>
                  <select
                    value={reqDistrict}
                    onChange={(e) => setReqDistrict(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    {BANGLADESH_DISTRICTS.filter(d => d !== 'All Districts').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Hospital / Clinic</label>
                  <input
                    type="text"
                    required
                    value={reqHospital}
                    onChange={(e) => setReqHospital(e.target.value)}
                    placeholder="e.g. Feni Sadar Hospital ICU"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Contact Number</label>
                  <input
                    type="text"
                    required
                    value={reqContact}
                    onChange={(e) => setReqContact(e.target.value)}
                    placeholder="+8801XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submittingReq}
                className="w-full mt-2 py-3 px-4 bg-[#dc2626] hover:bg-[#b91c1c] text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.99] disabled:opacity-50"
              >
                <Droplet className="w-4 h-4 fill-current" />
                {submittingReq ? 'Publishing Request...' : 'Post Emergency Request'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* VIEW 2: DONORS TAB (Dual Matching: Exact + Compatible) */}
      {activeTab === 'donors' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Registered Donors List */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Registered Donors</h2>
                <p className="text-xs text-gray-500">
                  {selectedGroup !== 'All' ? `Showing exact & universal compatible donors for ${selectedGroup}` : 'All registered volunteer donors'}
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                {filteredDonors.length} found
              </span>
            </div>

            {/* Exact Matches */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                {selectedGroup === 'All' ? 'Registered Donors' : `Exact Match Donors (${selectedGroup})`}
              </div>

              {exactDonors.length === 0 ? (
                <div className="bg-white border border-gray-200/80 rounded-2xl p-6 text-center text-gray-400 text-xs">
                  No exact match donors registered for {selectedGroup} in {selectedDistrict}.
                </div>
              ) : (
                exactDonors.map((donor) => {
                  const eligibility = calculateDonorEligibility(donor.lastDonationDate);
                  return (
                    <div
                      key={donor.id}
                      className="bg-white border border-gray-200/90 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs hover:border-gray-300 transition"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-2xl bg-[#111827] text-white font-black text-sm flex flex-col items-center justify-center shrink-0 shadow-xs">
                          {donor.bloodGroup}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-gray-900">{donor.name}</h4>
                            {donor.badgeTier && (
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 ${
                                  donor.badgeTier === 'Gold'
                                    ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                    : donor.badgeTier === 'Silver'
                                    ? 'bg-slate-100 text-slate-700 border border-slate-200'
                                    : 'bg-orange-100 text-orange-800 border border-orange-200'
                                }`}
                              >
                                <Award className="w-3 h-3 text-amber-600" />
                                {donor.badgeTier} Life Saver
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className="text-xs text-gray-500">{donor.district}</span>
                            <span className="text-gray-300">·</span>
                            {/* Biological Cooldown Badge */}
                            {eligibility.readyToDonate ? (
                              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                Eligible Now
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                                <Clock className="w-3 h-3 text-amber-600" />
                                Cooldown: {eligibility.daysRemaining} days left
                              </span>
                            )}

                            {/* Night Call Availability */}
                            {donor.isAvailableNightCall && (
                              <span className="text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                                <Moon className="w-3 h-3 text-purple-600" />
                                Night Calls OK
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <a
                        href={`tel:${donor.contactNumber}`}
                        className="px-4 py-2 bg-gray-100 hover:bg-emerald-50 hover:text-emerald-800 text-gray-700 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shrink-0 border border-gray-200"
                      >
                        <Phone className="w-3.5 h-3.5 text-gray-500" />
                        Call Donor
                      </a>
                    </div>
                  );
                })
              )}
            </div>

            {/* Compatible Universal / Alternative Donors (when specific group selected) */}
            {selectedGroup !== 'All' && compatibleAlternativeDonors.length > 0 && (
              <div className="space-y-3 pt-3 border-t border-gray-200">
                <div className="text-xs font-bold text-purple-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                  Compatible Universal / Alternative Donors (Can safely donate to {selectedGroup})
                </div>

                {compatibleAlternativeDonors.map((donor) => {
                  const eligibility = calculateDonorEligibility(donor.lastDonationDate);
                  return (
                    <div
                      key={donor.id}
                      className="bg-purple-50/40 border border-purple-200/70 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs hover:border-purple-300 transition"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-2xl bg-purple-900 text-white font-black text-sm flex flex-col items-center justify-center shrink-0 shadow-xs">
                          {donor.bloodGroup}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-gray-900">{donor.name}</h4>
                            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-purple-100 text-purple-800 border border-purple-200">
                              Safe Universal Match
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className="text-xs text-gray-500">{donor.district}</span>
                            <span className="text-gray-300">·</span>
                            {eligibility.readyToDonate ? (
                              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                                Eligible Now
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                                Cooldown: {eligibility.daysRemaining} days left
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <a
                        href={`tel:${donor.contactNumber}`}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shrink-0"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Call Compatible Donor
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Register as a Donor Form */}
          <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <Heart className="w-5 h-5 text-emerald-600 fill-current" />
              <h2 className="text-lg font-bold text-gray-900">Register as a Blood Donor</h2>
            </div>
            <p className="text-xs text-gray-500 mb-5">
              Includes biological 90-day recovery cooldown tracker &amp; emergency night call option.
            </p>

            {donorSuccess && (
              <div className="mb-5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Thank you! You are now registered in the Bangladesh Emergency Blood Network.
              </div>
            )}

            <form onSubmit={handleRegisterDonor} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Blood Group</label>
                  <select
                    required
                    value={donorBloodGroup}
                    onChange={(e) => setDonorBloodGroup(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29] font-bold"
                  >
                    <option value="">Select</option>
                    {SELECTABLE_BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">District</label>
                  <select
                    value={donorDistrict}
                    onChange={(e) => setDonorDistrict(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                  >
                    {BANGLADESH_DISTRICTS.filter(d => d !== 'All Districts').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  required
                  value={donorContact}
                  onChange={(e) => setDonorContact(e.target.value)}
                  placeholder="+8801XXXXXXXXX"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Last Donation Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={donorLastDonation}
                    onChange={(e) => setDonorLastDonation(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                  />
                  <span className="text-[10px] text-gray-400">Enforces 90-day recovery</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Total Lifetime Donations
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={donorDonationCount}
                    onChange={(e) => setDonorDonationCount(Number(e.target.value))}
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                  />
                  <span className="text-[10px] text-gray-400">Earns Life Saver Badges</span>
                </div>
              </div>

              {/* Night call toggle */}
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-purple-600" />
                  <div>
                    <div className="text-xs font-bold text-gray-800">Available for Night ICU Emergencies?</div>
                    <div className="text-[10px] text-gray-500">Allow hospitals to call between 10 PM and 6 AM</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={donorNightCall}
                  onChange={(e) => setDonorNightCall(e.target.checked)}
                  className="w-4 h-4 text-[#003d29] rounded focus:ring-[#003d29]"
                />
              </div>

              <button
                type="submit"
                disabled={submittingDonor}
                className="w-full mt-2 py-3 px-4 bg-[#10b981] hover:bg-[#059669] text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.99] disabled:opacity-50"
              >
                <Heart className="w-4 h-4 fill-current" />
                {submittingDonor ? 'Registering...' : 'Register as Blood Donor'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* VIEW 3: INSTITUTIONAL BLOOD STOCK RADAR TAB */}
      {activeTab === 'stocks' && (
        <div className="space-y-6">
          <InstitutionalStockRadar
            stocks={stocks}
            selectedDistrict={selectedDistrict}
            onSelectDistrict={(dist) => setSelectedDistrict(dist)}
          />
        </div>
      )}

      {/* VIEW 4: COMPATIBILITY MATRIX TAB */}
      {activeTab === 'matrix' && (
        <div className="space-y-6">
          <BloodCompatibilityMatrix />
        </div>
      )}

      {/* 1-TAP SOS BROADCAST MODAL */}
      {broadcastRequest && (
        <BroadcastShareModal
          request={broadcastRequest}
          onClose={() => setBroadcastRequest(null)}
        />
      )}

      {/* Response Confirmation Modal */}
      {respondedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-gray-200 animate-in fade-in zoom-in duration-200">
            <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto mb-4">
              <Droplet className="w-6 h-6 fill-rose-600" />
            </div>

            <h3 className="text-lg font-bold text-gray-900 text-center">Thank you for stepping up!</h3>
            <p className="text-xs text-gray-500 text-center mt-1">
              You are responding to donate {respondedModal.bloodGroup} blood for patient{' '}
              <span className="font-semibold text-gray-800">{respondedModal.patientName}</span>.
            </p>

            <div className="mt-5 p-4 bg-gray-50 rounded-xl space-y-2 text-xs border border-gray-200">
              <div className="flex justify-between">
                <span className="text-gray-500">Hospital:</span>
                <span className="font-semibold text-gray-800">{respondedModal.hospitalLocation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">District:</span>
                <span className="font-semibold text-gray-800">{respondedModal.district}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Urgency:</span>
                <span className="font-semibold text-rose-600">{respondedModal.urgency}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                <span className="text-gray-500">Attendant Phone:</span>
                <a
                  href={`tel:${respondedModal.contactNumber}`}
                  className="font-bold text-[#003d29] hover:underline flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {respondedModal.contactNumber}
                </a>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={`tel:${respondedModal.contactNumber}`}
                className="flex-1 py-2.5 px-4 bg-[#dc2626] hover:bg-[#b91c1c] text-white rounded-xl font-semibold text-xs text-center flex items-center justify-center gap-1.5 shadow-xs"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Attendant Now
              </a>
              <button
                type="button"
                onClick={() => setRespondedModal(null)}
                className="py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold text-xs text-center"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
