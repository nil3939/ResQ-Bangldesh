'use client';

import React, { useState, useEffect } from 'react';
import { DisasterMap } from '@/components/map/DisasterMap';
import { EmergencyRequest, Shelter, Hospital, HazardReport, User } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  MapPin,
  Building2,
  Phone,
  AlertTriangle,
  Users,
  Search,
  CheckCircle,
  Clock,
  Compass,
  LifeBuoy,
} from 'lucide-react';

export default function CitizenMapPage() {
  const { selectedDistrict } = useApp();
  const [requests, setRequests] = useState<EmergencyRequest[]>([]);
  const [shelters, setShelters] = useState<Shelter[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [hazards, setHazards] = useState<HazardReport[]>([]);
  const [volunteers, setVolunteers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'shelters' | 'hospitals' | 'sos'>('all');

  useEffect(() => {
    Promise.all([
      fetch('/api/requests').then((r) => r.json()),
      fetch('/api/shelters').then((r) => r.json()),
      fetch('/api/hospitals').then((r) => r.json()),
      fetch('/api/hazards').then((r) => r.json()),
      fetch('/api/volunteers').then((r) => r.json()),
    ]).then(([reqData, shlData, hospData, hazData, volData]) => {
      if (reqData.requests) setRequests(reqData.requests);
      if (shlData.shelters) setShelters(shlData.shelters);
      if (hospData.hospitals) setHospitals(hospData.hospitals);
      if (hazData.hazards) setHazards(hazData.hazards);
      if (volData.volunteers) setVolunteers(volData.volunteers);
    });
  }, []);

  const filteredShelters = shelters.filter(
    (s) =>
      (selectedDistrict === 'All Districts' || s.district.toLowerCase() === selectedDistrict.toLowerCase()) &&
      (searchQuery === '' || s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.location.address.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredHospitals = hospitals.filter(
    (h) =>
      (selectedDistrict === 'All Districts' || h.district.toLowerCase() === selectedDistrict.toLowerCase()) &&
      (searchQuery === '' || h.name.toLowerCase().includes(searchQuery.toLowerCase()) || h.location.address.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-kutir-charcoal">
            National GIS Disaster Map & Safe Zones
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Interactive OpenStreetMap for cyclone shelters, hospital beds, speedboat rescue routes & flood surge zones.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search shelter, hospital, union..."
            className="w-full bg-white border border-gray-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green shadow-xs"
          />
        </div>
      </div>

      {/* Main Map Component */}
      <div className="h-[600px] rounded-3xl overflow-hidden shadow-elevated border border-gray-100">
        <DisasterMap
          requests={requests}
          shelters={filteredShelters}
          hospitals={filteredHospitals}
          hazards={hazards}
          volunteers={volunteers}
          center={[23.6, 91.2]}
          zoom={9}
        />
      </div>

      {/* Shelter and Hospital Directory Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
        {/* Nearest Shelters List */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-soft space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-kutir-green" />
              <span>Cyclone & Flood Shelters ({filteredShelters.length})</span>
            </h3>
            <span className="text-xs font-semibold text-kutir-green">
              {filteredShelters.reduce((acc, s) => acc + s.capacity - s.currentOccupancy, 0)} spaces free
            </span>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {filteredShelters.map((shelter) => {
              const freeSpace = shelter.capacity - shelter.currentOccupancy;
              const occPercent = Math.round((shelter.currentOccupancy / shelter.capacity) * 100);
              return (
                <div
                  key={shelter.id}
                  className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">{shelter.name}</h4>
                      <p className="text-[11px] text-gray-500">📍 {shelter.location.address}</p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        shelter.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : shelter.status === 'Near Capacity'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {shelter.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Occupancy:</span>
                    <strong className="text-kutir-green">
                      {shelter.currentOccupancy} / {shelter.capacity} evacuees ({occPercent}%)
                    </strong>
                  </div>

                  <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${occPercent > 90 ? 'bg-red-500' : 'bg-kutir-green'}`}
                      style={{ width: `${occPercent}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {shelter.facilities.map((fac, i) => (
                      <span key={i} className="text-[10px] bg-white px-2 py-0.5 rounded border border-gray-200 text-gray-600">
                        {fac}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-gray-600 pt-1">
                    <span>Contact: {shelter.contactPerson}</span>
                    <a href={`tel:${shelter.contactPhone}`} className="text-kutir-green font-bold hover:underline">
                      📞 {shelter.contactPhone}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Emergency Hospitals List */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-soft space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <LifeBuoy className="w-5 h-5 text-sky-600" />
              <span>Emergency Hospitals & Trauma Units ({filteredHospitals.length})</span>
            </h3>
            <span className="text-xs font-semibold text-sky-600">
              {filteredHospitals.reduce((acc, h) => acc + h.availableBeds, 0)} beds open
            </span>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {filteredHospitals.map((hosp) => (
              <div
                key={hosp.id}
                className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">{hosp.name}</h4>
                    <p className="text-[11px] text-gray-500">📍 {hosp.location.address}</p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                    {hosp.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="bg-white p-2 rounded-xl border border-gray-200">
                    <span className="text-gray-500 text-[10px] block">General Beds Available</span>
                    <strong className="text-sm text-gray-900">{hosp.availableBeds} / {hosp.totalBeds}</strong>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-gray-200">
                    <span className="text-gray-500 text-[10px] block">ICU Beds Available</span>
                    <strong className="text-sm text-red-600">{hosp.availableIcuBeds} / {hosp.icuBeds}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 pt-1">
                  {hosp.medicalSupplies.map((sup, i) => (
                    <span key={i} className="text-[10px] bg-white px-2 py-0.5 rounded border border-gray-200 text-gray-600">
                      &bull; {sup}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] text-gray-600 pt-1">
                  <span>24/7 Ward HotLine:</span>
                  <a href={`tel:${hosp.emergencyContact}`} className="text-sky-700 font-bold hover:underline">
                    📞 {hosp.emergencyContact}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
