'use client';

import React, { useState, useEffect } from 'react';
import { DisasterAlert } from '@/types';
import { Radio, AlertTriangle, Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import { RouteGuard } from '@/components/auth/RouteGuard';

export default function AdminBroadcastsPage() {
  return (
    <RouteGuard allowedRoles={['admin']} pageTitle="Emergency SMS & Warning Broadcast">
      <AdminBroadcastsContent />
    </RouteGuard>
  );
}

function AdminBroadcastsContent() {
  const [alerts, setAlerts] = useState<DisasterAlert[]>([]);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState<DisasterAlert['severity']>('Severe Warning');
  const [targetDistricts, setTargetDistricts] = useState<string[]>(['Feni', 'Noakhali']);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const fetchAlerts = async () => {
    try {
      const res = await fetch('/api/alerts');
      const data = await res.json();
      if (data.alerts) setAlerts(data.alerts);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          message,
          severity,
          targetDistricts,
          issuedBy: 'National Disaster Operations Center',
        }),
      });
      const data = await res.json();
      if (data.alert) {
        setAlerts((prev) => [data.alert, ...prev]);
        setSuccess(true);
        setTitle('');
        setMessage('');
        setTimeout(() => setSuccess(false), 4000);
      }
    } catch (err) {
      alert('Broadcast failed');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleDistrict = (district: string) => {
    setTargetDistricts((prev) =>
      prev.includes(district) ? prev.filter((d) => d !== district) : [...prev, district]
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-kutir-charcoal">
          National Emergency Broadcast Center
        </h1>
        <p className="text-xs sm:text-sm text-gray-500">
          Push real-time disaster alerts, cyclone warnings, and evacuation instructions to citizens and volunteers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Broadcast Creation Form */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-soft space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Radio className="w-5 h-5 text-red-600 animate-pulse" />
            <h3 className="text-base font-bold text-gray-900">Create National Disaster Alert</h3>
          </div>

          {success && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Broadcast dispatched across target divisions!</span>
            </div>
          )}

          <form onSubmit={handleBroadcast} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Alert Headline / Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Flash Flood Evacuation Notice: Muhuri River Rising Rapidly"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Warning Severity Level</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
              >
                <option value="Advisory">Advisory (Notice)</option>
                <option value="Warning">Warning (Prepare)</option>
                <option value="Severe Warning">Severe Warning (Danger)</option>
                <option value="Evacuation Order">Evacuation Order (Immediate Action)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Target Districts</label>
              <div className="flex flex-wrap gap-1.5">
                {['Feni', 'Noakhali', 'Sylhet', 'Sunamganj', 'Chittagong', 'Kurigram', 'Dhaka', 'Cox\'s Bazar'].map(
                  (d) => {
                    const isSelected = targetDistricts.includes(d);
                    return (
                      <button
                        type="button"
                        key={d}
                        onClick={() => toggleDistrict(d)}
                        className={`text-xs px-2.5 py-1 rounded-xl font-semibold border transition ${
                          isSelected
                            ? 'bg-red-600 text-white border-red-600'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Emergency Instructions Message
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Instruct citizens to move to high-ground school shelters, secure drinking water, and contact 999/1090..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Broadcasting...' : 'TRANSMIT REAL-TIME EMERGENCY BROADCAST'}</span>
            </button>
          </form>
        </div>

        {/* Right: Active Broadcasts History */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Active Broadcast Archive ({alerts.length})
          </h3>

          <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
            {alerts.map((al) => (
              <div
                key={al.id}
                className="bg-white p-5 rounded-3xl border border-gray-100 shadow-soft space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      al.severity === 'Evacuation Order'
                        ? 'bg-red-100 text-red-800'
                        : al.severity === 'Severe Warning'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {al.severity}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">
                    {new Date(al.broadcastTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-gray-900">{al.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{al.message}</p>

                <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
                  <span>Target: <strong>{al.targetDistricts.join(', ')}</strong></span>
                  <span>Issued By: {al.issuedBy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
