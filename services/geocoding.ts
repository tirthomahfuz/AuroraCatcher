import { Location } from '@/types/location';

export async function searchLocations(query: string): Promise<Location[]> {
    if (!query || query.trim().length < 2) return [];

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            console.warn('Geocoding API failed', response.status);
            return [];
        }
        const data = await response.json();

        if (!data.results) return [];

        return data.results.map((item: { name: string; admin1?: string; country?: string; latitude: number; longitude: number; timezone?: string }) => ({
            id: `${item.latitude},${item.longitude}`,
            name: item.name,
            admin1: item.admin1,
            country: item.country,
            latitude: item.latitude,
            longitude: item.longitude,
            timezone: item.timezone,
        }));
    } catch (error) {
        console.error('Error fetching geocoding data:', error);
        return [];
    }
}
