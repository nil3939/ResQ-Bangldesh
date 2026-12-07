'use client';

import React, { useState } from 'react';
import {
  Waves,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Send,
  Plus,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { CrowdsourcedWaterDepth, WaterDepthTag } from '@/types';

interface WaterDepthReporterProps {
  reports: CrowdsourcedWaterDepth[];
  onReportSubmit: (report: {
    locationArea: string;
    depthTag: WaterDepthTag;
    trend: 'Rising' | 'Falling' | 'Steady';
    notes?: string;
  }) => Promise<void>;
  userDistrict?: string;
}

export const WaterDepthReporter: React.FC<WaterDepthReporterProps> = ({
  reports,
  onReportSubmit,
  userDistrict = 'Feni'
}) => {
  const [selectedTag, setSelectedTag] = useState<WaterDepthTag>('Knee-deep (1.5 ft)');
  const [locationArea, setLocationArea] = useState('');
  const [trend, setTrend] = useState<'Rising' | 'Falling' | 'Steady'>('Rising');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const depthOptions: { tag: WaterDepthTag; height: string; color: string; desc: string }[] = [
    { tag: 'Ankle-deep (0.5 ft)', height: '0.5 ft / 15 cm', color: 'bg-blue-100 text-blue-800 border-blue-200', desc: 'Pedestrians can wade, light vehicles passing' },
    { tag: 'Knee-deep (1.5 ft)', height: '1.5 ft / 45 cm', color: 'bg-cyan-100 text-cyan-800 border-cyan-200', desc: 'Motorcycles & auto-rickshaws stalled' },
    { tag: 'Waist-deep (3.0 ft)', height: '3.0 ft / 90 cm', color: 'bg-amber-100 text-amber-800 border-amber-300', desc: 'Engine boats required, power lines submerged' },
    { tag: 'Chest-deep (4.5 ft)', height: '4.5 ft / 135 cm', color: 'bg-orange-100 text-orange-900 border-orange-300', desc: 'Severe flooding, ground floor uninhabitable' },
    { tag: 'Submerged / Roof-level (8+ ft)', height: '8+ ft / 2.5m+', color: 'bg-red-100 text-red-900 border-red-300', desc: 'Critical disaster, rooftop evacuation mandatory' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!locationArea.trim()) return;

    setSubmitting(true);
    try {
      await onReportSubmit({
        locationArea,
        depthTag: selectedTag,
        trend,
        notes: notes.trim() ? notes : undefined
      });
      setSuccess(true);
      setLocationArea('');
      setNotes('');
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-7 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center font-bold">
            <Waves className="w-6 h-6 text-cyan-600" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-gray-900">
              Crowdsourced Street Water Depth
            </h3>
            <p className="text-xs text-gray-500">
              1-tap street inundation report &bull; Aids boat navigation and emergency dispatch
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-cyan-800 bg-cyan-50 px-3 py-1 rounded-full uppercase tracking-wider">
          {userDistrict} Sector
        </span>
      </div>

      {success && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Your water depth report has been logged and published to the district rescue grid!</span>
        </div>
      )}

      {/* Interactive Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-2">
            Select Street Water Height:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {depthOptions.map((opt) => {
              const isSelected = selectedTag === opt.tag;
              return (
                <button
                  type="button"
                  key={opt.tag}
                  onClick={() => setSelectedTag(opt.tag)}
                  className={`p-3 rounded-2xl border text-left transition relative ${
                    isSelected
                      ? 'bg-kutir-green text-white border-kutir-green shadow-md scale-102'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-200'
                  }`}
                >
                  <span className={`text-[10px] font-extrabold block ${isSelected ? 'text-kutir-mint' : 'text-gray-500'}`}>
                    {opt.height}
                  </span>
                  <span className="text-xs font-black block mt-0.5 leading-tight">
                    {opt.tag.split(' (')[0]}
                  </span>
                  <p className={`text-[9px] mt-1 line-clamp-2 ${isSelected ? 'text-gray-200' : 'text-gray-400'}`}>
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6">
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Exact Street / Landmark Location
            </label>
            <input
              type="text"
              required
              value={locationArea}
              onChange={(e) => setLocationArea(e.target.value)}
              placeholder="e.g. Trunk Road near Post Office, Feni Sadar"
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-kutir-green"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="block text-xs font-bold text-gray-700 mb-1">Water Trend</label>
            <select
              value={trend}
              onChange={(e) => setTrend(e.target.value as any)}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-kutir-green font-semibold"
            >
              <option value="Rising">Rising Rapidly</option>
              <option value="Steady">Steady / Stagnant</option>
              <option value="Falling">Falling / Receding</option>
            </select>
          </div>

          <div className="sm:col-span-3 flex items-end">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-cyan-700 hover:bg-cyan-800 text-white rounded-xl text-xs font-extrabold shadow-sm transition flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? 'Submitting...' : 'Post Depth'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Community Depth Stream */}
      <div className="space-y-2.5 pt-3 border-t border-gray-100">
        <h4 className="text-xs font-black text-gray-800 uppercase tracking-wider">
          Recent Community Reports in {userDistrict} ({reports.length})
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
          {reports.map((rep) => (
            <div
              key={rep.id}
              className="p-3 rounded-2xl bg-gray-50 border border-gray-100 flex items-start justify-between gap-2 text-xs"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-gray-900 truncate">{rep.locationArea}</span>
                  {rep.verifiedByResponders && (
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-md flex items-center gap-0.5 shrink-0">
                      <ShieldCheck className="w-2.5 h-2.5" />
                      Verified
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-[11px] text-gray-500">
                  <span className="font-mono font-bold text-cyan-800 bg-cyan-100/60 px-2 py-0.5 rounded-full">
                    {rep.depthTag}
                  </span>
                  <span className="flex items-center gap-1">
                    {rep.trend === 'Rising' ? (
                      <ArrowUpRight className="w-3 h-3 text-red-600" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3 text-emerald-600" />
                    )}
                    <span>{rep.trend}</span>
                  </span>
                </div>

                {rep.notes && <p className="text-[10px] text-gray-500 italic truncate">&quot;{rep.notes}&quot;</p>}
              </div>

              <span className="text-[10px] text-gray-400 shrink-0 font-mono">
                {rep.reportedAt}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
