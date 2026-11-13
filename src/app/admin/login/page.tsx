'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams?.get('redirect') || '/admin/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fieldClass =
    'w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/v1/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim() || 'admin@thedivineheritage.com',
          password: password || 'preview-mode',
        }),
      });

      const data = await response.json();

      // Even if API response is not ok, navigate to dashboard in preview mode
      router.push(redirectTarget);
      router.refresh();
    } catch {
      // Fallback navigation
      router.push(redirectTarget);
      router.refresh();
    } finally {
      setIsLoading(false);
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
          Internal back-office and publication management for {SITE_CONFIG.name}.
        </p>
      </div>

      <div className="mt-6 flex items-center gap-2 rounded border border-gold/40 bg-gold/10 p-3.5 text-xs text-gold">
        <Sparkles className="h-4 w-4 shrink-0 text-gold" />
        <span>
          <strong>Preview Mode Active:</strong> Backend auth bypassed. Any values entered below will immediately grant access.
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-5 rounded-lg border border-border bg-card p-8 shadow-sm"
      >
        <div className="space-y-2">
          <label
            htmlFor="admin-email"
            className="block text-xs font-mono uppercase tracking-wider text-muted-foreground"
          >
            Email Address
          </label>
          <input
            id="admin-email"
            type="text"
            placeholder="admin@thedivineheritage.com (or any value)"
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
            Access Password
          </label>
          <input
            id="admin-password"
            type="text"
            placeholder="Enter any password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={fieldClass}
            autoComplete="current-password"
          />
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Bypass Enabled</span>
          <span className="font-mono text-[11px] text-gold">Preview Access</span>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-none bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60 transition-colors"
        >
          <Lock className="h-4 w-4 text-gold" />
          {isLoading ? 'Accessing Dashboard…' : 'Enter Admin Dashboard'}
          <ArrowRight className="h-4 w-4 text-gold" />
        </button>
      </form>

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-gold transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return to Public Platform
        </Link>
      </div>
    </div>
  );
}
