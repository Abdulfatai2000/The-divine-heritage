import { ProductRepository } from '@/lib/database/repositories';
import { ProductForm } from '@/components/admin/ProductForm';

export const metadata = {
  title: 'Create Product | The Divine Heritage Admin',
};

export default async function NewProductPage() {
  const categories = await ProductRepository.getCategories();

  return (
    <div className="py-2">
      <ProductForm categories={categories} />
    </div>
  );
}

