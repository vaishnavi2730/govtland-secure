
"use client";

import { useEffect, useRef } from 'react';
import { LandRecord } from '@/lib/types';
import L from 'leaflet';

interface MapProps {
  records: LandRecord[];
}

export default function GISMap({ records }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    // Initialize map
    mapInstance.current = L.map(mapRef.current).setView([13.0889, 80.1852], 7);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapInstance.current);

    // Add markers for each record
    records.forEach(record => {
      const color = record.status === 'ENCROACHED' ? '#ef4444' : '#3862b2';
      
      const markerHtml = `
        <div style="
          background-color: ${color};
          width: 20px;
          height: 20px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 2px solid white;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        "></div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: '',
        iconSize: [20, 20],
        iconAnchor: [10, 20],
        popupAnchor: [0, -20]
      });

      const popupContent = `
        <div class="p-2 min-w-[150px]">
          <h3 class="font-bold text-sm text-primary">Survey No: ${record.surveyNumber}</h3>
          <p class="text-xs text-muted-foreground mb-1">${record.village}, ${record.district}</p>
          <hr class="my-1"/>
          <p class="text-xs font-semibold">Area: ${record.landArea} Acres</p>
          <p class="text-xs font-semibold">Dept: ${record.department}</p>
          <span class="inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] uppercase font-bold text-white" 
                style="background-color: ${color}">
            ${record.status}
          </span>
        </div>
      `;

      L.marker([record.latitude, record.longitude], { icon: customIcon })
        .addTo(mapInstance.current!)
        .bindPopup(popupContent);
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [records]);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden border shadow-inner">
      <div ref={mapRef} className="w-full h-full" />
      <div className="absolute bottom-4 left-4 z-[1000] bg-white p-3 rounded-lg shadow-md border text-xs">
        <h4 className="font-bold mb-2 text-primary uppercase tracking-wider">Map Legend</h4>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary border border-white" />
            <span>Secure Land</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-destructive border border-white" />
            <span>Encroached Land</span>
          </div>
        </div>
      </div>
    </div>
  );
}
