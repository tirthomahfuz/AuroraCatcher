import { WeatherData } from '@/types/weather';
import { getMockWeatherData } from '@/lib/aurora-mocks';

/**
 * Fetches weather forecast (cloud cover, day/night) from Open-Meteo.
 * Falls back to mock data on any error so the dashboard never breaks.
 */
export async function getWeatherForecast(lat: number, lng: number, timezone = 'auto'): Promise<WeatherData> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=cloud_cover,is_day&hourly=cloud_cover&timezone=${timezone}`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 1800 }, // 30 min cache
        });

        if (!response.ok) {
            console.warn(`Weather API returned ${response.status}, using mock data.`);
            return getMockWeatherData();
        }

        const data = await response.json();

        // Validate expected fields exist
        if (!data?.current || !data?.hourly) {
            console.warn('Weather API returned unexpected format, using mock data.');
            return getMockWeatherData();
        }

        const cloudCover = typeof data.current.cloud_cover === 'number'
            ? Math.max(0, Math.min(100, data.current.cloud_cover))
            : 50;

        return {
            current: {
                time: data.current.time ?? new Date().toISOString(),
                cloudCover,
                isDay: data.current.is_day === 1,
            },
            hourly: {
                time: Array.isArray(data.hourly.time) ? data.hourly.time : [],
                cloudCover: Array.isArray(data.hourly.cloud_cover) ? data.hourly.cloud_cover : [],
            },
            isMock: false,
        };
    } catch (error) {
        console.error('Error fetching weather data:', error);
        return getMockWeatherData();
    }
}
