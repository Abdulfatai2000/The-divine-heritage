'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Shield, Lock, ArrowLeft, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams?.get('redirect') || '/admin/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fieldClass =
    'w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/v1/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(data.error || 'Authentication failed. Please verify your credentials.');
        return;
      }

      // Successful login
      router.push(redirectTarget);
      router.refresh();
    } catch (err) {
      console.error('Login submit error:', err);
      setErrorMessage('Unable to reach authentication service. Please check your connection.');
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

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-lg border border-border bg-card p-8 shadow-sm"
        noValidate
      >
        {errorMessage && (
          <div className="flex items-start gap-2.5 rounded border border-destructive/40 bg-destructive/10 p-3.5 text-xs text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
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
            Access Password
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
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-none bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60 transition-colors"
        >
          <Lock className="h-4 w-4 text-gold" />
          {isLoading ? 'Verifying Credentials…' : 'Authenticate Session'}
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
