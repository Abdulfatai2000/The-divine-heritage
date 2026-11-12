import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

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
          Documented showcase of verified speaking appearances, conferences, and milestone initiatives.
        </p>
      </div>

      <div className="mt-12">
        <Card className="border-dashed p-8 text-center">
          <CardHeader>
            <span className="font-serif text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Content Inventory Pending
            </span>
            <CardTitle className="mt-2 text-lg">Speaking & Engagement Records</CardTitle>
            <CardDescription className="max-w-lg mx-auto">
              Selected keynotes, executive sessions, and initiatives will be catalogued here following
              content approval by Mr Emmanuel.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            No simulated engagement records are displayed.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
