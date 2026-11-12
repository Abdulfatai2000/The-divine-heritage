import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const metadata = {
  title: 'Secure Checkout',
};

export default function CheckoutPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-6">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          Paystack Protected
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight">
          Secure Checkout
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input label="First Name" placeholder="First name" required />
                <Input label="Last Name" placeholder="Last name" required />
              </div>
              <Input label="Email Address" type="email" placeholder="order@example.com" required />
              <Input label="Phone Number" type="tel" placeholder="+234..." />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Shipping Destination</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input label="Delivery Address" placeholder="Street address" required />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Input label="City" placeholder="City" required />
                <Input label="State" placeholder="State" required />
                <Input label="Postal Code" placeholder="Postal Code" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₦0.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span>Calculated at next step</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-bold">
                <span>Total</span>
                <span className="text-primary font-serif">₦0.00</span>
              </div>
              <Button className="w-full mt-4" size="lg">
                Proceed with Paystack
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
