"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function LoginPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Student Login</p>
        <h1 className="headline-large max-w-4xl">Access your Nytech AI Academy dashboard</h1>
        <p className="subhead max-w-3xl">Login to continue your courses, view certificates, and resume learning.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
          className="card space-y-6"
        >
          <label className="block">
            <span className="text-sm text-slate-300">Email address</span>
            <input type="email" placeholder="you@example.com" required className="form-field mt-2" />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Password</span>
            <input type="password" placeholder="Your password" required className="form-field mt-2" />
          </label>
          <div className="flex items-center justify-between text-sm text-slate-400">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded border-slate-600 bg-slate-900 text-cyan-400" />
              Remember me
            </label>
            <Link href="/academy/forgot-password" className="text-cyan-300 hover:text-cyan-100">
              Forgot password?
            </Link>
          </div>
          <button type="submit" className="btn-primary w-full">
            Login to academy
          </button>
          {submitted ? (
            <p className="rounded-3xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-sm text-emerald-200">
              Login successful. Redirecting to your dashboard...
            </p>
          ) : null}
        </form>

        <aside className="card space-y-6">
          <h2 className="text-xl font-semibold text-slate-100">New to Nytech AI Academy?</h2>
          <p className="text-slate-300 text-sm">Create an account to enroll in courses, save progress, and collect certificates.</p>
          <Link href="/academy/register" className="btn-secondary w-full text-center">
            Register now
          </Link>
        </aside>
      </div>
    </div>
  );
}
