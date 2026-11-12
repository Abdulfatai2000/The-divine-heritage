import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Achievements & Honours',
  description: 'Verified honours, awards, and milestone accomplishments of Mr Emmanuel.',
};

export default function AchievementsPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          Recognitions & Milestones
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Achievements & Honours
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Official repository of verified milestones, citations, and awards.
        </p>
      </div>

      <div className="mt-12">
        <Card className="border-dashed p-8 text-center">
          <CardHeader>
            <span className="font-serif text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Content Inventory Pending
            </span>
            <CardTitle className="mt-2 text-lg">Verified Honours & Milestones</CardTitle>
            <CardDescription className="max-w-lg mx-auto">
              In accordance with platform authenticity standards, official achievements, citations,
              and conferring bodies will be published upon stakeholder confirmation.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            No simulated achievements are displayed.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
