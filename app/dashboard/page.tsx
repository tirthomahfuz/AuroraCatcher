import { getAuroraForecast } from "@/services/aurora";
import { getWeatherForecast } from "@/services/weather";
import { calculateViewingScore } from "@/lib/scoring";
import { ScoreCard } from "@/components/dashboard/ScoreCard";
import { CurrentConditionsCard } from "@/components/dashboard/CurrentConditionsCard";
import { ForecastChart } from "@/components/dashboard/ForecastChart";
import { MapPin } from "lucide-react";

// Default location: Tromso, Norway
const DEFAULT_LAT = 69.6492;
const DEFAULT_LNG = 18.9553;
const DEFAULT_NAME = "Tromsø, Norway";

export default async function DashboardPage(props: { searchParams?: { lat?: string; lng?: string; name?: string; } }) {
    const searchParams = await props.searchParams;

    const lat = searchParams?.lat ? parseFloat(searchParams.lat) : DEFAULT_LAT;
    const lng = searchParams?.lng ? parseFloat(searchParams.lng) : DEFAULT_LNG;
    const name = searchParams?.name || DEFAULT_NAME;

    // Parallel fetching
    const [auroraData, weatherData] = await Promise.all([
        getAuroraForecast(),
        getWeatherForecast(lat, lng)
    ]);

    const currentWeater = weatherData?.current || {
        time: new Date().toISOString(),
        cloudCover: 50,
        isDay: false
    };

    const scoreData = calculateViewingScore(
        auroraData.current.kp,
        currentWeater.cloudCover,
        currentWeater.isDay
    );

    const chartData = auroraData.forecast.map(f => ({
        time: f.timeTag,
        kp: f.kp
    }));

    return (
        <main className="container mx-auto px-4 md:px-8 py-8 md:py-12 flex-1">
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
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    Live Data
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <ScoreCard scoreData={scoreData} />
                <CurrentConditionsCard aurora={auroraData.current} weather={currentWeater} />

                {/* Placeholder for Tips Card to fill the grid nicely */}
                <div className="hidden lg:block">
                    <div className="h-full w-full rounded-xl border border-border/40 bg-gradient-to-br from-slate-900 to-slate-800 p-6 shadow-sm flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/10 blur-3xl rounded-full pointer-events-none -mt-20 -mr-20" />
                        <h3 className="font-semibold text-lg mb-2 text-white">Pro Tip 📸</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            To capture the aurora on your camera, use a tripod, open your aperture as wide as possible (e.g. f/2.8), set ISO to 1600-3200, and use a 5-15 second exposure.
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <ForecastChart data={chartData} />
            </div>
        </main>
    );
}
