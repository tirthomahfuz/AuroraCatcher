import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ViewingScore } from "@/lib/scoring";
import { Eye } from "lucide-react";

interface ScoreCardProps {
    scoreData: ViewingScore;
}

const scoreColorMap: Record<ViewingScore['label'], string> = {
    Excellent: 'from-emerald-500/20 to-emerald-600/5',
    Good: 'from-sky-500/20 to-sky-600/5',
    Fair: 'from-amber-500/15 to-amber-600/5',
    Poor: 'from-red-500/15 to-red-600/5',
};

const badgeVariantMap: Record<ViewingScore['label'], 'success' | 'default' | 'secondary' | 'destructive'> = {
    Excellent: 'success',
    Good: 'default',
    Fair: 'secondary',
    Poor: 'destructive',
};

export function ScoreCard({ scoreData }: ScoreCardProps) {
    const { score, label, explanation } = scoreData;

    return (
        <Card className="relative overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${scoreColorMap[label]} pointer-events-none`} />
            <CardHeader className="pb-2 relative">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-base font-medium flex items-center gap-2 text-muted-foreground">
                        <Eye className="h-4 w-4" />
                        Viewing Score
                    </CardTitle>
                    <Badge variant={badgeVariantMap[label]} className="text-xs px-2.5 py-0.5">
                        {label}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="relative">
                <div className="flex items-end gap-x-1.5 mb-3">
                    <span className="text-5xl font-bold tracking-tighter tabular-nums">{score}</span>
                    <span className="text-muted-foreground pb-1.5 text-sm font-medium">/ 100</span>
                </div>
                <p className="text-sm text-foreground/70 leading-relaxed">
                    {explanation}
                </p>
            </CardContent>
        </Card>
    );
}
