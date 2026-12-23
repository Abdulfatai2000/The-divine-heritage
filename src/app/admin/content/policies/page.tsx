import { ContentRepository } from '@/lib/database/repositories';
import { PoliciesManagementView } from '@/components/admin/PoliciesManagementView';

export const metadata = {
  title: 'Legal Policies & Compliance CMS | The Divine Heritage Admin',
};

export default async function AdminPoliciesCmsPage() {
  const policies = await ContentRepository.getPolicies();

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Legal Architecture & Compliance
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Institutional Policies & Governance
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Administer customer terms of sale, privacy principles, digital refund guidelines, and courier shipping provisions.
          </p>
        </div>
      </div>

      <PoliciesManagementView initialPolicies={policies} />
    </div>
  );
}

