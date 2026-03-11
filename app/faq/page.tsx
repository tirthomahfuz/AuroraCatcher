import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function FAQPage() {
    const faqs = [
        {
            q: "Why can’t I see the aurora even if KP is high?",
            a: "A high KP index indicates strong geomagnetic activity, but you still need clear, dark skies to see the aurora. If there's heavy cloud cover, a full moon, or too much light pollution from a city, the aurora might be hidden or washed out. Furthermore, auroras are dynamic and can be active for only a few minutes at a time."
        },
        {
            q: "What is the best time to look?",
            a: "Statistically, the best time to view the aurora is around local magnetic midnight, which usually falls between 10:00 PM and 2:00 AM. However, strong storms can produce visible auroras anytime it is fully dark."
        },
        {
            q: "Do clouds ruin visibility?",
            a: "Yes. Auroras occur high in the atmosphere (typically 60-200 miles up), which is well above weather clouds. If it's overcast, the clouds will completely block your view of the aurora, regardless of how strong the geomagnetic storm is."
        },
        {
            q: "What does the darkness score mean?",
            a: "Our system checks if it is officially nighttime at your chosen location. The sun must be sufficiently below the horizon (astronomical twilight or night) for the sky to be dark enough to see the relatively faint lights of an aurora."
        },
        {
            q: "How accurate is the 72-hour forecast?",
            a: "The 3-day forecast is a model based on solar wind observations from satellites located a million miles closer to the sun. While generally reliable for predicting trends and major storms, the exact timing and intensity can vary. Always check the 'Live Data' on the dashboard for current conditions."
        }
    ];

    return (
        <main className="container mx-auto px-4 md:px-8 py-8 md:py-16 max-w-3xl flex-1">
            <div className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Frequently Asked Questions</h1>
                <p className="text-xl text-muted-foreground">Got questions about Aurora Catcher or hunting the Northern Lights?</p>
            </div>

            <div className="space-y-6">
                {faqs.map((faq, i) => (
                    <Card key={i} className="bg-slate-900/40 border-slate-800">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg text-white font-medium">{faq.q}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="mt-12 p-6 bg-primary/10 border border-primary/20 rounded-xl text-center">
                <h3 className="font-semibold text-primary mb-2">Still need help?</h3>
                <p className="text-sm text-foreground/80 mb-4">Remember that aurora chasing is part science, part luck. Dress warmly and be patient!</p>
            </div>
        </main>
    );
}
