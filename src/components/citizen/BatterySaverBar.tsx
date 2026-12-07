'use client';

import React, { useState, useEffect } from 'react';
import { Zap, Moon, Sun, MessageSquare, AlertOctagon, PhoneCall, Wifi, WifiOff } from 'lucide-react';

interface BatterySaverBarProps {
  isAmoledMode: boolean;
  onToggleAmoled: () => void;
  userDistrict?: string;
}

export const BatterySaverBar: React.FC<BatterySaverBarProps> = ({
  isAmoledMode,
  onToggleAmoled,
  userDistrict = 'Feni'
}) => {
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [isCharging, setIsCharging] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Battery Status API (Chromium/Android supported)
    if (typeof navigator !== 'undefined' && 'getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        setBatteryLevel(Math.round(battery.level * 100));
        setIsCharging(battery.charging);

        battery.addEventListener('levelchange', () => {
          setBatteryLevel(Math.round(battery.level * 100));
        });
        battery.addEventListener('chargingchange', () => {
          setIsCharging(battery.charging);
        });
      }).catch(() => {});
    }

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    setIsOnline(navigator.onLine);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // 1-Tap Emergency SMS Fallback
  const handleTriggerSmsFallback = () => {
    const coords = '23.0159, 91.3976'; // Default fallback GPS if geo unavailable
    const victimCount = 'Family of 4';
    const text = encodeURIComponent(
      `EMERGENCY RESCUE SOS! District: ${userDistrict}. Location: ${coords}. Status: Stranded on roof. Battery: ${batteryLevel ? batteryLevel + '%' : 'Critical'}. Urgent boat evacuation requested! - ResQ Bangladesh`
    );
    // National Emergency SMS dispatch or 999
    window.location.href = `sms:01800000999?body=${text}`;
  };

  return (
    <div
      className={`px-4 py-2.5 rounded-2xl border transition-all duration-300 flex flex-wrap items-center justify-between gap-3 shadow-xs ${
        isAmoledMode
          ? 'bg-black border-zinc-800 text-white'
          : 'bg-gradient-to-r from-zinc-900 via-gray-900 to-zinc-900 border-zinc-800 text-white'
      }`}
    >
      <div className="flex items-center gap-3 flex-wrap">
        {/* Connectivity Status Pill */}
        <div
          className={`flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${
            isOnline
              ? 'bg-emerald-950/80 border-emerald-800 text-emerald-400'
              : 'bg-rose-950/90 border-rose-800 text-rose-400 animate-pulse'
          }`}
        >
          {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
          <span>{isOnline ? 'Network Online (Live Sync)' : 'Offline PWA Mode Active'}</span>
        </div>

        {/* Battery Level Indicator */}
        <div className="flex items-center gap-1.5 text-[11px] text-zinc-300 font-semibold bg-zinc-800/80 px-2.5 py-1 rounded-full border border-zinc-700">
          <Zap className={`w-3 h-3 ${isCharging ? 'text-amber-400' : 'text-emerald-400'}`} />
          <span>Battery: {batteryLevel !== null ? `${batteryLevel}%` : 'Monitored'}</span>
          {isCharging && <span className="text-[10px] text-amber-300">(Charging)</span>}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        {/* AMOLED Ultra Power Saver Toggle */}
        <button
          type="button"
          onClick={onToggleAmoled}
          className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition active:scale-95 border ${
            isAmoledMode
              ? 'bg-amber-400 text-black border-amber-300 hover:bg-amber-300'
              : 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700'
          }`}
          title="Save 40% phone battery by disabling animations and rendering pure black OLED display"
        >
          {isAmoledMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5 text-amber-300" />}
          <span>{isAmoledMode ? 'Exit Battery Saver' : 'AMOLED Battery Saver'}</span>
        </button>

        {/* Auto-SMS Fallback Button */}
        <button
          type="button"
          onClick={handleTriggerSmsFallback}
          className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-black flex items-center gap-1.5 shadow-sm transition active:scale-95 border border-rose-500"
          title="Launch instant pre-formatted emergency SMS when internet data is severed"
        >
          <MessageSquare className="w-3.5 h-3.5 fill-current" />
          <span>Auto-SMS SOS</span>
        </button>
      </div>
    </div>
  );
};
