export interface ViewingScore {
    score: number; // 0-100
    label: 'Poor' | 'Fair' | 'Good' | 'Excellent';
    explanation: string;
}

/**
 * Calculates an aurora viewing score combining KP index, cloud cover, and darkness.
 * Returns a score 0–100, a label, and a human-readable explanation.
 */
export function calculateViewingScore(kp: number, cloudCover: number, isDay: boolean): ViewingScore {
    // Daytime: no chance of viewing
    if (isDay) {
        return {
            score: 0,
            label: 'Poor',
            explanation: 'It is currently daytime. The aurora is not visible while the sun is up.',
        };
    }

    // KP contribution (weight: 60% of score)
    // KP 0 → 5, KP 2 → 25, KP 3 → 40, KP 5 → 55, KP 7 → 60, KP 9 → 60
    const kpScore = Math.min(60, kp * (60 / 9) + (kp > 0 ? 5 : 0));

    // Cloud cover contribution (weight: up to 40 points)
    // 0% cloud → +40, 100% cloud → +0
    const cloudScore = ((100 - cloudCover) / 100) * 40;

    const rawScore = Math.round(kpScore + cloudScore);
    const score = Math.max(0, Math.min(100, rawScore));

    let label: ViewingScore['label'] = 'Poor';
    if (score >= 75) label = 'Excellent';
    else if (score >= 50) label = 'Good';
    else if (score >= 30) label = 'Fair';

    // Build a contextual explanation
    const explanation = buildExplanation(kp, cloudCover, score, label);

    return { score, label, explanation };
}

function buildExplanation(kp: number, cloudCover: number, score: number, label: ViewingScore['label']): string {
    if (score >= 75 && cloudCover <= 20) {
        return `Excellent conditions! Strong geomagnetic activity (KP ${kp.toFixed(1)}) with clear skies.`;
    }
    if (score >= 75) {
        return `High geomagnetic activity (KP ${kp.toFixed(1)}) creates great aurora potential despite some clouds.`;
    }
    if (kp >= 5 && cloudCover > 60) {
        return `Strong geomagnetic activity (KP ${kp.toFixed(1)}) but heavy cloud cover (${Math.round(cloudCover)}%) is blocking the view.`;
    }
    if (kp >= 3 && cloudCover > 50) {
        return `Moderate geomagnetic activity but significant cloud cover (${Math.round(cloudCover)}%) lowers visibility.`;
    }
    if (kp < 2 && cloudCover < 30) {
        return `Clear skies, but low geomagnetic activity (KP ${kp.toFixed(1)}) means aurora is unlikely at most latitudes.`;
    }
    if (kp < 2) {
        return `Low geomagnetic activity (KP ${kp.toFixed(1)}). Aurora unlikely even in ideal conditions.`;
    }
    if (cloudCover > 80) {
        return `Very heavy cloud cover (${Math.round(cloudCover)}%) is obscuring the sky, regardless of activity levels.`;
    }
    if (label === 'Good') {
        return `Decent conditions. Moderate activity (KP ${kp.toFixed(1)}) with manageable cloud cover (${Math.round(cloudCover)}%).`;
    }
    return `Fair conditions. Keep expectations measured with KP ${kp.toFixed(1)} and ${Math.round(cloudCover)}% cloud cover.`;
}

/**
 * Finds the best viewing window from hourly weather data.
 * Returns the hour range with the lowest cloud cover during nighttime.
 */
export function findBestViewingWindow(
    hourlyTime: string[],
    hourlyCloudCover: number[],
): { startTime: string; endTime: string; avgCloud: number } | null {
    if (hourlyTime.length === 0) return null;

    // Find the 3-hour window with the lowest average cloud cover at night (after 18:00 or before 06:00)
    let bestStart = 0;
    let bestAvg = 100;

    for (let i = 0; i < hourlyTime.length - 2; i++) {
        const hour = new Date(hourlyTime[i]).getHours();
        const isNight = hour >= 20 || hour <= 5;
        if (!isNight) continue;

        const avg = (hourlyCloudCover[i] + hourlyCloudCover[i + 1] + (hourlyCloudCover[i + 2] ?? hourlyCloudCover[i + 1])) / 3;
        if (avg < bestAvg) {
            bestAvg = avg;
            bestStart = i;
        }
    }

    // If no nighttime window found, just pick the darkest window overall
    if (bestAvg === 100) {
        for (let i = 0; i < hourlyTime.length - 2; i++) {
            const avg = (hourlyCloudCover[i] + hourlyCloudCover[i + 1] + (hourlyCloudCover[i + 2] ?? hourlyCloudCover[i + 1])) / 3;
            if (avg < bestAvg) {
                bestAvg = avg;
                bestStart = i;
            }
        }
    }

    return {
        startTime: hourlyTime[bestStart],
        endTime: hourlyTime[Math.min(bestStart + 2, hourlyTime.length - 1)],
        avgCloud: Math.round(bestAvg),
    };
}
