'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { works } from '@/data/catalog';
import { PageHeader } from '@/components/site/PageHeader';
import { WorkPlate } from '@/components/site/WorkPlate';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

export default function PortfolioPage() {
  const categories = ['All', ...Array.from(new Set(works.map((w) => w.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredWorks =
    activeCategory === 'All'
      ? works
      : works.filter((w) => w.category === activeCategory);

  return (
    <div>
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            Selected <span className="text-gradient">work</span>
          </>
        }
        intro="Campaigns, publications and visual identities. Final artwork will replace these plates as Mr Emmanuel supplies it."
      />

      <section className="aurora-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] py-16 md:py-24">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter work by category">
            {categories.map((c) => {
              const isSelected = activeCategory === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveCategory(c)}
                  aria-pressed={isSelected}
                  className={cn(
                    'filter-tab',
                    isSelected
                      ? 'border-transparent bg-gradient-to-r from-primary to-gold text-primary-foreground shadow-glow'
                      : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground'
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>

          {/* Portfolio Grid */}
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {filteredWorks.map((w, i) => (
              <ScrollReveal
                key={w.slug}
                delayMs={(i % 3) * 110}
                distance={24}
                className={i % 5 === 0 ? 'lg:col-span-4' : i % 5 === 1 ? 'lg:col-span-2' : 'lg:col-span-2'}
              >
              <Link href={`/portfolio/${w.slug}`} className="group block">
                <article>
                  <div className="lift">
                    <WorkPlate title={w.title} category={w.category} client={w.client} index={i} className={i % 5 === 0 ? 'aspect-[16/10] lg:aspect-[16/9]' : undefined} />
                  </div>
                  <div className="rounded-[36px] mt-5 flex items-start justify-between gap-4 border border-border/70 bg-card p-5 shadow-card transition duration-300 group-hover:border-gold/60">
                    <div>
                      <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass">
                        {w.category} · {w.client}
                      </p>
                      <h2 className="mt-2 font-display  tracking-tight text-2xl leading-tight transition duration-300 group-hover:text-brass">
                        {w.title}
                      </h2>
                      <p className="mt-2 font-medium leading-relaxed text-muted-foreground">
                        {w.summary}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-brass transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                </article>
              </Link>
              </ScrollReveal>
            ))}
          </div>
          {filteredWorks.length === 0 && (
            <p className="rounded-full border border-border/70 bg-card px-6 py-14 text-center text-lg text-muted-foreground">
              No work has been published in this category yet.
            </p>
          )}
        </Container>
      </section>
    </div>
  );
}
