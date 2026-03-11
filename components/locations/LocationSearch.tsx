"use client";

import { useState } from "react";
import { searchLocations } from "@/services/geocoding";
import { Location } from "@/types/location";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Loader2, LocateFixed, AlertCircle } from "lucide-react";
import { useLocationsStore } from "@/hooks/use-locations";

export function LocationSearch() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Location[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [isLocating, setIsLocating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const addLocation = useLocationsStore((state) => state.addLocation);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsSearching(true);
        setError(null);
        try {
            const locations = await searchLocations(query);
            setResults(locations);
            if (locations.length === 0) {
                setError("No locations found. Try a different search term.");
            }
        } catch {
            setError("Search failed. Please try again.");
        } finally {
            setIsSearching(false);
        }
    };

    const handleUseCurrentLocation = () => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser.");
            return;
        }

        setIsLocating(true);
        setError(null);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const loc: Location = {
                    id: `${position.coords.latitude},${position.coords.longitude}`,
                    name: "Current Location",
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };
                addLocation(loc);
                setIsLocating(false);
            },
            (err) => {
                setIsLocating(false);
                if (err.code === err.PERMISSION_DENIED) {
                    setError("Location access denied. Please allow location access in your browser settings.");
                } else {
                    setError("Unable to determine your location. Please try searching instead.");
                }
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    const handleAdd = (loc: Location) => {
        addLocation(loc);
        setQuery("");
        setResults([]);
        setError(null);
    };

    return (
        <div className="w-full max-w-md relative">
            <form onSubmit={handleSearch} className="flex gap-2">
                <Input
                    placeholder="Search for a city or region..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="bg-slate-900/50"
                />
                <Button type="submit" disabled={isSearching} size="default">
                    {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                </Button>
                <Button
                    type="button"
                    variant="secondary"
                    size="default"
                    onClick={handleUseCurrentLocation}
                    disabled={isLocating}
                    title="Use current location"
                >
                    {isLocating ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}
                </Button>
            </form>

            {/* Error state */}
            {error && (
                <div className="mt-2 flex items-center gap-2 text-sm text-amber-400/80 bg-amber-500/10 border border-amber-500/20 rounded-md px-3 py-2">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {error}
                </div>
            )}

            {/* Results dropdown */}
            {results.length > 0 && (
                <div className="absolute top-full left-0 w-full mt-2 bg-slate-900 border border-slate-800 rounded-lg shadow-xl z-50 overflow-hidden">
                    {results.map((loc) => (
                        <div
                            key={loc.id}
                            className="flex items-center justify-between p-3 hover:bg-slate-800/80 border-b border-slate-800/50 last:border-0 transition-colors cursor-pointer"
                            onClick={() => handleAdd(loc)}
                        >
                            <div className="flex flex-col min-w-0">
                                <span className="font-medium text-sm text-foreground flex items-center gap-1.5 truncate">
                                    <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                                    {loc.name}
                                </span>
                                <span className="text-xs text-muted-foreground ml-5 truncate">
                                    {[loc.admin1, loc.country].filter(Boolean).join(', ')}
                                </span>
                            </div>
                            <Button size="sm" variant="secondary" className="shrink-0 ml-2" onClick={(e) => { e.stopPropagation(); handleAdd(loc); }}>
                                Save
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
