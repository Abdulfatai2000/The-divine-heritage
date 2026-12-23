import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata = {
  title: 'About Mr Emmanuel — The Divine Heritage',
  description: 'The story, vision and values behind Mr Emmanuel and The Divine Heritage.',
};

const values = [
  {
    title: 'Purpose',
    description:
      'Every work begins with a clear reason to exist — rooted in divine mandate and human flourishing.',
  },
  {
    title: 'Excellence',
    description:
      'Uncompromising craft, rigorous attention to detail, and enduring quality in everything released.',
  },
  {
    title: 'Faith',
    description:
      'Grounded in conviction, moral fortitude, and the lifelong pursuit of biblical truth.',
  },
  {
    title: 'Legacy',
    description:
      'Building stewardship, teachings, and institutions that will outlive us to serve the next generation.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About"
        title={
          <>
            Mr <em className="font-normal italic text-gold-soft">Emmanuel</em>
          </>
        }
        intro="Author, creative and teacher — dedicated to purpose, faith, and work that lasts."
      />

      <section className="grain grain-light relative overflow-hidden bg-background">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ScrollReveal distance={30}>
                <figure className="mx-auto w-full max-w-[22rem] lg:mx-0">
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
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#2a1d0e]/25 mix-blend-multiply"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-7 flex items-baseline justify-between gap-4 border-t border-border pt-4">
                    <span className="font-serif text-xl italic">Mr Emmanuel</span>
                    <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-brass">
                      Author · Teacher
                    </span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delayMs={140}>
                <p className="eyebrow">The story so far</p>
                <h2 className="mt-6 max-w-xl text-h2">
                  A life devoted to words, and to the development of people.
                </h2>
                <div className="mt-8 grid max-w-3xl gap-8 font-reading text-lg leading-relaxed text-foreground/85 md:grid-cols-2">
                  <p>
                    <span className="float-left mr-3 font-serif text-6xl leading-[0.85] text-brass">M</span>
                    r Emmanuel writes and creates to help people discover the
                    riches within them. His work spans books, creative projects,
                    and programmes that equip a new generation.
                  </p>
                  <p>
                    Guided by stewardship and a commitment to excellence, his
                    publications aim to offer clarity, moral courage, and
                    practical wisdom for people stepping into defining seasons.
                  </p>
                </div>

                <div className="mt-12 border-y border-border py-7">
                  <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-brass">
                    A note on this profile
                  </p>
                  <p className="mt-3 max-w-2xl font-reading italic leading-relaxed text-muted-foreground">
                    Mr Emmanuel&apos;s full biography, credentials and archive are
                    being prepared for publication. They will appear here once
                    supplied and confirmed — nothing on this page is presented as
                    a verified record until then.
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/books" className="btn btn-ink">
                    Explore the books
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <Link href="/contact" className="btn btn-line">
                    Get in touch
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <ScrollReveal distance={26}>
            <figure className="relative mt-24 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/profile/hero-study.jpg"
                alt="Bound volumes and a brass lamp on a study desk"
                loading="lazy"
                className="aspect-[16/7] w-full object-cover"
              />
              <figcaption className="absolute bottom-0 left-0 bg-ink/85 px-5 py-3 font-reading text-sm italic text-ink-foreground/85 backdrop-blur-sm">
                The reading room — where the work begins.
              </figcaption>
            </figure>
          </ScrollReveal>
        </Container>
      </section>

      <section className="grain relative overflow-hidden bg-ink text-ink-foreground">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <ScrollReveal>
            <p className="eyebrow">Values</p>
            <h2 className="mt-6 text-h2">
              Foundational <em className="font-normal italic text-gold-soft">convictions</em>
            </h2>
          </ScrollReveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val, i) => (
              <ScrollReveal key={val.title} delayMs={i * 110} distance={22}>
                <div className="border-t border-gold/60 pt-7">
                  <span className="font-serif text-lg italic text-gold-soft">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-serif text-3xl">{val.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-foreground/70">
                    {val.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
