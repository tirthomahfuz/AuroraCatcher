import Link from "next/link";
import { ArrowRight, Sparkles, Activity, Map, Star } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-aurora opacity-60 z-0" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="z-10 text-center space-y-8 max-w-3xl">
        {/* Badge */}
        <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-md gap-2">
          <Sparkles className="h-3.5 w-3.5" />
          Real-time Aurora Forecasts
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
          Catch the Northern Lights at the{" "}
          <span className="text-gradient">right place</span>, at the{" "}
          <span className="text-gradient">right time</span>.
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto text-balance leading-relaxed">
          Aurora Catcher combines live geomagnetic data, cloud cover forecasts,
          and interactive maps to give you clear viewing recommendations.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/dashboard"
            className="group rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-primary/30 transition-all flex items-center gap-2"
          >
            Check Forecast
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/map"
            className="rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-md px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 hover:border-slate-600 transition-all"
          >
            Explore Map
          </Link>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-12 max-w-2xl mx-auto">
          <div className="flex flex-col items-center gap-2 text-center p-4 rounded-xl bg-slate-900/30 border border-slate-800/50">
            <Activity className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground/80">Live KP Forecasts</span>
            <span className="text-xs text-muted-foreground">NOAA data updated hourly</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-center p-4 rounded-xl bg-slate-900/30 border border-slate-800/50">
            <Map className="h-5 w-5 text-secondary" />
            <span className="text-sm font-medium text-foreground/80">Interactive Map</span>
            <span className="text-xs text-muted-foreground">Aurora oval visualization</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-center p-4 rounded-xl bg-slate-900/30 border border-slate-800/50">
            <Star className="h-5 w-5 text-amber-400" />
            <span className="text-sm font-medium text-foreground/80">Smart Scoring</span>
            <span className="text-xs text-muted-foreground">KP + clouds + darkness</span>
          </div>
        </div>
      </div>
    </main>
  );
}
