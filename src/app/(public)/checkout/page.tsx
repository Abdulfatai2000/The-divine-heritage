'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { naira } from '@/data/catalog';
import { NIGERIAN_STATES, priceOrder } from '@/lib/pricing';
import { PageHeader } from '@/components/site/PageHeader';

export default function CheckoutPage() {
  const { lines } = useCart();
  const [state, setState] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  let priced: ReturnType<typeof priceOrder> | null = null;
  try {
    priced = lines.length ? priceOrder(lines, state || null) : null;
  } catch {
    priced = null;
  }

  const field =
    'w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold';

  if (!priced || lines.length === 0) {
    return (
      <div className="pb-24">
        <PageHeader
          eyebrow="Checkout"
          title={
            <>
              Your cart is <em className="text-gold italic">empty</em>
            </>
          }
          intro="Please select publications or items from our catalogue before proceeding to checkout."
        />
        <div className="mx-auto max-w-xl px-6 py-20 text-center">
          <Link
            href="/books"
            className="inline-flex items-center gap-2 rounded-none bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Browse the Books
            <ArrowRight className="h-4 w-4 text-gold" />
          </Link>
        </div>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setBusy(true);

    const f = new FormData(e.currentTarget);
    const fullName = String(f.get('name') || '').trim();
    const nameParts = fullName.split(' ');
    const firstName = nameParts[0] || 'Customer';
    const lastName = nameParts.slice(1).join(' ') || 'Client';

    const payload = {
      email: String(f.get('email') || '').trim(),
      name: fullName,
      firstName,
      lastName,
      phone: String(f.get('phone') || '').trim(),
      items: lines.map((l) => ({ slug: l.slug, quantity: l.qty })),
      shippingAddress: {
        addressLine1: String(f.get('address') || '').trim(),
        city: String(f.get('city') || '').trim(),
        state: String(f.get('state') || '').trim(),
        country: 'Nigeria',
      },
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
    <div className="pb-24">
      <PageHeader
        eyebrow="Checkout"
        title={
          <>
            Delivery & <em className="text-gold italic">payment</em>
          </>
        }
        intro="Provide your delivery details. All transactions are securely routed through Paystack."
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-5">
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
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={busy || !state}
              className="flex w-full items-center justify-center gap-2.5 rounded-none bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60 transition-colors"
            >
              <Lock className="h-4 w-4 text-gold" />
              {busy
                ? 'Connecting to Paystack…'
                : !state
                ? 'Select a delivery state to continue'
                : `Pay ${naira(priced.total)} Securely`}
            </button>
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" />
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
        <aside className="h-fit rounded-lg border border-border bg-card p-6 md:col-span-2 shadow-sm">
          <p className="eyebrow">Order Summary</p>
          <ul className="mt-4 space-y-3 text-sm divide-y divide-border/60">
            {priced.items.map((i) => (
              <li key={i.slug} className="flex justify-between gap-4 pt-3 first:pt-0">
                <span className="text-foreground">
                  {i.title} <strong className="font-mono font-normal text-muted-foreground">× {i.qty}</strong>
                </span>
                <span className="font-mono font-medium text-primary">{naira(i.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="font-mono text-foreground">{naira(priced.subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Delivery</span>
              <span className="font-mono text-foreground">
                {state ? naira(priced.deliveryFee) : 'Select state above'}
              </span>
            </div>
            <div className="flex justify-between pt-3 font-serif text-2xl text-primary border-t border-border/80">
              <span>Total</span>
              <span className="font-mono font-bold text-primary">{naira(priced.total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
