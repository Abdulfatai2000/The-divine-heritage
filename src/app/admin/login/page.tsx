'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Shield, Lock, ArrowRight, ArrowLeft } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fieldClass =
    'w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);

    // In Phase 3, this connects to the verified auth endpoint
    // For visual foundation alignment, validate fields
    if (!email || !password) {
      setError('Please provide your administrator email and access credentials.');
      setBusy(false);
      return;
    }

    try {
      // Simulate quick check or route to dashboard
      window.location.href = '/admin/dashboard';
    } catch {
      setError('Authentication failed. Please verify credentials.');
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-6 py-24">
      <div className="text-center sm:text-left">
        <p className="eyebrow">Executive Console</p>
        <h1 className="mt-2 font-serif text-4xl text-primary font-normal">
          Admin <em className="text-gold italic">Sign in</em>
        </h1>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          Internal back-office and publication management for The Divine Heritage.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-lg border border-border bg-card p-8 shadow-sm">
        {error && (
          <div className="rounded border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label
            htmlFor="admin-email"
            className="block text-xs font-mono uppercase tracking-wider text-muted-foreground"
          >
            Email Address
          </label>
          <input
            id="admin-email"
            type="email"
            required
            placeholder="admin@thedivineheritage.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
            autoComplete="email"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="admin-password"
            className="block text-xs font-mono uppercase tracking-wider text-muted-foreground"
          >
            Access Key
          </label>
          <input
            id="admin-password"
            type="password"
            required
            minLength={8}
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={fieldClass}
            autoComplete="current-password"
          />
        </div>

        <div className="flex items-center justify-between text-xs">
          <Link
            href="/admin/forgot-password"
            className="text-muted-foreground hover:text-gold transition-colors"
          >
            Forgot credentials?
          </Link>
          <span className="font-mono text-[11px] text-muted-foreground">Zero-Trust Protected</span>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="flex w-full items-center justify-center gap-2 rounded-none bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60 transition-colors"
        >
          <Lock className="h-4 w-4 text-gold" />
          {busy ? 'Authenticating…' : 'Authenticate Session'}
        </button>
      </form>

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-gold transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return to Public Website
        </Link>
      </div>
    </div>
  );
}
