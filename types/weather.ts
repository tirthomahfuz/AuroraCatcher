export interface CurrentWeather {
    time: string;
    cloudCover: number; // 0-100%
    isDay: boolean;
}

export interface HourlyWeather {
    time: string[];
    cloudCover: number[];
}

export interface WeatherData {
    current: CurrentWeather;
    hourly: HourlyWeather;
    isMock?: boolean; // true when using fallback data
}
