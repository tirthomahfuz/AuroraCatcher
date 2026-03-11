export interface CurrentWeather {
    time: string;
    cloudCover: number; // 0-100%
    isDay: boolean; // boolean
}

export interface WeatherData {
    current: CurrentWeather;
    hourly: {
        time: string[];
        cloudCover: number[];
    };
}
