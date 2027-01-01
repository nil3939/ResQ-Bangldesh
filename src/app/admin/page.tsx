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
  Download,
  Printer,
  MapPin,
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

  const handleExportCsv = () => {
    const headers = ['ID', 'Category', 'Priority', 'Status', 'Affected People', 'District', 'Address', 'Citizen', 'Phone', 'Assigned Volunteer', 'Lat', 'Lng'];
    const escapeCsv = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = requests.map((r) =>
      [
        r.id,
        r.category,
        r.finalPriority,
        r.status,
        r.affectedPeople,
        r.location.district,
        r.location.address,
        r.citizenName,
        r.citizenPhone,
        r.assignedVolunteerName || 'Unassigned',
        r.location.lat,
        r.location.lng,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `last-hope-relief-report-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#24352F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Header & Quick Action Buttons */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E9E6DE] shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#E8EFE7] text-[#24352F] border border-[#D4E0D2] text-xs font-semibold px-3 py-1 rounded-lg mb-2.5">
              <Shield className="w-3.5 h-3.5 text-[#527563]" />
              <span>National Emergency Command &amp; Operations</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#24352F] tracking-tight">Admin Central Controller</h1>
            <p className="text-xs sm:text-sm text-[#636E66] mt-1">
              Automated AI triage, GIS command map, volunteer dispatch matching &amp; AI Cyber Defense.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/admin/broadcasts"
              className="flex items-center gap-2 bg-[#D85B52] hover:bg-[#C24A41] text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-colors"
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Broadcast Disaster Alert</span>
            </Link>

            <Link
              href="/admin/resources"
              className="flex items-center gap-2 bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-colors"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Relief Logistics Stock</span>
            </Link>

            <Link
              href="/admin/security"
              className="flex items-center gap-2 bg-[#FAF8F4] hover:bg-[#FCECEB] text-[#B8433B] border border-[#F2C6C3] font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#D85B52]" />
              <span>Cyber Defense Hub</span>
            </Link>

            <button
              type="button"
              onClick={handleExportCsv}
              className="flex items-center gap-1.5 bg-[#E8EFE7] hover:bg-[#DCE7DA] text-[#24352F] border border-[#D4E0D2] font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#527563]" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 bg-white hover:bg-[#F4F1EA] text-[#24352F] border border-[#E9E6DE] font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-[#527563]" />
              <span>PDF Report</span>
            </button>
          </div>
        </div>

        {/* KPI Overview Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-[#E9E6DE] shadow-card">
            <span className="text-xs font-medium text-[#636E66]">Total Requests</span>
            <div className="text-2xl font-bold text-[#24352F] mt-1 tabular-nums">{requests.length}</div>
            <span className="text-[11px] text-[#778078]">All districts</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E9E6DE] shadow-card">
            <span className="text-xs font-medium text-[#636E66]">Critical SOS</span>
            <div className="text-2xl font-bold text-[#D85B52] mt-1 tabular-nums">{criticalQueue.length}</div>
            <span className="text-[11px] text-[#B8433B] font-medium">Immediate boat evac</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E9E6DE] shadow-card">
            <span className="text-xs font-medium text-[#636E66]">Active Missions</span>
            <div className="text-2xl font-bold text-[#527563] mt-1 tabular-nums">{activeMissions.length}</div>
            <span className="text-[11px] text-[#527563] font-medium">Responders en route</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E9E6DE] shadow-card">
            <span className="text-xs font-medium text-[#636E66]">Active Shelters</span>
            <div className="text-2xl font-bold text-[#24352F] mt-1 tabular-nums">{shelters.length}</div>
            <span className="text-[11px] text-[#778078]">Flood &amp; cyclone camps</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E9E6DE] shadow-card">
            <span className="text-xs font-medium text-[#636E66]">Hospital ICU Beds</span>
            <div className="text-2xl font-bold text-[#4F7A8C] mt-1 tabular-nums">
              {hospitals.reduce((acc, h) => acc + h.availableIcuBeds, 0)}
            </div>
            <span className="text-[11px] text-[#4F7A8C] font-medium">Ready for trauma</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E9E6DE] shadow-card">
            <span className="text-xs font-medium text-[#636E66]">Field Volunteers</span>
            <div className="text-2xl font-bold text-[#24352F] mt-1 tabular-nums">{volunteers.length}</div>
            <span className="text-[11px] text-[#778078]">{availableVolunteers.length} available now</span>
          </div>
        </div>

        {/* Main Admin GIS Tactical Command Map */}
        <div className="bg-white p-6 rounded-2xl border border-[#E9E6DE] shadow-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#24352F]">National Tactical Command GIS Map</h2>
              <p className="text-xs text-[#636E66]">
                Live layers: Disaster zones, citizen SOS beacons, volunteer speedboats, road blocks, and shelters.
              </p>
            </div>
            <span className="bg-[#E8EFE7] text-[#24352F] border border-[#D4E0D2] text-xs font-semibold px-3 py-1 rounded-lg">
              Real-time Sync Active
            </span>
          </div>

          <div className="h-[480px] rounded-2xl overflow-hidden border border-[#E9E6DE]">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Request Queue with AI Priority Scoring */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-7 rounded-2xl border border-[#E9E6DE] shadow-card space-y-4">
            <div className="flex items-center justify-between border-b border-[#E9E6DE] pb-3.5">
              <div>
                <h3 className="text-base font-bold text-[#24352F]">Emergency Dispatch &amp; Triage Queue</h3>
                <p className="text-xs text-[#636E66]">Review AI priority scores and match suitable volunteers</p>
              </div>
              <span className="text-xs font-semibold text-[#B8433B] bg-[#FCECEB] border border-[#F2C6C3] px-2.5 py-1 rounded-lg">
                {criticalQueue.length} Critical Cases
              </span>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {requests.map((r) => (
                <div
                  key={r.id}
                  onClick={() => setSelectedReqForAssign(r)}
                  className={`p-4 rounded-xl border transition-colors cursor-pointer space-y-2 ${
                    selectedReqForAssign?.id === r.id
                      ? 'bg-[#EDF4EF] border-[#527563]'
                      : 'bg-[#FAF8F4] hover:bg-[#F4F1EA] border-[#E9E6DE]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                          r.finalPriority === 'Critical'
                            ? 'bg-[#FCECEB] text-[#B8433B] border-[#F2C6C3]'
                            : r.finalPriority === 'High'
                            ? 'bg-[#FBF3E4] text-[#9E6B1E] border-[#EBD5B0]'
                            : 'bg-[#E8EFE7] text-[#24352F] border-[#D4E0D2]'
                        }`}
                      >
                        {r.finalPriority}
                      </span>
                      <span className="text-xs font-bold text-[#24352F]">
                        {r.category} SOS &bull; {r.affectedPeople} People
                      </span>
                    </div>

                    <span className="text-[11px] font-semibold text-[#527563] bg-white px-2 py-0.5 rounded-md border border-[#E9E6DE]">
                      {r.status}
                    </span>
                  </div>

                  <p className="text-xs text-[#636E66]">&ldquo;{r.description}&rdquo;</p>

                  <div className="flex items-center justify-between text-[11px] text-[#778078] pt-1.5 border-t border-[#E9E6DE]">
                    <span>Citizen: {r.citizenName} ({r.citizenPhone}) &bull; {r.location.district}</span>
                    <span className="font-semibold text-[#527563]">
                      AI Confidence: {Math.round(r.aiPriority.confidence * 100)}%
                    </span>
                  </div>

                  {r.assignedVolunteerName && (
                    <div className="text-[11px] text-[#24352F] font-medium bg-[#E8EFE7] border border-[#D4E0D2] px-2.5 py-1 rounded-lg">
                      Assigned: <strong>{r.assignedVolunteerName}</strong> ({r.assignedVolunteerPhone})
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Smart Volunteer Matching & Dispatch Recommendation */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-2xl border border-[#E9E6DE] shadow-card space-y-4">
            <div className="border-b border-[#E9E6DE] pb-3.5">
              <h3 className="text-base font-bold text-[#24352F] flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#527563]" />
                <span>Smart Volunteer Dispatch</span>
              </h3>
              <p className="text-xs text-[#636E66]">
                Matches closest volunteer based on Location + Skills + Duty Availability
              </p>
            </div>

            {selectedReqForAssign ? (
              <div className="space-y-4">
                <div className="bg-[#FAF8F4] border border-[#E9E6DE] p-4 rounded-xl text-xs space-y-1">
                  <span className="text-[#778078] font-semibold block">Selected SOS Target:</span>
                  <strong className="text-sm text-[#24352F] block">
                    {selectedReqForAssign.category} &bull; {selectedReqForAssign.location.address}
                  </strong>
                  <p className="text-[#636E66]">
                    Severity: {selectedReqForAssign.finalPriority} &bull; {selectedReqForAssign.affectedPeople} victims
                  </p>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${selectedReqForAssign.location.lat},${selectedReqForAssign.location.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 bg-white hover:bg-[#E8EFE7] text-[#24352F] border border-[#E9E6DE] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#527563]" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>

                <h4 className="text-xs font-semibold text-[#24352F]">Recommended Responders:</h4>

                <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                  {availableVolunteers.map((vol) => (
                    <div
                      key={vol.id}
                      className="p-3.5 rounded-xl border border-[#E9E6DE] hover:border-[#A7B9A5] bg-[#FAF8F4] space-y-2.5 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={vol.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100'}
                            alt={vol.name}
                            className="w-8 h-8 rounded-lg object-cover border border-[#E9E6DE]"
                          />
                          <div>
                            <strong className="text-xs text-[#24352F] block">{vol.name}</strong>
                            <span className="text-[11px] text-[#778078]">{vol.district} &bull; Rating: {vol.stats?.rating}</span>
                          </div>
                        </div>

                        <span className="text-[10px] font-semibold bg-[#EBF3ED] text-[#3F6B4E] border border-[#CBE0D1] px-2 py-0.5 rounded-md">
                          {vol.availability}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {(vol.skills || []).map((sk, i) => (
                          <span key={i} className="text-[10px] bg-white border border-[#E9E6DE] text-[#636E66] px-2 py-0.5 rounded-md">
                            {sk}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => assignVolunteer(selectedReqForAssign.id, vol)}
                        className="w-full bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs py-2 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Dispatch to Mission</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-[#778078] bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl">
                Click any emergency SOS request from the left queue to see optimal volunteer matches.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
