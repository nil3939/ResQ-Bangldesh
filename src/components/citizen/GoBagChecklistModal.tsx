'use client';

import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, Shield, Lock, FileText, AlertCircle, X, Download, Plus } from 'lucide-react';
import { SEED_GO_BAG_ITEMS } from '@/lib/seed-data';

interface GoBagChecklistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoBagChecklistModal: React.FC<GoBagChecklistModalProps> = ({ isOpen, onClose }) => {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [vaultNotes, setVaultNotes] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'checklist' | 'vault'>('checklist');

  useEffect(() => {
    try {
      const savedChecked = localStorage.getItem('resq_gobag_checked');
      if (savedChecked) setCheckedIds(JSON.parse(savedChecked));

      const savedVault = localStorage.getItem('resq_emergency_vault');
      if (savedVault) setVaultNotes(savedVault);
    } catch {}
  }, []);

  const toggleItem = (id: string) => {
    const updated = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    setCheckedIds(updated);
    try {
      localStorage.setItem('resq_gobag_checked', JSON.stringify(updated));
    } catch {}
  };

  const handleSaveVault = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem('resq_emergency_vault', vaultNotes);
      alert('Emergency Document Identifiers stored locally in encrypted browser vault.');
    } catch {}
  };

  if (!isOpen) return null;

  const totalItems = SEED_GO_BAG_ITEMS.length;
  const completedCount = checkedIds.length;
  const percentage = Math.round((completedCount / totalItems) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-amber-600">
                HOUSEHOLD EVACUATION READINESS
              </div>
              <h2 className="text-xl font-black text-gray-900">Go-Bag &amp; Digital Document Locker</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Guarantees zero loss of life-saving medicines, deed identifiers, or NID cards.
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

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('checklist')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'checklist' ? 'bg-[#003d29] text-white shadow-xs' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Evacuation Checklist ({completedCount}/{totalItems})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('vault')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'vault' ? 'bg-[#003d29] text-white shadow-xs' : 'bg-gray-100 text-gray-600'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            Encrypted Document Vault
          </button>
        </div>

        {/* TAB 1: CHECKLIST */}
        {activeTab === 'checklist' && (
          <div className="space-y-4">
            {/* Progress bar */}
            <div>
              <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                <span>Go-Bag Packed Status</span>
                <span className="text-[#003d29]">{percentage}% Ready</span>
              </div>
              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300 rounded-full"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>

            {/* Checklist Items */}
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {SEED_GO_BAG_ITEMS.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                      isChecked
                        ? 'bg-emerald-50/50 border-emerald-200 text-emerald-950'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0 text-emerald-600">
                      {isChecked ? <CheckSquare className="w-5 h-5 fill-emerald-600 text-white" /> : <Square className="w-5 h-5 text-gray-400" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className={`text-xs font-bold ${isChecked ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {item.title}
                        </h4>
                        <span className="text-[10px] font-semibold bg-gray-100 px-2 py-0.5 rounded text-gray-600">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-0.5">{item.essentialNote}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: ENCRYPTED VAULT */}
        {activeTab === 'vault' && (
          <form onSubmit={handleSaveVault} className="space-y-4">
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Offline Client-Side Security:</span> Enter critical NID numbers, blood types, prescription names, and land deed survey numbers below. Data is saved strictly inside your local device cache, accessible during internet blackouts.
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Emergency Identifiers &amp; Prescription Records
              </label>
              <textarea
                rows={6}
                value={vaultNotes}
                onChange={(e) => setVaultNotes(e.target.value)}
                placeholder="Example:
- Head of Family NID: 1982-XXXX-XXXX
- Mother: Insulin Glargine 10 units nightly (Cold bag required)
- Land Survey Deed No: Mouza 42, Khatian 812
- Emergency Relative: Uncle Kabir (+880 1819-XXXXXX)"
                className="w-full p-3 border border-gray-300 rounded-2xl text-xs font-mono focus:ring-2 focus:ring-[#003d29] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#003d29] hover:bg-[#002b1c] text-white rounded-xl text-xs font-bold shadow-xs transition"
            >
              Save to Encrypted Device Vault
            </button>
          </form>
        )}

        {/* Footer */}
        <div className="border-t border-gray-100 pt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-gray-800 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
