import { notFound } from 'next/navigation';
import { ProductRepository } from '@/lib/database/repositories';
import { ProductForm } from '@/components/admin/ProductForm';

export const metadata = {
  title: 'Edit Book | The Divine Heritage Admin',
};

const BOOK_CATEGORIES = [
  'Purpose & Leadership',
  'Purpose & Wealth',
  'Faith',
  'Devotional',
  'Memoir',
  'Fiction',
];

export default async function EditBookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await ProductRepository.getById(id);

  if (!product) {
    notFound();
  }

  const existingCats = await ProductRepository.getCategories();
  const allCats = Array.from(new Set([...BOOK_CATEGORIES, ...existingCats]));

  return (
    <div className="py-2">
      <ProductForm initialData={product} categories={allCats} />
    </div>
  );
}

