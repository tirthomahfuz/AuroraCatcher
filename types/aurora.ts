export interface KpForecast {
  timeTag: string;
  kp: number;
  observed: 'observed' | 'estimated' | 'predicted';
}

export interface AuroraCurrentConditions {
  kp: number;
  description: string;
}

export interface AuroraForecastData {
  current: AuroraCurrentConditions;
  forecast: KpForecast[];
  isMock?: boolean; // true when using fallback data
}
