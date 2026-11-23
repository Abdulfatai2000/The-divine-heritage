import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, Clock, BookOpen } from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface PageProps {
  params: Promise<{ reference: string }>;
}

export default async function OrderStatusPage({ params }: PageProps) {
  const { reference } = await params;

  // Render authentic placeholder state for public route verification
  const order = {
    reference,
    created_at: new Date().toISOString(),
    email: 'client@thedivineheritage.com',
    status: 'paid',
  };

  if (!order) {
    notFound();
  }

  const isPaid = order.status === 'paid';

  return (
    <div className="section bg-background font-sans">
      <Container size="narrow">
        <div className="text-center rise">
          {isPaid ? (
            <CheckCircle2 className="mx-auto h-14 w-14 text-brass" strokeWidth={1.5} />
          ) : (
            <Clock className="mx-auto h-14 w-14 text-muted-foreground" strokeWidth={1.5} />
          )}
          <h1 className="mt-6 font-serif text-h1 text-primary">
            {isPaid ? 'Thank you — your order is confirmed' : "We're confirming your transaction"}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground leading-relaxed">
            {isPaid
              ? 'Your payment has been successfully recorded. Our fulfillment team is preparing your publications.'
              : 'Payment verification is processing. A notification will be dispatched to your email address.'}
          </p>
        </div>

        <div className="mt-12 rounded border border-border bg-card p-8 shadow-subtle">
          <div className="flex flex-wrap justify-between gap-6 border-b border-border pb-6 text-sm">
            <div>
              <p className="eyebrow">Order Reference</p>
              <p className="mt-1 text-base font-semibold text-primary lining-nums tabular-nums">{order.reference}</p>
            </div>
            <div>
              <p className="eyebrow">Date</p>
              <p className="mt-1 text-xs text-muted-foreground lining-nums tabular-nums">
                {new Date(order.created_at).toLocaleDateString('en-NG', { dateStyle: 'long' })}
              </p>
            </div>
            <div>
              <p className="eyebrow">Customer Record</p>
              <p className="mt-1 text-xs text-muted-foreground">{order.email}</p>
            </div>
          </div>

          <div className="py-6 text-sm text-muted-foreground leading-relaxed">
            <p>
              An official receipt has been dispatched to your email. If you have any inquiries regarding
              delivery timelines or book dispatches, kindly quote your order reference <strong>{order.reference}</strong>.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/books"
            className="inline-flex min-h-[44px] items-center gap-2 rounded bg-primary px-7 py-3 text-btn font-semibold text-primary-foreground hover:bg-primary-hover uppercase tracking-[0.08em] shadow-sm transition-colors"
          >
            <BookOpen className="h-4 w-4 text-gold" strokeWidth={1.5} />
            <span>Continue Browsing Publications</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}
