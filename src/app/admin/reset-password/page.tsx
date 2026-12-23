'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { SITE_CONFIG } from '@/lib/constants';

export default function AdminResetPasswordPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (!token) {
      setErrorMessage('Missing password reset token in URL parameters. Please check your reset link.');
      return;
    }

    if (password.length < 10) {
      setErrorMessage('Password must be at least 10 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please re-enter.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/v1/admin/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(data.error || 'Failed to reset password. The link may have expired or already been consumed.');
        return;
      }

      setSuccessMessage('Password reset successfully. You may now sign in with your new credentials.');
    } catch (err) {
      console.error('Reset password submission error:', err);
      setErrorMessage('An unexpected error occurred. Please verify your connection.');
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
            Establish Credentials
          </p>
        </div>

        <Card className="border-gold/35">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl sm:text-2xl font-display font-bold">Establish New Password</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">
              Choose a strong, unique access key containing at least 10 characters.
            </p>
          </CardHeader>
          <CardContent>
            {successMessage ? (
              <div className="space-y-4">
                <Alert variant="info">
                  <AlertTitle>Reset Successful</AlertTitle>
                  <AlertDescription>{successMessage}</AlertDescription>
                </Alert>
                <div className="pt-2 text-center">
                  <Link href="/admin/login">
                    <Button variant="primary" className="w-full">
                      Proceed to Sign In
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <Alert variant="destructive">
                    <AlertTitle>Reset Failed</AlertTitle>
                    <AlertDescription>{errorMessage}</AlertDescription>
                  </Alert>
                )}

                {!token && (
                  <Alert variant="warning">
                    <AlertTitle>Token Required</AlertTitle>
                    <AlertDescription>
                      No reset token was found in the link. Please request a new recovery link from the login page.
                    </AlertDescription>
                  </Alert>
                )}

                <Input
                  label="New Access Password"
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={!token || isLoading}
                  required
                />

                <Input
                  label="Confirm New Password"
                  type="password"
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={!token || isLoading}
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={!token}
                  isLoading={isLoading}
                >
                  {isLoading ? 'Updating...' : 'Save New Password'}
                </Button>

                <div className="pt-2 text-center">
                  <Link
                    href="/admin/login"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    &larr; Cancel and Return to Login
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
