import Link from 'next/link';
import { Compass, Map as MapIcon, Info, HelpCircle } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center flex-col md:flex-row px-4 md:px-8">
                <Link href="/" className="mr-8 flex items-center space-x-2">
                    <div className="bg-primary/20 p-1.5 rounded-lg border border-primary/30">
                        <Compass className="h-6 w-6 text-primary" />
                    </div>
                    <span className="font-bold sm:inline-block text-xl tracking-tight hidden md:block">
                        Aurora Catcher
                    </span>
                </Link>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <Link href="/dashboard" className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-1.5">
                            Forecast
                        </Link>
                        <Link href="/map" className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-1.5">
                            <MapIcon className="h-4 w-4" /> Map
                        </Link>
                        <Link href="/locations" className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-1.5">
                            Locations
                        </Link>
                        <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60 hidden sm:flex items-center gap-1.5">
                            <Info className="h-4 w-4" /> About
                        </Link>
                        <Link href="/faq" className="transition-colors hover:text-foreground/80 text-foreground/60 hidden sm:flex items-center gap-1.5">
                            <HelpCircle className="h-4 w-4" /> FAQ
                        </Link>
                    </nav>
                </div>
            </div>
        </nav>
    );
}
