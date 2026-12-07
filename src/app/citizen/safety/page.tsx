'use client';

import React, { useState, useEffect, useRef } from 'react';
import { SafetyCheckIn, MissingPersonReport } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  ShieldCheck,
  UserCheck,
  Search,
  CheckCircle2,
  AlertTriangle,
  Camera,
  MapPin,
  Phone,
  Clock,
  UserX,
  Upload,
  HeartHandshake,
  Check
} from 'lucide-react';

const BANGLADESH_DISTRICTS = [
  'Feni',
  'Sylhet',
  'Sunamganj',
  'Noakhali',
  'Dhaka',
  'Chattogram',
  "Cox's Bazar",
  'Cumilla',
  'Khulna',
  'Barishal',
  'Rajshahi',
  'Rangpur'
];

export default function SafetyBoardPage() {
  const { currentUser } = useApp();
  const [activeTab, setActiveTab] = useState<'checkin' | 'missing'>('checkin');

  // Check-ins state
  const [checkIns, setCheckIns] = useState<SafetyCheckIn[]>([]);
  const [checkInSearch, setCheckInSearch] = useState('');
  const [checkInDistrictFilter, setCheckInDistrictFilter] = useState('All Districts');
  const [submittingCheckIn, setSubmittingCheckIn] = useState(false);
  const [checkInSuccess, setCheckInSuccess] = useState(false);

  // Check-in form fields
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [currentLocation, setCurrentLocation] = useState('');
  const [phoneNumber, setPhoneNumber] = useState(currentUser?.phone || '+8801');
  const [checkInDistrict, setCheckInDistrict] = useState(currentUser?.district || 'Feni');
  const [checkInNotes, setCheckInNotes] = useState('');

  // Missing persons state
  const [missingPersons, setMissingPersons] = useState<MissingPersonReport[]>([]);
  const [missingSearch, setMissingSearch] = useState('');
  const [missingStatusFilter, setMissingStatusFilter] = useState<'all' | 'MISSING' | 'FOUND'>('all');
  const [submittingMissing, setSubmittingMissing] = useState(false);
  const [missingSuccess, setMissingSuccess] = useState(false);
  const [markingFoundId, setMarkingFoundId] = useState<string | null>(null);

  // Missing person form fields
  const [missingName, setMissingName] = useState('');
  const [missingAge, setMissingAge] = useState<string | number>('');
  const [lastSeenLocation, setLastSeenLocation] = useState('');
  const [missingDistrict, setMissingDistrict] = useState(currentUser?.district || 'Feni');
  const [missingDescription, setMissingDescription] = useState('');
  const [missingPhotoUrl, setMissingPhotoUrl] = useState('');
  const [reporterName, setReporterName] = useState(currentUser?.name || '');
  const [reporterContact, setReporterContact] = useState(currentUser?.phone || '+8801');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchCheckIns = async () => {
    try {
      const res = await fetch('/api/safety');
      const data = await res.json();
      if (data.success) {
        setCheckIns(data.checkIns);
      }
    } catch (e) {
      console.error('Failed to load safety check-ins', e);
    }
  };

  const fetchMissingPersons = async () => {
    try {
      const res = await fetch('/api/missing');
      const data = await res.json();
      if (data.success) {
        setMissingPersons(data.reports);
      }
    } catch (e) {
      console.error('Failed to load missing persons', e);
    }
  };

  useEffect(() => {
    fetchCheckIns();
    fetchMissingPersons();
    const interval = setInterval(() => {
      fetchCheckIns();
      fetchMissingPersons();
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  // Handle Check-in submit
  const handleCheckInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !currentLocation.trim() || !phoneNumber.trim()) return;

    setSubmittingCheckIn(true);
    try {
      const res = await fetch('/api/safety', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          currentLocation,
          district: checkInDistrict,
          phoneNumber,
          status: 'SAFE',
          notes: checkInNotes
        })
      });
      const data = await res.json();
      if (data.success) {
        setCheckInSuccess(true);
        setCurrentLocation('');
        setCheckInNotes('');
        await fetchCheckIns();
        setTimeout(() => setCheckInSuccess(false), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingCheckIn(false);
    }
  };

  // Handle Missing Person submit
  const handleMissingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!missingName.trim() || !lastSeenLocation.trim() || !missingDescription.trim() || !reporterName.trim() || !reporterContact.trim()) return;

    setSubmittingMissing(true);
    try {
      const res = await fetch('/api/missing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: missingName,
          age: Number(missingAge) || 0,
          lastSeenLocation,
          district: missingDistrict,
          description: missingDescription,
          photoUrl: missingPhotoUrl,
          reporterName,
          contactNumber: reporterContact
        })
      });
      const data = await res.json();
      if (data.success) {
        setMissingSuccess(true);
        setMissingName('');
        setMissingAge('');
        setLastSeenLocation('');
        setMissingDescription('');
        setMissingPhotoUrl('');
        await fetchMissingPersons();
        setTimeout(() => setMissingSuccess(false), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingMissing(false);
    }
  };

  // Handle Mark as Found
  const handleMarkAsFound = async (id: string) => {
    const foundLoc = window.prompt('Enter location where this person was safely found (optional):', 'Reunited with family / Relief camp');
    if (foundLoc === null) return;

    setMarkingFoundId(id);
    try {
      const res = await fetch('/api/missing', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, foundLocation: foundLoc })
      });
      const data = await res.json();
      if (data.success) {
        await fetchMissingPersons();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setMarkingFoundId(null);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMissingPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Filtered lists
  const filteredCheckIns = checkIns.filter((c) => {
    const matchesSearch =
      c.fullName.toLowerCase().includes(checkInSearch.toLowerCase()) ||
      c.currentLocation.toLowerCase().includes(checkInSearch.toLowerCase()) ||
      c.phoneNumber.includes(checkInSearch);
    const matchesDistrict =
      checkInDistrictFilter === 'All Districts' ||
      c.district.toLowerCase() === checkInDistrictFilter.toLowerCase();
    return matchesSearch && matchesDistrict;
  });

  const filteredMissing = missingPersons.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(missingSearch.toLowerCase()) ||
      m.lastSeenLocation.toLowerCase().includes(missingSearch.toLowerCase()) ||
      m.district.toLowerCase().includes(missingSearch.toLowerCase()) ||
      m.description.toLowerCase().includes(missingSearch.toLowerCase());
    const matchesStatus = missingStatusFilter === 'all' || m.status === missingStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header section matching uploaded screenshots */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-rose-600 uppercase mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          RECONNECT FAMILIES, CONFIRM SAFETY
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Safety board</h1>
        <p className="text-gray-500 text-sm mt-1">
          Mark yourself safe so loved ones can find you, or search for someone who hasn&apos;t checked in.
        </p>

        {/* Tab pills */}
        <div className="mt-6 inline-flex bg-gray-100 p-1.5 rounded-xl border border-gray-200/80">
          <button
            type="button"
            onClick={() => setActiveTab('checkin')}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition ${
              activeTab === 'checkin'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            I&apos;m Safe Check-In
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('missing')}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition ${
              activeTab === 'missing'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Missing Persons
          </button>
        </div>
      </div>

      {/* TAB 1: I'M SAFE CHECK-IN */}
      {activeTab === 'checkin' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form: Mark yourself safe */}
          <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Mark yourself safe</h2>

            {checkInSuccess && (
              <div className="mb-5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Successfully posted your safety status! Families and rescue coordinators can now see you are safe.
              </div>
            )}

            <form onSubmit={handleCheckInSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29] focus:border-transparent transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Current location</label>
                <input
                  type="text"
                  required
                  value={currentLocation}
                  onChange={(e) => setCurrentLocation(e.target.value)}
                  placeholder="e.g. Sylhet Govt. College Shelter, or a relative's home"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29] focus:border-transparent transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">District</label>
                  <select
                    value={checkInDistrict}
                    onChange={(e) => setCheckInDistrict(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                  >
                    {BANGLADESH_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Phone number</label>
                  <input
                    type="text"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+8801XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29] focus:border-transparent transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Additional note (optional)</label>
                <input
                  type="text"
                  value={checkInNotes}
                  onChange={(e) => setCheckInNotes(e.target.value)}
                  placeholder="e.g. With 3 kids, have potable water"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29] focus:border-transparent transition"
                />
              </div>

              <button
                type="submit"
                disabled={submittingCheckIn}
                className="w-full mt-2 py-3 px-4 bg-[#10b981] hover:bg-[#059669] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.99] disabled:opacity-50"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                {submittingCheckIn ? 'Posting to board...' : "I'm safe — post to board"}
              </button>
            </form>
          </div>

          {/* Right Card: Search the safety board */}
          <div className="lg:col-span-7 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h2 className="text-lg font-bold text-gray-900">Search the safety board</h2>
              <span className="text-xs font-medium text-gray-500">
                {filteredCheckIns.length} check-in{filteredCheckIns.length === 1 ? '' : 's'} recorded
              </span>
            </div>

            {/* Search and District filter */}
            <div className="space-y-3 mb-5">
              <div className="relative">
                <input
                  type="text"
                  value={checkInSearch}
                  onChange={(e) => setCheckInSearch(e.target.value)}
                  placeholder="Search by name..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                />
                <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
              </div>

              {/* Quick district selector */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                {['All Districts', 'Feni', 'Sylhet', 'Sunamganj', 'Noakhali', 'Dhaka'].map((dist) => (
                  <button
                    key={dist}
                    type="button"
                    onClick={() => setCheckInDistrictFilter(dist)}
                    className={`px-3 py-1 rounded-full whitespace-nowrap font-medium transition ${
                      checkInDistrictFilter === dist
                        ? 'bg-[#003d29] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {dist}
                  </button>
                ))}
              </div>
            </div>

            {/* Safety List matching screenshot items */}
            <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto pr-1">
              {filteredCheckIns.length === 0 ? (
                <div className="py-12 text-center text-gray-400 text-sm">
                  No safety check-ins found matching your query.
                </div>
              ) : (
                filteredCheckIns.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-start gap-3.5 group">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-sm flex items-center justify-center shrink-0">
                      {item.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-semibold text-gray-900 text-sm">{item.fullName}</span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#d2f7ec] text-[#004d34] border border-[#a3edd5]">
                          SAFE
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 truncate">
                        {item.currentLocation} · {item.district}
                      </p>
                      {item.notes && <p className="text-xs text-gray-600 italic mt-0.5">&ldquo;{item.notes}&rdquo;</p>}
                      <div className="flex items-center gap-3 mt-1.5 text-[11px] text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(item.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: 'numeric',
                            minute: '2-digit'
                          })}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1 font-mono">
                          <Phone className="w-3 h-3" />
                          {item.phoneNumber.length > 6
                            ? item.phoneNumber.slice(0, 6) + '*****'
                            : item.phoneNumber}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MISSING PERSONS */}
      {activeTab === 'missing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form: Report a missing person */}
          <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Report a missing person</h2>

            {missingSuccess && (
              <div className="mb-5 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0" />
                Missing person report published to all relief volunteers, field personnel, and public responders.
              </div>
            )}

            <form onSubmit={handleMissingSubmit} className="space-y-4">
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-8">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Name</label>
                  <input
                    type="text"
                    required
                    value={missingName}
                    onChange={(e) => setMissingName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                  />
                </div>
                <div className="col-span-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Age</label>
                  <input
                    type="number"
                    value={missingAge}
                    onChange={(e) => setMissingAge(e.target.value)}
                    placeholder="Age"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Last seen location</label>
                <input
                  type="text"
                  required
                  value={lastSeenLocation}
                  onChange={(e) => setLastSeenLocation(e.target.value)}
                  placeholder="e.g. Near Surma Bridge, Sylhet"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">District</label>
                  <select
                    value={missingDistrict}
                    onChange={(e) => setMissingDistrict(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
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
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Description</label>
                <textarea
                  required
                  rows={3}
                  value={missingDescription}
                  onChange={(e) => setMissingDescription(e.target.value)}
                  placeholder="Clothing, distinguishing features, circumstances..."
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition resize-none"
                />
              </div>

              {/* Photo upload box matching screenshot */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Photo of missing person (optional)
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
                  {missingPhotoUrl ? (
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={missingPhotoUrl}
                        alt="Preview"
                        className="w-14 h-14 object-cover rounded-lg border border-gray-200 shadow-xs"
                      />
                      <span className="text-xs text-gray-600 font-medium">Click to change photo</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 text-left">
                      <div className="w-10 h-10 rounded-lg bg-gray-200/80 flex items-center justify-center text-gray-500">
                        <Camera className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-800">Click to upload a photo</p>
                        <p className="text-[11px] text-gray-500">Helps volunteers and responders recognize them faster</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Your name (reporter)</label>
                  <input
                    type="text"
                    required
                    value={reporterName}
                    onChange={(e) => setReporterName(e.target.value)}
                    placeholder="Your name & relation"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Contact number</label>
                  <input
                    type="text"
                    required
                    value={reporterContact}
                    onChange={(e) => setReporterContact(e.target.value)}
                    placeholder="+8801XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submittingMissing}
                className="w-full mt-2 py-3 px-4 bg-[#e11d48] hover:bg-[#be123c] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.99] disabled:opacity-50"
              >
                {submittingMissing ? 'Publishing Report...' : 'Post to missing persons board'}
              </button>
            </form>
          </div>

          {/* Right Card: Missing persons board */}
          <div className="lg:col-span-7 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h2 className="text-lg font-bold text-gray-900">Missing persons board</h2>
              <div className="flex items-center gap-1.5 text-xs">
                {(['all', 'MISSING', 'FOUND'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setMissingStatusFilter(st)}
                    className={`px-3 py-1 rounded-full font-medium transition ${
                      missingStatusFilter === st
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {st === 'all' ? 'All' : st === 'MISSING' ? 'Active Missing' : 'Found Safe'}
                  </button>
                ))}
              </div>
            </div>

            {/* Search */}
            <div className="relative mb-5">
              <input
                type="text"
                value={missingSearch}
                onChange={(e) => setMissingSearch(e.target.value)}
                placeholder="Search by name or location..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
            </div>

            {/* List of cards matching screenshot */}
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
              {filteredMissing.length === 0 ? (
                <div className="py-12 text-center text-gray-400 text-sm">
                  No missing persons reported in this category.
                </div>
              ) : (
                filteredMissing.map((report) => (
                  <div
                    key={report.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition ${
                      report.status === 'FOUND'
                        ? 'bg-emerald-50/30 border-emerald-200/60'
                        : 'bg-white border-gray-200/90 hover:border-gray-300 shadow-xs'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Avatar / Photo */}
                      {report.photoUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={report.photoUrl}
                          alt={report.name}
                          className="w-14 h-14 rounded-xl object-cover border border-gray-200 shrink-0"
                        />
                      ) : (
                        <div
                          className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                            report.status === 'FOUND'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {report.status === 'FOUND' ? '✅' : '👦'}
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-bold text-gray-900 truncate">
                            {report.name}{report.age ? `, ${report.age}` : ''}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-wide uppercase ${
                              report.status === 'FOUND'
                                ? 'bg-[#d2f7ec] text-[#004d34] border border-[#a3edd5]'
                                : 'bg-rose-100 text-rose-700 border border-rose-200'
                            }`}
                          >
                            {report.status}
                          </span>
                        </div>

                        <p className="text-xs text-gray-500 mt-1">
                          <span className="font-semibold text-gray-700">Last seen:</span> {report.lastSeenLocation} ·{' '}
                          {new Date(report.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit'
                          })}
                        </p>

                        <p className="text-xs text-gray-700 mt-2 font-normal leading-relaxed">
                          {report.description}
                        </p>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-3 pt-3 border-t border-gray-100 text-xs">
                          <div className="text-gray-500">
                            Reported by <span className="font-medium text-gray-800">{report.reporterName}</span> ·{' '}
                            <span className="font-mono text-gray-700">{report.contactNumber}</span>
                          </div>

                          {report.status === 'MISSING' && (
                            <button
                              type="button"
                              onClick={() => handleMarkAsFound(report.id)}
                              disabled={markingFoundId === report.id}
                              className="self-start sm:self-auto px-3.5 py-1.5 bg-[#059669] hover:bg-[#047857] text-white rounded-lg text-xs font-semibold transition active:scale-95 disabled:opacity-50 flex items-center gap-1.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {markingFoundId === report.id ? 'Updating...' : 'Mark as found'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
