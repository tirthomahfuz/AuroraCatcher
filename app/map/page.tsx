"use client";

import dynamic from "next/dynamic";
import { Card, CardContent } from "@/components/ui/card";

// Next.js dynamic import with ssr disabled for Leaflet wrapper
const AuroraMap = dynamic(() => import("@/components/map/AuroraMap"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[600px] flex items-center justify-center bg-slate-900/50 rounded-xl border border-slate-800 animate-pulse">
            <div className="text-muted-foreground flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                </span>
                Initializing Map...
            </div>
        </div>
    )
});

export default function MapPage() {
    return (
        <main className="container mx-auto px-4 md:px-8 py-8 md:py-12 flex-1">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Global Aurora Visibility</h1>
                <p className="text-muted-foreground">Search locations to check local viewing conditions or explore your saved spots globally.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                    <AuroraMap />
                </div>

                <div className="lg:col-span-1 space-y-4">
                    <Card className="bg-slate-900/40 border-slate-800">
                        <CardContent className="p-5">
                            <h3 className="font-semibold text-sm mb-3 text-white">Map Legend</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-4 h-4 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    </div>
                                    <span className="text-sm text-muted-foreground">Highest Visibility Zone</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-4 h-4 rounded-full bg-secondary/15 border border-secondary/30" />
                                    <span className="text-sm text-muted-foreground">Possible Viewing Zone</span>
                                </div>
                                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-800">
                                    <div className="w-4 h-4 rounded-full bg-primary border-2 border-white shadow-[0_0_4px_rgba(0,0,0,0.5)]" />
                                    <span className="text-sm text-foreground">Saved Location</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
                        <CardContent className="p-5">
                            <h3 className="font-semibold text-sm mb-2 text-white">How it works</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                The map displays a simplified real-time visualization of the Auroral Oval based on geomagnetic north. Locations closer to this oval have significantly higher chances of seeing the Northern Lights. Click on any of your saved pins to view the detailed forecast.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
