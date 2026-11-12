import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Policies, Terms & Privacy',
};

export default function PoliciesPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div>
        <h1 className="font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
          Platform Policies & Terms
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last revised: November 2026. Official terms governing purchases and digital downloads on The Divine Heritage.
        </p>
      </div>

      <section id="terms" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>1. Terms of Service</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground space-y-2">
            <p>
              By accessing The Divine Heritage platform, you agree to comply with all applicable laws and regulations.
              All intellectual property, literary materials, and media belong exclusively to Mr Emmanuel.
            </p>
          </CardContent>
        </Card>
      </section>

      <section id="shipping" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>2. Shipping & Digital Product Delivery</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground space-y-2">
            <p>
              <strong>Digital Delivery:</strong> Digital products (PDF, ePub) are delivered instantly via secure, expirable
              download links generated upon successful Paystack payment confirmation.
            </p>
            <p>
              <strong>Physical Shipping:</strong> Physical book orders are dispatched via registered logistics couriers.
              Tracking references are provided upon dispatch.
            </p>
          </CardContent>
        </Card>
      </section>

      <section id="privacy" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>3. Privacy Policy</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground space-y-2">
            <p>
              We treat your contact details and order data with strict confidentiality. Payment processing is managed
              securely via Paystack. We never store debit or credit card details on our servers.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
