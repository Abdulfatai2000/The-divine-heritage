import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { PORTFOLIO_ITEMS } from '@/features/portfolio/data/portfolio-data';

interface PortfolioDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { slug } = await params;
  const item = PORTFOLIO_ITEMS.find((p) => p.slug === slug);

  if (!item) {
    return (
      <div className="py-16">
        <Container size="default">
          <Breadcrumbs
            items={[
              { label: 'Portfolio', href: '/portfolio' },
              { label: 'Engagement Detail' },
            ]}
            className="mb-8"
          />
          <Card className="p-8 text-center space-y-4">
            <h2 className="font-serif text-2xl font-bold">
              Engagement Record In Preparation
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Archival documentation and official retrospective for this entry are pending stakeholder review.
            </p>
            <div className="pt-4">
              <Link href="/portfolio">
                <Button variant="outline">
                  &larr; Return to Portfolio
                </Button>
              </Link>
            </div>
          </Card>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <Container size="default">
        <Breadcrumbs
          items={[
            { label: 'Portfolio', href: '/portfolio' },
            { label: item.title },
          ]}
          className="mb-8"
        />

        <article className="space-y-8">
          <header className="border-b border-border pb-8 space-y-4">
            <Badge variant="default">{item.category}</Badge>
            <h1 className="font-serif text-3xl font-extrabold sm:text-5xl text-foreground">
              {item.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {item.summary}
            </p>
          </header>

          <div className="prose prose-neutral dark:prose-invert max-w-none text-muted-foreground leading-relaxed space-y-4">
            <p>{item.description}</p>
          </div>

          <div className="pt-6 border-t border-border flex items-center justify-between">
            <Link href="/portfolio">
              <Button variant="outline" size="sm">
                &larr; Back to Portfolio
              </Button>
            </Link>
            <Link href="/contact?subject=Keynote+Inquiry">
              <Button size="sm">
                Inquire on Similar Engagements
              </Button>
            </Link>
          </div>
        </article>
      </Container>
    </div>
  );
}

