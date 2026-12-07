'use client';

import React, { useState, useEffect } from 'react';
import { EmergencyContactEntry } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  PhoneCall,
  Search,
  MapPin,
  Clock,
  Shield,
  Flame,
  PlusSquare,
  Droplet,
  Radio,
  Copy,
  Check,
  ExternalLink,
  LifeBuoy
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Contacts' },
  { id: 'police', label: 'Police Stations' },
  { id: 'fire_service', label: 'Fire & River Rescue' },
  { id: 'hospital', label: 'Hospitals & Trauma' },
  { id: 'blood_bank', label: 'Blood Banks' },
  { id: 'control_room', label: 'Disaster Control Rooms' }
];

const BANGLADESH_DISTRICTS = [
  'All Districts',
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

export default function EmergencyContactsPage() {
  const { currentUser } = useApp();
  const [contacts, setContacts] = useState<EmergencyContactEntry[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<string>(currentUser?.district || 'Feni');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const fetchContacts = async () => {
    try {
      const params = new URLSearchParams();
      if (selectedDistrict && selectedDistrict !== 'All Districts') {
        params.set('district', selectedDistrict);
      }
      if (selectedCategory && selectedCategory !== 'all') {
        params.set('category', selectedCategory);
      }
      if (searchQuery) {
        params.set('q', searchQuery);
      }

      const res = await fetch(`/api/contacts?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setContacts(data.contacts);
      }
    } catch (e) {
      console.error('Failed to load contacts', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [selectedDistrict, selectedCategory, searchQuery]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPhone(text);
    setTimeout(() => setCopiedPhone(null), 2500);
  };

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'police':
        return {
          icon: <Shield className="w-3.5 h-3.5" />,
          label: 'Police Station',
          bg: 'bg-blue-50 text-blue-700 border-blue-200'
        };
      case 'fire_service':
        return {
          icon: <Flame className="w-3.5 h-3.5" />,
          label: 'Fire & Rescue',
          bg: 'bg-amber-50 text-amber-700 border-amber-200'
        };
      case 'hospital':
        return {
          icon: <PlusSquare className="w-3.5 h-3.5" />,
          label: 'Hospital & Trauma',
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200'
        };
      case 'blood_bank':
        return {
          icon: <Droplet className="w-3.5 h-3.5" />,
          label: 'Blood Bank',
          bg: 'bg-rose-50 text-rose-700 border-rose-200'
        };
      case 'control_room':
        return {
          icon: <Radio className="w-3.5 h-3.5" />,
          label: 'Control Room',
          bg: 'bg-purple-50 text-purple-700 border-purple-200'
        };
      default:
        return {
          icon: <PhoneCall className="w-3.5 h-3.5" />,
          label: 'Emergency',
          bg: 'bg-gray-50 text-gray-700 border-gray-200'
        };
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header matching KutirMart aesthetics */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-700 uppercase mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          24/7 HOTLINES &amp; LOCAL STATIONS
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Emergency Contacts Directory
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Locate immediate emergency response units, police stations, river rescue, 250-bed hospitals, and blood banks based on your area and district.
        </p>
      </div>

      {/* National Emergency Hotline Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
        {[
          { code: '999', title: 'National Emergency', desc: 'Police · Fire · Ambulance', color: 'bg-rose-600' },
          { code: '1090', title: 'Disaster Alert IVR', desc: 'Flood & Cyclone Updates', color: 'bg-[#527563]' },
          { code: '16263', title: 'DGHS Health Window', desc: 'Medical & Tele-Doc', color: 'bg-emerald-600' },
          { code: '333', title: 'National Citizen Aid', desc: 'Govt Relief & Info', color: 'bg-blue-600' },
          { code: '106', title: 'Emergency Anti-Graft', desc: 'Flood Relief Help', color: 'bg-amber-600' }
        ].map((hotline) => (
          <a
            key={hotline.code}
            href={`tel:${hotline.code}`}
            className="p-4 rounded-2xl bg-white border border-gray-200/90 shadow-xs hover:shadow-sm hover:border-gray-300 transition group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded-lg text-white font-black text-xs ${hotline.color}`}>
                  {hotline.code}
                </span>
                <PhoneCall className="w-4 h-4 text-gray-400 group-hover:text-emerald-600 transition" />
              </div>
              <h4 className="font-bold text-gray-900 text-xs mt-2.5">{hotline.title}</h4>
              <p className="text-[11px] text-gray-500 mt-0.5">{hotline.desc}</p>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 mt-2 flex items-center gap-1 group-hover:underline">
              Tap to Call &rarr;
            </span>
          </a>
        ))}
      </div>

      {/* Filters: District, Category & Search */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* District select */}
          <div className="md:col-span-4">
            <label className="block text-xs font-bold text-gray-700 mb-1">Filter by District</label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
            >
              {BANGLADESH_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d} {d === currentUser?.district ? '(Your Profile District)' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Search bar */}
          <div className="md:col-span-8">
            <label className="block text-xs font-bold text-gray-700 mb-1">Search Contacts</label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search station name, area, phone number or address..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-[#527563] text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            Contacts in {selectedDistrict} ({contacts.length})
          </h2>
          <span className="text-xs text-gray-500">
            Official emergency desks &amp; 24/7 duty officers
          </span>
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-400">Loading emergency contacts directory...</div>
        ) : contacts.length === 0 ? (
          <div className="bg-white border border-gray-200/80 rounded-2xl p-12 text-center text-gray-400 text-sm">
            No contacts found for {selectedDistrict} in this category. Try selecting &quot;All Districts&quot;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {contacts.map((c) => {
              const badge = getCategoryBadge(c.category);
              return (
                <div
                  key={c.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-xs hover:border-gray-300 hover:shadow-sm transition flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Category badge + 24/7 badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badge.bg}`}
                      >
                        {badge.icon}
                        {badge.label}
                      </span>
                      {c.is24x7 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <Clock className="w-3 h-3" />
                          24/7 Active
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-gray-900 leading-snug">{c.name}</h3>

                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
                      <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span>{c.area}, {c.district}</span>
                    </div>

                    <p className="text-xs text-gray-600 mt-1.5 line-clamp-2">{c.address}</p>
                  </div>

                  {/* Bottom Phone & Action Buttons */}
                  <div className="mt-5 pt-3.5 border-t border-gray-100 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-gray-900">{c.phone}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(c.phone)}
                        className="text-[11px] font-semibold text-gray-500 hover:text-gray-900 flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-100 transition"
                      >
                        {copiedPhone === c.phone ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-600">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {c.alternatePhone && (
                      <div className="flex items-center justify-between text-[11px] text-gray-500">
                        <span>Alt: <span className="font-mono font-medium">{c.alternatePhone}</span></span>
                        <a href={`tel:${c.alternatePhone}`} className="text-emerald-700 hover:underline">
                          Call Alt
                        </a>
                      </div>
                    )}

                    <a
                      href={`tel:${c.phone}`}
                      className="mt-1 w-full py-2.5 px-3 bg-[#527563] hover:bg-[#436152] text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors active:scale-[0.99]"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      Direct Call Now
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
