import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy — The Divine Heritage',
  description: 'How The Divine Heritage collects and uses your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        intro="How The Divine Heritage collects, protects, and handles your personal information."
      />
      <div className="section bg-background">
        <Container size="narrow" className="space-y-6 text-foreground/90 leading-relaxed text-body">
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
            <Link href="/contact" className="text-brass underline hover:text-primary transition-colors">
              office@thedivineheritage.com
            </Link>
            .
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
