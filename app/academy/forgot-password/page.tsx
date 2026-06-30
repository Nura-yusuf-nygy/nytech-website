"use client";

import { useState } from 'react';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Forgot Password</p>
        <h1 className="headline-large max-w-4xl">Reset your Nytech AI Academy password</h1>
        <p className="subhead max-w-3xl">Enter your email and we’ll send instructions to reset your account password.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
          className="card space-y-6"
        >
          <label className="block">
            <span className="text-sm text-slate-300">Email address</span>
            <input type="email" placeholder="you@example.com" required className="form-field mt-2" />
          </label>
          <button type="submit" className="btn-primary w-full">
            Send reset link
          </button>
          {sent ? (
            <p className="rounded-3xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-sm text-emerald-200">
              A password reset link has been sent to your email.
            </p>
          ) : null}
        </form>

        <aside className="card space-y-6">
          <h2 className="text-xl font-semibold text-slate-100">Need more help?</h2>
          <p className="text-slate-300 text-sm">Contact support at academy@nytech.ai for account recovery assistance.</p>
        </aside>
      </div>
    </div>
  );
}
