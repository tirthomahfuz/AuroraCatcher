import { AuroraForecastData, KpForecast } from '@/types/aurora';
import { MOCK_AURORA_DATA } from '@/lib/aurora-mocks';

const NOAA_API_URL = 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json';

/**
 * Fetches the aurora (KP index) forecast from NOAA SWPC.
 * Falls back to mock data on any error so the app never breaks.
 */
export async function getAuroraForecast(): Promise<AuroraForecastData> {
    try {
        const response = await fetch(NOAA_API_URL, {
            next: { revalidate: 1800 }, // revalidate every 30 minutes
        });

        if (!response.ok) {
            console.warn(`NOAA API returned ${response.status}, using mock data.`);
            return MOCK_AURORA_DATA;
        }

        const data: unknown = await response.json();

        // Validate structure: must be an array of arrays starting with a header row
        if (!Array.isArray(data) || data.length < 2) {
            console.warn('Invalid NOAA API data structure, using mock data.');
            return MOCK_AURORA_DATA;
        }

        const header = data[0];
        if (!Array.isArray(header) || header[0] !== 'time_tag') {
            console.warn('NOAA API response missing expected headers, using mock data.');
            return MOCK_AURORA_DATA;
        }

        // Parse forecast rows (skip header)
        const rawForecasts = data.slice(1) as string[][];

        const forecasts: KpForecast[] = rawForecasts
            .map((row): KpForecast | null => {
                if (!Array.isArray(row) || row.length < 3) return null;

                const [timeTag, kpStr, observed] = row;
                const kp = parseFloat(kpStr);

                // Validate KP is a number between 0 and 9
                if (isNaN(kp) || kp < 0 || kp > 9) return null;

                // Validate timeTag is a parseable date
                const isoTime = timeTag.replace(' ', 'T') + 'Z';
                if (isNaN(new Date(isoTime).getTime())) return null;

                const validObserved = ['observed', 'estimated', 'predicted'] as const;
                const obs = validObserved.includes(observed as typeof validObserved[number])
                    ? (observed as KpForecast['observed'])
                    : 'predicted';

                return {
                    timeTag: isoTime,
                    kp: Number(kp.toFixed(2)),
                    observed: obs,
                };
            })
            .filter((f): f is KpForecast => f !== null);

        if (forecasts.length === 0) {
            console.warn('No valid forecasts parsed from NOAA, using mock data.');
            return MOCK_AURORA_DATA;
        }

        // Sort chronologically
        forecasts.sort((a, b) => new Date(a.timeTag).getTime() - new Date(b.timeTag).getTime());

        // Find the current/next forecast entry
        const now = Date.now();
        const currentForecast = forecasts.find(f => new Date(f.timeTag).getTime() > now) || forecasts[0];
        const currentKp = currentForecast.kp;

        let description = 'Quiet Conditions';
        if (currentKp >= 7) description = 'Severe Geomagnetic Storm';
        else if (currentKp >= 5) description = 'Geomagnetic Storm Conditions';
        else if (currentKp >= 4) description = 'Active Geomagnetic Conditions';
        else if (currentKp >= 3) description = 'Unsettled Conditions';
        else if (currentKp >= 2) description = 'Normal Conditions';

        return {
            current: { kp: currentKp, description },
            forecast: forecasts,
            isMock: false,
        };
    } catch (error) {
        console.error('Error fetching aurora forecast:', error);
        return MOCK_AURORA_DATA;
    }
}
