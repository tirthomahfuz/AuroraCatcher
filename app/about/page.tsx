export default function AboutPage() {
    return (
        <main className="container mx-auto px-4 md:px-8 py-8 md:py-16 max-w-4xl flex-1">
            <div className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">About Aurora Catcher</h1>
                <p className="text-xl text-muted-foreground">The science behind the lights, simplified.</p>
            </div>

            <div className="space-y-12">
                <section className="bg-slate-900/40 rounded-2xl p-6 md:p-8 border border-slate-800">
                    <h2 className="text-2xl font-semibold mb-4 text-primary">What are the Northern Lights?</h2>
                    <p className="text-foreground/80 leading-relaxed mb-4">
                        The Aurora Borealis, or Northern Lights, are spectacular natural light shows created when charged particles from the sun collide with gases in Earth&apos;s atmosphere. These collisions emit light, creating the beautiful dancing ribbons of green, pink, and purple across the night sky.
                    </p>
                    <p className="text-foreground/80 leading-relaxed">
                        The Earth&apos;s magnetic field directs most of these particles toward the poles, which is why auroras are typically seen in high-latitude regions like Alaska, Canada, Iceland, Scandinavia, and Russia.
                    </p>
                </section>

                <section className="bg-slate-900/40 rounded-2xl p-6 md:p-8 border border-slate-800">
                    <h2 className="text-2xl font-semibold mb-4 text-secondary">Understanding the KP Index</h2>
                    <p className="text-foreground/80 leading-relaxed mb-4">
                        The K-index quantifies disturbances in the horizontal component of earth&apos;s magnetic field over a 3-hour period. The planetary K-index (KP) is a scale used to characterize the magnitude of geomagnetic storms.
                    </p>
                    <ul className="space-y-3 mt-4">
                        <li className="flex gap-3">
                            <span className="font-bold text-slate-300 w-16">KP 0-3</span>
                            <span className="text-muted-foreground">Calm conditions. Auroras are visible only in the far north (Auroral zone).</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-emerald-400 w-16">KP 4-5</span>
                            <span className="text-muted-foreground">Active/Minor Storm. The aurora oval expands further south. Good visibility in mid-high latitudes.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-yellow-400 w-16">KP 6-7</span>
                            <span className="text-muted-foreground">Moderate/Strong Storm. Excellent viewing conditions across many regions.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-red-400 w-16">KP 8-9</span>
                            <span className="text-muted-foreground">Severe/Extreme Storm. Rare events where auroras can be seen much further south than usual.</span>
                        </li>
                    </ul>
                </section>

                <section className="bg-slate-900/40 rounded-2xl p-6 md:p-8 border border-slate-800">
                    <h2 className="text-2xl font-semibold mb-4 text-primary">How We Calculate the Viewing Score</h2>
                    <p className="text-foreground/80 leading-relaxed mb-4">
                        A high KP index isn&apos;t enough to guarantee a great viewing experience. Our scoring algorithm takes three crucial factors into account:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                        <div className="border border-slate-800 rounded-lg p-5 bg-slate-950/50">
                            <h3 className="font-bold mb-2 text-white">1. Solar Activity</h3>
                            <p className="text-sm text-muted-foreground">The baseline chance of an aurora occurring based on the NOAA planetary K-index.</p>
                        </div>
                        <div className="border border-slate-800 rounded-lg p-5 bg-slate-950/50">
                            <h3 className="font-bold mb-2 text-white">2. Cloud Cover</h3>
                            <p className="text-sm text-muted-foreground">The best aurora will show nothing through heavy clouds. We penalize locations with high cloud cover.</p>
                        </div>
                        <div className="border border-slate-800 rounded-lg p-5 bg-slate-950/50">
                            <h3 className="font-bold mb-2 text-white">3. Daylight</h3>
                            <p className="text-sm text-muted-foreground">Automated checks to ensure it&apos;s actually nighttime at your location. Auroras cannot compete with the sun.</p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
