'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { DisasterMap } from '@/components/map/DisasterMap';
import {
  Shield,
  AlertTriangle,
  Users,
  Activity,
  Package,
  Building2,
  LifeBuoy,
  Radio,
  ArrowRight,
  ShieldAlert,
  Bot,
  UserCheck,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { EmergencyRequest, Shelter, Hospital, ReliefResource, User } from '@/types';
import { RouteGuard } from '@/components/auth/RouteGuard';

export default function AdminDashboardPage() {
  return (
    <RouteGuard allowedRoles={['admin']} pageTitle="National Emergency Operations Center (Admin)">
      <AdminDashboardContent />
    </RouteGuard>
  );
}

function AdminDashboardContent() {
  const { selectedDistrict } = useApp();
  const [requests, setRequests] = useState<EmergencyRequest[]>([]);
  const [shelters, setShelters] = useState<Shelter[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [resources, setResources] = useState<ReliefResource[]>([]);
  const [volunteers, setVolunteers] = useState<User[]>([]);
  const [selectedReqForAssign, setSelectedReqForAssign] = useState<EmergencyRequest | null>(null);

  const fetchData = async () => {
    try {
      const [reqData, shlData, hospData, resData, volData] = await Promise.all([
        fetch('/api/requests').then((r) => r.json()),
        fetch('/api/shelters').then((r) => r.json()),
        fetch('/api/hospitals').then((r) => r.json()),
        fetch('/api/resources').then((r) => r.json()),
        fetch('/api/volunteers').then((r) => r.json()),
      ]);

      if (reqData.requests) setRequests(reqData.requests);
      if (shlData.shelters) setShelters(shlData.shelters);
      if (hospData.hospitals) setHospitals(hospData.hospitals);
      if (resData.resources) setResources(resData.resources);
      if (volData.volunteers) setVolunteers(volData.volunteers);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const assignVolunteer = async (requestId: string, volunteer: User) => {
    try {
      const res = await fetch(`/api/requests/${requestId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'Volunteer Assigned',
          assignedVolunteerId: volunteer.id,
          assignedVolunteerName: volunteer.name,
          assignedVolunteerPhone: volunteer.phone,
          assignedTeam: `${volunteer.district} Rapid Disaster Team`,
          estimatedResponseTimeMinutes: 25,
        }),
      });
      const data = await res.json();
      if (data.request) {
        setRequests((prev) => prev.map((r) => (r.id === data.request.id ? data.request : r)));
        setSelectedReqForAssign(null);
        alert(`Assigned ${volunteer.name} to Request ${requestId}`);
      }
    } catch (err) {
      alert('Assignment failed');
    }
  };

  const criticalQueue = requests.filter((r) => r.finalPriority === 'Critical' && r.status !== 'Completed');
  const activeMissions = requests.filter((r) => r.status === 'In Progress' || r.status === 'Volunteer Assigned');
  const availableVolunteers = volunteers.filter((v) => v.availability === 'Available' || v.availability === 'On Emergency Duty');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Quick Action Buttons */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full mb-2">
            <Shield className="w-3.5 h-3.5" />
            <span>National Emergency Command & Operations</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900">Admin Central Controller</h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Automated AI triage, GIS command map, volunteer dispatch matching & AI Cyber Defense.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/broadcasts"
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-2xl shadow-sm transition"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Broadcast Disaster Alert</span>
          </Link>

          <Link
            href="/admin/resources"
            className="flex items-center gap-2 bg-kutir-green hover:bg-kutir-greenLight text-white font-bold text-xs px-4 py-2.5 rounded-2xl shadow-sm transition"
          >
            <Package className="w-3.5 h-3.5" />
            <span>Relief Logistics Stock</span>
          </Link>

          <Link
            href="/admin/security"
            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2.5 rounded-2xl shadow-sm transition"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Cyber Defense Hub</span>
          </Link>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-soft">
          <span className="text-xs font-semibold text-gray-500">Total Requests</span>
          <div className="text-2xl font-black text-gray-900 mt-1">{requests.length}</div>
          <span className="text-[10px] text-gray-400">All districts</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-soft">
          <span className="text-xs font-semibold text-gray-500">Critical SOS</span>
          <div className="text-2xl font-black text-red-600 mt-1">{criticalQueue.length}</div>
          <span className="text-[10px] text-red-500 font-semibold">Immediate boat evac</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-soft">
          <span className="text-xs font-semibold text-gray-500">Active Missions</span>
          <div className="text-2xl font-black text-kutir-green mt-1">{activeMissions.length}</div>
          <span className="text-[10px] text-kutir-green font-semibold">Responders en route</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-soft">
          <span className="text-xs font-semibold text-gray-500">Active Shelters</span>
          <div className="text-2xl font-black text-gray-900 mt-1">{shelters.length}</div>
          <span className="text-[10px] text-gray-400">Flood & cyclone camps</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-soft">
          <span className="text-xs font-semibold text-gray-500">Hospital ICU Beds</span>
          <div className="text-2xl font-black text-sky-600 mt-1">
            {hospitals.reduce((acc, h) => acc + h.availableIcuBeds, 0)}
          </div>
          <span className="text-[10px] text-sky-500 font-semibold">Ready for trauma</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-soft">
          <span className="text-xs font-semibold text-gray-500">Field Volunteers</span>
          <div className="text-2xl font-black text-gray-900 mt-1">{volunteers.length}</div>
          <span className="text-[10px] text-gray-400">{availableVolunteers.length} available now</span>
        </div>
      </div>

      {/* Main Admin GIS Tactical Command Map */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">National Tactical Command GIS Map</h2>
            <p className="text-xs text-gray-500">
              Live layers: Disaster zones, citizen SOS beacons, volunteer speedboats, road blocks, and shelters.
            </p>
          </div>
          <span className="bg-kutir-mint text-kutir-green text-xs font-bold px-3 py-1 rounded-full">
            Real-time Sync Active
          </span>
        </div>

        <div className="h-[480px] rounded-2xl overflow-hidden border border-gray-100">
          <DisasterMap
            requests={requests}
            shelters={shelters}
            hospitals={hospitals}
            volunteers={volunteers}
            center={[23.685, 91.2]}
            zoom={9}
          />
        </div>
      </div>

      {/* Emergency Request Management & Smart Volunteer Dispatch */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Request Queue with AI Priority Scoring */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-soft space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-gray-900">Emergency Dispatch & Triage Queue</h3>
              <p className="text-xs text-gray-500">Review AI priority scores and match suitable volunteers</p>
            </div>
            <span className="text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full">
              {criticalQueue.length} Critical Cases
            </span>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {requests.map((r) => (
              <div
                key={r.id}
                onClick={() => setSelectedReqForAssign(r)}
                className={`p-4 rounded-2xl border transition cursor-pointer space-y-2 ${
                  selectedReqForAssign?.id === r.id
                    ? 'bg-kutir-mint/30 border-kutir-green shadow-xs'
                    : 'bg-gray-50 hover:bg-gray-100/70 border-gray-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                        r.finalPriority === 'Critical'
                          ? 'bg-red-600 text-white'
                          : r.finalPriority === 'High'
                          ? 'bg-amber-500 text-white'
                          : 'bg-blue-500 text-white'
                      }`}
                    >
                      {r.finalPriority}
                    </span>
                    <span className="text-xs font-bold text-gray-900">
                      {r.category} SOS &bull; {r.affectedPeople} People
                    </span>
                  </div>

                  <span className="text-[11px] font-bold text-kutir-green bg-white px-2 py-0.5 rounded border border-gray-200">
                    {r.status}
                  </span>
                </div>

                <p className="text-xs text-gray-600">"{r.description}"</p>

                <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1 border-t border-gray-200/60">
                  <span>Citizen: {r.citizenName} ({r.citizenPhone}) &bull; {r.location.district}</span>
                  <span className="font-semibold text-emerald-800">
                    AI Confidence: {Math.round(r.aiPriority.confidence * 100)}%
                  </span>
                </div>

                {r.assignedVolunteerName && (
                  <div className="text-[11px] text-kutir-green font-semibold bg-emerald-50 px-2 py-1 rounded">
                    Assigned: {r.assignedVolunteerName} ({r.assignedVolunteerPhone})
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Smart Volunteer Matching & Dispatch Recommendation */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-soft space-y-4">
          <div className="border-b border-gray-100 pb-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-kutir-green" />
              <span>Smart Volunteer Dispatch</span>
            </h3>
            <p className="text-xs text-gray-500">
              Matches closest volunteer based on Location + Skills + Duty Availability
            </p>
          </div>

          {selectedReqForAssign ? (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-2xl text-xs space-y-1">
                <span className="text-gray-500 font-bold block">Selected SOS Target:</span>
                <strong className="text-sm text-gray-900 block">
                  {selectedReqForAssign.category} &bull; {selectedReqForAssign.location.address}
                </strong>
                <p className="text-gray-600">Severity: {selectedReqForAssign.finalPriority} &bull; {selectedReqForAssign.affectedPeople} victims</p>
              </div>

              <h4 className="text-xs font-bold text-gray-700">Recommended Responders:</h4>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {availableVolunteers.map((vol) => (
                  <div
                    key={vol.id}
                    className="p-3.5 rounded-2xl border border-gray-200 hover:border-kutir-green bg-white space-y-2 transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={vol.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100'}
                          alt={vol.name}
                          className="w-8 h-8 rounded-xl object-cover"
                        />
                        <div>
                          <strong className="text-xs text-gray-900 block">{vol.name}</strong>
                          <span className="text-[10px] text-gray-500">{vol.district} &bull; Rating: ⭐ {vol.stats?.rating}</span>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full">
                        {vol.availability}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {(vol.skills || []).map((sk, i) => (
                        <span key={i} className="text-[9px] bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded">
                          {sk}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => assignVolunteer(selectedReqForAssign.id, vol)}
                      className="w-full bg-kutir-green hover:bg-kutir-greenLight text-white font-bold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1.5"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Dispatch to Mission</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-gray-500 bg-gray-50 rounded-2xl">
              Click any emergency SOS request from the left queue to see optimal volunteer matches.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
