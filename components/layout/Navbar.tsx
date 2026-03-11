"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Map as MapIcon, Info, HelpCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
    { href: '/dashboard', label: 'Forecast' },
    { href: '/map', label: 'Map', icon: MapIcon },
    { href: '/locations', label: 'Locations' },
    { href: '/about', label: 'About', icon: Info, hideOnMobile: false },
    { href: '/faq', label: 'FAQ', icon: HelpCircle, hideOnMobile: false },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2.5 shrink-0" onClick={() => setMobileOpen(false)}>
                    <div className="bg-primary/20 p-1.5 rounded-lg border border-primary/30">
                        <Compass className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-bold text-lg tracking-tight hidden sm:block">
                        Aurora Catcher
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-1">
                    {NAV_LINKS.map(link => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
                                    isActive
                                        ? 'text-foreground bg-slate-800/50'
                                        : 'text-foreground/60 hover:text-foreground/80 hover:bg-slate-800/30'
                                }`}
                            >
                                {link.icon && <link.icon className="h-3.5 w-3.5" />}
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Mobile hamburger button */}
                <button
                    className="md:hidden p-2 rounded-md text-foreground/60 hover:text-foreground hover:bg-slate-800/30 transition-colors"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden border-t border-border/30 bg-background/98 backdrop-blur-md">
                    <div className="container mx-auto px-4 py-3 space-y-1">
                        {NAV_LINKS.map(link => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                                        isActive
                                            ? 'text-foreground bg-slate-800/50'
                                            : 'text-foreground/60 hover:text-foreground/80 hover:bg-slate-800/30'
                                    }`}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {link.icon && <link.icon className="h-4 w-4" />}
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </nav>
    );
}
