import { notFound } from 'next/navigation';
import { ProductRepository } from '@/lib/database/repositories';
import { ProductForm } from '@/components/admin/ProductForm';

export const metadata = {
  title: 'Edit Product | The Divine Heritage Admin',
};

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await ProductRepository.getById(id);

  if (!product) {
    notFound();
  }

  const categories = await ProductRepository.getCategories();

  return (
    <div className="py-2">
      <ProductForm initialData={product} categories={categories} />
    </div>
  );
}

