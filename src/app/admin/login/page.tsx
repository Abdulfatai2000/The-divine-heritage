'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { SITE_CONFIG } from '@/lib/constants';

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/admin/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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
    <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 bg-heritage-navy-950">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-block">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-brand text-white uppercase">
              {SITE_CONFIG.name}
            </span>
          </Link>
          <p className="text-xs font-serif tracking-widest text-heritage-gold-400 uppercase font-semibold">
            Administrative Console
          </p>
        </div>

        {/* Login Card */}
        <Card className="border-heritage-navy-800 bg-card shadow-elevated">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl sm:text-2xl font-serif">Executive Sign In</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">
              Authorized personnel only. Sessions are audited and cryptographically secured.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <Alert variant="destructive">
                  <AlertTitle>Authentication Error</AlertTitle>
                  <AlertDescription>{errorMessage}</AlertDescription>
                </Alert>
              )}

              <Input
                label="Administrator Email"
                type="email"
                placeholder="admin@thedivineheritage.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

              <Input
                label="Access Password"
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <div className="flex items-center justify-end text-xs">
                <Link
                  href="/admin/forgot-password"
                  className="text-primary hover:underline transition-colors"
                >
                  Forgot credentials?
                </Link>
              </div>

              <Button type="submit" variant="primary" className="w-full" isLoading={isLoading}>
                {isLoading ? 'Verifying...' : 'Sign In to Portal'}
              </Button>
            </form>

            <div className="mt-6 border-t border-border pt-4 text-center">
              <Link
                href="/"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                &larr; Return to Public Platform
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
