import { PageHeader } from '@/components/site/PageHeader';
import { LegalDocument } from '@/components/site/LegalDocument';

export const metadata = {
  title: 'Privacy Policy — The Divine Heritage',
  description: 'How The Divine Heritage collects and uses your personal information.',
};

export default function PrivacyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title={
          <>
            Privacy <em className="font-normal italic text-gold-soft">policy</em>
          </>
        }
        intro="How The Divine Heritage collects, protects, and handles your personal information."
      />
      <LegalDocument
        note="Draft policy — being finalised. Final wording will be published once confirmed."
        sections={[
          {
            heading: 'What we collect',
            paragraphs: [
              'We collect the details you provide at checkout or through our contact form — your name, email, phone number, and delivery address — exclusively to process your orders, fulfil book shipments, and respond to enquiries.',
            ],
          },
          {
            heading: 'Payments',
            paragraphs: [
              'Payments are processed through Paystack. We never see, handle, or store your card numbers or financial credentials on our servers.',
            ],
          },
          {
            heading: 'Your information, your say',
            paragraphs: [
              'We do not sell, rent, or trade your personal information to third parties. You may request to review, correct, or delete your personal data at any time by writing to us through the contact page.',
            ],
          },
        ]}
      />
    </div>
  );
}
