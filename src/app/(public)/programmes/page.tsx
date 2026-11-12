import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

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

      <div className="mt-12">
        <Card className="border-dashed p-8 text-center">
          <CardHeader>
            <span className="font-serif text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Programme Schedule Pending Confirmation
            </span>
            <CardTitle className="mt-2 text-lg">Leadership & Mentorship Offerings</CardTitle>
            <CardDescription className="max-w-lg mx-auto">
              Cohort details, curriculum outlines, and registration schedules are subject to stakeholder
              confirmation prior to initial launch.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            No simulated cohorts or unconfirmed registration intakes are displayed.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
