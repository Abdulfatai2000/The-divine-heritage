import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const metadata = {
  title: 'Contact & Speaking Enquiries',
  description: 'Submit speaking invitations, media enquiries, or general messages to Mr Emmanuel.',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8 text-center">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          Official Inquiries
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Contact & Engagements
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          Submit invitations for keynote speaking, ministerial consultations, or publications inquiries.
        </p>
      </div>

      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Send an Enquiry</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Input label="Full Name" placeholder="Your name" required />
                <Input label="Email Address" type="email" placeholder="name@example.com" required />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Enquiry Type
                </label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <option value="GENERAL">General Message</option>
                  <option value="SPEAKING_INVITATION">Keynote / Speaking Invitation</option>
                  <option value="BOOK_ORDER">Bulk Publication Order</option>
                  <option value="PROGRAMME_INQUIRY">Programme / Mentorship Inquiry</option>
                </select>
              </div>
              <Input label="Subject" placeholder="Brief summary of your inquiry" required />
              <div className="space-y-1.5">
                <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Provide complete details regarding the occasion, proposed dates, and venue..."
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Transmit Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
