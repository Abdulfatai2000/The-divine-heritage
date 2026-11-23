import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Terms of Sale — The Divine Heritage',
  description: 'Terms governing book orders, fulfillment, and customer service on The Divine Heritage.',
};

export default function TermsPage() {
  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="Legal"
        title="Terms of Sale"
        intro="Terms governing the purchase and fulfillment of books and items from The Divine Heritage."
      />
      <div className="section bg-background">
        <Container size="narrow" className="space-y-6 text-foreground/90 leading-relaxed text-body">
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
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>View Complete Governance Framework</span>
            </Link>
          </div>
        </Container>
      </div>
    </div>
  );
}
