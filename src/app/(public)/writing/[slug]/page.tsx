import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
    <article>
      {/* Top Breadcrumb Navigation */}
      <div className="grain relative overflow-hidden bg-ink text-ink-foreground">
        <Container size="narrow" className="relative z-[2] py-5">
          <Link
            href="/writing"
            className="inline-flex min-h-[44px] items-center gap-3 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ink-foreground/70 transition-colors duration-500 hover:text-gold-soft"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            All writing
          </Link>
        </Container>
      </div>

      {/* Article Header */}
      <header className="grain relative overflow-hidden bg-ink text-ink-foreground">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/general/heritage-study-bg.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" />
        <Container size="narrow" className="rise relative z-[2] py-16 md:py-24">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-gold-soft">
              {article.category}
            </span>
            <span className="text-gold" aria-hidden="true">·</span>
            <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-foreground/60">
              {article.readingTimeMinutes} minute read
            </span>
            {article.publishedDate && (
              <>
                <span className="text-gold" aria-hidden="true">·</span>
                <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-foreground/60">
                  {article.publishedDate}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-8 max-w-3xl font-serif text-h1">
            {article.title}
          </h1>

          <div className="mt-10 max-w-2xl border-l border-gold pl-7">
            <p className="font-reading text-xl italic leading-relaxed text-ink-foreground/78">
              {article.excerpt}
            </p>
          </div>

          <p className="mt-12 border-t border-ink-foreground/15 pt-6 font-reading italic text-ink-foreground/70">
            By Mr Emmanuel · The Divine Heritage
          </p>
        </Container>
      </header>

      {/* Article Prose Content: Lora font, max 65ch line length, comfortable rhythm */}
      <div className="grain grain-light relative overflow-hidden bg-background py-16 md:py-24">
        <Container size="narrow" className="relative z-[2]">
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
            <div className="mt-16 max-w-[65ch] border-y border-border py-7">
              <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-brass">
                Editorial note
              </p>
              <p className="mt-3 font-reading italic leading-relaxed text-muted-foreground">
                This essay opens the journal. Further pieces will be published
                here as Mr Emmanuel releases them.
              </p>
            </div>
          )}

          <div className="ink-panel grain relative mt-16 max-w-[65ch] overflow-hidden p-8 sm:p-10">
            <div className="relative z-[2] flex flex-col gap-7 sm:flex-row sm:items-center">
              <div className="arch-media relative w-24 shrink-0 bg-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/profile/Emmanuel-pic.jpg" alt="Portrait of Mr Emmanuel" loading="lazy" className="portrait-duotone aspect-[4/5] w-full object-cover object-top" />
                <div aria-hidden="true" className="absolute inset-0 bg-[#2a1d0e]/25 mix-blend-multiply" />
              </div>
              <div>
                <p className="eyebrow">About the author</p>
                <h3 className="mt-3 font-serif text-3xl">Mr Emmanuel</h3>
                <p className="mt-3 leading-relaxed text-ink-foreground/72">
                  Author and teacher. His full biography will be published here
                  once supplied and confirmed.
                </p>
                <Link href="/about" className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold-soft transition-colors duration-500 hover:text-ink-foreground">
                  About Mr Emmanuel
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Article Actions & Next Links */}
          <div className="mt-14 max-w-[65ch] flex flex-wrap items-center justify-between gap-4 border-t border-b border-border py-6">
            <Link
              href="/writing"
              className="btn btn-line"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>All writing</span>
            </Link>

            <Link
              href={`/contact?subject=${encodeURIComponent('Inquiry regarding: ' + article.title)}`}
              className="btn btn-ink"
            >
<span>Respond to this essay</span>
            </Link>
          </div>

          {/* Related Discourses */}
          {otherArticles.length > 0 && (
            <div className="mt-16 max-w-[65ch]">
              <p className="eyebrow">Continue reading</p>
              <h3 className="mb-4 mt-5 font-serif text-h2">Other writing</h3>
              <div className="border-t border-border">
                {otherArticles.map((other) => (
                  <Link
                    key={other.id}
                    href={`/writing/${other.slug}`}
                    className="group block border-b border-border py-7 transition-colors duration-700 hover:bg-card/70"
                  >
                    <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-brass">
                      {other.category}
                    </span>
                    <h4 className="mt-2 font-serif text-3xl leading-tight transition-colors duration-500 group-hover:text-brass">
                      {other.title}
                    </h4>
                    <p className="mt-3 font-reading italic leading-relaxed text-muted-foreground">
                      {other.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-brass">
                      <span>Read essay</span>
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
