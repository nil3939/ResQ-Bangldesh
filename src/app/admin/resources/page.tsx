'use client';

import React, { useState, useEffect } from 'react';
import { ReliefResource } from '@/types';
import { Package, Plus, ArrowUpRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { RouteGuard } from '@/components/auth/RouteGuard';

export default function AdminResourcesPage() {
  return (
    <RouteGuard allowedRoles={['admin']} pageTitle="National Relief Stockpile & Inventory">
      <AdminResourcesContent />
    </RouteGuard>
  );
}

function AdminResourcesContent() {
  const [resources, setResources] = useState<ReliefResource[]>([]);
  const [allocateModalId, setAllocateModalId] = useState<string | null>(null);
  const [allocateQty, setAllocateQty] = useState<number>(100);
  const [restockQty, setRestockQty] = useState<number>(500);

  const fetchResources = async () => {
    try {
      const res = await fetch('/api/resources');
      const data = await res.json();
      if (data.resources) setResources(data.resources);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleAllocate = async (id: string) => {
    try {
      const res = await fetch('/api/resources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'allocate', id, quantity: allocateQty }),
      });
      const data = await res.json();
      if (data.resource) {
        setResources((prev) => prev.map((r) => (r.id === id ? data.resource : r)));
        setAllocateModalId(null);
      }
    } catch (err) {
      alert('Allocation error');
    }
  };

  const handleRestock = async (id: string) => {
    try {
      const res = await fetch('/api/resources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'restock', id, quantity: restockQty }),
      });
      const data = await res.json();
      if (data.resource) {
        setResources((prev) => prev.map((r) => (r.id === id ? data.resource : r)));
      }
    } catch (err) {
      alert('Restock error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-kutir-charcoal">
          National Disaster Relief Inventory
        </h1>
        <p className="text-xs sm:text-sm text-gray-500">
          Track warehouse stockpiles, allocate relief packages to field units, and monitor critical shortages.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((res) => {
          const pct = Math.round((res.remaining / (res.quantity || 1)) * 100);
          return (
            <div
              key={res.id}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    {res.category}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      res.status === 'In Stock'
                        ? 'bg-emerald-100 text-emerald-800'
                        : res.status === 'Low Stock'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-red-100 text-red-800 animate-pulse'
                    }`}
                  >
                    {res.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-gray-900">{res.name}</h3>
                <span className="text-xs text-gray-500 block">Warehouse: {res.districtWarehouse}</span>

                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Available:</span>
                    <strong className="text-kutir-green font-mono text-sm">
                      {res.remaining.toLocaleString()} / {res.quantity.toLocaleString()} {res.unit}
                    </strong>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${pct > 40 ? 'bg-kutir-green' : pct > 15 ? 'bg-amber-500' : 'bg-red-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-400 block text-right">
                    {res.allocated.toLocaleString()} {res.unit} dispatched
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-100 flex items-center gap-2">
                <button
                  onClick={() => setAllocateModalId(allocateModalId === res.id ? null : res.id)}
                  className="flex-1 bg-kutir-green hover:bg-kutir-greenLight text-white text-xs font-bold py-2 rounded-xl transition"
                >
                  Allocate to Field
                </button>
                <button
                  onClick={() => handleRestock(res.id)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-3 py-2 rounded-xl transition"
                  title="Quick restock +500 units"
                >
                  + Restock
                </button>
              </div>

              {/* Inline Allocate Drawer */}
              {allocateModalId === res.id && (
                <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 text-xs space-y-2 animate-in fade-in">
                  <label className="block text-gray-700 font-bold">Quantity to Dispatch ({res.unit}):</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={allocateQty}
                      onChange={(e) => setAllocateQty(Number(e.target.value))}
                      className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1"
                    />
                    <button
                      onClick={() => handleAllocate(res.id)}
                      className="bg-kutir-green text-white px-3 py-1 rounded-lg font-bold"
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
