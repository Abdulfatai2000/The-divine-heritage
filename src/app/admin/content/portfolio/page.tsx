import { ContentRepository } from '@/lib/database/repositories';
import { PortfolioManagementView } from '@/components/admin/PortfolioManagementView';

export const metadata = {
  title: 'Creative Portfolio CMS | The Divine Heritage Admin',
};

export default async function AdminPortfolioCmsPage() {
  const works = await ContentRepository.getPortfolio();

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Creative Direction & Works
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Portfolio & Creative Engagements
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Administer campaigns, brand design projects, cover art, and visual identity works displayed on the public website.
          </p>
        </div>
      </div>

      <PortfolioManagementView initialWorks={works} />
    </div>
  );
}

