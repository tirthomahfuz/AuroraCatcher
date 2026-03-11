"use client";

import { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useLocationsStore } from "@/hooks/use-locations";
import { LocationSearch } from "@/components/locations/LocationSearch";
import { Navigation } from "lucide-react";
import Link from "next/link";

// Custom marker icon factory
const createCustomIcon = (color: string) => {
    return L.divIcon({
        className: "custom-leaflet-marker",
        html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2.5px solid white; box-shadow: 0 0 8px rgba(0,0,0,0.4), 0 0 20px ${color}40;"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
    });
};

// Component to recenter map when a new location is added
function MapRecenter({ lat, lng }: { lat: number; lng: number }) {
    const map = useMap();
    useEffect(() => {
        map.flyTo([lat, lng], 6, { duration: 1.5 });
    }, [lat, lng, map]);
    return null;
}

export default function AuroraMap() {
    const { savedLocations } = useLocationsStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Center on the most recently saved location, or default
    const center = useMemo<[number, number]>(() => {
        if (savedLocations.length > 0) {
            const latest = savedLocations[savedLocations.length - 1];
            return [latest.latitude, latest.longitude];
        }
        return [65, -15]; // Default: northern Europe
    }, [savedLocations]);

    if (!mounted) {
        return (
            <div className="w-full h-[600px] flex items-center justify-center bg-slate-900/50 rounded-xl border border-slate-800">
                <div className="text-muted-foreground flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
                    </span>
                    Loading map...
                </div>
            </div>
        );
    }

    // Approximate aurora oval visualization
    const geoMagneticPole: [number, number] = [80.65, -72.68];

    return (
        <div className="relative w-full h-[600px] rounded-xl overflow-hidden border border-border/50 shadow-lg">
            <div className="absolute top-4 left-4 z-[1000] w-full max-w-sm">
                <LocationSearch />
            </div>

            <MapContainer
                center={center}
                zoom={savedLocations.length > 0 ? 6 : 3}
                style={{ height: "100%", width: "100%", background: "#0f172a" }}
                className="z-0"
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {/* Map recentering on latest saved location */}
                {savedLocations.length > 0 && (
                    <MapRecenter
                        lat={savedLocations[savedLocations.length - 1].latitude}
                        lng={savedLocations[savedLocations.length - 1].longitude}
                    />
                )}

                {/* Aurora Oval Approximation */}
                <Circle
                    center={geoMagneticPole}
                    pathOptions={{ fillColor: '#10b981', fillOpacity: 0.08, color: '#10b981', opacity: 0.15, weight: 1 }}
                    radius={3000000}
                />
                <Circle
                    center={geoMagneticPole}
                    pathOptions={{ fillColor: '#0ea5e9', fillOpacity: 0.12, color: '#0ea5e9', opacity: 0.2, weight: 1 }}
                    radius={2000000}
                />

                {/* Saved location markers */}
                {savedLocations.map(loc => (
                    <Marker
                        key={loc.id}
                        position={[loc.latitude, loc.longitude]}
                        icon={createCustomIcon('#10b981')}
                    >
                        <Popup className="dark-popup">
                            <div className="text-zinc-900 font-sans min-w-[160px]">
                                <h3 className="font-bold text-sm mb-0.5">{loc.name}</h3>
                                <p className="text-xs text-zinc-600 mb-2">
                                    {[loc.admin1, loc.country].filter(Boolean).join(', ') || `${loc.latitude.toFixed(2)}°N, ${loc.longitude.toFixed(2)}°E`}
                                </p>
                                {loc.note && (
                                    <p className="text-xs text-zinc-500 italic mb-2">{loc.note}</p>
                                )}
                                <Link
                                    href={`/dashboard?lat=${loc.latitude}&lng=${loc.longitude}&name=${encodeURIComponent(loc.name)}`}
                                    className="text-xs text-emerald-600 hover:text-emerald-700 hover:underline flex items-center gap-1 font-semibold"
                                >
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
