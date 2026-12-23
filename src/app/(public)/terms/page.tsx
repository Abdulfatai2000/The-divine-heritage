import { PageHeader } from '@/components/site/PageHeader';
import { LegalDocument } from '@/components/site/LegalDocument';

export const metadata = {
  title: 'Terms of Sale — The Divine Heritage',
  description: 'Terms governing book orders and fulfilment on The Divine Heritage.',
};

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title={
          <>
            Terms of <em className="font-normal italic text-gold-soft">sale</em>
          </>
        }
        intro="Terms governing the purchase and fulfilment of books and items from The Divine Heritage."
      />
      <LegalDocument
        note="Draft terms — being finalised. Final wording, including delivery timelines, will be published once confirmed."
        sections={[
          {
            heading: 'Prices',
            paragraphs: [
              'All prices are quoted in Nigerian Naira (₦). Applicable delivery rates are shown at checkout before payment is authorised.',
            ],
          },
          {
            heading: 'Order confirmation',
            paragraphs: [
              'An order is confirmed once payment has been verified through Paystack. Keep your order reference — it is the surest way for us to find your order.',
            ],
          },
          {
            heading: 'Damaged or defective books',
            paragraphs: [
              'If a book arrives damaged or with a binding defect, write to us through the contact page with your order reference and we will arrange a replacement or refund.',
            ],
          },
        ]}
      />
    </div>
  );
}
