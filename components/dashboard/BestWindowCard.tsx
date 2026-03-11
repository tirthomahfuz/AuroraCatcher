import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";
import { format, parseISO } from "date-fns";

interface BestWindowCardProps {
    startTime: string;
    endTime: string;
    avgCloud: number;
}

export function BestWindowCard({ startTime, endTime, avgCloud }: BestWindowCardProps) {
    let start: string;
    let end: string;

    try {
        start = format(parseISO(startTime), "h:mm a");
        end = format(parseISO(endTime), "h:mm a");
    } catch {
        start = format(new Date(startTime), "h:mm a");
        end = format(new Date(endTime), "h:mm a");
    }

    return (
        <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 blur-3xl rounded-full pointer-events-none -mt-16 -mr-16" />
            <CardHeader className="pb-2 relative">
                <CardTitle className="text-base font-medium flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    Best Viewing Window
                </CardTitle>
            </CardHeader>
            <CardContent className="relative">
                <div className="mb-2">
                    <span className="text-2xl font-bold tracking-tight">{start}</span>
                    <span className="text-muted-foreground mx-2">–</span>
                    <span className="text-2xl font-bold tracking-tight">{end}</span>
                </div>
                <p className="text-sm text-foreground/60">
                    Estimated {avgCloud}% cloud cover during this window.
                </p>
            </CardContent>
        </Card>
    );
}
