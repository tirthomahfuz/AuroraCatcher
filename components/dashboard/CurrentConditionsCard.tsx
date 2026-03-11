import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Sunrise, Moon, Activity } from "lucide-react";
import { AuroraCurrentConditions } from "@/types/aurora";
import { CurrentWeather } from "@/types/weather";

interface CurrentConditionsProps {
    aurora: AuroraCurrentConditions;
    weather: CurrentWeather;
}

export function CurrentConditionsCard({ aurora, weather }: CurrentConditionsProps) {
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-xl flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    Current Status
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <span className="text-sm text-muted-foreground">Geomagnetic Activity</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold tracking-tight">KP {aurora.kp.toFixed(1)}</span>
                        </div>
                        <p className="text-xs text-secondary font-medium">{aurora.description}</p>
                    </div>

                    <div className="space-y-1">
                        <span className="text-sm text-muted-foreground">Cloud Cover</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold tracking-tight">{Math.round(weather.cloudCover)}%</span>
                        </div>
                        <p className="text-xs text-foreground/60 flex items-center gap-1">
                            <Cloud className="h-3 w-3" />
                            {weather.cloudCover > 50 ? 'Mostly Cloudy' : 'Mostly Clear'}
                        </p>
                    </div>
                </div>

                <div className="p-3 bg-slate-800/40 rounded-lg border border-slate-700/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {weather.isDay ? <Sunrise className="text-yellow-500 h-5 w-5" /> : <Moon className="text-blue-400 h-5 w-5" />}
                        <span className="font-medium text-sm">{weather.isDay ? 'Currently Daytime' : 'Currently Nighttime'}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                        {weather.isDay ? 'Aurora not visible' : 'Dark enough for viewing'}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
