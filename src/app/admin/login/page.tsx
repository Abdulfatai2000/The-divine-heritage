'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams?.get('redirect') || '/admin/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fieldClass = 'field-input';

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
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="aurora grid-overlay relative hidden overflow-hidden lg:block" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/general/heritage-study-bg.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-primary/35 to-transparent" />
        <div className="relative z-[2] flex h-full flex-col justify-between p-12">
          <span className="clip-tag flex h-14 w-14 items-center justify-center bg-gradient-to-br from-primary to-gold font-display text-lg font-bold tracking-[0.14em] text-white shadow-glow">
            DH
          </span>
          <div>
            <p className="eyebrow">The office</p>
            <p className="mt-5 max-w-md font-display text-6xl font-bold uppercase leading-[0.95] tracking-tight">
              The Divine <span className="text-gradient">Heritage</span>
            </p>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-foreground/75">
              Books, programmes and writing — tended from one quiet desk.
            </p>
          </div>
        </div>
      </section>

      <section className="aurora-light grid-overlay grid-overlay-light relative flex items-center overflow-hidden text-foreground">
        <div className="relative z-[2] mx-auto w-full max-w-md px-6 py-16 sm:px-10">
          <div aria-hidden="true" className="clip-tag mb-8 flex h-14 w-14 items-center justify-center bg-gradient-to-br from-primary to-gold font-display text-lg font-bold tracking-[0.14em] text-white shadow-glow lg:hidden">
            DH
          </div>
          <p className="eyebrow">Admin portal</p>
          <h1 className="mt-5 font-display text-6xl font-bold uppercase leading-[0.95] tracking-tight">
            Sign <span className="text-gradient-dark">in</span>
          </h1>
          <p className="mt-4 font-medium leading-relaxed text-muted-foreground">
            Internal administration for {SITE_CONFIG.name}.
          </p>

          <div className="glass-light clip-tag mt-8 border-l-4 border-l-gold p-5 text-sm leading-relaxed shadow-card">
            <strong className="font-display font-bold text-base">Preview mode.</strong>{' '}
            Backend authentication is not connected yet, so any values entered
            below will open the dashboard. Do not rely on this as security.
          </div>

          <form onSubmit={handleSubmit} className="mt-9 space-y-6">
            <div>
              <label htmlFor="admin-email" className="field-label">Email address</label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="field-label">Password</label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={fieldClass}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full disabled:opacity-60"
            >
              {isLoading ? 'Opening the office…' : 'Enter dashboard'}
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <Link
              href="/admin/forgot-password"
              className="font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted-foreground transition duration-300 hover:text-brass"
            >
              Forgot password
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted-foreground transition duration-300 hover:text-brass"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Back to site
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
