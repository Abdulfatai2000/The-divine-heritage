import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { books, works, naira } from '@/data/catalog';
import { PROGRAMMES } from '@/data/programmes';
import { BookCover } from '@/components/site/BookCover';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata = {
  title: 'The Divine Heritage — Books, Work & Ideas of Mr Emmanuel',
  description:
    'The home of Mr Emmanuel: books, programmes, writing and creative work, gathered in one considered place.',
};

const CONTENTS = [
  { numeral: 'I', label: 'The Library', detail: 'Books & publications', href: '/books' },
  { numeral: 'II', label: 'Programmes', detail: 'Formation & mentorship', href: '/programmes' },
  { numeral: 'III', label: 'Writing', detail: 'Essays & reflections', href: '/writing' },
  { numeral: 'IV', label: 'Selected Work', detail: 'Portfolio & projects', href: '/portfolio' },
] as const;

export default function HomePage() {
  const flagship = books.find((b) => b.isFlagship) ?? books[0];
  const shelf = books.filter((b) => b.slug !== flagship.slug).slice(0, 4);
  const programmes = PROGRAMMES.slice(0, 3);
  const featuredWorks = works.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* ——— Frontispiece ——— */}
      <section className="grain relative overflow-hidden bg-ink text-ink-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.32]"
          style={{ backgroundImage: "url('/images/general/heritage-study-bg.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
        />

        <Container size="wide" className="relative z-[2] pb-16 pt-16 sm:pt-20 lg:pb-20 lg:pt-24">
          <div className="flex items-center justify-between gap-6 border-y border-white/15 py-3 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ink-foreground/65">
            <span>Mr Emmanuel</span>
            <span className="hidden sm:inline">Books · Programmes · Writing</span>
            <span className="text-gold-soft">Est. in print</span>
          </div>

          <div className="mt-14 grid items-center gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <ScrollReveal distance={26}>
                <p className="eyebrow">A legacy in words and work</p>
                <h1 className="display mt-8">
                  Ideas that
                  <br />
                  <em className="font-normal italic text-gold-soft">outlive</em> the
                  <br />
                  moment.
                </h1>
                <p className="mt-9 max-w-xl font-reading text-lg leading-relaxed text-ink-foreground/78 sm:text-xl">
                  The Divine Heritage gathers Mr Emmanuel&apos;s books, teachings
                  and creative projects in one considered place — work made to be
                  read slowly, kept close, and passed on.
                </p>
                <div className="mt-11 flex flex-wrap items-center gap-4">
                  <Link href="/books" className="btn btn-gold">
                    Explore the library
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <Link href="/about" className="btn btn-line text-ink-foreground">
                    Meet Mr Emmanuel
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal distance={34} delayMs={180}>
                <figure className="mx-auto w-full max-w-[21rem] sm:max-w-[24rem] lg:ml-auto lg:mr-4">
                  <div className="arch-frame">
                    <div className="arch-media bg-ink">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/profile/Emmanuel-pic.jpg"
                        alt="Portrait of Mr Emmanuel"
                        className="portrait-duotone aspect-[4/5] w-full object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#2a1d0e]/25 mix-blend-multiply"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-7 flex items-baseline justify-between gap-4 border-t border-white/15 pt-4">
                    <span className="font-serif text-xl italic text-ink-foreground">
                      Mr Emmanuel
                    </span>
                    <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-gold-soft">
                      Author · Teacher
                    </span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            </div>
          </div>

          {/* Editorial contents index */}
          <nav aria-label="On this site" className="mt-20 lg:mt-24">
            <ol className="grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {CONTENTS.map((item) => (
                <li key={item.href} className="border-b border-white/15 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <Link
                    href={item.href}
                    className="group flex min-h-[44px] items-start justify-between gap-4 px-1 py-6 transition-colors duration-500 hover:bg-white/[0.04] sm:px-5"
                  >
                    <span>
                      <span className="font-serif text-sm italic text-gold-soft">{item.numeral}.</span>
                      <span className="mt-2 block font-serif text-2xl leading-tight text-ink-foreground transition-colors duration-500 group-hover:text-gold-soft">
                        {item.label}
                      </span>
                      <span className="mt-1.5 block text-sm text-ink-foreground/60">{item.detail}</span>
                    </span>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-gold-soft opacity-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:opacity-100"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </Container>
      </section>

      {/* ——— Preface ——— */}
      <section className="grain grain-light relative overflow-hidden bg-background">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <ScrollReveal>
                <p className="eyebrow">Preface</p>
                <h2 className="mt-6 text-h2">
                  Not a shop window.
                  <br />
                  <em className="font-normal italic text-brass">A reading room.</em>
                </h2>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-8">
              <ScrollReveal delayMs={120}>
                <div className="grid gap-10 font-reading text-lg leading-relaxed text-foreground/85 md:grid-cols-2">
                  <p>
                    <span className="float-left mr-3 font-serif text-6xl leading-[0.85] text-brass">E</span>
                    verything here begins with the written word: books to be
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
                <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-3">
                  {[
                    ['Read', 'Books and essays, presented as a library rather than a feed.'],
                    ['Gather', 'Programmes and masterclasses, announced as details are confirmed.'],
                    ['Enquire', 'Speaking, partnership and programme questions, welcomed directly.'],
                  ].map(([title, body]) => (
                    <div key={title} className="bg-card p-7">
                      <p className="font-serif text-2xl italic text-brass">{title}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ——— Publications ——— */}
      <section className="grain relative overflow-hidden bg-ink text-ink-foreground">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-8">
              <div>
                <p className="eyebrow">I · Publications</p>
                <h2 className="mt-5 text-h2">
                  The <em className="font-normal italic text-gold-soft">library</em>
                </h2>
              </div>
              <Link
                href="/books"
                className="group inline-flex min-h-[44px] items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-soft transition-colors duration-500 hover:text-ink-foreground"
              >
                View all books
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ScrollReveal distance={30}>
                <Link href={`/books/${flagship.slug}`} className="group mx-auto block w-full max-w-[20rem] lg:mx-0">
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
            <div className="lg:col-span-7">
              <ScrollReveal delayMs={140}>
                <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold-soft">
                  Featured volume
                </p>
                <h3 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                  {flagship.title}
                </h3>
                <p className="mt-4 font-reading text-xl italic text-ink-foreground/70">
                  {flagship.subtitle}
                </p>
                <p className="mt-7 max-w-xl leading-relaxed text-ink-foreground/75">
                  {flagship.summary}
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-white/15 py-5">
                  <span className="price font-serif text-3xl text-gold-soft">{naira(flagship.price)}</span>
                  <span className="text-sm text-ink-foreground/65">{flagship.format}</span>
                  <Link href={`/books/${flagship.slug}`} className="btn btn-gold ml-auto">
                    View the book
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-14 sm:gap-x-10 lg:grid-cols-4">
            {shelf.map((book, i) => (
              <ScrollReveal key={book.slug} delayMs={i * 110} distance={24}>
                <Link href={`/books/${book.slug}`} className="group block">
                  <BookCover
                    slug={book.slug}
                    title={book.title}
                    subtitle={book.subtitle}
                    category={book.category}
                    year={book.year}
                    alt={`Cover of ${book.title}`}
                    className="aspect-book"
                  />
                  <p className="mt-6 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-gold-soft">
                    {book.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight transition-colors duration-500 group-hover:text-gold-soft">
                    {book.title}
                  </h3>
                  <p className="price mt-2 text-sm text-ink-foreground/65">{naira(book.price)}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ——— Programmes ——— */}
      <section className="grain grain-light relative overflow-hidden bg-background">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">II · Programmes</p>
                <h2 className="mt-5 max-w-2xl text-h2">
                  Formation, taken <em className="font-normal italic text-brass">seriously</em>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                A preview of the programme themes being prepared. Dates, fees and
                registration will be confirmed with Mr Emmanuel before enrolment opens.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 border-t border-border">
            {programmes.map((programme, i) => (
              <ScrollReveal key={programme.id} delayMs={i * 100} distance={20}>
                <Link
                  href="/programmes"
                  className="editorial-index-row group grid gap-4 border-b border-border py-9 md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <span className="font-serif text-lg italic text-brass md:col-span-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="md:col-span-6">
                    <span className="block font-serif text-3xl leading-tight transition-colors duration-500 group-hover:text-brass">
                      {programme.title}
                    </span>
                    <span className="mt-2 block font-reading italic text-muted-foreground">
                      {programme.theme}
                    </span>
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground md:col-span-4">
                    {programme.categoryLabel}
                    <span className="mx-2 text-gold" aria-hidden="true">·</span>
                    {programme.format === 'VIRTUAL' ? 'Virtual' : programme.format === 'HYBRID' ? 'Hybrid' : 'In person'}
                  </span>
                  <span className="flex md:col-span-1 md:justify-end">
                    <ArrowUpRight
                      className="h-5 w-5 text-brass transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delayMs={120}>
            <div className="mt-12">
              <Link href="/programmes" className="btn btn-ink">
                View programmes
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* ——— Selected work ——— */}
      <section className="border-t border-border bg-card">
        <Container size="wide" className="py-20 md:py-28">
          <ScrollReveal>
            <p className="eyebrow">III · Selected work</p>
            <h2 className="mt-5 text-h2">
              From the <em className="font-normal italic text-brass">portfolio</em>
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-3">
            {featuredWorks.map((work, i) => (
              <ScrollReveal key={work.slug} delayMs={i * 110} distance={22} className="bg-card">
                <Link href={`/portfolio/${work.slug}`} className="group flex h-full flex-col p-8 transition-colors duration-700 hover:bg-ink hover:text-ink-foreground sm:p-10">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-lg italic text-brass">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-700 group-hover:text-gold-soft">
                      {work.category}
                    </span>
                  </span>
                  <span className="mt-16 block font-serif text-3xl leading-tight sm:mt-24">
                    {work.title}
                  </span>
                  <span className="mt-4 block text-sm leading-relaxed text-muted-foreground transition-colors duration-700 group-hover:text-ink-foreground/70">
                    {work.summary}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-10 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brass transition-colors duration-700 group-hover:text-gold-soft">
                    View project
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ——— Closing ——— */}
      <section className="grain relative overflow-hidden bg-ink text-center text-ink-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.22]"
          style={{ backgroundImage: "url('/images/general/heritage-study-bg.jpg')" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/72" />
        <Container size="narrow" className="relative z-[2] py-24 md:py-32">
          <ScrollReveal distance={24}>
            <span aria-hidden="true" className="font-serif text-6xl leading-none text-gold">&ldquo;</span>
            <blockquote className="mx-auto mt-2 max-w-2xl font-serif text-3xl italic leading-snug sm:text-4xl">
              Every gift we carry is an inheritance — meant to be multiplied,
              shared, and passed on.
            </blockquote>
            <div className="fine-rule mx-auto mt-10 w-40" aria-hidden="true" />
            <p className="mt-8 font-reading italic text-ink-foreground/70">
              Have a project, speaking request or partnership in mind?
            </p>
            <Link href="/contact" className="btn btn-gold mt-8">
              Get in touch
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
