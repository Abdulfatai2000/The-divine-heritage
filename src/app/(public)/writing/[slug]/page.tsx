import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, BookOpen, UserCheck, MessageSquare } from 'lucide-react';
import { ARTICLES_CATALOGUE } from '@/features/writing/data/articles-data';
import { Container } from '@/components/ui/Container';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES_CATALOGUE.map((art) => ({
    slug: art.slug,
  }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = ARTICLES_CATALOGUE.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const otherArticles = ARTICLES_CATALOGUE.filter((a) => a.id !== article.id);

  return (
    <article className="pb-28 font-sans">
      {/* Top Breadcrumb Navigation */}
      <div className="border-b border-border bg-card/40">
        <Container size="narrow" className="py-4">
          <Link
            href="/writing"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Back to Essays & Discourses
          </Link>
        </Container>
      </div>

      {/* Article Header */}
      <header className="border-b border-border bg-background">
        <Container size="narrow" className="py-16 md:py-24 rise">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="uppercase tracking-wider text-brass font-semibold">
              {article.category}
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
              {article.readingTimeMinutes} min read
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">
              {article.publishedDate || 'Archive'}
            </span>
          </div>

          <h1 className="mt-6 font-serif text-h1 text-primary">
            {article.title}
          </h1>

          <div className="mt-8 border-l-2 border-gold pl-6 py-2">
            <p className="font-serif italic text-lead text-muted-foreground leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-8 flex items-center gap-3 pt-6 border-t border-border/60 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Authored by Mr Emmanuel</span>
            <span>•</span>
            <span>The Divine Heritage Intellectual Repository</span>
          </div>
        </Container>
      </header>

      {/* Article Prose Content: Lora font, max 65ch line length, comfortable rhythm */}
      <div className="py-14">
        <Container size="narrow">
          <div className="font-reading text-article-body max-w-[65ch] text-foreground/90 space-y-8 leading-[1.7]">
            {article.content.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'first-letter:text-5xl first-letter:font-serif first-letter:text-brass first-letter:mr-2.5 first-letter:float-left first-letter:leading-none'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Editorial Disclosure Note */}
          {article.isEditorialFramework && (
            <div className="mt-14 max-w-[65ch] rounded border border-dashed border-border bg-card/50 p-6 text-sm text-muted-foreground leading-relaxed">
              <p className="font-sans font-semibold text-brass uppercase tracking-wider mb-1 text-xs">
                Editorial Archival Notice
              </p>
              <p>
                This discourse represents a foundational intellectual thesis published under The Divine
                Heritage imprint. Expanded essays, transcribed symposiums, and reading reflections are
                accessible through the publishing directory.
              </p>
            </div>
          )}

          {/* Author Inscription Card */}
          <div className="mt-16 max-w-[65ch] rounded border border-border bg-card p-8 md:p-10 flex flex-col sm:flex-row items-start gap-6 shadow-subtle">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
              <UserCheck className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <div className="flex-1 space-y-3 font-sans">
              <span className="eyebrow">
                About the Author
              </span>
              <h3 className="font-serif text-h3 text-primary">Mr Emmanuel</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Author, intellectual mentor, and stewarding founder of The Divine Heritage. Dedicating
                his life and writing to ethical governance, academic navigation, and generational
                advancement across African institutions.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brass hover:underline"
                >
                  <span>Read Complete Biography</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>

          {/* Article Actions & Next Links */}
          <div className="mt-14 max-w-[65ch] flex flex-wrap items-center justify-between gap-4 border-t border-b border-border py-6">
            <Link
              href="/writing"
              className="inline-flex min-h-[44px] items-center gap-2 rounded border border-border bg-background px-6 py-2.5 text-btn font-semibold text-foreground hover:border-gold transition-colors uppercase tracking-[0.08em]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>All Discourses</span>
            </Link>

            <Link
              href={`/contact?subject=${encodeURIComponent('Inquiry regarding: ' + article.title)}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded bg-primary px-6 py-2.5 text-btn font-semibold text-primary-foreground hover:bg-primary-hover transition-colors shadow-sm uppercase tracking-[0.08em]"
            >
              <MessageSquare className="h-4 w-4 text-gold" strokeWidth={1.5} />
              <span>Respond to this Essay</span>
            </Link>
          </div>

          {/* Related Discourses */}
          {otherArticles.length > 0 && (
            <div className="mt-16 max-w-[65ch]">
              <span className="eyebrow">Continuing the Inquiry</span>
              <h3 className="font-serif text-h2 text-primary mt-2 mb-6">
                Other Selected Writings
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {otherArticles.map((other) => (
                  <Link
                    key={other.id}
                    href={`/writing/${other.slug}`}
                    className="group rounded border border-border bg-card p-6 transition-all hover:border-gold hover:shadow-card"
                  >
                    <span className="text-xs text-brass uppercase tracking-wider font-semibold">
                      {other.category}
                    </span>
                    <h4 className="font-serif text-h3 text-primary group-hover:text-brass transition-colors mt-2 line-clamp-2">
                      {other.title}
                    </h4>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {other.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-brass uppercase tracking-wider">
                      <span>Read Essay</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </div>
    </article>
  );
}
