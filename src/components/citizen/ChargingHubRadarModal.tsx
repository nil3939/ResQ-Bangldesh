'use client';

import React, { useState } from 'react';
import { Zap, MapPin, Phone, Clock, Plus, CheckCircle2, Building, X } from 'lucide-react';
import { EmergencyChargingHub } from '@/types';
import { SEED_CHARGING_HUBS } from '@/lib/seed-data';

interface ChargingHubRadarModalProps {
  isOpen: boolean;
  onClose: () => void;
  userDistrict?: string;
}

export const ChargingHubRadarModal: React.FC<ChargingHubRadarModalProps> = ({
  isOpen,
  onClose,
  userDistrict = 'Feni'
}) => {
  const [hubs, setHubs] = useState<EmergencyChargingHub[]>(SEED_CHARGING_HUBS);
  const [selectedDistrict, setSelectedDistrict] = useState(userDistrict);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [powerSource, setPowerSource] = useState<'Solar Microgrid' | 'Diesel Generator'>('Solar Microgrid');
  const [totalPorts, setTotalPorts] = useState(30);
  const [phone, setPhone] = useState('+8801');
  const [formSuccess, setFormSuccess] = useState(false);

  if (!isOpen) return null;

  const filteredHubs = hubs.filter((h) => {
    if (selectedDistrict === 'All Districts') return true;
    return h.district.toLowerCase() === selectedDistrict.toLowerCase();
  });

  const handleRegisterHub = async (e: React.FormEvent) => {
    e.preventDefault();
    const newHub: EmergencyChargingHub = {
      id: 'chg-' + Date.now(),
      name,
      district: selectedDistrict === 'All Districts' ? 'Feni' : selectedDistrict,
      area,
      address: `${area}, ${selectedDistrict}`,
      powerSource,
      totalPorts: Number(totalPorts) || 20,
      availablePorts: Number(totalPorts) || 20,
      operatingHours: '07:00 AM - 09:00 PM',
      contactPerson: 'Local Host',
      contactPhone: phone,
      isFreeOfCost: true,
      status: 'ONLINE',
      lastReported: 'Just now'
    };

    setHubs([newHub, ...hubs]);
    setFormSuccess(true);
    setName('');
    setArea('');
    setTimeout(() => {
      setFormSuccess(false);
      setShowAddForm(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Zap className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-amber-600">
                GRID BLACKOUT SURVIVAL RADAR
              </div>
              <h2 className="text-xl font-black text-gray-900">Emergency Mobile Charging &amp; Solar Hubs</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Active solar mosques, generator hubs, and battery points where citizens can charge phones.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-500">District:</span>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="text-xs font-bold text-gray-800 bg-gray-100 border border-gray-200 rounded-xl px-3 py-1.5 focus:outline-none"
            >
              {['All Districts', 'Feni', 'Sylhet', 'Noakhali', 'Cumilla', 'Sunamganj'].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-xs transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showAddForm ? 'View Hubs' : 'Register Charging Point'}</span>
          </button>
        </div>

        {/* Add Hub Form */}
        {showAddForm && (
          <form onSubmit={handleRegisterHub} className="p-5 bg-amber-50/50 border border-amber-200 rounded-2xl space-y-3 animate-in fade-in duration-200">
            <div className="text-xs font-black text-amber-900 uppercase">Share Your Solar / Generator Setup with Neighbors</div>
            {formSuccess && (
              <div className="p-2.5 bg-emerald-100 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Charging hub registered successfully! Visible to all nearby citizens.
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Station / Location Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Baitul Aman Jame Mosque Solar Inverter"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Area / Road</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Station Road, Feni Sadar"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Power Source</label>
                <select
                  value={powerSource}
                  onChange={(e) => setPowerSource(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white font-semibold"
                >
                  <option value="Solar Microgrid">Solar Microgrid</option>
                  <option value="Diesel Generator">Diesel Generator</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Contact Phone</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white font-mono"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-xs transition"
            >
              Publish Free Community Charging Point
            </button>
          </form>
        )}

        {/* Hubs Listing */}
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {filteredHubs.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-xs bg-gray-50 rounded-2xl border border-gray-200">
              No active charging stations reported for {selectedDistrict}. Be the first to register a solar or generator point!
            </div>
          ) : (
            filteredHubs.map((hub) => (
              <div
                key={hub.id}
                className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white hover:border-gray-300 transition"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">
                      {hub.powerSource}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                      Free Community Charging
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-900">{hub.name}</h4>
                  <p className="text-[11px] text-gray-500">
                    {hub.address} · <span className="font-semibold text-gray-700">{hub.availablePorts} ports open</span> ({hub.operatingHours})
                  </p>
                </div>

                <a
                  href={`tel:${hub.contactPhone}`}
                  className="px-3.5 py-2 bg-[#003d29] hover:bg-[#002b1c] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Point</span>
                </a>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 pt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-gray-800 transition"
          >
            Close Radar
          </button>
        </div>
      </div>
    </div>
  );
};
