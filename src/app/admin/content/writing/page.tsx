import { ContentRepository } from '@/lib/database/repositories';
import { WritingManagementView } from '@/components/admin/WritingManagementView';

export const metadata = {
  title: 'Writing & Essays CMS | The Divine Heritage Admin',
};

export default async function AdminWritingCmsPage() {
  const articles = await ContentRepository.getArticles();

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Intellectual Discourse & Thought Leadership
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Writing & Essays Archive
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Administer published theological essays, thought leadership monographs, read times, and editorial manuscripts.
          </p>
        </div>
      </div>

      <WritingManagementView initialArticles={articles} />
    </div>
  );
}

