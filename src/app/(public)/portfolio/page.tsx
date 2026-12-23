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
            Selected <em className="font-normal italic text-gold-soft">work</em>
          </>
        }
        intro="Campaigns, publications and visual identities. Final artwork will replace these plates as Mr Emmanuel supplies it."
      />

      <section className="grain grain-light relative overflow-hidden bg-background">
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
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground'
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>

          {/* Portfolio Grid */}
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorks.map((w, i) => (
              <ScrollReveal key={w.slug} delayMs={(i % 3) * 110} distance={24}>
              <Link href={`/portfolio/${w.slug}`} className="group block">
                <article>
                  <div className="transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
                    <WorkPlate title={w.title} category={w.category} client={w.client} index={i} />
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-4 border-t border-border pt-5">
                    <div>
                      <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-brass">
                        {w.category} · {w.client}
                      </p>
                      <h2 className="mt-2 font-serif text-2xl leading-tight transition-colors duration-500 group-hover:text-brass">
                        {w.title}
                      </h2>
                      <p className="mt-2 font-reading italic leading-relaxed text-muted-foreground">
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
            <p className="border-y border-border py-14 text-center font-reading text-lg italic text-muted-foreground">
              No work has been published in this category yet.
            </p>
          )}
        </Container>
      </section>
    </div>
  );
}
