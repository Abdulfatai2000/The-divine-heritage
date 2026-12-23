'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { SITE_CONFIG } from '@/lib/constants';

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  const [debugToken, setDebugToken] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setResultMessage(null);
    setDebugToken(null);

    try {
      const response = await fetch('/api/v1/admin/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      setResultMessage(
        data.message ||
          'If an active administrator account exists for this address, password reset instructions have been dispatched.'
      );

      if (data.debugToken) {
        setDebugToken(data.debugToken);
      }
    } catch (err) {
      console.error('Password reset request error:', err);
      setResultMessage(
        'If an active administrator account exists for this address, password reset instructions have been dispatched.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="aurora grid-overlay relative flex min-h-screen items-center justify-center overflow-hidden bg-ink p-4 text-ink-foreground sm:p-6">
      <div className="relative z-[2] w-full max-w-md space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-block">
            <span className="font-display font-bold text-3xl">
              {SITE_CONFIG.name}
            </span>
          </Link>
          <p className="eyebrow">
            Administrative Recovery
          </p>
        </div>

        <Card className="border-gold/35">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl sm:text-2xl font-display font-bold">Reset Access Key</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">
              Enter your verified administrator email to receive single-use credentials recovery instructions.
            </p>
          </CardHeader>
          <CardContent>
            {resultMessage ? (
              <div className="space-y-4">
                <Alert variant="info">
                  <AlertTitle>Instructions Dispatched</AlertTitle>
                  <AlertDescription>{resultMessage}</AlertDescription>
                </Alert>

                {debugToken && (
                  <div className="border-l-2 border border-gold/50 bg-gold/10 p-3 text-xs">
                    <p className="font-semibold text-brass">Development Inspection Token:</p>
                    <p className="mt-1 font-mono break-all text-xs text-muted-foreground">
                      {debugToken}
                    </p>
                    <div className="mt-3">
                      <Link
                        href={`/admin/reset-password?token=${debugToken}`}
                        className="font-medium text-primary hover:underline"
                      >
                        &rarr; Open Password Reset Screen with Token
                      </Link>
                    </div>
                  </div>
                )}

                <div className="pt-2 text-center">
                  <Link
                    href="/admin/login"
                    className="text-xs text-primary hover:underline font-medium"
                  >
                    &larr; Return to Sign In
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Administrator Email"
                  type="email"
                  placeholder="admin@thedivineheritage.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />

                <Button type="submit" variant="primary" className="w-full" isLoading={isLoading}>
                  {isLoading ? 'Transmitting...' : 'Send Recovery Instructions'}
                </Button>

                <div className="pt-2 text-center">
                  <Link
                    href="/admin/login"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    &larr; Back to Login
                  </Link>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
