'use client';

import React, { useState } from 'react';
import { Shield, Phone, MapPin, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { LivestockEvacuationZone } from '@/types';
import { SEED_LIVESTOCK_ZONES } from '@/lib/seed-data';

interface LivestockShelterModalProps {
  isOpen: boolean;
  onClose: () => void;
  userDistrict?: string;
}

export const LivestockShelterModal: React.FC<LivestockShelterModalProps> = ({
  isOpen,
  onClose,
  userDistrict = 'Feni'
}) => {
  const [zones] = useState<LivestockEvacuationZone[]>(SEED_LIVESTOCK_ZONES);
  const [selectedDistrict, setSelectedDistrict] = useState(userDistrict);

  if (!isOpen) return null;

  const filteredZones = zones.filter((z) => {
    if (selectedDistrict === 'All Districts') return true;
    return z.district.toLowerCase() === selectedDistrict.toLowerCase();
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-emerald-600">
                LIVESTOCK PROTECTION &amp; RURAL SURVIVAL
              </div>
              <h2 className="text-xl font-black text-gray-900">Livestock &amp; Domestic Animal Safe Zones</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Elevated mounds (*killas*), corrals, and veterinary aid to evacuate cattle safely.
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

        {/* District Filter */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-500">District:</span>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="text-xs font-bold text-gray-800 bg-gray-100 border border-gray-200 rounded-xl px-3 py-1.5 focus:outline-none"
            >
              {['All Districts', 'Feni', 'Sylhet', 'Noakhali', 'Cumilla'].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <span className="text-xs font-bold text-emerald-700">
            {filteredZones.length} designated cattle mounds
          </span>
        </div>

        {/* Zones List */}
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {filteredZones.map((zone) => (
            <div
              key={zone.id}
              className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3 hover:bg-white hover:border-gray-300 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-200">
                    {zone.zoneType}
                  </span>
                  <h4 className="text-xs font-bold text-gray-900 mt-1">{zone.name}</h4>
                  <p className="text-[11px] text-gray-500">{zone.address}</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  {zone.status.replace('_', ' ')}
                </span>
              </div>

              {/* Badges */}
              <div className="flex items-center gap-3 text-[11px] text-gray-600 flex-wrap">
                <span className="font-semibold text-gray-800">
                  Capacity: {zone.capacityLivestock - zone.currentOccupancy} free spaces (of {zone.capacityLivestock})
                </span>
                {zone.hasFodderSupply && (
                  <span className="text-emerald-700 font-bold">✓ Dry Fodder / Grass Available</span>
                )}
                {zone.hasFreshWater && (
                  <span className="text-blue-700 font-bold">✓ Clean Tube-well Water</span>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-gray-200/60 pt-2.5">
                <div className="text-[11px] text-gray-500">
                  {zone.vetOfficerOnSite ? 'On-site Veterinary Officer Assigned' : 'Emergency Vet on Call'}
                </div>
                <a
                  href={`tel:${zone.vetEmergencyPhone}`}
                  className="px-3 py-1.5 bg-[#003d29] hover:bg-[#002b1c] text-white rounded-xl text-xs font-bold flex items-center gap-1 transition"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call Vet Officer</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 pt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-gray-800 transition"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
