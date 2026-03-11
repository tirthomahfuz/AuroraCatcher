export interface Location {
    id: string; // Typically a composite of lat,lng or the geocoding ID
    name: string;
    admin1?: string; // State / Region
    country?: string;
    latitude: number;
    longitude: number;
    timezone?: string;
}

export interface GeocodingResult {
    results: Location[];
}
