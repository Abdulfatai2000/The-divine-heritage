import { ProductRepository } from '@/lib/database/repositories';
import { ProductForm } from '@/components/admin/ProductForm';

export const metadata = {
  title: 'Add Publication | The Divine Heritage Admin',
};

const BOOK_CATEGORIES = [
  'Purpose & Leadership',
  'Purpose & Wealth',
  'Faith',
  'Devotional',
  'Memoir',
  'Fiction',
];

export default async function NewBookPage() {
  const existingCats = await ProductRepository.getCategories();
  const allCats = Array.from(new Set([...BOOK_CATEGORIES, ...existingCats]));

  return (
    <div className="py-2">
      <ProductForm categories={allCats} />
    </div>
  );
}

