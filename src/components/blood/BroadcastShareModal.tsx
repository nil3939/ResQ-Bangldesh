'use client';

import React, { useState } from 'react';
import {
  Share2,
  Copy,
  Check,
  X,
  MessageSquare,
  Smartphone,
  AlertOctagon,
  PhoneCall
} from 'lucide-react';
import { BloodDonationRequest } from '@/types';
import { generateEmergencyBloodBroadcast } from '@/lib/blood-engine';

interface BroadcastShareModalProps {
  request: BloodDonationRequest | null;
  onClose: () => void;
}

export const BroadcastShareModal: React.FC<BroadcastShareModalProps> = ({ request, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!request) return null;

  const broadcastText = generateEmergencyBloodBroadcast({
    patientName: request.patientName,
    bloodGroup: request.bloodGroup,
    unitsNeeded: request.unitsNeeded,
    urgency: request.urgency,
    hospitalLocation: request.hospitalLocation,
    district: request.district,
    contactNumber: request.contactNumber
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(broadcastText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(broadcastText)}`;
  const smsUrl = `sms:?body=${encodeURIComponent(broadcastText)}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-gray-100 space-y-5 animate-in fade-in zoom-in-95">
        
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold">
              <Share2 className="w-5 h-5 text-rose-600" />
            </div>
            <div>
              <h4 className="text-sm font-black text-gray-900">
                1-Tap Emergency Blood Broadcast
              </h4>
              <p className="text-[11px] text-gray-500">
                Spread the word instantly across WhatsApp, SMS, and community groups
              </p>
            </div>
          </div>

          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formatted Broadcast Text Area */}
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs font-mono text-gray-800 whitespace-pre-wrap leading-relaxed">
          {broadcastText}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            onClick={handleCopy}
            className="py-2.5 px-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Text'}</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={smsUrl}
            className="py-2.5 px-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Smartphone className="w-4 h-4" />
            <span>Send SMS</span>
          </a>
        </div>

      </div>
    </div>
  );
};
