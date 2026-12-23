import { ContentRepository } from '@/lib/database/repositories';
import { ProgrammesStagingView } from '@/components/admin/ProgrammesStagingView';

export const metadata = {
  title: 'Programmes & Fellowships Staging | The Divine Heritage Admin',
};

export default async function AdminProgrammesCmsPage() {
  const programmes = await ContentRepository.getProgrammes();

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-amber-500 uppercase">
            Internal Staging &bull; Not Public
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Mentorship Programmes & Curricula
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Internal curriculum staging for future fellowships and theological masterclasses. Strictly deferred from the public site.
          </p>
        </div>
      </div>

      <ProgrammesStagingView initialProgrammes={programmes} />
    </div>
  );
}

