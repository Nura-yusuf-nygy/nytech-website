"use client";

import { useState } from 'react';

export default function RegisterPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Student Registration</p>
        <h1 className="headline-large max-w-4xl">Create your Nytech AI Academy student account</h1>
        <p className="subhead max-w-3xl">Join the training programs, track your progress, and access certification pathways.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
          className="card space-y-6"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm text-slate-300">Full name</span>
              <input type="text" placeholder="Jane Doe" required className="form-field mt-2" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-300">Email address</span>
              <input type="email" placeholder="you@example.com" required className="form-field mt-2" />
            </label>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm text-slate-300">Phone number</span>
              <input type="tel" placeholder="+234 800 123 4567" className="form-field mt-2" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-300">Password</span>
              <input type="password" placeholder="Create a password" required className="form-field mt-2" />
            </label>
          </div>
          <button type="submit" className="btn-primary w-full">
            Create account
          </button>
          {submitted ? (
            <p className="rounded-3xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-sm text-emerald-200">
              Registration submitted. Check your email for account confirmation and next steps.
            </p>
          ) : null}
        </form>

        <aside className="card space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-100">Why register?</h2>
            <ul className="mt-4 space-y-3 text-slate-300 text-sm">
              <li>• Access personalized learning dashboards</li>
              <li>• Track course progress and certificates</li>
              <li>• Save notes and downloadable resources</li>
              <li>• Faster checkout with saved student profile</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-300">
            <h3 className="font-semibold text-slate-100 mb-3">Need help?</h3>
            <p className="text-sm">Email info@nytechai.com.ng or visit the support page for enrollment assistance.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
