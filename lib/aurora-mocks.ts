import { KpForecast, AuroraForecastData } from '@/types/aurora';

export const MOCK_FORECAST: KpForecast[] = Array.from({ length: 24 }).map((_, i) => {
    const d = new Date();
    d.setHours(d.getHours() + (i * 3));

    // Create a realistic-looking sine wave pattern for the mock KP index
    const baseKp = 2 + Math.sin(i * 0.5) * 2 + Math.random();
    // Occasional chance of a geomagnetic storm
    const isStorm = Math.random() > 0.85;
    const kp = isStorm ? Math.min(9, baseKp + 4 + Math.random() * 2) : Math.max(0, Math.min(9, baseKp));

    return {
        timeTag: d.toISOString(),
        kp: Number(kp.toFixed(2)),
        observed: i < 2 ? 'estimated' : 'predicted'
    };
});

export const MOCK_AURORA_DATA: AuroraForecastData = {
    current: {
        kp: MOCK_FORECAST[0].kp,
        description: MOCK_FORECAST[0].kp >= 5 ? 'G1 (Minor) or greater Geomagnetic Storm' : 'Normal Conditions',
    },
    forecast: MOCK_FORECAST
};
