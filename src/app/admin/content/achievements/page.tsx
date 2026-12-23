import { ContentRepository } from '@/lib/database/repositories';
import { AchievementsManagementView } from '@/components/admin/AchievementsManagementView';

export const metadata = {
  title: 'Achievements & Honours CMS | The Divine Heritage Admin',
};

export default async function AdminAchievementsCmsPage() {
  const achievements = await ContentRepository.getAchievements();

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Milestones & Credentials
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Achievements & Honours Archive
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Administer institutional citations, honors, academic milestones, and archival credential references.
          </p>
        </div>
      </div>

      <AchievementsManagementView initialAchievements={achievements} />
    </div>
  );
}

