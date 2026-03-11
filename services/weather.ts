import { WeatherData } from '@/types/weather';

export async function getWeatherForecast(lat: number, lng: number, timezone = 'auto'): Promise<WeatherData | null> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=cloud_cover,is_day&hourly=cloud_cover&timezone=${timezone}`;

    try {
        const response = await fetch(url, { next: { revalidate: 3600 } });
        if (!response.ok) {
            console.warn('Weather API failed', response.status);
            return null;
        }
        const data = await response.json();
        return {
            current: {
                time: data.current.time,
                cloudCover: data.current.cloud_cover,
                isDay: data.current.is_day === 1,
            },
            hourly: {
                time: data.hourly.time,
                cloudCover: data.hourly.cloud_cover,
            }
        };
    } catch (error) {
        console.error('Error fetching weather data:', error);
        return null;
    }
}
