import { getAuroraForecast } from "@/services/aurora";
import { getWeatherForecast } from "@/services/weather";
import { calculateViewingScore, findBestViewingWindow } from "@/lib/scoring";
import { ScoreCard } from "@/components/dashboard/ScoreCard";
import { CurrentConditionsCard } from "@/components/dashboard/CurrentConditionsCard";
import { BestWindowCard } from "@/components/dashboard/BestWindowCard";
import { TipsCard } from "@/components/dashboard/TipsCard";
import { RecommendationPanel } from "@/components/dashboard/RecommendationPanel";
import { ForecastChart } from "@/components/dashboard/ForecastChart";
import { MapPin, AlertTriangle } from "lucide-react";

// Default location: Tromsø, Norway
const DEFAULT_LAT = 69.6492;
const DEFAULT_LNG = 18.9553;
const DEFAULT_NAME = "Tromsø, Norway";

export default async function DashboardPage(props: { searchParams?: Promise<{ lat?: string; lng?: string; name?: string }> }) {
    const searchParams = await props.searchParams;

    const lat = searchParams?.lat ? parseFloat(searchParams.lat) : DEFAULT_LAT;
    const lng = searchParams?.lng ? parseFloat(searchParams.lng) : DEFAULT_LNG;
    const name = searchParams?.name || DEFAULT_NAME;

    // Parallel fetching
    const [auroraData, weatherData] = await Promise.all([
        getAuroraForecast(),
        getWeatherForecast(lat, lng),
    ]);

    const currentWeather = weatherData.current;

    const scoreData = calculateViewingScore(
        auroraData.current.kp,
        currentWeather.cloudCover,
        currentWeather.isDay,
    );

    const bestWindow = findBestViewingWindow(
        weatherData.hourly.time,
        weatherData.hourly.cloudCover,
    );

    const chartData = auroraData.forecast.map(f => ({
        time: f.timeTag,
        kp: f.kp,
    }));

    const usingMockData = auroraData.isMock || weatherData.isMock;

    return (
        <main className="container mx-auto px-4 md:px-8 py-8 md:py-12 flex-1">
            {/* Header */}
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Aurora Dashboard</h1>
                    <div className="flex items-center text-muted-foreground bg-slate-800/50 w-fit px-3 py-1.5 rounded-full border border-slate-700/50">
                        <MapPin className="h-4 w-4 mr-2 text-primary" />
                        <span className="font-medium text-sm">{name}</span>
                    </div>
                </div>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-border/50">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    {usingMockData ? 'Estimated Data' : 'Live Data'}
                </p>
            </div>

            {/* Mock data warning banner */}
            {usingMockData && (
                <div className="mb-6 flex items-center gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3">
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
                    <p className="text-sm text-amber-200/80">
                        Aurora forecast temporarily unavailable. Showing estimated conditions.
                    </p>
                </div>
            )}

            {/* Top Row Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <ScoreCard scoreData={scoreData} />
                <CurrentConditionsCard aurora={auroraData.current} weather={currentWeather} />
                {bestWindow && (
                    <BestWindowCard
                        startTime={bestWindow.startTime}
                        endTime={bestWindow.endTime}
                        avgCloud={bestWindow.avgCloud}
                    />
                )}
                <TipsCard />
            </div>

            {/* Main Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <ForecastChart data={chartData} />
                </div>
                <div className="lg:col-span-1">
                    <RecommendationPanel scoreData={scoreData} aurora={auroraData.current} weather={currentWeather} />
                </div>
            </div>
        </main>
    );
}
