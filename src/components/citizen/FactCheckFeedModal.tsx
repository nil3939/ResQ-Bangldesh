'use client';

import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, ShieldAlert, ExternalLink, Search, X } from 'lucide-react';
import { SEED_FACT_CHECKS } from '@/lib/seed-data';

interface FactCheckFeedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FactCheckFeedModal: React.FC<FactCheckFeedModalProps> = ({ isOpen, onClose }) => {
  const [filter, setFilter] = useState<'ALL' | 'RUMORS' | 'SCAMS'>('ALL');
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const filteredItems = SEED_FACT_CHECKS.filter((item) => {
    if (filter === 'RUMORS' && item.verdict !== 'FALSE_RUMOR') return false;
    if (filter === 'SCAMS' && item.verdict !== 'SCAM_ALERT') return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        item.claim.toLowerCase().includes(q) ||
        item.officialClarification.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-purple-600">
                OFFICIAL VERIFIED FEED
              </div>
              <h2 className="text-xl font-black text-gray-900">Disaster Fact-Check &amp; Scam Buster</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Debunking panic-inducing fake news and fraudulent donation numbers.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search claims or relief accounts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            {(['ALL', 'RUMORS', 'SCAMS'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilter(mode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  filter === mode
                    ? 'bg-purple-900 text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {mode === 'ALL' ? 'All Alerts' : mode === 'RUMORS' ? 'Debunked Rumors' : 'Scam Accounts'}
              </button>
            ))}
          </div>
        </div>

        {/* Fact-check List */}
        <div className="space-y-3.5 max-h-96 overflow-y-auto pr-1">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-2.5 transition hover:bg-white hover:border-gray-300"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                    item.verdict === 'FALSE_RUMOR'
                      ? 'bg-rose-100 text-rose-800 border border-rose-200'
                      : item.verdict === 'SCAM_ALERT'
                      ? 'bg-amber-100 text-amber-900 border border-amber-200'
                      : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {item.verdict.replace('_', ' ')}
                </span>
                <span className="text-[11px] text-gray-400 font-medium">{item.issuedAt}</span>
              </div>

              <div>
                <h4 className="text-xs font-black text-gray-900">"{item.claim}"</h4>
                <p className="text-xs text-gray-700 mt-1 leading-relaxed">
                  <span className="font-bold text-gray-900">Official Fact: </span>
                  {item.officialClarification}
                </p>
              </div>

              {item.safeDonationAccount && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-950 font-semibold">
                  <span className="font-black text-emerald-800">Verified Relief Channel: </span>
                  {item.safeDonationAccount.organization} ({item.safeDonationAccount.channel}) —{' '}
                  <span className="font-mono font-bold text-emerald-900">{item.safeDonationAccount.accountNumber}</span>
                </div>
              )}

              <div className="text-[10px] text-gray-500 font-bold border-t border-gray-200/60 pt-2 flex items-center justify-between">
                <span>Verified by: {item.verifiedBy}</span>
                {item.evidenceUrl && (
                  <a
                    href={item.evidenceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-purple-700 hover:underline flex items-center gap-1"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 pt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-gray-800 transition"
          >
            Close Feed
          </button>
        </div>
      </div>
    </div>
  );
};
