'use client';

import React, { useEffect, useRef, useState } from 'react';
import { EmergencyRequest, Shelter, Hospital, HazardReport, User } from '@/types';
import { Layers, MapPin, Eye, Compass, Shield, Building2, AlertTriangle } from 'lucide-react';

interface DisasterMapProps {
  requests?: EmergencyRequest[];
  shelters?: Shelter[];
  hospitals?: Hospital[];
  hazards?: HazardReport[];
  volunteers?: User[];
  center?: [number, number];
  zoom?: number;
  interactive?: boolean;
  onLocationSelect?: (lat: number, lng: number, addressHint?: string) => void;
  selectedCoordinates?: { lat: number; lng: number };
}

export const DisasterMap: React.FC<DisasterMapProps> = ({
  requests = [],
  shelters = [],
  hospitals = [],
  hazards = [],
  volunteers = [],
  center = [23.685, 90.3563], // Bangladesh center
  zoom = 8,
  interactive = true,
  onLocationSelect,
  selectedCoordinates,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersGroupRef = useRef<any>(null);

  const [visibleLayers, setVisibleLayers] = useState({
    requests: true,
    shelters: true,
    hospitals: true,
    hazards: true,
    volunteers: true,
    zones: true,
  });

  // Initialize Leaflet Map safely in browser
  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    let L: any;
    let isCancelled = false;

    import('leaflet').then((leafletModule) => {
      if (isCancelled || !mapContainerRef.current) return;
      L = leafletModule.default || leafletModule;

      // Fix default Leaflet icon paths
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      if (!mapInstanceRef.current) {
        const map = L.map(mapContainerRef.current, {
          center,
          zoom,
          zoomControl: false,
        });

        L.control.zoom({ position: 'bottomright' }).addTo(map);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(map);

        markersGroupRef.current = L.layerGroup().addTo(map);
        mapInstanceRef.current = map;

        if (interactive && onLocationSelect) {
          map.on('click', (e: any) => {
            const { lat, lng } = e.latlng;
            onLocationSelect(Number(lat.toFixed(5)), Number(lng.toFixed(5)));
          });
        }
      }

      renderMarkers(L);
    });

    return () => {
      isCancelled = true;
    };
  }, [center, zoom]);

  // Update markers when data or filters change
  useEffect(() => {
    if (mapInstanceRef.current && typeof window !== 'undefined') {
      import('leaflet').then((leafletModule) => {
        const L = leafletModule.default || leafletModule;
        renderMarkers(L);
      });
    }
  }, [requests, shelters, hospitals, hazards, volunteers, visibleLayers, selectedCoordinates]);

  const renderMarkers = (L: any) => {
    if (!mapInstanceRef.current || !markersGroupRef.current) return;
    markersGroupRef.current.clearLayers();

    // 1. High Risk Flood & Cyclone Polygons (Feni Basin & Sylhet Haor Basin)
    if (visibleLayers.zones) {
      const feniFloodZone = [
        [23.15, 91.35],
        [23.18, 91.48],
        [23.05, 91.52],
        [22.95, 91.42],
        [23.02, 91.32],
      ];
      L.polygon(feniFloodZone, {
        color: '#dc2626',
        fillColor: '#ef4444',
        fillOpacity: 0.2,
        weight: 2,
        dashArray: '5, 5',
      })
        .bindPopup('<b>Feni / Muhuri Basin</b><br><span style="color:#dc2626">High Risk Flood Inundation Zone (Water +1.85m)</span>')
        .addTo(markersGroupRef.current);

      const sylhetFloodZone = [
        [24.98, 91.75],
        [25.08, 91.95],
        [24.88, 92.02],
        [24.82, 91.80],
      ];
      L.polygon(sylhetFloodZone, {
        color: '#d97706',
        fillColor: '#f59e0b',
        fillOpacity: 0.18,
        weight: 2,
      })
        .bindPopup('<b>Sylhet-Sunamganj Surma Basin</b><br><span style="color:#d97706">Flash Flood Surge Warning Zone</span>')
        .addTo(markersGroupRef.current);
    }

    // 2. Shelters
    if (visibleLayers.shelters) {
      shelters.forEach((shelter) => {
        const shelterIcon = L.divIcon({
          className: 'custom-pin-shelter',
          html: `<div style="background-color:#003d29;color:white;width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 8px rgba(0,0,0,0.3);border:2px solid #d2f7ec;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          </div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
        });

        const popupContent = `
          <div style="font-family:sans-serif;font-size:12px;min-width:200px;">
            <strong style="color:#003d29;font-size:13px;display:block;margin-bottom:4px;">${shelter.name}</strong>
            <p style="margin:2px 0;color:#555;">📍 ${shelter.location.address}</p>
            <p style="margin:4px 0;"><strong>Capacity:</strong> ${shelter.currentOccupancy} / ${shelter.capacity} evacuees</p>
            <div style="background:${shelter.status === 'Active' ? '#d2f7ec' : '#fee2e2'};color:${shelter.status === 'Active' ? '#003d29' : '#b91c1c'};display:inline-block;padding:2px 6px;border-radius:6px;font-weight:bold;margin:4px 0;">
              Status: ${shelter.status}
            </div>
            <p style="margin:4px 0 0;font-size:11px;">📞 ${shelter.contactPerson} (${shelter.contactPhone})</p>
          </div>
        `;

        L.marker([shelter.location.lat, shelter.location.lng], { icon: shelterIcon })
          .bindPopup(popupContent)
          .addTo(markersGroupRef.current);
      });
    }

    // 3. Hospitals
    if (visibleLayers.hospitals) {
      hospitals.forEach((hosp) => {
        const hospitalIcon = L.divIcon({
          className: 'custom-pin-hospital',
          html: `<div style="background-color:#0284c7;color:white;width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 8px rgba(0,0,0,0.3);border:2px solid white;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"></path></svg>
          </div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
        });

        const popup = `
          <div style="font-family:sans-serif;font-size:12px;min-width:200px;">
            <strong style="color:#0284c7;font-size:13px;display:block;margin-bottom:4px;">${hosp.name}</strong>
            <p style="margin:2px 0;color:#555;">📍 ${hosp.location.address}</p>
            <p style="margin:4px 0;"><strong>Available Beds:</strong> ${hosp.availableBeds} / ${hosp.totalBeds} | <strong>ICU:</strong> ${hosp.availableIcuBeds}</p>
            <p style="margin:4px 0 0;font-size:11px;">📞 Emergency: ${hosp.emergencyContact}</p>
          </div>
        `;

        L.marker([hosp.location.lat, hosp.location.lng], { icon: hospitalIcon })
          .bindPopup(popup)
          .addTo(markersGroupRef.current);
      });
    }

    // 4. Citizen SOS Requests
    if (visibleLayers.requests) {
      requests.forEach((req) => {
        const isCritical = req.finalPriority === 'Critical';
        const color = isCritical ? '#dc2626' : req.finalPriority === 'High' ? '#ea580c' : '#0284c7';

        const reqIcon = L.divIcon({
          className: 'custom-pin-req',
          html: `<div class="${isCritical ? 'sos-ring' : ''}" style="background-color:${color};color:white;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(0,0,0,0.35);border:2px solid white;font-size:12px;font-weight:bold;">
            🆘
          </div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        });

        const popup = `
          <div style="font-family:sans-serif;font-size:12px;min-width:220px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <strong style="color:${color};font-size:13px;">${req.category} SOS (${req.finalPriority})</strong>
              <span style="font-size:10px;background:#eee;padding:1px 5px;border-radius:4px;">${req.status}</span>
            </div>
            <p style="margin:2px 0;"><strong>Citizen:</strong> ${req.citizenName} (${req.citizenPhone})</p>
            <p style="margin:2px 0;"><strong>Affected People:</strong> ${req.affectedPeople} persons</p>
            <p style="margin:4px 0;color:#444;font-style:italic;">"${req.description}"</p>
            <div style="margin-top:6px;padding:4px;background:#f9f9f9;border-radius:6px;font-size:11px;">
              🤖 <strong>AI Triage:</strong> ${req.aiPriority.score}/100 (${req.aiPriority.calculatedPriority})
            </div>
          </div>
        `;

        L.marker([req.location.lat, req.location.lng], { icon: reqIcon })
          .bindPopup(popup)
          .addTo(markersGroupRef.current);
      });
    }

    // 5. Volunteers on Duty
    if (visibleLayers.volunteers) {
      volunteers.forEach((vol) => {
        if (!vol.currentLocation) return;
        const volIcon = L.divIcon({
          className: 'custom-pin-vol',
          html: `<div style="background-color:#00583e;color:#d2f7ec;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(0,0,0,0.3);border:2px solid white;font-size:14px;">
            🚤
          </div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15],
        });

        const popup = `
          <div style="font-family:sans-serif;font-size:12px;min-width:180px;">
            <strong style="color:#003d29;font-size:13px;display:block;">${vol.name} (Volunteer)</strong>
            <p style="margin:2px 0;color:#00583e;font-weight:bold;">Status: ${vol.availability}</p>
            <p style="margin:2px 0;">Skills: ${(vol.skills || []).join(', ')}</p>
            <p style="margin:4px 0 0;font-size:11px;">📞 ${vol.phone}</p>
          </div>
        `;

        L.marker([vol.currentLocation.lat, vol.currentLocation.lng], { icon: volIcon })
          .bindPopup(popup)
          .addTo(markersGroupRef.current);
      });
    }

    // 6. Hazards
    if (visibleLayers.hazards) {
      hazards.forEach((haz) => {
        const hazIcon = L.divIcon({
          className: 'custom-pin-haz',
          html: `<div style="background-color:#d97706;color:white;width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.3);border:2px solid white;font-size:14px;">
            ⚠️
          </div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });

        const popup = `
          <div style="font-family:sans-serif;font-size:12px;min-width:190px;">
            <strong style="color:#d97706;font-size:12px;display:block;">${haz.type} (${haz.severity})</strong>
            <p style="margin:2px 0;color:#555;">📍 ${haz.location.address}</p>
            <p style="margin:4px 0;font-size:11px;">${haz.description}</p>
          </div>
        `;

        L.marker([haz.location.lat, haz.location.lng], { icon: hazIcon })
          .bindPopup(popup)
          .addTo(markersGroupRef.current);
      });
    }

    // 7. Clicked / Selected coordinate pin
    if (selectedCoordinates) {
      const pinIcon = L.divIcon({
        className: 'custom-pin-selected',
        html: `<div style="background-color:#7c3aed;color:white;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(124,58,237,0.5);border:3px solid white;font-size:14px;font-weight:bold;">
          🎯
        </div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
      });

      L.marker([selectedCoordinates.lat, selectedCoordinates.lng], { icon: pinIcon })
        .bindPopup('<b>Selected Location</b><br>Coordinates: ' + selectedCoordinates.lat + ', ' + selectedCoordinates.lng)
        .openPopup()
        .addTo(markersGroupRef.current);
    }
  };

  const locateUser = () => {
    if (typeof window !== 'undefined' && navigator.geolocation && mapInstanceRef.current) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = Number(pos.coords.latitude.toFixed(5));
          const lng = Number(pos.coords.longitude.toFixed(5));
          mapInstanceRef.current.setView([lat, lng], 13);
          if (onLocationSelect) onLocationSelect(lat, lng, 'My GPS Location');
        },
        (err) => {
          alert('GPS permission denied or unavailable. Using default Feni coordinate.');
          mapInstanceRef.current.setView([23.0159, 91.3976], 12);
        }
      );
    }
  };

  return (
    <div className="relative w-full h-[520px] rounded-3xl overflow-hidden shadow-soft border border-gray-100 bg-gray-50">
      {/* Map Element */}
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Floating Map Controls & Layer Switcher */}
      <div className="absolute top-3 right-3 z-20 flex flex-col gap-2">
        {/* Layer Toggle Drawer */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-elevated border border-gray-100 p-2.5 text-xs text-gray-800 space-y-1.5 w-44">
          <div className="flex items-center gap-1.5 font-bold text-kutir-green border-b border-gray-100 pb-1 mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>GIS Map Layers</span>
          </div>
          <label className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded-lg">
            <span className="flex items-center gap-1">🆘 SOS Requests</span>
            <input
              type="checkbox"
              checked={visibleLayers.requests}
              onChange={(e) => setVisibleLayers({ ...visibleLayers, requests: e.target.checked })}
              className="accent-kutir-green rounded"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded-lg">
            <span className="flex items-center gap-1">🏫 Shelters</span>
            <input
              type="checkbox"
              checked={visibleLayers.shelters}
              onChange={(e) => setVisibleLayers({ ...visibleLayers, shelters: e.target.checked })}
              className="accent-kutir-green rounded"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded-lg">
            <span className="flex items-center gap-1">🏥 Hospitals</span>
            <input
              type="checkbox"
              checked={visibleLayers.hospitals}
              onChange={(e) => setVisibleLayers({ ...visibleLayers, hospitals: e.target.checked })}
              className="accent-kutir-green rounded"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded-lg">
            <span className="flex items-center gap-1">🚤 Volunteers</span>
            <input
              type="checkbox"
              checked={visibleLayers.volunteers}
              onChange={(e) => setVisibleLayers({ ...visibleLayers, volunteers: e.target.checked })}
              className="accent-kutir-green rounded"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded-lg">
            <span className="flex items-center gap-1">⚠️ Hazard Reports</span>
            <input
              type="checkbox"
              checked={visibleLayers.hazards}
              onChange={(e) => setVisibleLayers({ ...visibleLayers, hazards: e.target.checked })}
              className="accent-kutir-green rounded"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded-lg">
            <span className="flex items-center gap-1">🌊 Flood Zones</span>
            <input
              type="checkbox"
              checked={visibleLayers.zones}
              onChange={(e) => setVisibleLayers({ ...visibleLayers, zones: e.target.checked })}
              className="accent-kutir-green rounded"
            />
          </label>
        </div>

        {/* Locate Me GPS Button */}
        {interactive && (
          <button
            onClick={locateUser}
            className="flex items-center justify-center gap-1.5 bg-white hover:bg-gray-50 text-kutir-green font-bold text-xs py-2 px-3 rounded-2xl shadow-elevated border border-gray-100 transition"
            title="Locate my GPS coordinates"
          >
            <Compass className="w-4 h-4 text-kutir-green" />
            <span>My GPS</span>
          </button>
        )}
      </div>

      {/* Interactive Helper Hint */}
      {interactive && onLocationSelect && (
        <div className="absolute bottom-3 left-3 z-20 bg-kutir-greenDark/90 backdrop-blur-md text-white text-[11px] px-3.5 py-1.5 rounded-full shadow-lg pointer-events-none flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-kutir-mint" />
          <span>Click anywhere on the map to pin emergency location</span>
        </div>
      )}
    </div>
  );
};
