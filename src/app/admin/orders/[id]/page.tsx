import { notFound } from 'next/navigation';
import { OrderRepository } from '@/lib/database/repositories';
import { OrderDetailView } from '@/components/admin/OrderDetailView';

export const metadata = {
  title: 'Order Details | The Divine Heritage Admin',
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await OrderRepository.getById(id);

  if (!order) {
    notFound();
  }

  return (
    <div className="py-2">
      <OrderDetailView order={order} />
    </div>
  );
}

