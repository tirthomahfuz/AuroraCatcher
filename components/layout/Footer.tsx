import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-border/40 bg-background py-8 md:py-12 mt-auto">
            <div className="container mx-auto px-4 md:px-8 flex flex-col items-center justify-between gap-6 md:flex-row pb-6">
                <div className="flex items-center gap-2">
                    <div className="bg-primary/20 p-1.5 rounded-lg border border-primary/30">
                        <Compass className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-center text-sm font-medium leading-loose text-muted-foreground md:text-left">
                        Aurora Catcher. Built for Northern Lights enthusiasts.
                    </p>
                </div>

                <div className="flex gap-4 text-sm text-muted-foreground font-medium">
                    <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
                    <Link href="/faq" className="hover:text-foreground transition-colors">FAQ</Link>
                    <Link href="/dashboard" className="hover:text-foreground transition-colors">Forecast</Link>
                </div>
            </div>
            <div className="container mx-auto px-4 md:px-8 border-t border-border/20 pt-6">
                <p className="text-xs text-muted-foreground text-center">
                    Data provided by NOAA Space Weather Prediction Center and Open-Meteo.
                </p>
            </div>
        </footer>
    );
}
