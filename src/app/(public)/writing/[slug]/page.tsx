import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, BookOpen, UserCheck, MessageSquare } from 'lucide-react';
import { ARTICLES_CATALOGUE } from '@/features/writing/data/articles-data';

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
    <article className="pb-28">
      {/* Top Breadcrumb Navigation */}
      <div className="border-b border-border bg-card/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-5">
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Essays & Discourses
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 rise">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono uppercase tracking-wider text-gold font-semibold">
              {article.category}
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="flex items-center gap-1 font-mono text-muted-foreground">
              <Clock className="h-3 w-3" />
              {article.readingTimeMinutes} min read
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="font-mono text-muted-foreground">
              {article.publishedDate || 'Archive'}
            </span>
          </div>

          <h1 className="mt-6 font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.1] text-primary">
            {article.title}
          </h1>

          <div className="mt-8 border-l-2 border-gold pl-6 py-2">
            <p className="font-serif italic text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-8 flex items-center gap-3 pt-6 border-t border-border/60 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Authored by Mr Emmanuel</span>
            <span>•</span>
            <span>The Divine Heritage Intellectual Repository</span>
          </div>
        </div>
      </header>

      {/* Article Prose Content */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="prose prose-lg max-w-none text-foreground/90 space-y-8 text-lg sm:text-xl leading-relaxed font-serif">
          {article.content.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0
                  ? 'first-letter:text-5xl first-letter:font-normal first-letter:text-gold first-letter:mr-2 first-letter:float-left first-letter:leading-none'
                  : ''
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Editorial Disclosure Note */}
        {article.isEditorialFramework && (
          <div className="mt-14 rounded-lg border border-dashed border-border bg-card/50 p-6 text-xs text-muted-foreground leading-relaxed">
            <p className="font-mono font-medium text-gold uppercase tracking-wider mb-1">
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
        <div className="mt-16 rounded-xl border border-border bg-card p-8 md:p-10 flex flex-col sm:flex-row items-start gap-6">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
            <UserCheck className="h-7 w-7" />
          </div>
          <div className="flex-1 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-gold font-semibold">
              About the Author
            </span>
            <h3 className="font-serif text-2xl text-primary font-normal">Mr Emmanuel</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Author, intellectual mentor, and stewarding founder of The Divine Heritage. Dedicating
              his life and writing to ethical governance, academic navigation, and generational
              advancement across African institutions.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-gold hover:underline"
              >
                Read Complete Biography
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Article Actions & Next Links */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-b border-border py-6">
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 rounded-sm border border-border bg-background px-4 py-2.5 text-xs font-medium text-foreground hover:border-gold transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Discourses
          </Link>

          <Link
            href={`/contact?subject=${encodeURIComponent('Inquiry regarding: ' + article.title)}`}
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <MessageSquare className="h-3.5 w-3.5 text-gold" />
            Respond to this Essay
          </Link>
        </div>

        {/* Related Discourses */}
        {otherArticles.length > 0 && (
          <div className="mt-16">
            <span className="eyebrow">Continuing the Inquiry</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-primary mt-2 mb-6">
              Other Selected Writings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherArticles.map((other) => (
                <Link
                  key={other.id}
                  href={`/writing/${other.slug}`}
                  className="group rounded-lg border border-border bg-card p-6 transition-all hover:border-gold hover:shadow-sm"
                >
                  <span className="font-mono text-xs text-gold uppercase tracking-wider">
                    {other.category}
                  </span>
                  <h4 className="font-serif text-xl text-primary group-hover:text-gold transition-colors mt-2">
                    {other.title}
                  </h4>
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-2">
                    {other.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-gold">
                    <span>Read Essay</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
