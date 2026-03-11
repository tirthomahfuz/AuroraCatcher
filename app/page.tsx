export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-50 z-0"></div>

      <div className="z-10 text-center space-y-6 max-w-3xl">
        <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md mb-4">
          ✨ Real-time Aurora Forecasts
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Catch the Northern Lights at the <span className="text-gradient">right place</span>, at the <span className="text-gradient">right time</span>.
        </h1>

        <p className="text-xl text-muted-foreground mb-8 text-balance">
          Aurora Catcher combines live geomagnetic data, cloud cover context, and interactive maps to give you clear viewing recommendations.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <a href="/dashboard" className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors">
            Check Forecast
          </a>
          <a href="/map" className="rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-md px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors">
            Explore Map
          </a>
        </div>
      </div>
    </main>
  );
}
