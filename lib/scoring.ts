export interface ViewingScore {
    score: number; // 0-100
    label: 'Poor' | 'Fair' | 'Good' | 'Excellent';
    explanation: string;
}

export function calculateViewingScore(kp: number, cloudCover: number, isDay: boolean): ViewingScore {
    if (isDay) {
        return {
            score: 0,
            label: 'Poor',
            explanation: 'It is daytime. The aurora is not visible while the sun is up.'
        };
    }

    // Base score from KP, cap it at 100 based on KP=6 being almost maxed
    // Kp 0 -> 10, Kp 3 -> 60, Kp 5 -> 90, Kp 7 -> 100
    const baseScore = Math.min(100, Math.max(10, kp * 18));

    // Cloud cover deduction: 100% cloud cover means 0 visibility
    // If clouds are 50%, we lose 50% of the score.
    const cloudFactor = Math.max(0, (100 - cloudCover) / 100);

    const score = Math.round(baseScore * cloudFactor);

    let label: ViewingScore['label'] = 'Poor';
    if (score >= 76) label = 'Excellent';
    else if (score >= 51) label = 'Good';
    else if (score >= 31) label = 'Fair';

    let explanation = '';
    if (isDay) {
        explanation = 'Too bright outside.';
    } else if (cloudCover > 80) {
        explanation = `Extremely cloudy (${Math.round(cloudCover)}%), obscuring any auroral activity.`;
    } else if (kp < 2) {
        explanation = `Low geomagnetic activity (KP ${kp}). Unlikely to see much even with clear skies.`;
    } else if (score >= 76) {
        explanation = `Ideal conditions! High activity (KP ${kp}) and clear skies (${Math.round(cloudCover)}% clouds).`;
    } else if (score >= 51) {
        explanation = `Good conditions. Moderate activity (KP ${kp}) with decent visibility.`;
    } else if (cloudCover > 50) {
        explanation = `Significant cloud cover (${Math.round(cloudCover)}%) is lowering your chances despite a KP of ${kp}.`;
    } else {
        explanation = `Fair conditions, but keep expectations measured.`;
    }

    return { score, label, explanation };
}
