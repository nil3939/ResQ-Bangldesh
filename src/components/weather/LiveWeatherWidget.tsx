'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useApp } from '@/context/AppContext';
import {
  CloudRain,
  Wind,
  Droplets,
  Thermometer,
  RefreshCw,
  AlertTriangle,
  Sun,
  Cloud,
  MapPin,
} from 'lucide-react';

const DISTRICT_COORDS: Record<string, { lat: number; lng: number }> = {
  'All Districts': { lat: 23.8103, lng: 90.4125 },
  Dhaka: { lat: 23.8103, lng: 90.4125 },
  Feni: { lat: 23.0159, lng: 91.3976 },
  Noakhali: { lat: 22.8696, lng: 91.0994 },
  Sylhet: { lat: 24.8949, lng: 91.8687 },
  Sunamganj: { lat: 25.0658, lng: 91.395 },
  Chittagong: { lat: 22.3569, lng: 91.7832 },
  Kurigram: { lat: 25.8054, lng: 89.6362 },
  Comilla: { lat: 23.4607, lng: 91.1809 },
  "Cox's Bazar": { lat: 21.4272, lng: 92.0058 },
};

interface WeatherData {
  temperature: number;
  humidity: number;
  precipitation: number;
  windSpeed: number;
  weatherCode: number;
  updatedAt: string;
}

function describeWeather(code: number): { label: string; severity: 'normal' | 'caution' | 'alert' } {
  if (code >= 95) return { label: 'Thunderstorm Warning', severity: 'alert' };
  if (code >= 80 || (code >= 61 && code <= 67)) return { label: 'Heavy / Active Rain', severity: 'caution' };
  if (code >= 51 && code <= 57) return { label: 'Light Drizzle', severity: 'caution' };
  if (code >= 1 && code <= 3) return { label: 'Partly Cloudy', severity: 'normal' };
  if (code === 0) return { label: 'Clear Sky', severity: 'normal' };
  if (code >= 45 && code <= 48) return { label: 'Foggy / Low Visibility', severity: 'caution' };
  return { label: 'Variable Conditions', severity: 'normal' };
}

export function LiveWeatherWidget() {
  const { selectedDistrict } = useApp();
  const displayDistrict = selectedDistrict === 'All Districts' ? 'Dhaka' : selectedDistrict;
  const coords = DISTRICT_COORDS[selectedDistrict] || DISTRICT_COORDS.Dhaka;

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchWeather = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lng}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=Asia%2FDhaka`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Weather fetch failed');
      const data = await res.json();
      const c = data.current;
      setWeather({
        temperature: Math.round(c.temperature_2m),
        humidity: Math.round(c.relative_humidity_2m),
        precipitation: Number(c.precipitation || 0),
        windSpeed: Math.round(c.wind_speed_10m),
        weatherCode: Number(c.weather_code || 0),
        updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [coords.lat, coords.lng]);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  const info = weather ? describeWeather(weather.weatherCode) : { label: 'Loading...', severity: 'normal' as const };
  const isStormRisk = weather ? weather.windSpeed >= 40 || weather.precipitation >= 10 || info.severity === 'alert' : false;

  const WeatherIcon =
    info.severity === 'alert' || info.label.includes('Rain') || info.label.includes('Drizzle')
      ? CloudRain
      : info.label.includes('Clear')
      ? Sun
      : Cloud;

  return (
    <div className="bg-white border border-[#E9E6DE] rounded-2xl p-5 sm:p-6 shadow-card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E6DE] pb-3.5">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
              isStormRisk
                ? 'bg-[#FCECEB] border-[#F2C6C3] text-[#D85B52]'
                : 'bg-[#E8EFE7] border-[#D4E0D2] text-[#527563]'
            }`}
          >
            <WeatherIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-bold text-[#24352F]">Live Weather &amp; Storm Advisory</h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#F4F1EA] border border-[#E9E6DE] text-[#24352F] px-2 py-0.5 rounded-md">
                <MapPin className="w-3 h-3 text-[#527563]" />
                {displayDistrict}
              </span>
            </div>
            <p className="text-xs text-[#778078]">
              Real-time data via Open-Meteo (free live forecast)
              {weather ? ` • Updated ${weather.updatedAt}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isStormRisk && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#FCECEB] text-[#B8433B] border border-[#F2C6C3] px-2.5 py-1 rounded-lg">
              <AlertTriangle className="w-3.5 h-3.5 text-[#D85B52]" />
              Flood / Storm Caution
            </span>
          )}
          <button
            type="button"
            onClick={fetchWeather}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F4] hover:bg-[#F4F1EA] border border-[#E9E6DE] text-xs font-semibold text-[#24352F] transition-colors disabled:opacity-60"
            aria-label="Refresh weather"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#527563] ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {error ? (
        <div className="text-xs text-[#778078] bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl p-4 text-center">
          Live weather is temporarily unavailable offline. Check national alert hotline <strong>1090</strong> for weather warnings.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl p-3.5">
            <div className="flex items-center justify-between text-[11px] text-[#636E66] font-medium">
              <span>Temperature</span>
              <Thermometer className="w-3.5 h-3.5 text-[#D69A45]" />
            </div>
            <div className="text-xl font-bold text-[#24352F] mt-1 tabular-nums">
              {weather ? `${weather.temperature}°C` : '—'}
            </div>
            <span className="text-[11px] text-[#778078] block mt-0.5 truncate">{info.label}</span>
          </div>

          <div className="bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl p-3.5">
            <div className="flex items-center justify-between text-[11px] text-[#636E66] font-medium">
              <span>Rainfall</span>
              <CloudRain className="w-3.5 h-3.5 text-[#4F7A8C]" />
            </div>
            <div className="text-xl font-bold text-[#24352F] mt-1 tabular-nums">
              {weather ? `${weather.precipitation} mm` : '—'}
            </div>
            <span className="text-[11px] text-[#778078] block mt-0.5">
              {weather && weather.precipitation >= 10 ? 'Heavy precipitation' : 'Current hourly rate'}
            </span>
          </div>

          <div className="bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl p-3.5">
            <div className="flex items-center justify-between text-[11px] text-[#636E66] font-medium">
              <span>Wind Speed</span>
              <Wind className="w-3.5 h-3.5 text-[#527563]" />
            </div>
            <div className="text-xl font-bold text-[#24352F] mt-1 tabular-nums">
              {weather ? `${weather.windSpeed} km/h` : '—'}
            </div>
            <span className="text-[11px] text-[#778078] block mt-0.5">
              {weather && weather.windSpeed >= 40 ? 'Strong wind alert' : 'Normal surface wind'}
            </span>
          </div>

          <div className="bg-[#FAF8F4] border border-[#E9E6DE] rounded-xl p-3.5">
            <div className="flex items-center justify-between text-[11px] text-[#636E66] font-medium">
              <span>Humidity</span>
              <Droplets className="w-3.5 h-3.5 text-[#668B78]" />
            </div>
            <div className="text-xl font-bold text-[#24352F] mt-1 tabular-nums">
              {weather ? `${weather.humidity}%` : '—'}
            </div>
            <span className="text-[11px] text-[#778078] block mt-0.5">Relative humidity</span>
          </div>
        </div>
      )}
    </div>
  );
}
