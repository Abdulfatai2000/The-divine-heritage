import Link from 'next/link';
import { ArrowRight, Sparkles, BookOpen, Award } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { books, works, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { Container } from '@/components/ui/Container';
import { ProgrammesSection } from '@/features/programmes/components/ProgrammesSection';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Tilt3D } from '@/components/motion/Tilt3D';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { KineticText } from '@/components/motion/KineticText';
import { ExecutiveBentoGrid } from '@/components/site/ExecutiveBentoGrid';
import { CenterStageCoverflow, CoverflowCardItem } from '@/components/ui/CenterStageCoverflow';

export const metadata = {
  title: 'The Divine Heritage — Books, Work & Ideas of Mr Emmanuel',
  description: 'The official home of Mr Emmanuel: published books, creative portfolio and programmes.',
};

export default function HomePage() {
  const featuredWorks = works.slice(0, 3);

  const bookCoverflowItems: CoverflowCardItem[] = books.map((b) => ({
    id: b.slug,
    title: b.title,
    subtitle: b.subtitle,
    categoryBadge: b.category,
    extraBadge: naira(b.price),
    image: b.cover,
    buttonLabel: 'Know More',
    href: `/books/${b.slug}`,
  }));

  return (
    <div className="flex flex-col font-sans">
      {/* I · Hero Section */}
      <section className="relative section bg-ink text-white overflow-hidden">
        {/* Ambient Heritage Study Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-[0.25] dark:opacity-[0.35]"
          style={{ backgroundImage: `url('/images/general/heritage-study-bg.jpg')` }}
        />
        {/* Deep Protective Gradient Layer: Ensures 100% Typography Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-ink via-ink/90 to-ink/65"
        />
        {/* Ambient Floating Bokeh Glow Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 left-10 h-72 w-72 rounded-full bg-primary/25 blur-[120px] animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-16 h-80 w-80 rounded-full bg-[#0093b1]/15 blur-[140px] animate-float-reverse"
        />

        <Container size="wide" className="relative z-10 grid items-center gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <ScrollReveal direction="up" distance={24} delayMs={50}>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-1.5 text-xs text-white font-mono mb-4 backdrop-blur-md shadow-md animate-float-subtle">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0093b1] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0093b1]"></span>
                </span>
                <span className="text-[#99d4e0] font-medium">2026 Formations &amp; Cohorts · Intake Open</span>
              </div>

              <p className="text-xs font-mono font-bold tracking-[0.22em] text-[#33a9c1] uppercase drop-shadow-sm">
                I · A legacy in words and work
              </p>

              <h1 className="display mt-4 text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] font-serif">
                <KineticText delayMs={50}>Ideas that </KineticText>
                <em className="text-[#33a9c1] italic font-serif">
                  <KineticText delayMs={160}>outlive </KineticText>
                </em>
                <KineticText delayMs={280}>the moment.</KineticText>
              </h1>

              <p className="mt-8 max-w-xl text-lead text-[#e1f3f7] leading-relaxed drop-shadow-sm font-normal">
                The Divine Heritage is the home of Mr Emmanuel&apos;s books, creative projects and teachings — crafted to inspire purpose, faith and excellence.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton strength={0.25}>
                  <Link
                    href="/books"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-btn font-bold text-white transition-all hover:bg-primary-hover shadow-lg hover:shadow-primary/30 hover:scale-105 active:scale-95 group"
                  >
                    <span>Explore the books</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                  </Link>
                </MagneticButton>

                <MagneticButton strength={0.25}>
                  <Link
                    href="/about"
                    className="inline-flex min-h-[48px] items-center rounded-full border-2 border-white/40 bg-white/10 px-8 py-3.5 text-btn font-bold text-white backdrop-blur-md shadow-md transition-all hover:border-white hover:bg-white/20 hover:scale-105 active:scale-95"
                  >
                    Meet Mr Emmanuel
                  </Link>
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>

          <div className="relative md:col-span-5">
            <ScrollReveal direction="up" distance={32} delayMs={150}>
              {/* Floating Stat Badge 1 (Top Left) */}
              <div className="absolute -top-6 -left-6 z-20 hidden sm:flex items-center gap-3 rounded-2xl border border-white/20 bg-ink/90 p-3.5 shadow-2xl backdrop-blur-md animate-float text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-[#33a9c1] border border-primary/30">
                  <Award className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-mono text-xs font-bold text-white">15+ Years</p>
                  <p className="text-[11px] text-white/70 font-sans">Generational Formation</p>
                </div>
              </div>

              {/* Floating Stat Badge 2 (Bottom Right) */}
              <div className="absolute -bottom-6 -right-6 z-20 hidden sm:flex items-center gap-3 rounded-2xl border border-white/20 bg-ink/90 p-3.5 shadow-2xl backdrop-blur-md animate-float-slow text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0093b1]/20 text-[#33a9c1] border border-[#0093b1]/30">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-mono text-xs font-bold text-white">6 Volumes</p>
                  <p className="text-[11px] text-white/70 font-sans">Published Treatises</p>
                </div>
              </div>

              <Tilt3D maxTilt={7} scale={1.03}>
                <div className="relative group">
                  <div className="absolute -left-3 -top-3 h-full w-full rounded-2xl border-2 border-primary/50 transition-transform duration-500 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5" />
                  <div className="relative overflow-hidden shadow-2xl bg-muted rounded-2xl border border-white/15">
                    <img
                      src="/images/profile/Emmanuel-pic.jpg"
                      alt="Portrait of Mr Emmanuel"
                      className="relative aspect-portrait w-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  </div>
                </div>
              </Tilt3D>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* II · Programmes & Executive Formations Section */}
      <section className="section border-t border-white/10 bg-transparent backdrop-blur-[2px]">
        <Container size="wide">
          <ScrollReveal direction="up" distance={28}>
            <ProgrammesSection
              eyebrow="II · Programmes & Formations"
              title="Programmes & Formations"
              subtitle="Equipping leaders, authors, and scholars through rigorous masterclasses, cohorts, and theological intensives convened by Mr Emmanuel."
            />
            <div className="mt-14 text-center">
              <MagneticButton strength={0.2}>
                <Link
                  href="/programmes"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-primary px-8 py-3.5 text-btn font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground shadow-sm group"
                >
                  <span>View All Programmes & Cohorts</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                </Link>
              </MagneticButton>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* III · Publications Section: 3D Center-Stage Showcase */}
      <section className="bg-ink section text-ink-foreground overflow-hidden">
        <Container size="wide">
          <ScrollReveal direction="up" distance={20}>
            <div className="flex items-end justify-between gap-6 mb-10">
              <div>
                <p className="eyebrow text-[#33a9c1]">III · Publications</p>
                <h2 className="mt-4 font-serif text-h2 text-ink-foreground">
                  Featured Books
                </h2>
              </div>
              <Link
                href="/books"
                className="hidden text-sm font-semibold uppercase tracking-wider text-[#33a9c1] hover:text-[#99d4e0] hover:underline md:block transition-colors"
              >
                View all books &rarr;
              </Link>
            </div>
          </ScrollReveal>

          <CenterStageCoverflow
            items={bookCoverflowItems}
            autoPlayIntervalMs={3500}
            cardHeightClass="h-[380px] sm:h-[440px] md:h-[480px]"
          />
        </Container>
      </section>

      {/* IV · Executive Bento Grid: Credentials, Qualifications & Access */}
      <ExecutiveBentoGrid />

      {/* V · Vision Quote Section */}
      <section className="relative section overflow-hidden bg-ink text-center border-t border-border/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-[0.25]"
          style={{ backgroundImage: `url('/images/general/heritage-study-bg.jpg')` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-black/75 backdrop-blur-[2px]"
        />
        <Container size="narrow" className="relative z-10">
          <ScrollReveal direction="up" distance={24} delayMs={80}>
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary animate-float-subtle shadow-md">
              <Sparkles className="h-5 w-5 text-[#33a9c1]" />
            </div>
            <p className="eyebrow text-[#33a9c1]">V · Vision</p>
            <blockquote className="mt-8 font-serif text-2xl sm:text-3xl md:text-4xl italic leading-snug text-white drop-shadow-md">
              &ldquo;Every gift we carry is an inheritance — meant to be multiplied, shared and passed on.&rdquo;
            </blockquote>
            <p className="mt-6 text-xs font-sans font-semibold tracking-brand text-[#99d4e0] uppercase">
              — MR EMMANUEL
            </p>
          </ScrollReveal>
        </Container>
      </section>

      {/* VI · Selected Work Section */}
      <section className="section border-t border-border bg-background/80 backdrop-blur-[2px]">
        <Container size="wide">
          <ScrollReveal direction="up" distance={20}>
            <p className="eyebrow">VI · Selected work</p>
            <h2 className="mt-4 font-serif text-h2 text-primary">
              Creative portfolio
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredWorks.map((w, index) => (
              <ScrollReveal key={w.slug} delayMs={index * 100} distance={20}>
                <Link href={`/portfolio/${w.slug}`} className="group block">
                  <Tilt3D maxTilt={6} scale={1.025}>
                    <div className="aspect-portrait overflow-hidden bg-muted shadow-card rounded-2xl border border-border/60 hover:shadow-2xl transition-all">
                      <img
                        src={w.cover}
                        alt={w.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 rounded-2xl"
                      />
                    </div>
                  </Tilt3D>
                  <p className="eyebrow mt-5 text-primary font-semibold">{w.category}</p>
                  <h3 className="mt-2 font-serif text-h3 text-foreground transition-colors group-hover:text-primary line-clamp-2">
                    {w.title}
                  </h3>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* VII · Call to Action Banner */}
      <section className="relative overflow-hidden bg-ink py-16 md:py-24 border-t border-border/40 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-[0.20]"
          style={{ backgroundImage: `url('/images/general/heritage-study-bg.jpg')` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-black/75"
        />
        <Container size="wide" className="relative z-10">
          <ScrollReveal direction="up" distance={24}>
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <h2 className="max-w-2xl font-serif text-h2 text-white drop-shadow-md">
                Have a project, speaking request or partnership in mind?
              </h2>
              <MagneticButton strength={0.25}>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center rounded-full bg-primary px-8 py-3.5 text-btn font-bold text-white transition-all hover:bg-primary-hover shadow-lg hover:shadow-primary/30 hover:scale-105 active:scale-95 shrink-0"
                >
                  Get in touch
                </Link>
              </MagneticButton>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
