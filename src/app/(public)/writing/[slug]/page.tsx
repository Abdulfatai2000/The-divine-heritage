import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Divider } from '@/components/ui/Divider';
import { ARTICLES_CATALOGUE } from '@/features/writing/data/articles-data';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = ARTICLES_CATALOGUE.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="py-16">
        <Container size="narrow">
          <Breadcrumbs
            items={[
              { label: 'Writing', href: '/writing' },
              { label: 'Discourse' },
            ]}
            className="mb-8"
          />
          <Card className="p-8 text-center space-y-4">
            <h2 className="font-editorial text-2xl font-bold">
              Discourse Record Pending Publication
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              This article is currently in editorial review and will be published upon stakeholder approval.
            </p>
            <div className="pt-4">
              <Link href="/writing">
                <Button variant="outline">&larr; Return to All Writing</Button>
              </Link>
            </div>
          </Card>
        </Container>
      </div>
    );
  }

  const otherArticles = ARTICLES_CATALOGUE.filter((a) => a.id !== article.id);

  return (
    <div className="py-12 sm:py-16">
      <Container size="narrow">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: 'Writing', href: '/writing' },
            { label: article.title },
          ]}
          className="mb-8"
        />

        {/* Article Header */}
        <header className="border-b border-border pb-8 space-y-4">
          <div className="flex items-center gap-3">
            <Badge variant="default">{article.category}</Badge>
            <span className="text-xs text-muted-foreground font-mono">
              {article.readingTimeMinutes} min read
            </span>
          </div>

          <h1 className="font-editorial text-3xl font-extrabold sm:text-5xl text-foreground leading-tight text-balance">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed italic border-l-2 border-primary/50 pl-4 py-1">
            {article.excerpt}
          </p>

          <div className="pt-2 text-xs text-muted-foreground flex items-center justify-between">
            <span>By Mr Emmanuel</span>
            <span>{article.publishedDate || 'Editorial Framework'}</span>
          </div>
        </header>

        {/* Article Body */}
        <article className="py-10 space-y-6 text-foreground text-base sm:text-lg leading-relaxed font-sans">
          {article.content.map((paragraph, index) => (
            <p key={index} className="text-justify leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </article>

        {/* Editorial Framework Notice */}
        {article.isEditorialFramework && (
          <div className="rounded-md border border-dashed border-border p-4 bg-muted/20 text-xs text-muted-foreground">
            <strong>Editorial Transparency: </strong>
            This article represents an approved foundational essay theme. Full discourses, audio recitations, and study reflections will be published as part of the content management releases.
          </div>
        )}

        <Divider variant="gold" className="my-10" />

        {/* Navigation & Related Discourses */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/writing">
              <Button variant="outline" size="sm">
                &larr; All Discourses
              </Button>
            </Link>
            <Link href="/contact?subject=Writing+Response">
              <Button size="sm">
                Respond to this Essay
              </Button>
            </Link>
          </div>

          {otherArticles.length > 0 && (
            <div className="pt-8 border-t border-border">
              <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Other Selected Writings
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {otherArticles.map((other) => (
                  <Card key={other.id} className="p-4 bg-card/50 hover:border-primary/40 transition-colors">
                    <span className="text-[10px] text-primary font-semibold uppercase">
                      {other.category}
                    </span>
                    <h4 className="font-editorial text-base font-bold mt-1">
                      <Link href={`/writing/${other.slug}`} className="hover:text-primary transition-colors">
                        {other.title}
                      </Link>
                    </h4>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

