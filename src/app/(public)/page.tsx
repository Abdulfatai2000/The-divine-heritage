import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Feather, Layers, Sparkles } from 'lucide-react';
import { books, works, naira } from '@/data/catalog';
import { PROGRAMMES } from '@/data/programmes';
import { BookCover } from '@/components/site/BookCover';
import { WorkPlate } from '@/components/site/WorkPlate';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { ARTICLES_CATALOGUE } from '@/features/writing/data/articles-data';

export const metadata = {
  title: 'The Divine Heritage — Books, Work & Ideas of Mr Emmanuel',
  description:
    'The home of Mr Emmanuel: books, programmes, writing and creative work, gathered in one considered place.',
};

const PATHWAYS = [
  { icon: BookOpen, label: 'The Library', detail: 'Books & publications', href: '/books' },
  { icon: Sparkles, label: 'Programmes', detail: 'Formation & mentorship', href: '/programmes' },
  { icon: Feather, label: 'Writing', detail: 'Essays & reflections', href: '/writing' },
  { icon: Layers, label: 'Selected Work', detail: 'Portfolio & projects', href: '/portfolio' },
] as const;

const MARQUEE = ['Wisdom', 'Legacy', 'Leadership', 'Faith', 'Character', 'Purpose', 'Heritage'] as const;

export default function HomePage() {
  const flagship = books.find((b) => b.isFlagship) ?? books[0];
  const shelf = books.filter((b) => b.slug !== flagship.slug);
  const programmes = PROGRAMMES.slice(0, 3);
  const featuredWorks = works.slice(0, 3);
  const featuredArticles = ARTICLES_CATALOGUE.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* ——— Mr Emmanuel hero ——— */}
      <section className="aurora-light relative overflow-hidden text-foreground">
        <div aria-hidden="true" className="aurora-orb pointer-events-none absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full bg-gold/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-48 bottom-0 h-[26rem] w-[26rem] rounded-full bg-primary/50 blur-3xl" />
        <span aria-hidden="true" className="watermark absolute -left-3 top-24 hidden text-[13rem] uppercase xl:block">
          DH
        </span>

        <Container size="wide" className="relative z-[2] pb-14 pt-14 sm:pt-16 lg:pb-20 lg:pt-20">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.68rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            <span className="inline-flex items-center gap-2 text-brass">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
              Mr Emmanuel
            </span>
            <span className="hidden sm:inline">Books · Programmes · Writing</span>
            <span className="ml-auto hidden md:inline">The Divine Heritage</span>
          </div>

          <div className="mt-12 grid items-center gap-14 lg:mt-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ScrollReveal distance={26}>
                <p className="eyebrow">A legacy in words and work</p>
                <h1 className="display word-reveal mt-7" aria-label="Ideas that outlive the moment.">
                  {['Ideas', 'that'].map((word, i) => (
                    <span key={word} style={{ '--i': i } as React.CSSProperties}>{word}&nbsp;</span>
                  ))}
                  <br />
                  <span className="text-gradient-dark" style={{ '--i': 2 } as React.CSSProperties}>outlive&nbsp;</span>
                  <span style={{ '--i': 3 } as React.CSSProperties}>the</span>
                  <br />
                  <span style={{ '--i': 4 } as React.CSSProperties}>moment.</span>
                </h1>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/80 sm:text-xl">
                  The Divine Heritage gathers Mr Emmanuel&apos;s books, teachings
                  and creative projects in one place — work made to be read,
                  kept close, and passed on.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link href="/books" className="btn btn-gold">
                    Explore the library
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/about" className="btn btn-line">
                    Meet Mr Emmanuel
                  </Link>
                </div>
                <dl className="mt-12 grid max-w-lg grid-cols-3 gap-3">
                  {[
                    [books.length, 'Titles'],
                    [PROGRAMMES.length, 'Programmes'],
                    [works.length, 'Projects'],
                  ].map(([value, label]) => (
                    <div key={label as string} className="glass-light flex flex-col-reverse gap-1.5 rounded-[28px] px-5 py-4 shadow-subtle">
                      <dt className="text-[0.65rem] font-bold uppercase tracking-[0.24em] text-brass">{label}</dt>
                      <dd className="font-display text-3xl leading-none">
                        <AnimatedCounter value={value as number} />
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="scroll-cue mt-10 inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.28em] text-brass" aria-hidden="true">
                  Scroll to explore
                  <span className="flex h-8 w-5 items-start justify-center rounded-full border border-gold/60 p-1">
                    <span className="h-2 w-1 rounded-full bg-gold" />
                  </span>
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal distance={34} delayMs={160}>
                <figure className="relative mx-auto w-full max-w-[26rem] lg:ml-auto">
                  <div aria-hidden="true" className="arch absolute -inset-3 translate-x-5 translate-y-5 border-2 border-gold/60" />
                  <div aria-hidden="true" className="aurora-orb absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-soft/60 blur-3xl" />
                  <div className="arch relative overflow-hidden bg-ink shadow-cinematic">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/profile/Emmanuel-pic.jpg"
                      alt="Portrait of Mr Emmanuel"
                      className="aspect-[4/5] w-full object-cover object-top [filter:saturate(.82)_hue-rotate(-18deg)_sepia(.18)]"
                    />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-emerald-900/10 to-gold/20 mix-blend-multiply" />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                      <span className="font-display text-3xl leading-none text-ink-foreground">
                        Mr Emmanuel
                      </span>
                      <span className="rounded-full bg-gradient-to-r from-gold-soft to-gold px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink">
                        Author · Teacher
                      </span>
                    </figcaption>
                  </div>
                  <span aria-hidden="true" className="glass-light absolute -left-6 top-16 hidden rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brass shadow-card animate-float-subtle sm:block">
                    Books
                  </span>
                  <span aria-hidden="true" className="glass-light absolute -right-4 bottom-24 hidden rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brass shadow-card animate-float sm:block">
                    Programmes
                  </span>
                </figure>
              </ScrollReveal>
            </div>
          </div>

          {/* Pathway cards */}
          <nav aria-label="On this site" className="mt-16 lg:mt-20">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PATHWAYS.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group glass-light lift flex min-h-[44px] flex-col gap-8 rounded-[36px] p-6 shadow-subtle transition duration-300 hover:-translate-y-1.5"
                  >
                    <span className="flex items-start justify-between">
                      <span className="medallion"><item.icon className="h-6 w-6" aria-hidden="true" /></span>
                      <span className="font-display text-sm text-muted-foreground">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </span>
                    <span>
                      <span className="block font-display text-2xl leading-tight transition duration-300 group-hover:text-brass">
                        {item.label}
                      </span>
                      <span className="mt-1.5 flex items-center justify-between text-sm text-muted-foreground">
                        {item.detail}
                        <ArrowUpRight className="h-4 w-4 text-brass transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>

        {/* Marquee */}
        <div className="marquee relative z-[2] mx-3 mb-3 rounded-full bg-ink py-4 shadow-cinematic sm:mx-5" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {MARQUEE.map((word) => (
                  <span key={`${copy}-${word}`} className="flex items-center font-display text-xl tracking-[0.14em] text-ink-foreground/90">
                    <span className="px-7">{word}</span>
                    <span className="h-2 w-2 rounded-full bg-gradient-to-br from-gold-soft to-gold" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Manifesto ——— */}
      <section className="aurora-light relative overflow-hidden">
        <span aria-hidden="true" className="watermark watermark-dark absolute -right-4 top-6 hidden text-[10rem] uppercase lg:block">
          Read
        </span>
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="aurora sticky top-28 overflow-hidden rounded-[44px] p-9 text-ink-foreground shadow-cinematic sm:p-11">
                <ScrollReveal direction="left">
                  <p className="eyebrow">Start here</p>
                  <h2 className="mt-6 text-h2">
                    Not a shop window.
                    <br />
                    <span className="text-gradient">A reading room.</span>
                  </h2>
                  <dl className="mt-10 grid grid-cols-3 gap-3">
                    {[
                      [books.length, 'Titles'],
                      [PROGRAMMES.length, 'Programmes'],
                      [ARTICLES_CATALOGUE.length, 'Essays'],
                    ].map(([value, label]) => (
                      <div key={label as string} className="glass rounded-[28px] px-4 py-4">
                        <dd className="font-display text-3xl leading-none text-gold-soft">
                          <AnimatedCounter value={value as number} />
                        </dd>
                        <dt className="mt-2 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ink-foreground/70">{label}</dt>
                      </div>
                    ))}
                  </dl>
                </ScrollReveal>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ScrollReveal delayMs={120}>
                <div className="grid gap-8 text-lg leading-relaxed text-foreground/85 md:grid-cols-2">
                  <p>
                    Everything here begins with the written word: books to be
                    underlined and revisited, essays that take their time, and
                    programmes that gather people around ideas worth keeping.
                  </p>
                  <p>
                    Browse the library, sit with the writing, or enquire about a
                    programme. The catalogue and programme details are being
                    finalised with Mr Emmanuel, and will be updated as each
                    title and cohort is confirmed.
                  </p>
                </div>
                <div className="mt-12 grid gap-4 sm:grid-cols-3">
                  {[
                    ['01', 'Read', 'Books and essays, presented as a library rather than a feed.'],
                    ['02', 'Gather', 'Programmes and masterclasses, announced as details are confirmed.'],
                    ['03', 'Enquire', 'Speaking, partnership and programme questions, welcomed directly.'],
                  ].map(([num, title, body]) => (
                    <div key={title} className="lift rounded-[36px] border border-border/70 bg-card p-7 shadow-card">
                      <p className="font-display text-sm font-bold text-brass">{num}</p>
                      <p className="mt-4 font-display text-2xl">{title}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ——— Library ——— */}
      <section className="aurora relative mx-3 my-3 overflow-hidden rounded-[52px] text-ink-foreground shadow-cinematic sm:mx-5">
        <div aria-hidden="true" className="aurora-orb pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/45 blur-3xl" />
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">01 · Publications</p>
                <h2 className="mt-5 text-h2">
                  The <span className="text-gradient">library</span>
                </h2>
              </div>
              <Link href="/books" className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-soft transition duration-300 hover:text-ink-foreground">
                View all books
                <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <ScrollReveal distance={30}>
                <Link href={`/books/${flagship.slug}`} className="group mx-auto block w-full max-w-[19rem] lg:mx-0">
                  <BookCover
                    slug={flagship.slug}
                    title={flagship.title}
                    subtitle={flagship.subtitle}
                    category={flagship.category}
                    year={flagship.year}
                    alt={`Cover of ${flagship.title}`}
                    className="aspect-book"
                  />
                </Link>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-8">
              <ScrollReveal delayMs={140}>
                <p className="inline-block rounded-full bg-gradient-to-r from-gold-soft to-gold px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-ink">
                  Featured volume
                </p>
                <h3 className="mt-6 font-display text-4xl leading-[1.02] tracking-tight sm:text-6xl">
                  {flagship.title}
                </h3>
                <p className="mt-4 max-w-2xl text-xl font-medium text-gold-soft">{flagship.subtitle}</p>
                <p className="mt-6 max-w-xl leading-relaxed text-ink-foreground/78">{flagship.summary}</p>
                <div className="glass rounded-[36px] mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 p-6">
                  <span className="price font-display text-3xl font-bold text-gold-soft">{naira(flagship.price)}</span>
                  <span className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-foreground/70">{flagship.format}</span>
                  <Link href={`/books/${flagship.slug}`} className="btn btn-gold ml-auto">
                    View the book
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>

        {/* Horizontal-feeling shelf */}
        <div className="relative z-[2] pb-20 md:pb-28">
          <Container size="wide">
            <p className="mb-8 flex items-center gap-4 text-[0.68rem] font-bold uppercase tracking-[0.28em] text-ink-foreground/60">
              On the shelf
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent" />
              Scroll
            </p>
          </Container>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-8 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {shelf.map((book) => (
              <Link key={book.slug} href={`/books/${book.slug}`} className="group w-52 shrink-0 snap-start sm:w-60">
                <BookCover
                  slug={book.slug}
                  title={book.title}
                  subtitle={book.subtitle}
                  category={book.category}
                  year={book.year}
                  alt={`Cover of ${book.title}`}
                  className="aspect-book"
                />
                <p className="mt-6 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-gold-soft">{book.category}</p>
                <h3 className="mt-2 font-display text-xl leading-tight transition duration-300 group-hover:text-gold-soft">
                  {book.title}
                </h3>
                <p className="price mt-2 text-sm font-semibold text-ink-foreground/65">{naira(book.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Programmes: stacking cards ——— */}
      <section className="aurora-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">02 · Programmes</p>
                <h2 className="mt-5 max-w-2xl text-h2">
                  Formation, taken <span className="text-gradient-dark">seriously</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                A preview of the programme themes being prepared. Dates, fees and
                registration will be confirmed with Mr Emmanuel before enrolment opens.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 space-y-6">
            {programmes.map((programme, i) => (
              <div key={programme.id} className="sticky" style={{ top: `${6.5 + i * 1.4}rem` }}>
                <Link
                  href="/programmes"
                  className="group rounded-[44px] relative grid gap-6 overflow-hidden bg-ink p-8 text-ink-foreground shadow-cinematic transition duration-300 hover:shadow-glow md:grid-cols-12 md:items-center md:p-12"
                >
                  <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/25 blur-3xl" />
                  <span aria-hidden="true" className="watermark absolute bottom-0 right-4 hidden text-[7rem] md:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="relative font-display text-5xl font-bold text-gold-soft md:col-span-2">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="relative md:col-span-7">
                    <span className="block font-display text-3xl leading-tight tracking-tight transition duration-300 group-hover:text-gold-soft sm:text-4xl">
                      {programme.title}
                    </span>
                    <span className="mt-3 block max-w-xl font-medium text-ink-foreground/72">{programme.theme}</span>
                  </span>
                  <span className="relative text-sm font-semibold uppercase tracking-[0.14em] text-ink-foreground/70 md:col-span-2">
                    {programme.categoryLabel}
                    <span className="mt-2 block text-gold-soft">
                      {programme.format === 'VIRTUAL' ? 'Virtual' : programme.format === 'HYBRID' ? 'Hybrid' : 'In person'}
                    </span>
                  </span>
                  <span className="relative flex md:col-span-1 md:justify-end">
                    <span className="medallion h-12 w-12 transition duration-300 group-hover:-translate-y-1">
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>

          <ScrollReveal delayMs={100}>
            <div className="mt-14">
              <Link href="/programmes" className="btn btn-primary">
                View programmes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* ——— Selected work ——— */}
      <section className="relative overflow-hidden bg-card">
        <Container size="wide" className="py-20 md:py-28">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">03 · Selected work</p>
                <h2 className="mt-5 text-h2">
                  From the <span className="text-gradient-dark">portfolio</span>
                </h2>
              </div>
              <Link href="/portfolio" className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brass transition duration-300 hover:text-primary">
                View portfolio
                <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {featuredWorks.map((work, i) => (
              <ScrollReveal key={work.slug} delayMs={i * 110} distance={22} className={i === 1 ? 'md:translate-y-10' : undefined}>
                <Link href={`/portfolio/${work.slug}`} className="group block">
                  <WorkPlate title={work.title} category={work.category} index={i} className="lift aspect-[4/5] w-full" />
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{work.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brass transition duration-300 group-hover:text-primary">
                    View project
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ——— Writing ——— */}
      <section className="aurora-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">04 · Writing</p>
                <h2 className="mt-5 text-h2">
                  Essays to <span className="text-gradient-dark">sit with</span>
                </h2>
              </div>
              <Link href="/writing" className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brass transition duration-300 hover:text-primary">
                View writing
                <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {featuredArticles.map((article, i) => (
              <ScrollReveal key={article.slug} delayMs={i * 110} direction={i === 1 ? 'zoom' : i === 0 ? 'left' : 'right'}>
                <Link href={`/writing/${article.slug}`} className="group lift block h-full rounded-[36px] border border-border/70 bg-card p-8 shadow-card">
                  <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-brass">
                    {article.category}
                  </span>
                  <h3 className="mt-6 font-display text-2xl leading-tight transition duration-300 group-hover:text-brass">
                    {article.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brass">
                    {article.readingTimeMinutes} min read
                    <ArrowUpRight className="h-3.5 w-3.5 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ——— Closing CTA ——— */}
      <section className="aurora relative mx-3 my-3 overflow-hidden rounded-[52px] text-center text-ink-foreground shadow-cinematic sm:mx-5">
        <div aria-hidden="true" className="aurora-orb pointer-events-none absolute left-1/2 top-0 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gold/25 blur-3xl" />
        <Container size="narrow" className="relative z-[2] py-24 md:py-32">
          <ScrollReveal distance={24}>
            <p className="eyebrow eyebrow-plain justify-center">The Divine Heritage</p>
            <blockquote className="mx-auto mt-8 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
              Every gift we carry is an <span className="text-gradient">inheritance</span> — meant to be
              multiplied, shared, and passed on.
            </blockquote>
            <p className="mx-auto mt-8 max-w-xl text-ink-foreground/75">
              Have a project, speaking request or partnership in mind?
            </p>
            <Link href="/contact" className="btn btn-gold mt-9">
              Get in touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
