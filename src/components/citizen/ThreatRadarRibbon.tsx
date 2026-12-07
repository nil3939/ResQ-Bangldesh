'use client';

import React, { useState } from 'react';
import {
  Activity,
  Waves,
  Wind,
  AlertTriangle,
  Compass,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Clock,
  MapPin,
  ChevronRight,
  ShieldAlert,
  Radio
} from 'lucide-react';
import { RiverGaugeStation, WeatherThreatRadar } from '@/types';

interface ThreatRadarRibbonProps {
  riverGauges: RiverGaugeStation[];
  weatherRadar: WeatherThreatRadar | null;
  userDistrict?: string;
}

export const ThreatRadarRibbon: React.FC<ThreatRadarRibbonProps> = ({
  riverGauges,
  weatherRadar,
  userDistrict = 'Feni'
}) => {
  const [activeTab, setActiveTab] = useState<'rivers' | 'cyclone'>('rivers');

  // Filter district gauges first, fallback to all
  const localGauges = riverGauges.filter(
    (g) => g.district.toLowerCase() === userDistrict.toLowerCase()
  );
  const displayGauges = localGauges.length > 0 ? localGauges : riverGauges.slice(0, 3);

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-soft overflow-hidden">
      
      {/* Top Header Bar with Live Indicator & Tab Switcher */}
      <div className="bg-gradient-to-r from-gray-900 via-kutir-charcoal to-[#002b1c] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <div className="flex items-center gap-1.5 font-extrabold text-xs tracking-wider uppercase">
            <Radio className="w-4 h-4 text-kutir-mint" />
            <span>National Early Warning &amp; Threat Radar</span>
          </div>
          <span className="hidden sm:inline-block text-[10px] bg-white/10 px-2.5 py-0.5 rounded-full text-gray-300 font-mono">
            BWDB Hydrology &bull; BMD Radar Network
          </span>
        </div>

        <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setActiveTab('rivers')}
            className={`px-3 py-1 rounded-lg transition flex items-center gap-1.5 ${
              activeTab === 'rivers'
                ? 'bg-kutir-green text-white shadow-xs'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Waves className="w-3.5 h-3.5 text-blue-400" />
            <span>River Water Gauges ({riverGauges.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('cyclone')}
            className={`px-3 py-1 rounded-lg transition flex items-center gap-1.5 ${
              activeTab === 'cyclone'
                ? 'bg-amber-500 text-gray-950 shadow-xs font-black'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Wind className="w-3.5 h-3.5 text-amber-300" />
            <span>Cyclone Threat Radar</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5">
        {activeTab === 'rivers' ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-500 pb-1 border-b border-gray-100">
              <span className="font-bold text-gray-700">
                Live River Stations &bull; Focus: <strong className="text-kutir-green">{userDistrict}</strong>
              </span>
              <span>Updated in real-time by Bangladesh Water Development Board</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {displayGauges.map((station) => {
                const isDanger = station.status === 'Above Danger Level';
                const isWarning = station.status === 'Warning';
                const diffCm = Math.round(station.difference * 100);

                return (
                  <div
                    key={station.id}
                    className={`p-4 rounded-2xl border transition space-y-2.5 ${
                      isDanger
                        ? 'bg-red-50/70 border-red-200'
                        : isWarning
                        ? 'bg-amber-50/70 border-amber-200'
                        : 'bg-emerald-50/50 border-emerald-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-extrabold text-gray-900">{station.riverName}</h4>
                        <p className="text-[11px] text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span>{station.stationName}, {station.district}</span>
                        </p>
                      </div>

                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                          isDanger
                            ? 'bg-red-600 text-white animate-pulse'
                            : isWarning
                            ? 'bg-amber-500 text-gray-950 font-bold'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {station.status}
                      </span>
                    </div>

                    {/* Gauge Progress Meter */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-gray-800 text-sm">
                          {station.waterLevel.toFixed(2)} m
                        </span>
                        <span className="text-[11px] text-gray-500">
                          Danger Mark: <strong>{station.dangerLevel.toFixed(2)} m</strong>
                        </span>
                      </div>

                      {/* Visual gauge bar */}
                      <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden relative">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isDanger ? 'bg-red-600' : isWarning ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{
                            width: `${Math.min(100, Math.max(15, (station.waterLevel / (station.dangerLevel * 1.15)) * 100))}%`
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 text-gray-600">
                      <span className="flex items-center gap-1 font-semibold">
                        {station.trend === 'Rising' ? (
                          <ArrowUpRight className="w-3.5 h-3.5 text-red-600 stroke-[3]" />
                        ) : station.trend === 'Falling' ? (
                          <ArrowDownRight className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                        ) : (
                          <Minus className="w-3.5 h-3.5 text-gray-400" />
                        )}
                        <span className={station.trend === 'Rising' ? 'text-red-700 font-bold' : ''}>
                          {station.trend} ({Math.abs(station.hourlyChangeCm)} cm/hr)
                        </span>
                      </span>

                      <span className="text-[10px] text-gray-400 font-mono">
                        {diffCm > 0 ? `+${diffCm} cm above danger` : `${Math.abs(diffCm)} cm below danger`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Cyclone Threat Radar Tab */
          weatherRadar && (
            <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent p-5 rounded-2xl border border-amber-200/80 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500 text-gray-950 font-black flex items-center justify-center text-xl shadow-md shrink-0">
                    <span className="text-2xl font-black">IV</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                        {weatherRadar.signalCategory}
                      </span>
                      <span className="text-xs text-gray-500">{weatherRadar.radarScanTime}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-gray-900 mt-0.5">
                      {weatherRadar.signalName} &bull; BMD Coastal Warning
                    </h3>
                    <p className="text-xs text-gray-600 mt-1 max-w-2xl leading-relaxed">
                      {weatherRadar.advisoryText}
                    </p>
                  </div>
                </div>

                {/* Threat Metrics */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="p-3 rounded-xl bg-white border border-gray-100 shadow-2xs text-center min-w-[90px]">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Max Wind</span>
                    <span className="text-sm font-black text-gray-900">{weatherRadar.windSpeedKmh} km/h</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-gray-100 shadow-2xs text-center min-w-[90px]">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Gusts</span>
                    <span className="text-sm font-black text-orange-600">{weatherRadar.gustSpeedKmh} km/h</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-gray-100 shadow-2xs text-center min-w-[100px]">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Landfall ETA</span>
                    <span className="text-sm font-black text-red-600">~{weatherRadar.landfallEtaHours} Hours</span>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>

    </div>
  );
};
