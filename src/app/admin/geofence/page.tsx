"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

// Map harus di-load secara dinamis untuk menghindari error 'window is not defined' pada SSR
const GeofenceMap = dynamic(() => import("@/components/GeofenceMap"), { ssr: false });

export default function GeofenceAdminPage() {
  const [lat, setLat] = useState(-6.200000);
  const [lng, setLng] = useState(106.816666);
  const [radius, setRadius] = useState(50);
  const [loading, setLoading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/kantor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kantor_latitude: lat,
          kantor_longitude: lng,
          radius_meter: radius
        })
      });
      if (res.ok) alert("Data Geofencing berhasil disimpan!");
      else alert("Gagal menyimpan data");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Pengaturan Geofencing Kantor</h1>
      
      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Radius (Meter)</label>
            <input type="number" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="mt-1 w-full border p-2 rounded" />
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium">Latitude</label>
              <input type="number" step="any" value={lat} readOnly className="mt-1 w-full border p-2 rounded bg-gray-100 text-black" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium">Longitude</label>
              <input type="number" step="any" value={lng} readOnly className="mt-1 w-full border p-2 rounded bg-gray-100 text-black" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            {loading ? "Menyimpan..." : "Simpan Geofence"}
          </button>
        </div>

        {/* Peta Interaktif */}
        <div className="border rounded-lg overflow-hidden">
          <p className="text-sm p-2 bg-gray-50 text-gray-600">Geser pin (marker) untuk menentukan lokasi</p>
          <GeofenceMap 
            center={[lat, lng]} 
            radius={radius} 
            onLocationChange={(newLat, newLng) => {
              setLat(newLat);
              setLng(newLng);
            }} 
          />
        </div>
      </form>
    </div>
  );
}
