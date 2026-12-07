'use client';

import React, { useState } from 'react';
import { Plane, ShieldAlert, CheckCircle2, AlertTriangle, Zap, Flame, Home, CheckSquare, Square, X } from 'lucide-react';
import { DroneDropZoneSafety } from '@/types';
import { SEED_DRONE_DROP_ZONES } from '@/lib/seed-data';

interface DroneDropSafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
  userDistrict?: string;
  userName?: string;
  userPhone?: string;
}

export const DroneDropSafetyModal: React.FC<DroneDropSafetyModalProps> = ({
  isOpen,
  onClose,
  userDistrict = 'Feni',
  userName = 'Citizen',
  userPhone = '+8801'
}) => {
  const [activeTab, setActiveTab] = useState<'airdrop' | 'reentry'>('airdrop');
  const [zones, setZones] = useState<DroneDropZoneSafety[]>(SEED_DRONE_DROP_ZONES);

  // Form states for Rooftop Marker
  const [address, setAddress] = useState('');
  const [rooftopSize, setRooftopSize] = useState(100);
  const [peopleCount, setPeopleCount] = useState(6);
  const [hasWhiteX, setHasWhiteX] = useState(true);
  const [noWires, setNoWires] = useState(true);
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  // Re-entry checklist states
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  if (!isOpen) return null;

  const toggleCheck = (item: string) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleRegisterDropZone = (e: React.FormEvent) => {
    e.preventDefault();
    const newZone: DroneDropZoneSafety = {
      id: 'dz-' + Date.now(),
      citizenName: userName,
      contactNumber: userPhone,
      district: userDistrict,
      address,
      rooftopDimensionsSqM: Number(rooftopSize),
      hasObstructionsWires: !noWires,
      markedWithWhiteX: hasWhiteX,
      peopleCountAwaitingAirDrop: Number(peopleCount),
      airDropStatus: 'VERIFIED_DROP_ZONE',
      isSafeForHelicopterWinch: true,
      reEntryInspectionPassed: false,
      electricalCleared: false,
      gasLineCleared: false,
      structuralCracksReported: false,
      notes: 'Self-registered rooftop drop zone marked with white symbol.',
      createdAt: 'Just now'
    };

    setZones([newZone, ...zones]);
    setRegisteredSuccess(true);
    setTimeout(() => {
      setRegisteredSuccess(false);
    }, 2500);
  };

  const reEntryProtocol = [
    { id: 're-1', title: 'Main Breaker Switched OFF Before Touching Sockets', desc: 'Never turn electricity back on while walls or outlets are damp (prevents fatal electrocution).' },
    { id: 're-2', title: 'Check for Snakes, Scorpions & Leeches with Long Stick', desc: 'Floodwaters force venomous snakes inside mattresses, wardrobes, and kitchen shelves.' },
    { id: 're-3', title: 'Ventilate for 30 Minutes Before Lighting Gas Stove / Matches', desc: 'Submerged gas cylinders or damaged piping can leak odorless explosive fumes.' },
    { id: 're-4', title: 'Disinfect Ground Floor with Bleaching Powder (1 Cup per Bucket)', desc: 'Eliminates deadly cholera, typhoid, and leptospirosis bacteria left by flood silt.' },
    { id: 're-5', title: 'Pump Out & Chlorinate Flooded Tube-Well Before Drinking', desc: 'Never drink tube-well water that was submerged until treated with chlorine tablets.' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <Plane className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-teal-700">
                AIR-RESCUE &amp; POST-FLOOD SAFETY
              </div>
              <h2 className="text-xl font-black text-gray-900">Drone Drop Zone &amp; Home Re-Entry Safety</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Mark unobstructed rooftops for helicopter air-drops &amp; verify home electrical clearance.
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

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('airdrop')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'airdrop' ? 'bg-[#003d29] text-white shadow-xs' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Mark Rooftop Drop Zone
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reentry')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'reentry' ? 'bg-[#003d29] text-white shadow-xs' : 'bg-gray-100 text-gray-600'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Post-Flood Re-Entry Safety Pass ({checkedItems.length}/5)
          </button>
        </div>

        {/* TAB 1: ROOFTOP AIR DROP ZONE */}
        {activeTab === 'airdrop' && (
          <div className="space-y-4">
            <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl text-xs text-teal-950">
              <span className="font-black text-teal-900">Helicopter &amp; Drone Drop Guidance: </span>
              Lay a large white bedsheet or paint a white 'X' (minimum 3x3 meters) at the center of your roof. Ensure all drying wires and antennas are cleared so relief packages drop accurately without rolling into water.
            </div>

            {registeredSuccess && (
              <div className="p-3 bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Rooftop registered! Army helicopter pilots and relief drones can see your GPS pin.
              </div>
            )}

            <form onSubmit={handleRegisterDropZone} className="space-y-3 p-4 bg-gray-50 rounded-2xl border border-gray-200">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Rooftop Address / Building Identifier</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 3-story yellow building with water tank, Station Road"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Rooftop Clear Area (Sq Meters)</label>
                  <input
                    type="number"
                    min="30"
                    value={rooftopSize}
                    onChange={(e) => setRooftopSize(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Number of People on Roof</label>
                  <input
                    type="number"
                    min="1"
                    value={peopleCount}
                    onChange={(e) => setPeopleCount(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasWhiteX}
                    onChange={(e) => setHasWhiteX(e.target.checked)}
                    className="w-4 h-4 text-[#003d29] rounded"
                  />
                  <span>I have placed a White 'X' marker / bedsheet on the roof</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={noWires}
                    onChange={(e) => setNoWires(e.target.checked)}
                    className="w-4 h-4 text-[#003d29] rounded"
                  />
                  <span>Roof is free of overhead electric wires and dish cables</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-teal-800 hover:bg-teal-900 text-white rounded-xl text-xs font-bold shadow-xs transition"
              >
                Register Rooftop for Air-Drop Relief Packages
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: POST-FLOOD RE-ENTRY SAFETY PASS */}
        {activeTab === 'reentry' && (
          <div className="space-y-4">
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-950 space-y-1">
              <span className="font-black text-amber-900">⚠️ Fatal Hazard Prevention: </span>
              Over 35% of flood casualties in Bangladesh occur after water recedes due to electrocution from damp walls, gas explosions, and hidden viper snakebites. Complete this 5-point clearance before sleeping inside.
            </div>

            <div className="space-y-2.5">
              {reEntryProtocol.map((item) => {
                const isChecked = checkedItems.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                      isChecked
                        ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0 text-emerald-600">
                      {isChecked ? <CheckSquare className="w-5 h-5 fill-emerald-600 text-white" /> : <Square className="w-5 h-5 text-gray-400" />}
                    </div>
                    <div>
                      <h4 className={`text-xs font-bold ${isChecked ? 'text-emerald-900 line-through' : 'text-gray-900'}`}>
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {checkedItems.length === 5 && (
              <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-900 font-black text-xs text-center rounded-2xl">
                ✓ Home Safe Re-Entry Pass Complete! Your residence is cleared for safe occupation.
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-gray-100 pt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-gray-800 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
