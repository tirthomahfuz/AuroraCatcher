import { AuroraForecastData, KpForecast } from '@/types/aurora';
import { MOCK_AURORA_DATA } from '@/lib/aurora-mocks';

const NOAA_API_URL = 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json';

export async function getAuroraForecast(): Promise<AuroraForecastData> {
    try {
        const response = await fetch(NOAA_API_URL, { next: { revalidate: 3600 } });

        if (!response.ok) {
            console.warn('NOAA API failed, falling back to mock data.', response.status);
            return MOCK_AURORA_DATA;
        }

        const data: string[][] = await response.json();

        // Check if the data is valid (starts with header row)
        if (!data || !Array.isArray(data) || data.length < 2 || data[0][0] !== 'time_tag') {
            console.warn('Invalid NOAA API data format, falling back to mock data.');
            return MOCK_AURORA_DATA;
        }

        // Skip the first row (headers: time_tag, kp, observed, noaa_scale)
        const rawForecasts = data.slice(1);

        const forecasts: KpForecast[] = rawForecasts.map(row => {
            // row format is typically ["2023-01-01 00:00:00", "2.33", "predicted", null]
            // time_tag is in UTC
            const [timeTag, kp, observed] = row;

            // Convert 'YYYY-MM-DD HH:mm:ss' to proper ISO string
            const isoTime = timeTag.replace(' ', 'T') + 'Z';

            return {
                timeTag: isoTime,
                kp: parseFloat(kp),
                observed: observed as 'observed' | 'estimated' | 'predicted'
            };
        }).filter(f => !isNaN(f.kp));

        if (forecasts.length === 0) {
            return MOCK_AURORA_DATA;
        }

        // Sort by chronological order
        forecasts.sort((a, b) => new Date(a.timeTag).getTime() - new Date(b.timeTag).getTime());

        // Find current conditions (we'll just use the first item that is in the future, or the last estimated one)
        const now = new Date().getTime();
        const currentForecast = forecasts.find(f => new Date(f.timeTag).getTime() > now) || forecasts[0];

        const currentKp = currentForecast?.kp || 0;
        const description = currentKp >= 5 ? 'Geomagnetic Storm Conditions' : 'Normal Conditions';

        return {
            current: {
                kp: currentKp,
                description
            },
            forecast: forecasts
        };
    } catch (error) {
        console.error('Error fetching aurora forecast:', error);
        return MOCK_AURORA_DATA;
    }
}
