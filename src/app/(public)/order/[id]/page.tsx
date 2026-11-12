import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Order Status',
};

interface OrderPageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderStatusPage({ params }: OrderPageProps) {
  const { id } = await params;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          Order Verification
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
          Order Confirmation
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Reference ID: <span className="font-mono font-medium text-foreground">{id}</span>
        </p>
      </div>

      <div className="mt-10">
        <Card className="p-8 text-center space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-serif text-2xl font-bold">Thank You For Your Order</h2>
          <p className="max-w-md mx-auto text-sm text-muted-foreground">
            A confirmation receipt and digital download links (if applicable) have been transmitted to your email address via Brevo.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <Link href="/store">
              <Button variant="outline">Continue Shopping</Button>
            </Link>
            <Link href="/">
              <Button>Return Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
