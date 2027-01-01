'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { EmergencyRequest, ChatMessage, RequestStatus } from '@/types';
import { getSocket } from '@/lib/socket-client';
import {
  Activity,
  CheckCircle2,
  Clock,
  UserCheck,
  Phone,
  MessageSquare,
  Send,
  Star,
  Shield,
  Navigation,
  AlertTriangle,
  Share2,
  MapPin,
} from 'lucide-react';

const STATUS_STEPS: RequestStatus[] = [
  'Submitted',
  'Under Review',
  'Accepted',
  'Volunteer Assigned',
  'In Progress',
  'Completed',
];

function TrackerContent() {
  const searchParams = useSearchParams();
  const focusedId = searchParams.get('id');
  const { currentUser } = useApp();

  const [requests, setRequests] = useState<EmergencyRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<EmergencyRequest | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState<string>('');
  const [rating, setRating] = useState<number>(5);
  const [feedbackComment, setFeedbackComment] = useState<string>('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);

  const fetchRequests = async () => {
    try {
      const res = await fetch('/api/requests');
      const data = await res.json();
      if (data.requests) {
        setRequests(data.requests);
        if (focusedId) {
          const match = data.requests.find((r: EmergencyRequest) => r.id === focusedId);
          if (match) setSelectedRequest(match);
        } else if (data.requests.length > 0 && !selectedRequest) {
          setSelectedRequest(data.requests[0]);
        }
      }
    } catch (err) {
      console.error('Failed to load requests', err);
    }
  };

  const fetchChat = async (requestId: string) => {
    try {
      const res = await fetch(`/api/chat?requestId=${requestId}`);
      const data = await res.json();
      if (data.messages) setChatMessages(data.messages);
    } catch (err) {
      console.error('Chat error', err);
    }
  };

  useEffect(() => {
    fetchRequests();

    const socket = getSocket();
    if (socket) {
      socket.on('request:updated', (updated: EmergencyRequest) => {
        setRequests((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
        if (selectedRequest && selectedRequest.id === updated.id) {
          setSelectedRequest(updated);
        }
      });

      socket.on('chat:message', (msg: ChatMessage) => {
        if (selectedRequest && msg.requestId === selectedRequest.id) {
          setChatMessages((prev) => [...prev, msg]);
        }
      });
    }

    return () => {
      socket?.off('request:updated');
      socket?.off('chat:message');
    };
  }, [selectedRequest?.id]);

  useEffect(() => {
    if (selectedRequest) {
      fetchChat(selectedRequest.id);
      const socket = getSocket();
      socket?.emit('join:mission', selectedRequest.id);
    }
  }, [selectedRequest?.id]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedRequest) return;

    try {
      const payload = {
        requestId: selectedRequest.id,
        senderId: currentUser?.id || 'usr-anon',
        senderName: currentUser?.name || 'Citizen',
        senderRole: currentUser?.role || 'citizen',
        text: newMessage,
      };

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.message) {
        setChatMessages((prev) => [...prev, data.message]);
        setNewMessage('');
      }
    } catch (err) {
      console.error('Send message failed', err);
    }
  };

  const submitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest) return;

    try {
      await fetch(`/api/requests/${selectedRequest.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: selectedRequest.status,
          feedback: {
            rating,
            comment: feedbackComment,
            createdAt: new Date().toISOString(),
          },
        }),
      });
      setFeedbackSubmitted(true);
      fetchRequests();
    } catch (err) {
      alert('Feedback submission error');
    }
  };

  const currentStepIndex = selectedRequest
    ? STATUS_STEPS.indexOf(selectedRequest.status)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-kutir-charcoal">
          Live Emergency Request Tracking
        </h1>
        <p className="text-xs sm:text-sm text-[#778078]">
          Real-time status updates, assigned volunteer contact, and mission coordination chat.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Request List */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#778078]">
            Emergency Requests ({requests.length})
          </h3>

          <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
            {requests.map((r) => (
              <div
                key={r.id}
                onClick={() => {
                  setSelectedRequest(r);
                  setFeedbackSubmitted(false);
                }}
                className={`p-4 rounded-2xl border transition cursor-pointer ${
                  selectedRequest?.id === r.id
                    ? 'bg-kutir-mint/30 border-kutir-green shadow-xs'
                    : 'bg-white hover:bg-[#FAF8F4] border-[#E9E6DE]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      r.finalPriority === 'Critical'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {r.finalPriority}
                  </span>
                  <span className="text-[11px] text-gray-400 font-mono">
                    {new Date(r.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-[#24352F]">
                  {r.category} &bull; {r.affectedPeople} People
                </h4>
                <p className="text-xs text-[#778078] line-clamp-1">{r.location.address}</p>

                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-[#636E66] font-medium">{r.status}</span>
                  <span className="text-[#527563] font-bold text-[11px]">
                    {r.assignedVolunteerName ? `Responded` : `Queueing`} &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Detailed Tracker, Responders, Chat & Feedback */}
        <div className="lg:col-span-8 space-y-6">
          {selectedRequest ? (
            <>
              {/* Detailed Progress Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E6DE] shadow-soft space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E6DE] pb-4">
                  <div>
                    <span className="text-[11px] font-bold text-[#527563] uppercase tracking-wider">
                      Request ID: {selectedRequest.id}
                    </span>
                    <h2 className="text-2xl font-black text-[#24352F]">
                      {selectedRequest.category} SOS &bull; {selectedRequest.location.district}
                    </h2>
                  </div>
                  <span
                    className={`text-xs font-black px-3 py-1 rounded-full ${
                      selectedRequest.finalPriority === 'Critical'
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-amber-500 text-white'
                    }`}
                  >
                    {selectedRequest.finalPriority} Priority
                  </span>
                </div>

                {/* Status Timeline Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                    <span>Current Status: <strong className="text-[#527563] font-extrabold">{selectedRequest.status}</strong></span>
                    <span>Step {Math.min(6, currentStepIndex + 1)} of 6</span>
                  </div>

                  <div className="grid grid-cols-6 gap-1.5 pt-1">
                    {STATUS_STEPS.map((step, idx) => {
                      const isPassed = idx <= currentStepIndex;
                      const isCurrent = idx === currentStepIndex;
                      return (
                        <div key={step} className="space-y-1 text-center">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              isPassed
                                ? 'bg-[#527563]'
                                : 'bg-gray-200'
                            } ${isCurrent ? 'ring-2 ring-kutir-mint ring-offset-1' : ''}`}
                          />
                          <span
                            className={`text-[9px] block leading-tight font-medium ${
                              isPassed ? 'text-[#527563] font-bold' : 'text-gray-400'
                            }`}
                          >
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Responder Details Card */}
                {selectedRequest.assignedVolunteerName ? (
                  <div className="bg-kutir-mint/20 border border-kutir-green/20 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#527563] flex items-center justify-center text-white text-xl shadow-xs">
                        🚤
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#527563]">
                          Assigned Field Responder
                        </span>
                        <h4 className="text-sm font-bold text-[#24352F]">
                          {selectedRequest.assignedVolunteerName}
                        </h4>
                        <span className="text-xs text-[#636E66]">
                          Unit: {selectedRequest.assignedTeam || 'Swiftwater Rescue Team'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <a
                        href={`tel:${selectedRequest.assignedVolunteerPhone}`}
                        className="bg-[#527563] hover:bg-[#527563]Light text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call Responder</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 flex items-center gap-3">
                    <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 animate-spin-slow" />
                    <div>
                      <strong>Triage in Progress:</strong> Local rescue teams and boat pilots are reviewing this dispatch.
                      Emergency response units deployed across {selectedRequest.location.district}.
                    </div>
                  </div>
                )}

                {/* Evidence & Details */}
                <div className="bg-[#FAF8F4] p-4 rounded-2xl space-y-2 text-xs text-gray-700">
                  <div className="flex items-center justify-between font-bold text-gray-800">
                    <span>Citizen: {selectedRequest.citizenName} ({selectedRequest.citizenPhone})</span>
                    <span>People: {selectedRequest.affectedPeople} Persons</span>
                  </div>
                  <p className="italic text-[#636E66]">"{selectedRequest.description}"</p>
                  <p className="text-[#778078] font-mono text-[11px]">📍 {selectedRequest.location.address}</p>

                  {/* Google Maps Direction & WhatsApp Share */}
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${selectedRequest.location.lat},${selectedRequest.location.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-[#E8EFE7] text-[#24352F] border border-[#E9E6DE] px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#527563]" />
                      <span>Open in Google Maps</span>
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `Last Hope Emergency SOS\nID: ${selectedRequest.id}\nType: ${selectedRequest.category} (${selectedRequest.finalPriority})\nPeople: ${selectedRequest.affectedPeople}\nStatus: ${selectedRequest.status}\nLocation: ${selectedRequest.location.address}, ${selectedRequest.location.district}\nMap: https://www.google.com/maps?q=${selectedRequest.location.lat},${selectedRequest.location.lng}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#EBF3ED] hover:bg-[#DCEBDF] text-[#2F5B3E] border border-[#CBE0D1] px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share on WhatsApp</span>
                    </a>
                  </div>

                  {selectedRequest.evidenceUrls && selectedRequest.evidenceUrls.length > 0 && (
                    <div className="pt-2">
                      <span className="text-[11px] font-bold text-gray-700 block mb-1">Uploaded Evidence:</span>
                      <img
                        src={selectedRequest.evidenceUrls[0]}
                        alt="Evidence"
                        className="w-48 h-28 object-cover rounded-xl border border-[#E9E6DE]"
                      />
                    </div>
                  )}
                </div>

                {/* Completion Proof (If Completed) */}
                {selectedRequest.completionProof && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2 text-xs text-emerald-900">
                    <div className="flex items-center gap-2 font-bold text-emerald-950">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Rescue Mission Successfully Completed</span>
                    </div>
                    <p>{selectedRequest.completionProof.notes}</p>
                    <div className="flex flex-wrap gap-2 text-[11px]">
                      {selectedRequest.completionProof.deliveredResources.map((res, i) => (
                        <span key={i} className="bg-white px-2 py-0.5 rounded-md border border-emerald-200 font-semibold">
                          Delivered: {res.qty} {res.item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Mission Chat Box */}
              <div className="bg-white p-6 rounded-3xl border border-[#E9E6DE] shadow-soft space-y-4">
                <div className="flex items-center justify-between border-b border-[#E9E6DE] pb-3">
                  <h3 className="text-sm font-bold text-[#24352F] flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#527563]" />
                    <span>Citizen ↔ Volunteer Direct Messaging</span>
                  </h3>
                  <span className="text-[10px] text-gray-400">Encrypted Emergency Channel</span>
                </div>

                {/* Message Log */}
                <div className="space-y-3 max-h-56 overflow-y-auto p-1">
                  {chatMessages.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-4">No messages yet. Send a direct message below.</p>
                  ) : (
                    chatMessages.map((msg) => {
                      const isMe = msg.senderId === currentUser?.id;
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                        >
                          <div
                            className={`max-w-md px-3.5 py-2 rounded-2xl text-xs ${
                              isMe
                                ? 'bg-[#527563] text-white rounded-br-none'
                                : 'bg-gray-100 text-gray-800 rounded-bl-none'
                            }`}
                          >
                            <span className="text-[10px] opacity-75 font-semibold block mb-0.5">
                              {msg.senderName} ({msg.senderRole})
                            </span>
                            <p>{msg.text}</p>
                          </div>
                          <span className="text-[9px] text-gray-400 mt-0.5">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Input form */}
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type message to assigned team..."
                    className="flex-1 bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-kutir-green"
                  />
                  <button
                    type="submit"
                    className="bg-[#527563] hover:bg-[#527563]Light text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </form>
              </div>

              {/* Citizen Feedback Form (Available on Completed or active) */}
              <div className="bg-white p-6 rounded-3xl border border-[#E9E6DE] shadow-soft space-y-4">
                <h3 className="text-sm font-bold text-[#24352F] flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>Citizen Service Feedback & Rating</span>
                </h3>

                {selectedRequest.feedback || feedbackSubmitted ? (
                  <div className="bg-emerald-50 text-emerald-900 p-4 rounded-2xl text-xs space-y-1">
                    <p className="font-bold text-emerald-950">Thank you! Feedback recorded.</p>
                    <p>Rating: ⭐ {selectedRequest.feedback?.rating || rating} / 5</p>
                    <p>"{selectedRequest.feedback?.comment || feedbackComment}"</p>
                  </div>
                ) : (
                  <form onSubmit={submitFeedback} className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Rate Volunteer / Relief Response
                      </label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            type="button"
                            key={s}
                            onClick={() => setRating(s)}
                            className={`w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center border transition ${
                              rating >= s
                                ? 'bg-amber-400 text-gray-950 border-amber-400 shadow-xs'
                                : 'bg-[#FAF8F4] text-gray-400 border-[#E9E6DE]'
                            }`}
                          >
                            ★ {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Comments / Relief Verification
                      </label>
                      <textarea
                        rows={2}
                        value={feedbackComment}
                        onChange={(e) => setFeedbackComment(e.target.value)}
                        placeholder="Did you receive food, medicine, or boat rescue safely?"
                        className="w-full bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl p-3 text-xs text-[#24352F] focus:outline-none focus:ring-2 focus:ring-kutir-green"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-[#527563] hover:bg-[#527563]Light text-white font-bold text-xs px-5 py-2.5 rounded-xl transition"
                    >
                      Submit Volunteer Feedback
                    </button>
                  </form>
                )}
              </div>
            </>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-[#E9E6DE] text-center text-[#778078]">
              Select an emergency request from the left to inspect real-time progress.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function RequestTrackerPage() {
  return (
    <React.Suspense fallback={<div className="p-12 text-center text-xs text-[#778078]">Loading emergency status tracker...</div>}>
      <TrackerContent />
    </React.Suspense>
  );
}
