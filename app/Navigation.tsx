"use client";

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Navigation() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        // Prevent body scroll when mobile menu is open
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    const navLinks = [
        { label: 'Home', href: '/' },
        { label: 'About', href: '#about' },
        { label: 'Solutions', href: '#solutions' },
        { label: 'AI & Automation', href: '#ai-automation' },
        { label: 'Projects', href: '#projects' },
        { label: 'Academy', href: '/academy' },
        { label: 'Services', href: '#services' },
        { label: 'Contact', href: '#contact' },
    ];

    const closeMenu = () => setMobileMenuOpen(false);

    return (
        <nav className="sticky top-0 z-50 border-b border-slate-700/50 backdrop-blur-sm bg-slate-900/95">
            <div className="container flex flex-wrap items-center justify-between py-4">
                {/* Logo */}
                <a href="/" className="flex items-center gap-3 hover:opacity-80 transition">
                    <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 flex-shrink-0">
                        <Image
                            src="/NYTECH_LOGO.jpg"
                            alt="NYTECH logo"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="hidden sm:block">
                        <div className="font-bold text-lg text-slate-50">NYTECH</div>
                        <div className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">AI & Software</div>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-8 text-sm">
                    <a href="/" className="text-slate-300 hover:text-cyan-400 transition">Home</a>
                    <a href="#about" className="text-slate-300 hover:text-cyan-400 transition">About</a>
                    <a href="#solutions" className="text-slate-300 hover:text-cyan-400 transition">Solutions</a>
                    <a href="#ai-automation" className="text-slate-300 hover:text-cyan-400 transition">AI & Automation</a>
                    <a href="#projects" className="text-slate-300 hover:text-cyan-400 transition">Projects</a>
                    <a href="/academy" className="text-slate-300 hover:text-cyan-400 transition">Academy</a>
                    <a href="#contact" className="btn-primary">Contact</a>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                    type="button"
                    className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-slate-700/80 bg-slate-950/95 text-slate-100 hover:border-cyan-500 hover:text-cyan-300 transition"
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-menu"
                    aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    onClick={() => setMobileMenuOpen((open) => !open)}
                >
                    {mobileMenuOpen ? (
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Navigation Menu */}
            {mobileMenuOpen && (
                <div
                    id="mobile-menu"
                    className="lg:hidden fixed inset-0 top-[73px] bg-black/50 backdrop-blur-sm animate-fade-in z-40"
                    onClick={closeMenu}
                >
                    <div
                        className="absolute top-0 left-0 right-0 bg-slate-900/98 border-b border-slate-700/50 max-h-[calc(100vh-73px)] overflow-y-auto animate-slide-down"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="container py-6 space-y-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={closeMenu}
                                    className="block px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-cyan-400 transition font-medium"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
