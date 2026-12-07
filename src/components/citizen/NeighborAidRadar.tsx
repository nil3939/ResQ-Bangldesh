'use client';

import React, { useState, useEffect } from 'react';
import { HeartHandshake, Plus, Phone, CheckCircle2, UserCheck, MessageSquare, X } from 'lucide-react';
import { NeighborAidItem } from '@/types';
import { SEED_NEIGHBOR_AID } from '@/lib/seed-data';

interface NeighborAidRadarProps {
  isOpen: boolean;
  onClose: () => void;
  userDistrict?: string;
}

export const NeighborAidRadar: React.FC<NeighborAidRadarProps> = ({
  isOpen,
  onClose,
  userDistrict = 'Feni'
}) => {
  const [items, setItems] = useState<NeighborAidItem[]>(SEED_NEIGHBOR_AID);
  const [filterType, setFilterType] = useState<'ALL' | 'OFFER' | 'NEED'>('ALL');
  const [showPostForm, setShowPostForm] = useState(false);

  // Form states
  const [type, setType] = useState<'OFFER' | 'NEED'>('OFFER');
  const [category, setCategory] = useState<any>('Country Boat / Speedboat');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+8801');
  const [postSuccess, setPostSuccess] = useState(false);

  if (!isOpen) return null;

  const filteredItems = items.filter((item) => {
    if (filterType !== 'ALL' && item.type !== filterType) return false;
    return true;
  });

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: NeighborAidItem = {
      id: 'na-' + Date.now(),
      type,
      category,
      title,
      description,
      district: userDistrict,
      neighborhood,
      contactName: name,
      contactPhone: phone,
      status: 'ACTIVE',
      timestamp: 'Just now'
    };

    setItems([newItem, ...items]);
    setPostSuccess(true);
    setTitle('');
    setDescription('');
    setTimeout(() => {
      setPostSuccess(false);
      setShowPostForm(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
              <HeartHandshake className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-teal-600">
                COMMUNITY MUTUAL AID NETWORK
              </div>
              <h2 className="text-xl font-black text-gray-900">Neighbor &amp; Local Boat Radar</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Share engine boats, dry rooftops, and urgent food before institutional rescue arrives.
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

        {/* Action and Filter toolbar */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            {(['ALL', 'OFFER', 'NEED'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setFilterType(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  filterType === m ? 'bg-teal-900 text-white shadow-xs' : 'bg-gray-100 text-gray-600'
                }`}
              >
                {m === 'ALL' ? 'All Community Posts' : m === 'OFFER' ? 'I Can Offer' : 'I Need Help'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowPostForm(!showPostForm)}
            className="px-3.5 py-1.5 bg-[#003d29] hover:bg-[#002b1c] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showPostForm ? 'View Community Feed' : 'Post Community Offer / Need'}</span>
          </button>
        </div>

        {/* Post Form */}
        {showPostForm && (
          <form onSubmit={handlePost} className="p-5 bg-teal-50/50 border border-teal-200 rounded-2xl space-y-3">
            <div className="text-xs font-black text-teal-950 uppercase">Post Local Neighborhood Resource</div>
            {postSuccess && (
              <div className="p-2.5 bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Community post published to nearby neighbors!
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Post Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white font-bold"
                >
                  <option value="OFFER">I Can Offer (Help Neighbors)</option>
                  <option value="NEED">I Need (Urgent Request)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white"
                >
                  <option value="Country Boat / Speedboat">Country Boat / Speedboat</option>
                  <option value="Dry Rooftop Refuge">Dry Rooftop Refuge</option>
                  <option value="Clean Drinking Water">Clean Drinking Water</option>
                  <option value="Baby Food / Milk">Baby Food / Milk</option>
                  <option value="Mobile Solar Charging">Mobile Solar Charging</option>
                  <option value="General Mutual Aid">General Mutual Aid</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Headline</label>
              <input
                type="text"
                required
                placeholder="e.g. 15-person wooden engine boat available for rescue"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Neighborhood / Area</label>
              <input
                type="text"
                required
                placeholder="e.g. Near Parshuram Bazaar road"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Contact Phone</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl bg-white font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-teal-800 hover:bg-teal-900 text-white rounded-xl text-xs font-bold shadow-xs transition"
            >
              Broadcast to Neighborhood Feed
            </button>
          </form>
        )}

        {/* Listing */}
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white hover:border-gray-300 transition"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                      item.type === 'OFFER'
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                        : 'bg-rose-100 text-rose-900 border border-rose-200'
                    }`}
                  >
                    {item.type === 'OFFER' ? 'Offering Help' : 'Requesting Help'}
                  </span>
                  <span className="text-[10px] font-bold text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-gray-900">{item.title}</h4>
                <p className="text-[11px] text-gray-600">{item.description}</p>
                <div className="text-[10px] text-gray-400 font-medium">
                  {item.contactName} · {item.neighborhood}, {item.district} ({item.timestamp})
                </div>
              </div>

              <a
                href={`tel:${item.contactPhone}`}
                className="px-3.5 py-2 bg-[#003d29] hover:bg-[#002b1c] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Neighbor</span>
              </a>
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
