'use client';

import React, { useState } from 'react';
import {
  Users,
  UserCheck,
  UserPlus,
  Phone,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Clock,
  Heart,
  Shield,
  X,
  Send,
  Plus
} from 'lucide-react';
import { FamilyCircleMember } from '@/types';

interface FamilyCircleCardProps {
  members: FamilyCircleMember[];
  onAddMember: (member: Omit<FamilyCircleMember, 'id' | 'lastUpdated'>) => Promise<void>;
  onUpdateStatus: (id: string, status: FamilyCircleMember['status'], lastLocation?: string) => Promise<void>;
  userDistrict?: string;
}

export const FamilyCircleCard: React.FC<FamilyCircleCardProps> = ({
  members,
  onAddMember,
  onUpdateStatus,
  userDistrict = 'Feni'
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [relativeName, setRelativeName] = useState('');
  const [relationship, setRelationship] = useState<FamilyCircleMember['relationship']>('Mother');
  const [phone, setPhone] = useState('');
  const [medicalNote, setMedicalNote] = useState('');
  const [initialLocation, setInitialLocation] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Status edit inline
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<FamilyCircleMember['status']>('Safe');
  const [newLocation, setNewLocation] = useState('');

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!relativeName || !phone) return;
    setSubmitting(true);
    try {
      await onAddMember({
        citizenId: 'cit-01',
        relativeName,
        relationship,
        phone,
        status: 'Safe',
        lastLocation: initialLocation || 'Home / District Center',
        district: userDistrict,
        medicalNote: medicalNote || undefined
      });
      setShowAddModal(false);
      setRelativeName('');
      setPhone('');
      setMedicalNote('');
      setInitialLocation('');
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveStatus = async (id: string) => {
    await onUpdateStatus(id, newStatus, newLocation.trim() ? newLocation : undefined);
    setEditingId(null);
    setNewLocation('');
  };

  const safeCount = members.filter((m) => m.status === 'Safe').length;
  const needHelpCount = members.filter((m) => m.status === 'Needs Assistance').length;

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-7 space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            <Users className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-gray-900">
              Family Safety Circle Tracker
            </h3>
            <p className="text-xs text-gray-500">
              Private household network &bull; Monitor whereabouts and urgent health needs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-xs flex items-center gap-2">
            <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full text-[11px]">
              {safeCount} Safe
            </span>
            {needHelpCount > 0 && (
              <span className="bg-red-100 text-red-800 font-black px-2.5 py-1 rounded-full text-[11px] animate-pulse">
                {needHelpCount} Need Help
              </span>
            )}
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-kutir-green hover:bg-[#002b1c] text-white rounded-xl text-xs font-bold transition shadow-xs"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Add Member</span>
          </button>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {members.map((member) => {
          const isSafe = member.status === 'Safe';
          const isHelp = member.status === 'Needs Assistance';
          const isEnRoute = member.status === 'En Route';

          return (
            <div
              key={member.id}
              className={`p-4 rounded-2xl border transition space-y-2.5 ${
                isHelp
                  ? 'bg-red-50/70 border-red-200'
                  : isEnRoute
                  ? 'bg-amber-50/70 border-amber-200'
                  : 'bg-gray-50/80 border-gray-100 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-black text-gray-900">{member.relativeName}</h4>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                      {member.relationship}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 font-mono mt-0.5">{member.phone}</p>
                </div>

                {editingId === member.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleSaveStatus(member.id)}
                      className="text-[10px] bg-kutir-green text-white font-bold px-2 py-1 rounded-lg"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-[10px] text-gray-400 hover:text-gray-600 px-1"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(member.id);
                      setNewStatus(member.status);
                      setNewLocation(member.lastLocation);
                    }}
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase transition ${
                      isHelp
                        ? 'bg-red-600 text-white animate-pulse'
                        : isEnRoute
                        ? 'bg-amber-500 text-gray-950 font-bold'
                        : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {member.status} &bull; Edit
                  </button>
                )}
              </div>

              {/* Editing Form */}
              {editingId === member.id ? (
                <div className="p-2.5 bg-white rounded-xl border border-gray-200 space-y-2 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 mb-0.5">Change Status:</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as any)}
                      className="w-full p-1.5 border border-gray-300 rounded-lg text-xs"
                    >
                      <option value="Safe">Safe</option>
                      <option value="Needs Assistance">Needs Assistance</option>
                      <option value="En Route">En Route</option>
                      <option value="Unreachable">Unreachable</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 mb-0.5">Current Location:</label>
                    <input
                      type="text"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      placeholder="e.g. In rescue boat near bypass"
                      className="w-full p-1.5 border border-gray-300 rounded-lg text-xs"
                    />
                  </div>
                </div>
              ) : (
                <div className="text-xs space-y-1 text-gray-600">
                  <p className="flex items-center gap-1.5 text-gray-700">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="truncate">{member.lastLocation}</span>
                  </p>

                  {member.medicalNote && (
                    <p className="text-[11px] text-amber-800 bg-amber-50 p-1.5 rounded-lg flex items-center gap-1 border border-amber-200/60">
                      <Heart className="w-3 h-3 text-red-500 shrink-0" />
                      <span>{member.medicalNote}</span>
                    </p>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-gray-200/50">
                <span className="text-gray-400">Updated: {member.lastUpdated}</span>
                <a
                  href={`tel:${member.phone}`}
                  className="text-kutir-green font-bold flex items-center gap-1 hover:underline"
                >
                  <Phone className="w-3 h-3" />
                  Call Now
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-gray-100 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h4 className="text-base font-black text-gray-900">Add Relative to Safety Circle</h4>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={relativeName}
                  onChange={(e) => setRelativeName(e.target.value)}
                  placeholder="e.g. Selina Akter"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-kutir-green"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Relationship</label>
                  <select
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-kutir-green"
                  >
                    <option value="Mother">Mother</option>
                    <option value="Father">Father</option>
                    <option value="Spouse">Spouse</option>
                    <option value="Brother">Brother</option>
                    <option value="Sister">Sister</option>
                    <option value="Son">Son</option>
                    <option value="Daughter">Daughter</option>
                    <option value="Grandparent">Grandparent</option>
                    <option value="Relative">Relative</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 17XX-XXXXXX"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-kutir-green"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Current Known Location</label>
                <input
                  type="text"
                  value={initialLocation}
                  onChange={(e) => setInitialLocation(e.target.value)}
                  placeholder="e.g. Feni Pilot High School Shelter"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-kutir-green"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Medical or Special Needs (Optional)</label>
                <input
                  type="text"
                  value={medicalNote}
                  onChange={(e) => setMedicalNote(e.target.value)}
                  placeholder="e.g. Diabetics / Needs insulin, Wheelchair"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-kutir-green"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-kutir-green hover:bg-[#002b1c] text-white rounded-xl text-xs font-bold shadow-xs transition"
                >
                  {submitting ? 'Adding...' : 'Add to Circle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
