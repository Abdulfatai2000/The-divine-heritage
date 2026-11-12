'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { STORE_CATEGORIES, PUBLICATIONS_CATALOGUE } from '@/features/products/data/books-data';

export default function StorePage() {
  const [activeCategory, setActiveCategory] = useState('all');

  // Filter catalogue based on active category
  const filteredItems = PUBLICATIONS_CATALOGUE.filter((item) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'books') return item.formats.some((f) => f.includes('Hardcover') || f.includes('Paperback'));
    if (activeCategory === 'digital') return item.formats.some((f) => f.includes('Digital'));
    return false;
  });

  return (
    <div className="py-12 sm:py-16">
      <Container size="wide">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Store' }]} className="mb-8" />

        {/* Store Header */}
        <div className="border-b border-border pb-10">
          <SectionHeading
            eyebrow="E-Commerce & Resources"
            title="The Heritage Store"
            description="Official store destination for books, study guides, and digital publications by Mr Emmanuel."
            align="left"
            size="lg"
            as="h1"
          />
        </div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-border pb-4" role="tablist" aria-label="Product Categories">
          {STORE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                activeCategory === cat.slug
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Notice regarding Inventory State */}
        <div className="mt-8 rounded-lg border border-border/70 bg-card p-6 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-serif text-sm font-bold text-foreground">
              Official Store Readiness
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Product prices, verified inventory levels, and payment checkout will be activated
              concurrently with confirmed publication dates. No fictional pricing is displayed.
            </p>
          </div>
          <Badge variant="outline" className="self-start sm:self-center whitespace-nowrap text-xs">
            Commercial Setup Pending Confirmation
          </Badge>
        </div>

        {/* Product Grid / Empty State */}
        <div className="mt-12">
          {filteredItems.length === 0 ? (
            <EmptyState
              title="No Items Found in this Category"
              description="No resources currently match the selected filter. Try selecting another category."
              actionLabel="Show All Resources"
              onAction={() => setActiveCategory('all')}
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((product) => (
                <Card key={product.id} className="flex flex-col justify-between overflow-hidden">
                  <div className="aspect-[4/3] w-full bg-heritage-navy-950 text-white flex flex-col items-center justify-center p-6 text-center relative">
                    <span className="font-serif text-xs tracking-brand text-heritage-gold-400 uppercase">
                      Catalogue Record
                    </span>
                    <h4 className="font-serif text-lg font-bold mt-2">
                      {product.title}
                    </h4>
                    <span className="text-[10px] text-muted-foreground mt-3 uppercase tracking-wider">
                      Pricing Pending Confirmation
                    </span>
                  </div>

                  <CardHeader>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-medium text-primary uppercase text-[10px]">
                        {product.status === 'IN_PREPARATION' ? 'In Preparation' : 'Catalogue'}
                      </span>
                      <span className="text-muted-foreground text-[10px]">
                        {product.formats.length} formats discussed
                      </span>
                    </div>
                    <CardTitle className="text-lg">{product.title}</CardTitle>
                    <CardDescription className="text-xs leading-relaxed mt-2">
                      {product.summary}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="border-t border-border/50 pt-4 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground font-mono">
                        Price: TBD
                      </span>
                      <Link href="/contact?subject=Store+Inquiry">
                        <Button variant="outline" size="sm">
                          Enquire Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
