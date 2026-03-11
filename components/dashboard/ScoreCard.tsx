import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ViewingScore } from "@/lib/scoring";

interface ScoreCardProps {
    scoreData: ViewingScore;
}

export function ScoreCard({ scoreData }: ScoreCardProps) {
    const { score, label, explanation } = scoreData;

    const getBadgeVariant = (label: string) => {
        switch (label) {
            case 'Excellent': return 'success';
            case 'Good': return 'default';
            case 'Fair': return 'secondary';
            default: return 'destructive';
        }
    };

    return (
        <Card className="relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -mr-10 -mt-10 rounded-full pointer-events-none`} />
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">Viewing Conditions</CardTitle>
                    <Badge variant={getBadgeVariant(label)} className="text-sm px-3 py-1">
                        {label}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex items-end gap-x-2 mb-4">
                    <span className="text-6xl font-bold tracking-tighter">{score}</span>
                    <span className="text-muted-foreground pb-2">/ 100</span>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed font-medium">
                    {explanation}
                </p>
            </CardContent>
        </Card>
    );
}
