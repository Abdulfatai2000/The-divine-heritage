'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock, ShieldCheck, AlertCircle } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { priceOrder, NIGERIAN_STATES } from '@/lib/pricing';
import { naira } from '@/data/catalog';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';

export default function CheckoutPage() {
  const { lines } = useCart();
  const [state, setState] = useState<string>('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const field =
    'w-full min-h-[44px] rounded border border-input bg-card px-4 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-1 focus:ring-gold';

  if (lines.length === 0) {
    return (
      <div className="font-sans">
        <PageHeader
          eyebrow="Checkout"
          title="Your selection is empty"
          intro="Please add items to your cart before proceeding to checkout."
        />
        <div className="section bg-background">
          <Container size="default" className="text-center">
            <Link
              href="/books"
              className="inline-flex min-h-[44px] items-center rounded bg-primary px-7 py-3 text-btn font-semibold text-primary-foreground hover:bg-primary-hover uppercase tracking-[0.08em] shadow-sm transition-colors"
            >
              Browse the Books
            </Link>
          </Container>
        </div>
      </div>
    );
  }

  const priced = priceOrder(lines, state || null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setBusy(true);

    const fd = new FormData(e.currentTarget);
    const payload = {
      customer: {
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
      },
      shippingAddress: {
        street: String(fd.get('address') || '').trim(),
        city: String(fd.get('city') || '').trim(),
        state: String(fd.get('state') || '').trim(),
        country: 'Nigeria',
      },
      items: lines.map((l) => ({ slug: l.slug, quantity: l.qty })),
    };

    try {
      const res = await fetch('/api/v1/checkout/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success && data.authorizationUrl) {
        window.location.href = data.authorizationUrl;
        return;
      }

      setError(data.error || 'Failed to initialize payment. Please verify your details.');
    } catch {
      setError('A network error occurred. Please verify your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="Checkout"
        title={
          <>
            Delivery & <em className="text-gold italic font-serif">payment</em>
          </>
        }
        intro="Provide your delivery details. All transactions are securely routed through Paystack."
      />

      <div className="section bg-background">
        <Container size="wide" className="grid gap-12 md:grid-cols-5">
          {/* Checkout Form */}
          <form onSubmit={onSubmit} className="space-y-6 md:col-span-3" noValidate>
            <div>
              <p className="eyebrow">Your Details</p>
              <div className="mt-4 space-y-4">
                <input
                  name="name"
                  required
                  minLength={2}
                  placeholder="Full name *"
                  className={field}
                  autoComplete="name"
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email address *"
                    className={field}
                    autoComplete="email"
                  />
                  <input
                    name="phone"
                    type="tel"
                    required
                    minLength={7}
                    placeholder="Phone number *"
                    className={field}
                    autoComplete="tel"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <p className="eyebrow">Delivery Address</p>
              <div className="mt-4 space-y-4">
                <input
                  name="address"
                  required
                  minLength={5}
                  placeholder="Street address *"
                  className={field}
                  autoComplete="street-address"
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    name="city"
                    required
                    minLength={2}
                    placeholder="City / Town *"
                    className={field}
                    autoComplete="address-level2"
                  />
                  <select
                    name="state"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className={field}
                  >
                    <option value="" disabled>
                      Select state *
                    </option>
                    {NIGERIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-3 rounded border border-destructive/40 bg-destructive/10 p-4 text-xs text-destructive">
                <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{error}</span>
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={busy || !state}
                className="flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded bg-primary px-8 py-3 text-btn font-semibold text-primary-foreground uppercase tracking-[0.08em] shadow-sm hover:bg-primary-hover disabled:opacity-60 transition-colors cursor-pointer select-none"
              >
                <Lock className="h-4 w-4 text-gold" strokeWidth={1.5} />
                <span>
                  {busy
                    ? 'Connecting to Paystack…'
                    : !state
                    ? 'Select a delivery state to continue'
                    : `Pay ${naira(priced.total)} Securely`}
                </span>
              </button>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-brass" strokeWidth={1.5} />
                  Paystack 256-bit encryption
                </span>
                <span>
                  By paying you agree to our{' '}
                  <Link href="/terms" className="underline hover:text-foreground">
                    terms of sale
                  </Link>
                  .
                </span>
              </div>
            </div>
          </form>

          {/* Order Summary Sidebar */}
          <aside className="h-fit rounded border border-border bg-card p-6 md:col-span-2 shadow-subtle">
            <p className="eyebrow">Order Summary</p>
            <ul className="mt-4 space-y-3 text-sm divide-y divide-border/60">
              {priced.items.map((i) => (
                <li key={i.slug} className="flex justify-between gap-4 pt-3 first:pt-0">
                  <span className="text-foreground">
                    {i.title} <strong className="font-normal text-muted-foreground">× {i.qty}</strong>
                  </span>
                  <span className="price font-medium text-primary lining-nums tabular-nums">{naira(i.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="price text-foreground lining-nums tabular-nums">{naira(priced.subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery</span>
                <span className="price text-foreground lining-nums tabular-nums">
                  {state ? naira(priced.deliveryFee) : 'Select state above'}
                </span>
              </div>
              <div className="flex justify-between pt-3 font-serif text-2xl text-primary border-t border-border/80">
                <span>Total</span>
                <span className="price font-bold text-primary lining-nums tabular-nums">{naira(priced.total)}</span>
              </div>
            </div>
          </aside>
        </Container>
      </div>
    </div>
  );
}
