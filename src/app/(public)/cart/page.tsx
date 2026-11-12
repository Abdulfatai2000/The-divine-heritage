import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Shopping Cart',
};

export default function CartPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
        Your Cart
      </h1>

      <div className="mt-8">
        <Card className="p-12 text-center">
          <p className="text-muted-foreground text-sm">
            Your shopping cart is currently empty.
          </p>
          <div className="mt-6">
            <Link href="/store">
              <Button>Browse The Store</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
