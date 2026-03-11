"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useLocationsStore } from "@/hooks/use-locations";
import { LocationSearch } from "@/components/locations/LocationSearch";
import { Navigation } from "lucide-react";
import Link from "next/link";

// Fix for default markers in react-leaflet
const createCustomIcon = (color: string) => {
    return L.divIcon({
        className: "custom-leaflet-marker",
        html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.5);"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
    });
};

export default function AuroraMap() {
    const { savedLocations } = useLocationsStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    if (!mounted) return <div className="w-full h-[600px] flex items-center justify-center bg-slate-900/50 rounded-xl border border-slate-800 animate-pulse">Loading map...</div>;

    // Approximate Aurora oval for visualization (just a set of circles around the magnetic pole)
    // Real apps would fetch the GeoJSON from NOAA JSON feed. We use a visual proxy for the demo.
    // The geomagnetic north pole is roughly 80.65 N, -72.68 W.
    const geoMagneticPole: [number, number] = [80.65, -72.68];

    return (
        <div className="relative w-full h-[600px] rounded-xl overflow-hidden border border-border/50 shadow-lg">
            <div className="absolute top-4 left-4 z-[1000] w-full max-w-sm">
                <LocationSearch />
            </div>

            <MapContainer
                center={[65, -15]}
                zoom={3}
                style={{ height: "100%", width: "100%", background: "#0f172a" }}
                className="z-0"
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {/* Visual Aurora Oval Approximation */}
                <Circle
                    center={geoMagneticPole}
                    pathOptions={{ fillColor: 'var(--color-primary)', fillOpacity: 0.1, color: 'transparent' }}
                    radius={3000000} // 3000km
                />
                <Circle
                    center={geoMagneticPole}
                    pathOptions={{ fillColor: 'var(--color-secondary)', fillOpacity: 0.15, color: 'transparent' }}
                    radius={2000000} // 2000km
                />

                {savedLocations.map(loc => (
                    <Marker
                        key={loc.id}
                        position={[loc.latitude, loc.longitude]}
                        icon={createCustomIcon('#10b981')}
                    >
                        <Popup className="dark-popup">
                            <div className="text-zinc-900 font-sans">
                                <h3 className="font-bold mb-1">{loc.name}</h3>
                                <p className="text-xs mb-3 truncate max-w-[150px]">{loc.note || 'No notes'}</p>
                                <Link href={`/dashboard?lat=${loc.latitude}&lng=${loc.longitude}&name=${encodeURIComponent(loc.name)}`} className="text-sm text-primary hover:underline flex items-center gap-1 font-medium">
                                    View Forecast <Navigation className="w-3 h-3" />
                                </Link>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
