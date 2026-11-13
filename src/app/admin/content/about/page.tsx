import { ContentRepository } from '@/lib/database/repositories';
import { AboutCmsForm } from '@/components/admin/AboutCmsForm';

export const metadata = {
  title: 'About Page CMS Editor | The Divine Heritage Admin',
};

export default async function AdminAboutCmsPage() {
  const about = await ContentRepository.getAbout();

  return (
    <div className="py-2">
      <AboutCmsForm initialContent={about} />
    </div>
  );
}

