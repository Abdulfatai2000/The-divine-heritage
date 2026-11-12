import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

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

      <div className="mt-12">
        <Card className="border-dashed p-8 text-center">
          <CardHeader>
            <span className="font-serif text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Publications Pending
            </span>
            <CardTitle className="mt-2 text-lg">Author Articles & Reflections</CardTitle>
            <CardDescription className="max-w-lg mx-auto">
              Curated essays, articles, and thought leadership releases will be published here upon editorial approval.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            No simulated articles or draft discourses are displayed.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
