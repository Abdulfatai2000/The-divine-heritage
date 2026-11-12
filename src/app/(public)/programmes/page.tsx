import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Programmes & Mentorship',
  description: 'Leadership development, cohorts, and training programmes by Mr Emmanuel.',
};

export default function ProgrammesPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          Empowerment & Formation
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Programmes & Mentorship
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Structured intensives designed to equip emerging and seasoned leaders with clarity and mastery.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <span className="font-serif text-xs font-bold text-primary uppercase tracking-wider">
              Upcoming Cohort
            </span>
            <CardTitle className="mt-2">Executive Mentorship Intensive</CardTitle>
            <CardDescription>
              A focused curriculum centered on governance, personal discipline, and spiritual architecture.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Registration opens periodically. Enquire to join the priority waitlist.
            </p>
            <Button variant="outline" size="sm">Register Interest</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
