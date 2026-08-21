"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Circle, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix icon issue di Leaflet dengan Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

interface GeofenceMapProps {
  center: [number, number];
  radius: number;
  onLocationChange: (lat: number, lng: number) => void;
}

// Komponen helper untuk menggeser map (re-center)
function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
}

export default function GeofenceMap({ center, radius, onLocationChange }: GeofenceMapProps) {
  const markerRef = useRef<any>(null);

  const eventHandlers = useMemo(
    () => ({
      dragend() {
        const marker = markerRef.current;
        if (marker != null) {
          const position = marker.getLatLng();
          onLocationChange(position.lat, position.lng);
        }
      },
    }),
    [onLocationChange]
  );

  return (
    <MapContainer center={center} zoom={16} style={{ height: "400px", width: "100%", borderRadius: "8px" }}>
      <ChangeView center={center} />
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
      />
      <Circle center={center} radius={radius} pathOptions={{ color: "blue", fillColor: "blue", fillOpacity: 0.2 }} />
      <Marker
        draggable={true}
        eventHandlers={eventHandlers}
        position={center}
        ref={markerRef}
      />
    </MapContainer>
  );
}
