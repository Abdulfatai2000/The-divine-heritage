import { notFound } from 'next/navigation';
import { OrderRepository, NewsletterRepository } from '@/lib/database/repositories';
import { CustomerProfileView } from '@/components/admin/CustomerProfileView';
import { CustomerSummary } from '@/components/admin/CustomersManagementTable';

export const metadata = {
  title: 'Patron Profile | The Divine Heritage Admin',
};

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const orders = await OrderRepository.getAll();
  const subscribers = await NewsletterRepository.getAll();

  // Find all orders for this customer ID
  const matchingOrders = orders.filter(
    (o) => `cust-${o.customerEmail.toLowerCase().trim().replace(/[^a-z0-9]/g, '')}` === id
  );

  if (matchingOrders.length === 0) {
    notFound();
  }

  const first = matchingOrders[0];
  const emailKey = first.customerEmail.toLowerCase().trim();
  const isSubscribed = subscribers.some(
    (s) => s.email.toLowerCase() === emailKey && s.status === 'SUBSCRIBED'
  );

  const totalSpend = matchingOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  const customerSummary: CustomerSummary = {
    id,
    name: first.customerName,
    email: first.customerEmail,
    phone: first.customerPhone,
    city: first.shippingAddress.city,
    totalOrders: matchingOrders.length,
    totalSpend,
    isNewsletterSubscribed: isSubscribed,
    lastOrderDate: matchingOrders[0].createdAt,
  };

  return (
    <div className="py-2">
      <CustomerProfileView
        customer={customerSummary}
        orders={matchingOrders}
      />
    </div>
  );
}

