import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Location } from '@/types/location';

export interface SavedLocation extends Location {
    note?: string;
    savedAt: string;
}

interface LocationsState {
    savedLocations: SavedLocation[];
    addLocation: (location: Location, note?: string) => void;
    removeLocation: (id: string) => void;
    updateNote: (id: string, note: string) => void;
}

export const useLocationsStore = create<LocationsState>()(
    persist(
        (set) => ({
            savedLocations: [],
            addLocation: (location, note = '') => set((state) => {
                // Prevent duplicates
                if (state.savedLocations.some(l => l.id === location.id)) {
                    return state;
                }
                return {
                    savedLocations: [
                        ...state.savedLocations,
                        { ...location, note, savedAt: new Date().toISOString() }
                    ],
                };
            }),
            removeLocation: (id) => set((state) => ({
                savedLocations: state.savedLocations.filter((l) => l.id !== id),
            })),
            updateNote: (id, note) => set((state) => ({
                savedLocations: state.savedLocations.map((l) =>
                    l.id === id ? { ...l, note } : l
                ),
            })),
        }),
        {
            name: 'aurora-catcher-locations',
            // skip hydration error by waiting till component mounts if needed
        }
    )
);
