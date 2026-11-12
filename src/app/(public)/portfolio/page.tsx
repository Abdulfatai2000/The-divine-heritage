import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';

export const metadata = {
  title: 'Portfolio & Engagements',
  description: 'Speaking portfolio, ministerial mandates, and initiatives led by Mr Emmanuel.',
};

export default function PortfolioPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          Keynote & Engagements
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Portfolio & Engagements
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          A documented record of speaking appearances, conferences, and milestone initiatives.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        <Card>
          <div className="aspect-video w-full bg-muted flex items-center justify-center p-6 text-center text-muted-foreground">
            <span className="font-serif text-xs tracking-wider uppercase">Event Visual Asset</span>
          </div>
          <CardHeader>
            <span className="text-xs text-primary font-semibold">Speaking Mandate</span>
            <CardTitle className="mt-1 text-lg">National Leadership Assembly</CardTitle>
            <CardDescription>
              Keynote address on integrity, strategic direction, and enduring institutions.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
