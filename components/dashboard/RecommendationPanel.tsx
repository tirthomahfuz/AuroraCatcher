import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { ViewingScore } from "@/lib/scoring";
import { AuroraCurrentConditions } from "@/types/aurora";
import { CurrentWeather } from "@/types/weather";

interface RecommendationPanelProps {
    scoreData: ViewingScore;
    aurora: AuroraCurrentConditions;
    weather: CurrentWeather;
}

function ConditionRow({ label, value, status }: { label: string; value: string; status: 'good' | 'warn' | 'bad' }) {
    const Icon = status === 'good' ? CheckCircle : status === 'warn' ? AlertTriangle : XCircle;
    const color = status === 'good' ? 'text-emerald-400' : status === 'warn' ? 'text-amber-400' : 'text-red-400';

    return (
        <div className="flex items-center justify-between py-2.5 border-b border-slate-800/60 last:border-0">
            <span className="text-sm text-muted-foreground">{label}</span>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{value}</span>
                <Icon className={`h-4 w-4 ${color}`} />
            </div>
        </div>
    );
}

export function RecommendationPanel({ scoreData, aurora, weather }: RecommendationPanelProps) {
    const kpStatus = aurora.kp >= 4 ? 'good' : aurora.kp >= 2 ? 'warn' : 'bad';
    const cloudStatus = weather.cloudCover <= 30 ? 'good' : weather.cloudCover <= 60 ? 'warn' : 'bad';
    const darknessStatus = weather.isDay ? 'bad' : 'good';

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-lg">Viewing Recommendation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
                {/* Summary */}
                <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/30 mb-4">
                    <p className="text-sm text-foreground/80 leading-relaxed font-medium">
                        {scoreData.explanation}
                    </p>
                </div>

                {/* Conditions Breakdown */}
                <div>
                    <h4 className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2">Conditions Breakdown</h4>
                    <ConditionRow
                        label="Geomagnetic Activity"
                        value={`KP ${aurora.kp.toFixed(1)}`}
                        status={kpStatus}
                    />
                    <ConditionRow
                        label="Cloud Cover"
                        value={`${Math.round(weather.cloudCover)}%`}
                        status={cloudStatus}
                    />
                    <ConditionRow
                        label="Darkness"
                        value={weather.isDay ? 'Daytime' : 'Nighttime'}
                        status={darknessStatus}
                    />
                    <ConditionRow
                        label="Overall Score"
                        value={`${scoreData.score}/100`}
                        status={scoreData.score >= 50 ? 'good' : scoreData.score >= 30 ? 'warn' : 'bad'}
                    />
                </div>
            </CardContent>
        </Card>
    );
}
