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
            Mr <span className="text-gradient">Emmanuel</span>
          </>
        }
        intro="Author, creative and teacher — dedicated to purpose, faith, and work that lasts."
      />

      <section className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ScrollReveal distance={30}>
                <figure className="relative mx-auto w-full max-w-[24rem] lg:mx-0">
                  <div aria-hidden="true" className="absolute -inset-3 translate-x-5 translate-y-5 border border-gold/60" style={{ clipPath: 'polygon(0 0,calc(100% - 34px) 0,100% 34px,100% 100%,0 100%)' }} />
                  <div className="clip-corner relative overflow-hidden bg-ink shadow-cinematic">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/profile/Emmanuel-pic.jpg"
                        alt="Portrait of Mr Emmanuel"
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent"
                      />
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/25 via-transparent to-gold/20" />
                    </div>
                  <figcaption className="relative mt-7 flex items-center justify-between gap-4">
                    <span className="font-display text-xl font-bold uppercase">Mr Emmanuel</span>
                    <span className="clip-tag bg-gradient-to-r from-primary to-gold px-3 py-1.5 font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white">
                      Author · Teacher
                    </span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delayMs={140}>
                <p className="eyebrow">The story so far</p>
                <h2 className="mt-6 max-w-xl text-h2 uppercase">
                  A life devoted to <span className="text-gradient-dark">words</span>, and to the development of people.
                </h2>
                <div className="mt-8 grid max-w-3xl gap-8 text-lg leading-relaxed text-foreground/85 md:grid-cols-2">
                  <p>
                    Mr Emmanuel writes and creates to help people discover the
                    riches within them. His work spans books, creative projects,
                    and programmes that equip a new generation.
                  </p>
                  <p>
                    Guided by stewardship and a commitment to excellence, his
                    publications aim to offer clarity, moral courage, and
                    practical wisdom for people stepping into defining seasons.
                  </p>
                </div>

                <div className="glass-light clip-tag mt-12 border-l-4 border-l-gold p-7 shadow-card">
                  <p className="font-sans text-[0.68rem] font-bold uppercase tracking-[0.24em] text-brass">
                    A note on this profile
                  </p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                    Mr Emmanuel&apos;s full biography, credentials and archive are
                    being prepared for publication. They will appear here once
                    supplied and confirmed — nothing on this page is presented as
                    a verified record until then.
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/books" className="btn btn-primary">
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
            <figure className="clip-corner relative mt-24 overflow-hidden shadow-cinematic">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/profile/hero-study.jpg"
                alt="Bound volumes and a lamp on a study desk"
                loading="lazy"
                className="aspect-[16/7] w-full object-cover"
              />
              <figcaption className="clip-tag absolute bottom-5 left-5 bg-ink/85 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-soft backdrop-blur-sm">
                The reading room — where the work begins.
              </figcaption>
            </figure>
          </ScrollReveal>
        </Container>
      </section>

      <section className="aurora grid-overlay relative overflow-hidden text-ink-foreground">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <ScrollReveal>
            <p className="eyebrow">Values</p>
            <h2 className="mt-6 text-h2 uppercase">
              Foundational <span className="text-gradient">convictions</span>
            </h2>
          </ScrollReveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val, i) => (
              <ScrollReveal key={val.title} delayMs={i * 110} distance={22}>
                <div className="glass clip-tag lift h-full p-7">
                  <span className="font-display text-lg font-bold text-gold-soft">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-bold uppercase">{val.title}</h3>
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
