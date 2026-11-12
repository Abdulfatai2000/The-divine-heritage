import { SITE_CONFIG } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'About Mr Emmanuel',
  description: 'Learn about the life, vision, and ministry of Mr Emmanuel.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          Biography & Legacy
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          About Mr Emmanuel
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Author, speaker, minister, and mentor dedicated to divine excellence and generational impact.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6 text-foreground leading-relaxed">
          <p>
            Welcome to <strong>{SITE_CONFIG.name}</strong>, the official platform established by Mr Emmanuel
            to preserve, articulate, and disseminate principles of divine heritage, transformational leadership,
            and eternal truth.
          </p>
          <p>
            The platform serves as the central digital home for his published works, thought leadership,
            and approved educational initiatives. Detailed biographical milestones and personal narrative
            will be updated with official copy approved by Mr Emmanuel.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base uppercase tracking-wider">Pillars of Work</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>
                <strong>Focus Areas:</strong> Authorship, Leadership Development, Spiritual Formation, Generational Stewardship.
              </p>
              <p className="text-xs text-muted-foreground italic">
                Official biographical narrative will be updated upon stakeholder review.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
