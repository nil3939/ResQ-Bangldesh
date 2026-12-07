'use client';

import React, { useState, useEffect } from 'react';
import { Navigation, Users, Plus, CheckCircle2, Phone, MapPin, Bus, Car, Anchor, X } from 'lucide-react';
import { VolunteerRide } from '@/types';
import { useApp } from '@/context/AppContext';

export function RideSharingTab() {
  const { currentUser } = useApp();
  const [rides, setRides] = useState<VolunteerRide[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Offer Ride state
  const [vehicleType, setVehicleType] = useState<'Boat' | 'Car' | 'Bus' | 'Truck'>('Boat');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureTime, setDepartureTime] = useState('10:30 AM');
  const [totalSeats, setTotalSeats] = useState(4);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    fetch('/api/volunteer/rides')
      .then(res => res.json())
      .then(data => {
        if (data.rides) setRides(data.rides);
      })
      .catch(console.error);
  }, []);

  const handleOfferRide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    try {
      const res = await fetch('/api/volunteer/rides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicleType,
          driverName: currentUser.name,
          driverPhone: currentUser.phone,
          origin: origin || 'Chittagong Base Camp',
          destination: destination || 'Raozan Relief Shelter',
          departureTime,
          departureDate: '2026-09-17',
          totalSeats: Number(totalSeats),
          availableSeats: Number(totalSeats),
          notes
        })
      });
      const data = await res.json();
      if (data.ride) {
        setRides(prev => [data.ride, ...prev]);
        setShowCreateModal(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBookSeat = async (rideId: string) => {
    if (!currentUser) return;
    try {
      const res = await fetch('/api/volunteer/rides', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rideId, passengerId: currentUser.id })
      });
      const data = await res.json();
      if (data.ride) {
        setRides(prev => prev.map(r => r.id === rideId ? data.ride : r));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Navigation className="w-5 h-5 text-emerald-400" />
            <span>Volunteer Transport & Ride Sharing Dispatch</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Heading to the same rescue site or shelter? Share transport (Boat, SUV, Bus) instead of separate vehicles.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl text-xs shadow-lg transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Offer a Ride</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {rides.map(r => {
          const isPassenger = r.passengerIds.includes(currentUser?.id || '');
          const isDriver = r.driverName === currentUser?.name;

          return (
            <div key={r.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1.5">
                    {r.vehicleType === 'Boat' ? <Anchor className="w-3.5 h-3.5" /> : <Car className="w-3.5 h-3.5" />}
                    {r.vehicleType} Share
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">{r.availableSeats} Seats Left</span>
                </div>

                <h3 className="font-bold text-white text-base">{r.origin} → {r.destination}</h3>
                <p className="text-xs text-slate-400 mt-1">Departure: <span className="text-slate-200 font-semibold">{r.departureTime}</span></p>

                {r.notes && <p className="text-xs text-slate-300 mt-2 bg-slate-800/40 p-2.5 rounded-xl border border-slate-800">{r.notes}</p>}

                <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                  <span>Driver: <span className="text-white font-semibold">{r.driverName}</span></span>
                  <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-emerald-400" /> {r.driverPhone}</span>
                </div>
              </div>

              {!isDriver && !isPassenger && r.availableSeats > 0 && (
                <button
                  onClick={() => handleBookSeat(r.id)}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-lg transition"
                >
                  Request Seat & Join Ride
                </button>
              )}

              {isPassenger && (
                <div className="w-full py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded-xl text-xs text-center flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Seat Reserved
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Offer Ride Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">Offer Transport Ride</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleOfferRide} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Vehicle Type</label>
                <select value={vehicleType} onChange={e => setVehicleType(e.target.value as any)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white">
                  <option value="Boat">Engine Boat</option>
                  <option value="Car">4x4 Car / SUV</option>
                  <option value="Bus">Bus</option>
                  <option value="Truck">Relief Truck</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Origin</label>
                <input type="text" required placeholder="e.g. Hathazari Ghat" value={origin} onChange={e => setOrigin(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Destination</label>
                <input type="text" required placeholder="e.g. Raozan Relief Shelter #3" value={destination} onChange={e => setDestination(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Departure Time</label>
                  <input type="text" value={departureTime} onChange={e => setDepartureTime(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Seats Available</label>
                  <input type="number" min="1" max="50" value={totalSeats} onChange={e => setTotalSeats(Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 font-bold text-white rounded-xl shadow-lg transition">
                Publish Transport Ride
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
