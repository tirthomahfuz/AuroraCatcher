import { KpForecast, AuroraForecastData } from '@/types/aurora';
import { WeatherData } from '@/types/weather';

// --- Aurora Mock Data ---

export const MOCK_FORECAST: KpForecast[] = Array.from({ length: 24 }).map((_, i) => {
    const d = new Date();
    d.setHours(d.getHours() + (i * 3));

    // Create a realistic-looking sine wave pattern for the mock KP index
    const baseKp = 2 + Math.sin(i * 0.5) * 2 + Math.random() * 0.5;
    // Occasional chance of a geomagnetic storm
    const isStorm = Math.random() > 0.85;
    const kp = isStorm ? Math.min(9, baseKp + 4 + Math.random() * 2) : Math.max(0, Math.min(9, baseKp));

    return {
        timeTag: d.toISOString(),
        kp: Number(kp.toFixed(2)),
        observed: (i < 2 ? 'estimated' : 'predicted') as 'estimated' | 'predicted',
    };
});

export const MOCK_AURORA_DATA: AuroraForecastData = {
    current: {
        kp: MOCK_FORECAST[0].kp,
        description: MOCK_FORECAST[0].kp >= 5 ? 'G1 (Minor) or greater Geomagnetic Storm' : 'Normal Conditions',
    },
    forecast: MOCK_FORECAST,
    isMock: true,
};

// --- Weather Mock Data ---

export function getMockWeatherData(): WeatherData {
    const now = new Date();
    const hourlyTimes: string[] = [];
    const hourlyCloudCover: number[] = [];

    for (let i = 0; i < 24; i++) {
        const d = new Date(now);
        d.setHours(d.getHours() + i);
        hourlyTimes.push(d.toISOString().slice(0, 16));
        // Simulate varying cloud cover
        const base = 30 + Math.sin(i * 0.4) * 25 + Math.random() * 10;
        hourlyCloudCover.push(Math.round(Math.max(0, Math.min(100, base))));
    }

    return {
        current: {
            time: now.toISOString(),
            cloudCover: hourlyCloudCover[0],
            isDay: now.getHours() >= 6 && now.getHours() < 20,
        },
        hourly: {
            time: hourlyTimes,
            cloudCover: hourlyCloudCover,
        },
        isMock: true,
    };
}
