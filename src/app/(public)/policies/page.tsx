import { PageHeader } from '@/components/site/PageHeader';
import { LegalDocument } from '@/components/site/LegalDocument';
import { PLATFORM_POLICIES } from '@/features/policies/data/policies-data';

export const metadata = {
  title: 'Policies — The Divine Heritage',
  description: 'Privacy, terms, delivery, refunds and fulfilment at The Divine Heritage.',
};

export default function PoliciesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Policies"
        title={
          <>
            The small print, <em className="font-normal italic text-gold-soft">in plain sight</em>
          </>
        }
        intro="How orders, delivery, refunds and your information are handled. These policies are being finalised and will be confirmed before the store opens in earnest."
      />
      <LegalDocument
        note="Draft policies — November 2026. Final wording will be published once confirmed with Mr Emmanuel."
        sections={PLATFORM_POLICIES.map((policy) => ({
          heading: policy.title,
          paragraphs: [policy.summary, ...policy.paragraphs],
        }))}
      />
    </div>
  );
}
