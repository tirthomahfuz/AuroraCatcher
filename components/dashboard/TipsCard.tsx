import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

const TIPS = [
    {
        title: "Camera Settings 📸",
        text: "Use a tripod, open aperture to f/2.8, set ISO 1600–3200, and a 5–15 second exposure for the best aurora photos.",
    },
    {
        title: "Location Tips 🌍",
        text: "Get away from city lights. Dark sky parks and lakeshores with a clear northern horizon provide the best views.",
    },
    {
        title: "Patience Pays ⏳",
        text: "Aurora displays can appear suddenly. Plan to stay outside for at least 30–60 minutes to maximize your chances.",
    },
    {
        title: "Check Hourly 🔄",
        text: "Conditions change quickly. KP index can spike from substorms, turning a quiet night into a spectacular display.",
    },
];

export function TipsCard() {
    // Pick a random tip each render (deterministic on server by using date-based index)
    const tipIndex = new Date().getDate() % TIPS.length;
    const tip = TIPS[tipIndex];

    return (
        <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/10 blur-3xl rounded-full pointer-events-none -mt-20 -mr-20" />
            <CardHeader className="pb-2 relative">
                <CardTitle className="text-base font-medium flex items-center gap-2 text-muted-foreground">
                    <Lightbulb className="h-4 w-4" />
                    {tip.title}
                </CardTitle>
            </CardHeader>
            <CardContent className="relative">
                <p className="text-sm text-foreground/70 leading-relaxed">
                    {tip.text}
                </p>
            </CardContent>
        </Card>
    );
}
