export default function DashboardLoading() {
    return (
        <main className="container mx-auto px-4 md:px-8 py-8 md:py-12 flex-1 animate-pulse">
            {/* Header skeleton */}
            <div className="mb-8">
                <div className="h-8 w-52 bg-slate-800 rounded-lg mb-3" />
                <div className="h-7 w-40 bg-slate-800/50 rounded-full" />
            </div>

            {/* Top row card skeletons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-44 rounded-xl bg-slate-800/40 border border-slate-700/30" />
                ))}
            </div>

            {/* Main section skeletons */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 h-[360px] rounded-xl bg-slate-800/40 border border-slate-700/30" />
                <div className="lg:col-span-1 h-[360px] rounded-xl bg-slate-800/40 border border-slate-700/30" />
            </div>
        </main>
    );
}
