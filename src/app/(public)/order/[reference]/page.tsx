import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface PageProps {
  params: Promise<{ reference: string }>;
}

export const metadata = {
  title: 'Your order — The Divine Heritage',
  description: 'Order reference and next steps.',
};

/**
 * Order reference page. Payment/order records are not yet wired to a
 * database, so this page must not claim an order is paid or a receipt sent;
 * it presents the reference and the honest next steps.
 */
export default async function OrderStatusPage({ params }: PageProps) {
  const { reference } = await params;
  const decoded = decodeURIComponent(reference);

  return (
    <section className="grain grain-light relative overflow-hidden bg-background">
      <Container size="narrow" className="relative z-[2] py-20 md:py-28">
        <div className="rise text-center">
          <div
            aria-hidden="true"
            className="mx-auto flex h-16 w-16 items-center justify-center border border-gold font-serif text-2xl italic text-brass"
          >
            DH
          </div>
          <p className="eyebrow mt-9">Order reference</p>
          <h1 className="mt-5 font-serif text-h1">
            Thank you — keep this{' '}
            <em className="font-normal italic text-brass">reference</em>
          </h1>
          <p className="mx-auto mt-6 max-w-xl font-reading text-lg italic leading-relaxed text-muted-foreground">
            If you have just paid, your payment is verified with Paystack before
            your books are prepared. Confirmation will be sent to the email
            address you used at checkout.
          </p>
        </div>

        <div className="ledger-panel mt-14 p-8 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-6 border-b border-border pb-7">
            <div>
              <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-brass">
                Reference
              </p>
              <p className="mt-2 break-all font-serif text-2xl tabular-nums">{decoded}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-brass">
                Status
              </p>
              <p className="mt-2 font-serif text-2xl italic">Confirmation pending</p>
            </div>
          </div>

          <ol className="mt-8 space-y-6">
            {[
              'Payment is verified with Paystack — we never fulfil an order on an unverified payment.',
              'Once verified, confirmation is emailed to you and your books are prepared.',
              'Digital titles, where included, are delivered by secure link after verification.',
            ].map((step, i) => (
              <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-3">
                <span className="font-serif text-lg italic text-brass">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="leading-relaxed text-foreground/85">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-9 border-t border-border pt-7 font-reading italic leading-relaxed text-muted-foreground">
            Questions about this order? Quote your reference when you write to
            us, and we will find it quickly.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/books" className="btn btn-ink">
            Continue browsing
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn btn-line">
            Ask about this order
          </Link>
        </div>
      </Container>
    </section>
  );
}
