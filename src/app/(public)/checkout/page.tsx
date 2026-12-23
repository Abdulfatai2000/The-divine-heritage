'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Lock } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { priceOrder, NIGERIAN_STATES } from '@/lib/pricing';
import { naira } from '@/data/catalog';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { Alert } from '@/components/ui/Alert';

export default function CheckoutPage() {
  const { lines } = useCart();
  const [state, setState] = useState<string>('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (lines.length === 0) {
    return (
      <div>
        <PageHeader
          eyebrow="Checkout"
          title={
            <>
              Your selection is <span className="text-gradient">empty</span>
            </>
          }
          intro="Add a book or two, then return here to complete your order."
        />
        <section className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
          <Container size="narrow" className="relative z-[2] py-20 text-center">
            <div
              aria-hidden="true"
              className="clip-tag mx-auto flex h-16 w-16 items-center justify-center bg-gradient-to-br from-primary to-gold font-display text-xl font-bold tracking-[0.14em] text-white shadow-glow"
            >
              DH
            </div>
            <p className="mx-auto mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              Nothing is waiting to be paid for yet.
            </p>
            <Link href="/books" className="btn btn-primary mt-8">
              Browse the books
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Container>
        </section>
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
      const data: unknown = await res.json().catch(() => null);
      const record =
        typeof data === 'object' && data !== null ? (data as Record<string, unknown>) : {};
      if (res.ok && record.success === true && typeof record.authorizationUrl === 'string') {
        window.location.href = record.authorizationUrl;
        return;
      }
      setError(
        typeof record.error === 'string'
          ? record.error
          : 'Payment could not be started. Please check your details and try again.'
      );
    } catch {
      setError('Payment could not be started. Please check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Checkout"
        title={
          <>
            Delivery &amp; <span className="text-gradient">payment</span>
          </>
        }
        intro="Your details, then payment through Paystack. Prices are confirmed on our server before you pay."
      />

      <section className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] py-16 md:py-24">
          <div className="grid gap-14 lg:grid-cols-12">
            <form onSubmit={onSubmit} className="clip-corner border border-primary/15 bg-card p-7 shadow-card sm:p-10 lg:col-span-7">
              <fieldset>
                <legend className="flex items-baseline gap-4">
                  <span className="font-display font-bold uppercase tracking-tight text-lg text-brass">01</span>
                  <span className="font-display font-bold uppercase tracking-tight text-3xl">Your details</span>
                </legend>
                <div className="mt-8 space-y-6">
                  <div>
                    <label htmlFor="checkout-name" className="field-label">Full name</label>
                    <input
                      id="checkout-name"
                      name="name"
                      required
                      minLength={2}
                      autoComplete="name"
                      className="field-input"
                    />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="checkout-email" className="field-label">Email address</label>
                      <input
                        id="checkout-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="field-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-phone" className="field-label">Phone number</label>
                      <input
                        id="checkout-phone"
                        name="phone"
                        type="tel"
                        required
                        minLength={7}
                        autoComplete="tel"
                        className="field-input"
                      />
                    </div>
                  </div>
                </div>
              </fieldset>

              <fieldset className="mt-14 border-t border-border pt-10">
                <legend className="flex items-baseline gap-4">
                  <span className="font-display font-bold uppercase tracking-tight text-lg text-brass">02</span>
                  <span className="font-display font-bold uppercase tracking-tight text-3xl">Delivery address</span>
                </legend>
                <div className="mt-8 space-y-6">
                  <div>
                    <label htmlFor="checkout-address" className="field-label">Street address</label>
                    <input
                      id="checkout-address"
                      name="address"
                      required
                      minLength={5}
                      autoComplete="street-address"
                      className="field-input"
                    />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="checkout-city" className="field-label">City / town</label>
                      <input
                        id="checkout-city"
                        name="city"
                        required
                        minLength={2}
                        autoComplete="address-level2"
                        className="field-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-state" className="field-label">State</label>
                      <select
                        id="checkout-state"
                        name="state"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="field-input"
                      >
                        <option value="" disabled>
                          Select state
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
              </fieldset>

              {error && (
                <Alert variant="destructive" className="mt-10">
                  {error}
                </Alert>
              )}

              <div className="mt-12 border-t border-border pt-8">
                <button
                  type="submit"
                  disabled={busy || !state}
                  className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto"
                >
                  <Lock className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  {busy
                    ? 'Connecting to Paystack…'
                    : !state
                      ? 'Select a delivery state to continue'
                      : `Pay ${naira(priced.total)} with Paystack`}
                </button>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  You will complete payment on Paystack&apos;s own page; card
                  details never touch this site. By paying you agree to our{' '}
                  <Link href="/terms" className="text-brass underline underline-offset-4 transition duration-300 hover:text-foreground">
                    terms of sale
                  </Link>
                  .
                </p>
              </div>
            </form>

            <aside className="lg:col-span-5">
              <div className="aurora grid-overlay clip-corner relative text-ink-foreground shadow-editorial overflow-hidden p-8 sm:p-10 lg:sticky lg:top-32">
                <div className="relative z-[2]">
                  <p className="eyebrow">Order summary</p>
                  <ul className="mt-7">
                    {priced.items.map((i) => (
                      <li
                        key={i.slug}
                        className="flex items-baseline justify-between gap-5 border-b border-ink-foreground/12 py-5"
                      >
                        <span>
                          <span className="block font-display font-bold uppercase tracking-tight text-xl leading-tight">{i.title}</span>
                          <span className="mt-1 block font-medium text-ink-foreground/60">
                            Quantity {i.qty}
                          </span>
                        </span>
                        <span className="font-display font-bold uppercase tracking-tight text-xl tabular-nums">{naira(i.lineTotal)}</span>
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-7 space-y-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-ink-foreground/70">Subtotal</dt>
                      <dd className="tabular-nums">{naira(priced.subtotal)}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-ink-foreground/70">Delivery</dt>
                      <dd className="tabular-nums">
                        {state ? naira(priced.deliveryFee) : 'Select a state'}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-t border-gold/40 pt-6">
                      <dt className="font-display font-bold uppercase tracking-tight text-2xl">Total</dt>
                      <dd className="font-display font-bold uppercase tracking-tight text-3xl tabular-nums text-gold-soft">
                        {naira(priced.total)}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-7 font-medium leading-relaxed text-ink-foreground/65">
                    Final prices are confirmed on our server when payment begins.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
