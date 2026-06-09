'use client';
import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet with Next.js/Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom station icons
const createStationIcon = (station, isSelected) => {
  const color = station.status === 'available' ? '#4edea3' : station.status === 'full' ? '#f87171' : '#fbbf24';
  const bgColor = station.status === 'available' ? 'rgba(78,222,163,0.15)' : station.status === 'full' ? 'rgba(248,113,113,0.15)' : 'rgba(251,191,36,0.15)';
  const scale = isSelected ? 'transform: scale(1.2); z-index: 1000;' : 'transform: scale(1);';
  
  const pulseHTML = station.status === 'available' && !isSelected
    ? `<div style="position:absolute; inset:-4px; border-radius:50%; border:1px solid rgba(78,222,163,0.4); animation: pulse-dot 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;"></div>`
    : '';

  const popupHTML = isSelected ? `
    <div style="position:absolute; top:45px; left:50%; transform:translateX(-50%); background:rgba(2,6,23,0.85); backdrop-filter:blur(12px); border:1px solid rgba(255,255,255,0.1); padding:8px 12px; border-radius:12px; min-width:140px; text-align:center; pointer-events:none; box-shadow:0 8px 32px rgba(0,0,0,0.4);">
      <p style="color:#dce1fb; font-size:12px; font-weight:600; margin:0; white-space:nowrap;">${station.name}</p>
      <p style="color:#86948a; font-size:10px; margin:2px 0 0 0;">${station.distance} • ${station.maxPower} kW</p>
    </div>
  ` : '';

  return L.divIcon({
    className: 'custom-station-pin',
    html: `
      <div style="position:relative; width:40px; height:40px; border-radius:50%; background-color:${bgColor}; border:2px solid ${color}; display:flex; align-items:center; justify-content:center; transition:all 0.3s cubic-bezier(0.4, 0, 0.2, 1); ${scale}">
        ${pulseHTML}
        <span style="color:${color}; font-weight:700; font-size:14px;">${station.initial}</span>
        ${popupHTML}
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

function MapViewUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function MapLayer({ stations, selectedStation, onSelect }) {
  const center = [-6.985, 110.422]; // Default center (Semarang)

  return (
    <MapContainer 
      center={center} 
      zoom={14} 
      style={{ height: '100%', width: '100%', background: '#020617' }} 
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {stations.map(station => (
        <Marker 
          key={station.id} 
          position={station.coordinates} 
          icon={createStationIcon(station, selectedStation === station.id)}
          eventHandlers={{
            click: () => onSelect(station.id),
          }}
        />
      ))}
    </MapContainer>
  );
}
