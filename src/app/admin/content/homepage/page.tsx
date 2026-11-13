import { ContentRepository, ProductRepository } from '@/lib/database/repositories';
import { HomepageCmsForm } from '@/components/admin/HomepageCmsForm';

export const metadata = {
  title: 'Homepage CMS Editor | The Divine Heritage Admin',
};

export default async function AdminHomepageCmsPage() {
  const homepage = await ContentRepository.getHomepage();
  const allProducts = await ProductRepository.getAll();
  const books = allProducts.filter((p) => p.isbn || p.category !== 'General Merchandise');
  const works = await ContentRepository.getPortfolio();

  return (
    <div className="py-2">
      <HomepageCmsForm
        initialContent={homepage}
        availableBooks={books}
        availableWorks={works}
      />
    </div>
  );
}

