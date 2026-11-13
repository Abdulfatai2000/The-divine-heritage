import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy — The Divine Heritage',
  description: 'How The Divine Heritage collects and uses your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        intro="How The Divine Heritage collects, protects, and handles your personal information."
      />
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-foreground/90 leading-relaxed text-base sm:text-lg">
        <p>
          We collect the details you provide at checkout or through our contact form — your name, email,
          phone number, and delivery address — exclusively to process your orders, fulfill book shipments,
          and respond to inquiries.
        </p>
        <p>
          Payments are securely processed through Paystack. We never see, handle, or store your sensitive
          card numbers or financial credentials on our servers.
        </p>
        <p>
          We do not sell, rent, or trade your personal information to third parties. You may request to review,
          correct, or delete your personal data at any time by contacting{' '}
          <Link href="/contact" className="text-gold underline hover:text-gold/80">
            office@thedivineheritage.com
          </Link>
          .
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

