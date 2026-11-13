import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Terms of Sale — The Divine Heritage',
  description: 'Terms governing book orders, fulfillment, and customer service on The Divine Heritage.',
};

export default function TermsPage() {
  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="Legal"
        title="Terms of Sale"
        intro="Terms governing the purchase and fulfillment of books and items from The Divine Heritage."
      />
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-foreground/90 leading-relaxed text-base sm:text-lg">
        <p>
          All prices are quoted in Nigerian Naira (₦) and include standard packing and documentation.
          Applicable delivery rates are computed transparently at checkout prior to final payment authorization.
        </p>
        <p>
          Orders are officially confirmed upon successful transaction verification through Paystack.
          Physical book shipments are typically dispatched within 2 to 5 business days within Nigeria.
        </p>
        <p>
          In the rare event that a book arrives damaged or contains binding defects, notify our desk within
          7 days with your verified order reference for an expedited replacement or refund.
        </p>
        <div className="pt-8 border-t border-border">
          <Link
            href="/policies"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            View Complete Governance Framework
          </Link>
        </div>
      </div>
    </div>
  );
}

