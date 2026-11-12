import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';

export const metadata = {
  title: 'Writing & Thought Leadership',
  description: 'Articles, essays, and spiritual discourses authored by Mr Emmanuel.',
};

export default function WritingPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          Essays & Articles
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Writing & Discourses
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Dispatches and commentary addressing spiritual conviction, governance, and purpose.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <span className="text-xs text-muted-foreground">5 min read</span>
            <CardTitle className="mt-1 text-xl">The Architecture of Enduring Legacy</CardTitle>
            <CardDescription className="line-clamp-3">
              An exposition on laying generational foundations anchored upon truth, integrity, and spiritual stewardship.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
