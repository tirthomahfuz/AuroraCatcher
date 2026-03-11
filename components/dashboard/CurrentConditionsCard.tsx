import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Moon, Sun, Activity } from "lucide-react";
import { AuroraCurrentConditions } from "@/types/aurora";
import { CurrentWeather } from "@/types/weather";

interface CurrentConditionsProps {
    aurora: AuroraCurrentConditions;
    weather: CurrentWeather;
}

export function CurrentConditionsCard({ aurora, weather }: CurrentConditionsProps) {
    const kpColor = aurora.kp >= 5 ? 'text-red-400' : aurora.kp >= 3 ? 'text-amber-400' : 'text-emerald-400';

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-base font-medium flex items-center gap-2 text-muted-foreground">
                    <Activity className="h-4 w-4" />
                    Current Conditions
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    {/* KP Index */}
                    <div className="space-y-1">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">KP Index</span>
                        <div className="flex items-baseline gap-1.5">
                            <span className={`text-4xl font-bold tracking-tight tabular-nums ${kpColor}`}>{aurora.kp.toFixed(1)}</span>
                        </div>
                        <p className="text-xs text-foreground/50 font-medium">{aurora.description}</p>
                    </div>

                    {/* Cloud Cover */}
                    <div className="space-y-1">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Cloud Cover</span>
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-4xl font-bold tracking-tight tabular-nums">{Math.round(weather.cloudCover)}%</span>
                        </div>
                        <p className="text-xs text-foreground/50 font-medium flex items-center gap-1">
                            <Cloud className="h-3 w-3" />
                            {weather.cloudCover > 75 ? 'Overcast' : weather.cloudCover > 50 ? 'Mostly Cloudy' : weather.cloudCover > 25 ? 'Partly Cloudy' : 'Clear Skies'}
                        </p>
                    </div>
                </div>

                {/* Day/Night Status */}
                <div className="p-3 bg-slate-800/40 rounded-lg border border-slate-700/40 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {weather.isDay
                            ? <Sun className="text-amber-400 h-4 w-4" />
                            : <Moon className="text-indigo-400 h-4 w-4" />
                        }
                        <span className="font-medium text-sm">{weather.isDay ? 'Daytime' : 'Nighttime'}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                        {weather.isDay ? 'Aurora not visible' : 'Dark enough for viewing'}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
