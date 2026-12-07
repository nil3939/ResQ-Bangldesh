'use client';

import React, { useState, useEffect } from 'react';
import { AlertTriangle, MapPin, Users, Phone, Navigation, CheckCircle2, Clock, Shield, ArrowRight, Camera, Upload } from 'lucide-react';
import { EmergencyRequest } from '@/types';
import { useApp } from '@/context/AppContext';

export function MissionsHubTab() {
  const { currentUser } = useApp();
  const [requests, setRequests] = useState<EmergencyRequest[]>([]);
  const [activeTab, setActiveTab] = useState<'available' | 'ongoing' | 'completed'>('available');
  const [selectedMission, setSelectedMission] = useState<EmergencyRequest | null>(null);
  const [gpsSharing, setGpsSharing] = useState(false);

  useEffect(() => {
    fetch('/api/requests')
      .then(res => res.json())
      .then(data => {
        if (data.requests) setRequests(data.requests);
      })
      .catch(console.error);
  }, []);

  const availableMissions = requests.filter(r => r.status === 'Submitted' || r.status === 'Accepted');
  const ongoingMissions = requests.filter(r => r.assignedVolunteerId === currentUser?.id && r.status === 'In Progress');
  const completedMissions = requests.filter(r => r.assignedVolunteerId === currentUser?.id && r.status === 'Completed');

  const handleAcceptMission = async (reqId: string) => {
    if (!currentUser) return;
    try {
      const res = await fetch(`/api/requests/${reqId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'In Progress',
          assignedVolunteerId: currentUser.id,
          assignedVolunteerName: currentUser.name,
          assignedVolunteerPhone: currentUser.phone,
          assignedTeam: 'Volunteer Rapid Response Unit'
        })
      });
      const data = await res.json();
      if (data.request) {
        setRequests(prev => prev.map(r => r.id === reqId ? data.request : r));
        setActiveTab('ongoing');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Urgent Emergency Alert Card */}
      <div className="bg-gradient-to-r from-red-950/80 via-slate-900 to-slate-900 border-2 border-red-500/60 rounded-3xl p-6 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-red-500/20 border border-red-500/40 rounded-2xl text-red-400 animate-pulse">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black bg-red-600 text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  URGENT DISASTER ALERT
                </span>
                <span className="text-xs font-semibold text-red-300">Distance: 4.2 km away</span>
              </div>
              <h3 className="text-xl font-extrabold text-white mt-1">Parshuram Flash Flood Inundation Surge</h3>
              <p className="text-xs text-slate-300 mt-1">
                Required Skills: <span className="text-emerald-400 font-semibold">Boat Operator, First Aid Triage, Water Rescue</span> • 20 Volunteers Needed Immediately.
              </p>
            </div>
          </div>
          <button
            onClick={() => availableMissions.length > 0 && handleAcceptMission(availableMissions[0].id)}
            className="px-6 py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl text-xs shadow-xl shadow-red-950/50 transition flex items-center justify-center gap-2"
          >
            <span>Quick Respond & Deploy</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-900 p-1.5 rounded-2xl border border-slate-800 max-w-md">
        <button
          onClick={() => setActiveTab('available')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition ${
            activeTab === 'available' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Available ({availableMissions.length})
        </button>
        <button
          onClick={() => setActiveTab('ongoing')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition ${
            activeTab === 'ongoing' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          My Ongoing ({ongoingMissions.length})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition ${
            activeTab === 'completed' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Completed ({completedMissions.length})
        </button>
      </div>

      {/* Mission Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {(activeTab === 'available' ? availableMissions : activeTab === 'ongoing' ? ongoingMissions : completedMissions).map((req) => (
          <div key={req.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl flex flex-col justify-between hover:border-slate-700 transition">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">
                  {req.finalPriority} Priority
                </span>
                <span className="text-xs text-slate-400 font-mono">{req.location.district}</span>
              </div>
              <h3 className="font-bold text-white text-base mb-1">{req.category} Emergency Relief</h3>
              <p className="text-xs text-slate-300 line-clamp-2 mb-3">{req.description}</p>
              
              <div className="text-xs text-slate-400 space-y-1 mb-4 bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-emerald-400" /> {req.location.address}</p>
                <p className="flex items-center gap-2"><Users className="w-3.5 h-3.5 text-blue-400" /> {req.affectedPeople} People Affected</p>
                <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-amber-400" /> {req.citizenName} ({req.citizenPhone})</p>
              </div>
            </div>

            {activeTab === 'available' && (
              <button
                onClick={() => handleAcceptMission(req.id)}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs transition flex items-center justify-center gap-2"
              >
                <span>Accept Mission</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {activeTab === 'ongoing' && (
              <div className="space-y-2">
                <button
                  onClick={() => setGpsSharing(!gpsSharing)}
                  className={`w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition ${
                    gpsSharing ? 'bg-blue-600/30 border-blue-500 text-blue-300' : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5 text-blue-400" />
                  <span>{gpsSharing ? 'Broadcasting Live GPS Location' : 'Start Live GPS Broadcast'}</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
