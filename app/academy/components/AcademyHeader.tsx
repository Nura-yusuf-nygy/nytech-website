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
      <div className="container flex flex-nowrap items-center justify-between gap-3 py-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950">
            <img src="/NYTECH_LOGO.jpg" alt="NYTECH logo" className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300 sm:text-sm sm:tracking-[0.3em]">Nytech AI Academy</p>
            <h1 className="hidden truncate text-base font-bold text-slate-50 sm:block">NYTECH AI & Software Solutions</h1>
          </div>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-950/90 text-2xl font-semibold text-slate-100 hover:border-cyan-500 hover:text-cyan-300"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="academy-mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span aria-hidden="true">{mobileOpen ? '×' : '☰'}</span>
        </button>

        <nav className="hidden md:block md:w-auto">
          <ul className="flex flex-col gap-3 text-sm md:flex-row md:items-center md:gap-6">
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

      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 top-[81px] z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        >
          <nav
            id="academy-mobile-menu"
            className="absolute inset-x-0 top-0 border-b border-slate-700/70 bg-slate-950 px-4 py-5 shadow-2xl shadow-black/40"
            onClick={(event) => event.stopPropagation()}
          >
            <ul className="mx-auto flex w-full max-w-xl flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-12 w-full items-center rounded-xl border border-transparent px-4 text-base font-semibold text-slate-200 transition hover:border-cyan-500/40 hover:bg-slate-800 hover:text-cyan-300"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/academy/register"
                  className="btn-primary flex min-h-12 w-full items-center justify-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Enroll Now
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
