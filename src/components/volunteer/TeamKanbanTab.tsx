'use client';

import React, { useState, useEffect } from 'react';
import { Users, Plus, CheckCircle2, Clock, AlertCircle, ArrowRight, X } from 'lucide-react';
import { VolunteerTeam, KanbanTask } from '@/types';
import { useApp } from '@/context/AppContext';

export function TeamKanbanTab() {
  const { currentUser } = useApp();
  const [teams, setTeams] = useState<VolunteerTeam[]>([]);
  const [selectedTeam, setSelectedTeam] = useState<VolunteerTeam | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form states
  const [teamName, setTeamName] = useState('');
  const [missionTitle, setMissionTitle] = useState('Parshuram Flash Flood Water Rescue');
  const [maxMembers, setMaxMembers] = useState(8);

  useEffect(() => {
    fetch('/api/volunteer/teams')
      .then(res => res.json())
      .then(data => {
        if (data.teams) {
          setTeams(data.teams);
          if (data.teams.length > 0) setSelectedTeam(data.teams[0]);
        }
      })
      .catch(console.error);
  }, []);

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    try {
      const res = await fetch('/api/volunteer/teams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: teamName || 'Chittagong Rapid Response Unit',
          missionId: 'req-fen-01',
          missionTitle,
          leaderId: currentUser.id,
          leaderName: currentUser.name,
          district: currentUser.district || 'Chittagong',
          requiredRoles: ['First Aid', 'Boat Operator', 'Rescue Specialist'],
          memberIds: [currentUser.id],
          maxMembers
        })
      });
      const data = await res.json();
      if (data.team) {
        setTeams(prev => [data.team, ...prev]);
        setSelectedTeam(data.team);
        setShowCreateModal(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const moveTask = async (teamId: string, taskId: string, nextStatus: KanbanTask['status']) => {
    try {
      await fetch('/api/volunteer/teams', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teamId, taskId, status: nextStatus })
      });
      setTeams(prev => prev.map(t => {
        if (t.id === teamId) {
          return {
            ...t,
            kanbanTasks: t.kanbanTasks.map(k => k.id === taskId ? { ...k, status: nextStatus } : k)
          };
        }
        return t;
      }));
      if (selectedTeam && selectedTeam.id === teamId) {
        setSelectedTeam(prev => prev ? {
          ...prev,
          kanbanTasks: prev.kanbanTasks.map(k => k.id === taskId ? { ...k, status: nextStatus } : k)
        } : null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const columns: KanbanTask['status'][] = ['Backlog', 'In Progress', 'Field Verification', 'Done'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-400" />
            <span>Volunteer Teams & Kanban Field Task Pipeline</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">Form rescue squads, recruit members with specific skills, and manage tactical mission tasks.</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl text-xs shadow-lg transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Team</span>
        </button>
      </div>

      {/* Team Selection Bar */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2">
        {teams.map(t => (
          <button
            key={t.id}
            onClick={() => setSelectedTeam(t)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition border ${
              selectedTeam?.id === t.id
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
            }`}
          >
            {t.name} ({t.memberIds.length}/{t.maxMembers})
          </button>
        ))}
      </div>

      {/* Kanban Board Grid */}
      {selectedTeam && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map(col => {
            const colTasks = selectedTeam.kanbanTasks.filter(k => k.status === col);
            return (
              <div key={col} className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-xl flex flex-col h-[500px]">
                <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
                  <h3 className="text-xs font-extrabold text-slate-200 uppercase tracking-wider">{col}</h3>
                  <span className="text-xs font-bold bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full">{colTasks.length}</span>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                  {colTasks.map(task => (
                    <div key={task.id} className="bg-slate-800/90 border border-slate-700/60 rounded-2xl p-3.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                          task.urgency === 'Critical' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                        }`}>
                          {task.urgency}
                        </span>
                        {task.assignedTo && <span className="text-[10px] text-slate-400 truncate max-w-[100px]">{task.assignedTo}</span>}
                      </div>

                      <p className="font-semibold text-white">{task.title}</p>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
                        {col !== 'Backlog' && (
                          <button
                            onClick={() => moveTask(selectedTeam.id, task.id, columns[columns.indexOf(col) - 1])}
                            className="text-[10px] text-slate-400 hover:text-slate-200"
                          >
                            ← Prev
                          </button>
                        )}
                        {col !== 'Done' && (
                          <button
                            onClick={() => moveTask(selectedTeam.id, task.id, columns[columns.indexOf(col) + 1])}
                            className="text-[10px] text-emerald-400 hover:text-emerald-300 font-bold ml-auto"
                          >
                            Next →
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Team Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-5 text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">Create Rescue Team</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleCreateTeam} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Team Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chattogram Rescue Squad"
                  value={teamName}
                  onChange={e => setTeamName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Assigned Mission</label>
                <input
                  type="text"
                  required
                  value={missionTitle}
                  onChange={e => setMissionTitle(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Max Members Capacity</label>
                <input
                  type="number"
                  min="2"
                  max="20"
                  value={maxMembers}
                  onChange={e => setMaxMembers(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <button type="submit" className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 font-bold text-white rounded-xl shadow-lg transition">
                Create Team & Invite Members
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
