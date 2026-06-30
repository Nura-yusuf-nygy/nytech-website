"use client";

import Link from 'next/link';
import { useState } from 'react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Academy', href: '/academy' },
  { label: 'Courses', href: '/academy/courses' },
  { label: 'Dashboard', href: '/academy/dashboard' },
  { label: 'Login', href: '/academy/login' },
];

export default function AcademyHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/60 bg-slate-950/95 backdrop-blur-sm">
      <div className="container flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950">
            <img src="/NYTECH_LOGO.jpg" alt="NYTECH logo" className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="text-sm font-semibold text-cyan-300 uppercase tracking-[0.3em]">Nytech AI Academy</p>
            <h1 className="text-base font-bold text-slate-50">NYTECH AI & Software Solutions</h1>
          </div>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-slate-100 hover:border-cyan-500"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          <span aria-hidden="true">{mobileOpen ? '×' : '☰'}</span>
        </button>

        <nav className={`w-full md:w-auto ${mobileOpen ? 'block' : 'hidden'} md:block`}>
          <ul className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-300 hover:text-cyan-300 transition"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/academy/register" className="btn-primary inline-flex">
                Enroll Now
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
