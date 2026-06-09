'use client';

import { useEffect, useRef } from 'react';
import type { Article, CalendarEvent } from '@/lib/types';

interface Props {
  investments: Article[];
  events: CalendarEvent[];
}

export default function MapView({ investments, events }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    import('leaflet').then((L) => {
      if (!mapRef.current || mapInstanceRef.current) return;

      // Fix default icon path for Next.js
      delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const map = L.map(mapRef.current).setView([41.15, 20.17], 7);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 18,
      }).addTo(map);

      const investIcon = L.divIcon({
        className: '',
        html: '<div style="width:10px;height:10px;background:#C8392B;border:2px solid white;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.3)"></div>',
        iconSize: [10, 10],
        iconAnchor: [5, 5],
      });

      const eventIcon = L.divIcon({
        className: '',
        html: '<div style="width:12px;height:12px;background:#2D6A4F;border:2px solid white;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.3)"></div>',
        iconSize: [12, 12],
        iconAnchor: [6, 6],
      });

      investments.forEach((item) => {
        if (!item.coords || item.coords[0] === 0) return;
        L.marker(item.coords as [number, number], { icon: investIcon })
          .addTo(map)
          .bindPopup(`<strong>${item.name}</strong><br/><span style="color:#C8392B;font-weight:600">${item.value}</span><br/><a href="/project/${item.slug}" style="font-size:11px;color:#1877F2">Shiko projektin</a>`);
      });

      events.forEach((ev) => {
        if (!ev.coords || ev.coords[0] === 0) return;
        L.marker(ev.coords as [number, number], { icon: eventIcon })
          .addTo(map)
          .bindPopup(`<span style="font-size:10px;font-weight:800;color:#2D6A4F;text-transform:uppercase">Ngjarje</span><h4 style="margin:4px 0">${ev.title}</h4><a href="/events/${ev.slug}" style="font-size:11px;font-weight:700;color:#111">Detajet & RSVP</a>`);
      });

    });

    return () => {
      if (mapInstanceRef.current) {
        (mapInstanceRef.current as { remove: () => void }).remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;
  }, [investments, events]);

  return (
    <div
      ref={mapRef}
      className="w-full h-full"
      style={{ minHeight: 400, background: '#EAE6DF' }}
    />
  );
}
