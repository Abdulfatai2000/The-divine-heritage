import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Official Store',
  description: 'Purchase books, merchandise, study guides, and digital resources.',
};

export default function StorePage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          E-Commerce & Resources
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          The Heritage Store
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Securely order physical volumes and instant digital editions powered by Paystack.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2 border-b border-border pb-4">
        <Button variant="primary" size="sm">All Items</Button>
        <Button variant="outline" size="sm">Books</Button>
        <Button variant="outline" size="sm">Digital Downloads</Button>
        <Button variant="outline" size="sm">Programmes</Button>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <div className="aspect-[4/3] w-full bg-muted flex items-center justify-center p-6 text-center text-muted-foreground">
            <span className="font-serif text-sm tracking-wider uppercase">Product Asset Preview</span>
          </div>
          <CardHeader>
            <CardTitle>Catalogue Inventory</CardTitle>
            <CardDescription>
              Catalogue items are managed securely via the administrative back-office.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-serif text-lg font-bold text-primary">₦0.00</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
