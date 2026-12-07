'use client';

import React, { useEffect, useRef } from 'react';
import { RouteHazardAvoided } from '@/types';

interface EvacuationMapInnerProps {
  safePathCoords: [number, number][];
  blockedPathCoords?: [number, number][];
  originCoords: { lat: number; lng: number };
  destinationCoords: { lat: number; lng: number };
  avoidedHazards: RouteHazardAvoided[];
  shelterName: string;
}

export const EvacuationMapInner: React.FC<EvacuationMapInnerProps> = ({
  safePathCoords,
  blockedPathCoords = [],
  originCoords,
  destinationCoords,
  avoidedHazards,
  shelterName
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;

    let L: any;
    let isCancelled = false;

    import('leaflet').then((leafletModule) => {
      if (isCancelled || !containerRef.current) return;
      L = leafletModule.default || leafletModule;

      if (!mapRef.current) {
        const map = L.map(containerRef.current, {
          center: [originCoords.lat, originCoords.lng],
          zoom: 15,
          zoomControl: true
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 19
        }).addTo(map);

        // 1. Draw Blocked Path (Red Dashed Line)
        if (blockedPathCoords.length > 0) {
          L.polyline(blockedPathCoords, {
            color: '#dc2626',
            weight: 4,
            dashArray: '8, 8',
            opacity: 0.7
          }).addTo(map).bindPopup('<strong style="color: #dc2626;">DANGEROUS IMPASSABLE ROUTE (AVOID)</strong><br>Reported flooded / collapsed.');
        }

        // 2. Draw Safe Path (Green Solid Line)
        if (safePathCoords.length > 0) {
          const safePoly = L.polyline(safePathCoords, {
            color: '#10b981',
            weight: 6,
            opacity: 0.95
          }).addTo(map).bindPopup('<strong style="color: #059669;">RECOMMENDED SAFE ESCAPE CORRIDOR</strong><br>High-ground dry embankment.');

          // Fit bounds to show the entire safe path
          try {
            map.fitBounds(safePoly.getBounds(), { padding: [30, 30] });
          } catch (e) {}
        }

        // 3. Origin Marker (You)
        const originIcon = L.divIcon({
          className: 'custom-origin-icon',
          html: '<div style="background-color: #2563eb; width: 22px; height: 22px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(37,99,235,0.8); display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: bold;">YOU</div>',
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });
        L.marker([originCoords.lat, originCoords.lng], { icon: originIcon })
          .addTo(map)
          .bindPopup('<strong>Your Current Position</strong>')
          .openPopup();

        // 4. Destination Marker (Shelter)
        const shelterIcon = L.divIcon({
          className: 'custom-shelter-icon',
          html: '<div style="background-color: #059669; width: 26px; height: 26px; border-radius: 8px; border: 3px solid white; box-shadow: 0 0 12px rgba(5,150,105,0.9); display: flex; align-items: center; justify-content: center; color: white; font-size: 12px; font-weight: 900;">🏫</div>',
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });
        L.marker([destinationCoords.lat, destinationCoords.lng], { icon: shelterIcon })
          .addTo(map)
          .bindPopup(`<strong>${shelterName}</strong><br><span style="color: #059669; font-weight: bold;">Open Shelter Destination</span>`);

        // 5. Hazard Warning Markers
        avoidedHazards.forEach((h) => {
          const hazIcon = L.divIcon({
            className: 'custom-haz-icon',
            html: '<div style="background-color: #ef4444; width: 22px; height: 22px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center; color: white; font-size: 11px; font-weight: bold; box-shadow: 0 0 8px rgba(239,68,68,0.8);">⚠️</div>',
            iconSize: [22, 22],
            iconAnchor: [11, 11]
          });
          L.marker(h.coords, { icon: hazIcon })
            .addTo(map)
            .bindPopup(`<strong style="color: #b91c1c;">${h.name} (${h.hazardType})</strong><br>${h.reason}`);
        });

        mapRef.current = map;
      }
    });

    return () => {
      isCancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [originCoords, destinationCoords, safePathCoords, blockedPathCoords, avoidedHazards, shelterName]);

  return <div ref={containerRef} className="w-full h-full relative" />;
};
