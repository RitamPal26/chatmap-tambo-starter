// components/Map/MapComponent.tsx
"use client";
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
});

// Remove the Zod schema - just use TypeScript interfaces
interface MapProps {
  markers?: Array<{lat: number, lng: number, popup: string}>;
  circles?: Array<{lat: number, lng: number, radius: number}>;
  center?: [number, number];
  zoom?: number;
  message?: string;
}

export function InteractiveMap({ 
  markers = [],
  circles = [],
  center = [13.0827, 80.2707],
  zoom = 13,
  message
}: MapProps) {
  return (
    <div className="h-full w-full relative">
      <MapContainer 
        key={`${center[0]}-${center[1]}-${zoom}`}
        center={center} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%' }}
        className="rounded-lg z-0"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {markers.map((marker, index) => (
          <Marker key={index} position={[marker.lat, marker.lng]}>
            <Popup>{marker.popup}</Popup>
          </Marker>
        ))}
        
        {circles.map((circle, index) => (
          <Circle 
            key={index}
            center={[circle.lat, circle.lng]}
            radius={circle.radius}
            fillColor="blue"
            fillOpacity={0.2}
            color="blue"
            weight={2}
          />
        ))}
      </MapContainer>
      
      {/* Stats and Message */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-lg p-3 shadow-lg z-10 max-w-xs">
        <div className="text-sm font-medium text-gray-800">
          📍 {markers.length} markers • ⭕ {circles.length} circles
        </div>
        {message && (
          <div className="text-xs text-gray-600 mt-1">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
