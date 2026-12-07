'use client';

import React from 'react';
import { Building2, Phone, Clock } from 'lucide-react';
import { InstitutionalBloodStock, BloodGroupType } from '@/types';

interface InstitutionalStockRadarProps {
  stocks: InstitutionalBloodStock[];
  selectedDistrict?: string;
  onSelectDistrict?: (district: string) => void;
}

const GROUPS: BloodGroupType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const InstitutionalStockRadar: React.FC<InstitutionalStockRadarProps> = ({
  stocks,
  selectedDistrict = 'All Districts',
  onSelectDistrict
}) => {
  const filteredStocks = stocks.filter((stock) => {
    if (!selectedDistrict || selectedDistrict === 'All Districts') return true;
    return stock.district.toLowerCase() === selectedDistrict.toLowerCase();
  });

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
            <Building2 className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-gray-900">
              Institutional Blood Bank Stock Radar
            </h3>
            <p className="text-xs text-gray-500">
              Real-time inventory bags available across verified Red Crescent, Sandhani &amp; Hospital blood labs
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-blue-800 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider self-start sm:self-auto">
          Verified Blood Centers
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredStocks.length === 0 ? (
          <div className="lg:col-span-2 p-8 text-center bg-gray-50 rounded-2xl border border-gray-200 text-gray-400 text-xs">
            No institutional blood bank inventories reported for {selectedDistrict}.
          </div>
        ) : (
          filteredStocks.map((stock) => (
            <div
              key={stock.id}
              className="p-5 rounded-3xl bg-gray-50/80 border border-gray-200 space-y-4 hover:bg-white transition shadow-2xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-900 px-2.5 py-0.5 rounded-full">
                    {stock.centerType}
                  </span>
                  <h4 className="text-sm font-black text-gray-900 mt-1">
                    {stock.centerName}
                  </h4>
                  <p className="text-xs text-gray-500">{stock.address}, {stock.district}</p>
                </div>

                <a
                  href={`tel:${stock.contactPhone}`}
                  className="px-3 py-1.5 bg-[#003d29] hover:bg-[#002b1c] text-white rounded-xl text-xs font-bold shrink-0 flex items-center gap-1 shadow-xs transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Lab</span>
                </a>
              </div>

              {/* Blood Bag Stock Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                {GROUPS.map((grp) => {
                  const count = stock.stock[grp] ?? 0;
                  const isShortage = count === 0;
                  const isLow = count > 0 && count <= 2;

                  return (
                    <div
                      key={grp}
                      className={`p-2 rounded-xl text-center border ${
                        isShortage
                          ? 'bg-red-50 border-red-200 text-red-700'
                          : isLow
                          ? 'bg-amber-50 border-amber-200 text-amber-800'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    >
                      <span className="text-[10px] font-bold block opacity-70">{grp}</span>
                      <span className={`text-xs font-black block mt-0.5 ${isShortage ? 'text-red-600' : ''}`}>
                        {count} {isShortage ? 'Alert' : 'Bags'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1 border-t border-gray-200/60">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <span>{stock.operatingHours}</span>
                </span>
                <span>Updated: {stock.lastUpdated}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
