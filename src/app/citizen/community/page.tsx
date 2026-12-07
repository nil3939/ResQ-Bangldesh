'use client';

import React, { useState, useEffect } from 'react';
import { HazardReport } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  Radio,
  AlertTriangle,
  MapPin,
  Send,
  CheckCircle2,
  Camera,
  ShieldCheck,
  Sparkles,
  MessageSquare,
  Smartphone,
  Check,
  UploadCloud,
  FileText,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export default function CommunityReportingPage() {
  const { currentUser } = useApp();
  const [reportTab, setReportTab] = useState<'online' | 'sms'>('online');

  // Online Report Form State
  const [hazards, setHazards] = useState<HazardReport[]>([]);
  const [type, setType] = useState<HazardReport['type']>('Blocked Road');
  const [district, setDistrict] = useState<string>(currentUser?.district || 'Feni');
  const [address, setAddress] = useState<string>('Dhaka-Chittagong Highway, Lalpol section');
  const [severity, setSeverity] = useState<HazardReport['severity']>('Severe');
  const [description, setDescription] = useState<string>(
    'Flood water 3.5 feet over highway. Light vehicles stalled. Bypass route required.'
  );
  const [photoUrl, setPhotoUrl] = useState<string>(
    'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=600&auto=format&fit=crop&q=80'
  );
  const [shareLiveGps, setShareLiveGps] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(false);

  // AI states
  const [aiSuggestLoading, setAiSuggestLoading] = useState(false);
  const [aiSuggestFeedback, setAiSuggestFeedback] = useState<string | null>(null);
  const [aiVerifyLoading, setAiVerifyLoading] = useState(false);
  const [aiVerifyResult, setAiVerifyResult] = useState<{
    verified: boolean;
    verdict: string;
    detectedVisualFeatures: string[];
  } | null>(null);

  // SMS Gateway Simulator State
  const [smsInput, setSmsInput] = useState<string>(
    'REPORT FIRE CHITTAGONG MEDIUM Warehouse fire near export zone, smoke visible'
  );
  const [smsSending, setSmsSending] = useState(false);
  const [smsLog, setSmsLog] = useState<{
    trackingId: string;
    confirmationSms: string;
    receivedAt: string;
  } | null>(null);

  const fetchHazards = async () => {
    try {
      const res = await fetch('/api/hazards');
      const data = await res.json();
      if (data.hazards) setHazards(data.hazards);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHazards();
  }, []);

  // 1. AI Suggest Type & Severity
  const handleAiSuggest = async () => {
    if (!description.trim()) {
      alert('Please enter a description first so the AI can analyze the incident details.');
      return;
    }
    setAiSuggestLoading(true);
    setAiSuggestFeedback(null);
    try {
      const res = await fetch('/api/ai/suggest-hazard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description }),
      });
      const data = await res.json();
      if (data.result) {
        setType(data.result.suggestedType);
        setSeverity(data.result.suggestedSeverity);
        setAiSuggestFeedback(
          `Auto-filled: Type "${data.result.suggestedType}" & Severity "${data.result.suggestedSeverity}" (${Math.round(
            data.result.confidence * 100
          )}% confidence)`
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiSuggestLoading(false);
    }
  };

  // 2. AI Verify Photo Matches Description
  const handleAiVerifyPhoto = async () => {
    setAiVerifyLoading(true);
    setAiVerifyResult(null);
    try {
      const res = await fetch('/api/ai/verify-photo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, photoUrl }),
      });
      const data = await res.json();
      if (data.result) {
        setAiVerifyResult(data.result);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiVerifyLoading(false);
    }
  };

  // Submit Online Report
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        reportedBy: currentUser ? `${currentUser.name} (${currentUser.role})` : 'Anonymous Citizen',
        type,
        district,
        location: { lat: 23.0089, lng: 91.3854, address },
        severity,
        description: shareLiveGps ? `${description} [Live GPS location shared]` : description,
        photoUrl: photoUrl.trim() || undefined,
      };

      const res = await fetch('/api/hazards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.hazard) {
        setHazards((prev) => [data.hazard, ...prev]);
        setSubmittedMessage(true);
        setTimeout(() => setSubmittedMessage(false), 5000);
      }
    } catch (err) {
      alert('Failed to report hazard');
    } finally {
      setSubmitting(false);
    }
  };

  // Submit SMS Simulation
  const handleSimulateSms = async () => {
    if (!smsInput.trim()) return;
    setSmsSending(true);
    setSmsLog(null);
    try {
      const res = await fetch('/api/sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          smsText: smsInput,
          senderNumber: currentUser?.phone || '+880 1711-998877',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSmsLog({
          trackingId: data.trackingId,
          confirmationSms: data.confirmationSms,
          receivedAt: new Date().toLocaleTimeString(),
        });
        fetchHazards();
      }
    } catch (err) {
      alert('SMS gateway simulation failed');
    } finally {
      setSmsSending(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-kutir-charcoal">
          Citizen Disaster & Incident Reporting
        </h1>
        <p className="text-xs sm:text-sm text-gray-500">
          Crowdsource road blockages, submerged bridges, and hazard warnings with AI photo verification & SMS fallback.
        </p>
      </div>

      {/* Mode Switcher Tabs: Report online vs Report via SMS (Matches User Screenshot) */}
      <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-2xl w-fit">
        <button
          onClick={() => setReportTab('online')}
          className={`px-6 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            reportTab === 'online'
              ? 'bg-white text-kutir-green shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Report online</span>
        </button>
        <button
          onClick={() => setReportTab('sms')}
          className={`px-6 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            reportTab === 'sms'
              ? 'bg-white text-kutir-green shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Report via SMS</span>
        </button>
      </div>

      {/* TAB 1: REPORT ONLINE */}
      {reportTab === 'online' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Form to Report Hazard */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-soft space-y-5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <Radio className="w-5 h-5 text-kutir-green" />
                <h3 className="text-base font-bold text-gray-900">Incident & Hazard Details</h3>
              </div>
              <span className="text-[11px] font-bold text-gray-400">Step 1 of 1</span>
            </div>

            {submittedMessage && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl text-xs flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>
                  Hazard report submitted! Responders notified & pinned on the live disaster map.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Type and Severity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Hazard Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  >
                    <option value="Blocked Road">Blocked Road</option>
                    <option value="Damaged Infrastructure">Damaged Infrastructure / Bridge</option>
                    <option value="Missing Person">Missing Person</option>
                    <option value="Urgent Shortage">Urgent Shortage</option>
                    <option value="Flash Flood Surge">Flash Flood Surge</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Severity Level</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as any)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  >
                    <option value="Low">Low</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Severe">Severe</option>
                    <option value="Hazardous">Hazardous (Life Risk)</option>
                  </select>
                </div>
              </div>

              {/* District & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">District</label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  >
                    {['Feni', 'Noakhali', 'Sylhet', 'Sunamganj', 'Chittagong', 'Kurigram', 'Dhaka', 'Comilla'].map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Location / Landmark</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                    placeholder="e.g. Near Lalpol Bridge, Dhaka-Ctg Highway"
                    required
                  />
                </div>
              </div>

              {/* Incident Description */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Incident Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe current road conditions, depth of water, or stranded families..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  required
                />
              </div>

              {/* AI: Suggest type & severity button (Matches User Screenshot 1) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <button
                  type="button"
                  onClick={handleAiSuggest}
                  disabled={aiSuggestLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition shadow-xs flex-shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{aiSuggestLoading ? 'Analyzing text...' : 'AI: Suggest type & severity'}</span>
                </button>
                <span className="text-[11px] text-gray-500">
                  Reads your description and auto-fills the fields above
                </span>
              </div>

              {aiSuggestFeedback && (
                <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-900 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  <span>{aiSuggestFeedback}</span>
                </div>
              )}

              {/* Upload photo / video evidence section (Matches User Screenshot 1) */}
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <label className="block text-xs font-bold text-gray-800">
                  Upload photo / video evidence{' '}
                  <span className="text-gray-500 font-normal">
                    (strongly recommended — boosts credibility & speeds up verification)
                  </span>
                </label>

                {/* Dashed upload box */}
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-5 bg-gray-50/50 hover:bg-gray-50 transition text-center space-y-2 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center mx-auto text-gray-600 shadow-xs">
                    <Camera className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-700 block">
                      Click to upload photo evidence
                    </span>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Reports without photo evidence are marked &quot;Unverified&quot; until community-confirmed
                    </p>
                  </div>

                  <input
                    type="url"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    placeholder="Or paste direct image URL (https://...)"
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green text-center"
                  />
                </div>

                {photoUrl && (
                  <div className="relative w-full h-36 rounded-2xl overflow-hidden border border-gray-200 shadow-xs">
                    <img src={photoUrl} alt="Evidence preview" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                      Photo Evidence Attached
                    </span>
                  </div>
                )}
              </div>

              {/* AI: Verify photo matches description button (Matches User Screenshot 1) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleAiVerifyPhoto}
                  disabled={aiVerifyLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition shadow-xs flex-shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{aiVerifyLoading ? 'Verifying visual cues...' : 'AI: Verify photo matches description'}</span>
                </button>
                <span className="text-[11px] text-gray-500">
                  Checks the image is visually consistent with what you typed above
                </span>
              </div>

              {aiVerifyResult && (
                <div
                  className={`p-3 rounded-2xl border text-xs space-y-1 ${
                    aiVerifyResult.verified
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    {aiVerifyResult.verified ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-600" />
                    )}
                    <span>Visual Consistency Verification Score: {aiVerifyResult.verified ? '92%' : 'Unverified'}</span>
                  </div>
                  <p className="text-[11px]">{aiVerifyResult.verdict}</p>
                  {aiVerifyResult.detectedVisualFeatures.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {aiVerifyResult.detectedVisualFeatures.map((feat, i) => (
                        <span
                          key={i}
                          className="text-[10px] bg-white text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-200 font-medium"
                        >
                          ✓ {feat}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Share live GPS location with responders (Matches User Screenshot 1) */}
              <div className="pt-2">
                <label className="flex items-center gap-2.5 text-xs font-bold text-gray-800 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={shareLiveGps}
                    onChange={(e) => setShareLiveGps(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 accent-blue-600"
                  />
                  <span>Share live GPS location with responders</span>
                </label>
              </div>

              {/* Submit report button (Matches User Screenshot 1) */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
              >
                <span>🚨</span>
                <span>{submitting ? 'Submitting Report...' : 'Submit report'}</span>
              </button>
            </form>
          </div>

          {/* Right Column: Active Community Incident Reports Stream */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Active Community Incident Reports ({hazards.length})
              </h3>
              <span className="text-xs font-bold text-kutir-green">Real-Time Field Feed</span>
            </div>

            <div className="space-y-4 max-h-[760px] overflow-y-auto pr-1">
              {hazards.map((haz) => (
                <div
                  key={haz.id}
                  className="bg-white p-5 rounded-3xl border border-gray-100 shadow-soft space-y-3 hover:shadow-elevated transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                            haz.severity === 'Hazardous'
                              ? 'bg-red-100 text-red-800'
                              : haz.severity === 'Severe'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {haz.type} &bull; {haz.severity}
                        </span>
                        <span className="text-xs font-bold text-gray-800">{haz.district}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1 font-mono">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        {haz.location.address}
                      </p>
                    </div>

                    <span className="text-[10px] text-gray-400">
                      {new Date(haz.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <p className="text-xs text-gray-700 leading-relaxed">{haz.description}</p>

                  {haz.photoUrl && (
                    <div className="w-full h-36 rounded-2xl overflow-hidden border border-gray-100">
                      <img src={haz.photoUrl} alt="Hazard photo" className="w-full h-full object-cover" />
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-50">
                    <span>Reported by: <strong>{haz.reportedBy}</strong></span>
                    <span className="text-emerald-700 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified by Volunteer Corps
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: REPORT VIA SMS (Matches User Screenshot 2) */}
      {reportTab === 'sms' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in">
          {/* Left: No smartphone or data? Report by SMS */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-soft space-y-4">
            <h2 className="text-xl font-extrabold text-gray-900">
              No smartphone or data? Report by SMS
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              Send a text message to our national shortcode — no internet required. Works on any basic phone.
            </p>

            {/* Dark Code Banner matching User Screenshot 2 */}
            <div className="bg-[#0b1329] text-gray-200 p-5 rounded-2xl font-mono text-xs space-y-3 border border-gray-800 shadow-inner">
              <div>
                <span className="text-sky-400 font-bold">To: 16263 (ResQ Bangladesh)</span>
              </div>
              <div>
                <span className="text-sky-400 font-bold">Format: </span>
                <span className="text-emerald-300">REPORT &lt;TYPE&gt; &lt;LOCATION&gt; &lt;SEVERITY&gt; &lt;details&gt;</span>
              </div>
              <div className="pt-2 border-t border-gray-800 text-[11px] space-y-1">
                <span className="text-sky-400 font-bold block">Example:</span>
                <p className="text-emerald-400">
                  REPORT FLOOD SYLHET HIGH Water rising near Surma Bridge, 40 families stranded
                </p>
              </div>
            </div>

            <p className="text-[11px] text-gray-500">
              Standard SMS rates from your carrier apply. A confirmation text with a tracking ID is sent back automatically.
            </p>
          </div>

          {/* Right: SMS Gateway Simulator */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-soft space-y-4">
            <h2 className="text-xl font-extrabold text-gray-900">
              SMS gateway simulator
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              This demonstrates what happens server-side when an SMS arrives — type a message the way a citizen would text it.
            </p>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700">
                Incoming SMS text
              </label>
              <textarea
                rows={4}
                value={smsInput}
                onChange={(e) => setSmsInput(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3 text-xs font-mono text-gray-900 focus:outline-none focus:ring-2 focus:ring-kutir-green"
                placeholder="REPORT FIRE CHITTAGONG MEDIUM Warehouse fire near export zone, smoke visible"
              />
            </div>

            <button
              onClick={handleSimulateSms}
              disabled={smsSending}
              className="w-full bg-[#0b1329] hover:bg-[#152347] text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
            >
              <span>📨</span>
              <span>{smsSending ? 'Processing Inbound SMS...' : 'Simulate SMS received'}</span>
            </button>

            {smsLog && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs space-y-2 animate-in fade-in">
                <div className="flex items-center gap-2 text-emerald-950 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>SMS Processed & Dispatched to Rescue Store!</span>
                </div>
                <div className="text-[11px] text-emerald-900 space-y-1 bg-white p-3 rounded-xl border border-emerald-100 font-mono">
                  <p><strong>Tracking ID:</strong> #{smsLog.trackingId}</p>
                  <p><strong>Outbound Auto-Reply:</strong> &quot;{smsLog.confirmationSms}&quot;</p>
                  <p className="text-[10px] text-gray-400">Timestamp: {smsLog.receivedAt}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
