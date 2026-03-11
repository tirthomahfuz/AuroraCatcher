"use client";

import { useState } from "react";
import { searchLocations, } from "@/services/geocoding";
import { Location } from "@/types/location";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Loader2 } from "lucide-react";
import { useLocationsStore } from "@/hooks/use-locations";

export function LocationSearch() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Location[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const addLocation = useLocationsStore((state) => state.addLocation);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsSearching(true);
        const locations = await searchLocations(query);
        setResults(locations);
        setIsSearching(false);
    };

    const handleAdd = (loc: Location) => {
        addLocation(loc);
        setQuery("");
        setResults([]);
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
                <Button type="submit" disabled={isSearching}>
                    {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                </Button>
            </form>

            {results.length > 0 && (
                <div className="absolute top-full left-0 w-full mt-2 bg-slate-900 border border-slate-800 rounded-md shadow-lg z-50 overflow-hidden">
                    {results.map((loc) => (
                        <div
                            key={loc.id}
                            className="flex items-center justify-between p-3 hover:bg-slate-800 border-b border-slate-800/50 last:border-0 transition-colors"
                        >
                            <div className="flex flex-col">
                                <span className="font-medium text-sm text-foreground flex items-center gap-1.5">
                                    <MapPin className="h-3.5 w-3.5 text-primary" />
                                    {loc.name}
                                </span>
                                <span className="text-xs text-muted-foreground ml-5">
                                    {[loc.admin1, loc.country].filter(Boolean).join(', ')}
                                </span>
                            </div>
                            <Button size="sm" variant="secondary" onClick={() => handleAdd(loc)}>
                                Save
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
