import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';

export const metadata = {
  title: 'Achievements & Honours',
  description: 'Honours, awards, recognitions, and milestone accomplishments of Mr Emmanuel.',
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
          Documenting milestones, citations, and recognition of enduring contributions.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <span className="font-serif text-xs font-bold text-primary uppercase">Milestone Recognition</span>
            <CardTitle className="mt-1 text-lg">Distinguished Leadership Citation</CardTitle>
            <CardDescription>
              Conferred in acknowledgment of visionary leadership and educational philanthropy.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
