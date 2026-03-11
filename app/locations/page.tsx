"use client";

import { useEffect, useState } from "react";
import { useLocationsStore, SavedLocation } from "@/hooks/use-locations";
import { LocationSearch } from "@/components/locations/LocationSearch";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Trash2, ExternalLink, Calendar } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";

export default function LocationsPage() {
    const { savedLocations, removeLocation, updateNote } = useLocationsStore();
    const [mounted, setMounted] = useState(false);

    // Avoid hydration mismatch for persisted Zustand store
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <main className="container mx-auto px-4 md:px-8 py-8 md:py-12 flex-1">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Saved Locations</h1>
                <p className="text-muted-foreground mb-6">Manage your favorite viewing spots and write private notes.</p>
                <LocationSearch />
            </div>

            {savedLocations.length === 0 ? (
                <Card className="bg-slate-900/40 border-dashed border-slate-700">
                    <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                        <MapPin className="h-12 w-12 text-slate-600 mb-4" />
                        <h3 className="text-xl font-medium mb-2">No saved locations yet</h3>
                        <p className="text-muted-foreground">Search and save locations to build your viewing itinerary.</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedLocations.map((loc) => (
                        <LocationCard
                            key={loc.id}
                            location={loc}
                            onRemove={() => removeLocation(loc.id)}
                            onUpdateNote={(note) => updateNote(loc.id, note)}
                        />
                    ))}
                </div>
            )}
        </main>
    );
}

function LocationCard({ location, onRemove, onUpdateNote }: { location: SavedLocation, onRemove: () => void, onUpdateNote: (note: string) => void }) {
    const [isEditing, setIsEditing] = useState(false);
    const [noteVal, setNoteVal] = useState(location.note || "");

    const handleSaveNote = () => {
        onUpdateNote(noteVal);
        setIsEditing(false);
    };

    return (
        <Card className="flex flex-col hover:border-slate-600 transition-colors">
            <CardHeader className="pb-3 flex-1">
                <div className="flex justify-between items-start mb-1">
                    <CardTitle className="text-xl flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        {location.name}
                    </CardTitle>
                    <Button variant="ghost" size="icon" onClick={onRemove} className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
                <CardDescription>
                    {[location.admin1, location.country].filter(Boolean).join(', ')}
                </CardDescription>
                <div className="flex items-center gap-1.5 text-xs text-foreground/40 mt-2">
                    <Calendar className="h-3 w-3" />
                    Saved on {format(new Date(location.savedAt), "MMM d, yyyy")}
                </div>
            </CardHeader>

            <CardContent className="pb-4">
                {isEditing ? (
                    <div className="flex gap-2">
                        <Input
                            value={noteVal}
                            onChange={(e) => setNoteVal(e.target.value)}
                            placeholder="Add a viewing note..."
                            autoFocus
                            className="h-8 text-xs"
                            onKeyDown={(e) => e.key === 'Enter' && handleSaveNote()}
                        />
                        <Button size="sm" className="h-8 text-xs px-2" onClick={handleSaveNote}>Save</Button>
                    </div>
                ) : (
                    <div
                        onClick={() => setIsEditing(true)}
                        className={`text-sm p-3 rounded-md border cursor-pointer hover:bg-slate-800 transition-colors ${location.note ? 'border-slate-800 bg-slate-900/50 text-foreground/80' : 'border-dashed border-slate-700 bg-transparent text-muted-foreground'}`}
                    >
                        {location.note || "Add a viewing note (e.g., 'Dark sky park 15 miles north of town'). Click to edit."}
                    </div>
                )}
            </CardContent>

            <CardFooter className="pt-0 border-t border-slate-800/50 mt-auto pt-4 flex gap-3">
                <Link
                    href={`/dashboard?lat=${location.latitude}&lng=${location.longitude}&name=${encodeURIComponent(location.name)}`}
                    className="w-full h-9 text-xs inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-colors bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    View Forecast <ExternalLink className="h-3 w-3 ml-1.5" />
                </Link>
            </CardFooter>
        </Card>
    );
}
