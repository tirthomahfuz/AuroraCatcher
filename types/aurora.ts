export interface KpForecast {
  timeTag: string;
  kp: number;
  observed: string; // 'observed' | 'estimated' | 'predicted'
}

export interface AuroraCurrentConditions {
  kp: number;
  description: string;
}

export interface AuroraForecastData {
  current: AuroraCurrentConditions;
  forecast: KpForecast[];
}
