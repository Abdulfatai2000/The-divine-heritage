import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-heritage-navy-950 py-24 text-white sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.15),transparent_50%)]" />
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-serif text-xs font-semibold tracking-[0.25em] text-heritage-gold-400 uppercase">
              The Official Platform of Mr Emmanuel
            </span>
            <h1 className="mt-4 font-serif text-4xl font-extrabold tracking-tight sm:text-6xl sm:leading-tight">
              {SITE_CONFIG.name}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-heritage-navy-200 sm:text-lg">
              A consecrated destination dedicated to visionary leadership, literary works,
              transformational mentorship, and the enduring legacy of divine purpose.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/books">
                <Button size="lg" className="px-8 shadow-elevated">
                  Explore Publications
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-heritage-navy-700 text-white hover:bg-heritage-navy-800"
                >
                  Discover The Vision
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
              Foundational Pillars
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Purposed Leadership & Influence
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card className="hover:border-primary/50 transition-colors">
              <CardHeader>
                <span className="font-serif text-3xl font-bold text-primary">01</span>
                <CardTitle className="mt-2">Authorship & Works</CardTitle>
                <CardDescription>
                  Inspirational literature and study volumes crafted to impart divine wisdom,
                  clarity, and personal mastery.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href="/books"
                  className="text-xs font-semibold tracking-wider text-primary hover:underline uppercase"
                >
                  View Catalogue &rarr;
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardHeader>
                <span className="font-serif text-3xl font-bold text-primary">02</span>
                <CardTitle className="mt-2">Keynote & Speaking</CardTitle>
                <CardDescription>
                  Ministerial and executive engagements addressing faith, institutional
                  stewardship, and transformative vision.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href="/portfolio"
                  className="text-xs font-semibold tracking-wider text-primary hover:underline uppercase"
                >
                  View Portfolio &rarr;
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardHeader>
                <span className="font-serif text-3xl font-bold text-primary">03</span>
                <CardTitle className="mt-2">Programmes & Mentorship</CardTitle>
                <CardDescription>
                  Curated leadership intensives and cohorts designed to nurture the next
                  generation of principled changemakers.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href="/programmes"
                  className="text-xs font-semibold tracking-wider text-primary hover:underline uppercase"
                >
                  Explore Programmes &rarr;
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="bg-heritage-cream-100 dark:bg-heritage-navy-900/40 py-20 sm:py-24 border-y border-border">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
                Curated Store
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Featured Books & Resources
              </h2>
            </div>
            <Link href="/store" className="mt-4 md:mt-0">
              <Button variant="outline">Browse Complete Store</Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Catalogue item placeholder - dynamically fed by catalogue module */}
            <Card className="bg-card">
              <div className="aspect-[3/4] w-full bg-heritage-navy-900/10 dark:bg-heritage-navy-800 flex items-center justify-center p-6 text-center">
                <span className="font-serif text-sm tracking-wider text-muted-foreground uppercase">
                  Featured Book Showcase
                </span>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Publications by Mr Emmanuel</CardTitle>
                <CardDescription>
                  Available in premium hardcover, paperback, and instant digital editions (PDF & ePub).
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/books">
                  <Button variant="primary" size="sm" className="w-full">
                    View Publication Details
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 sm:py-24 bg-background">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
            Stay Connected
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Join The Heritage Dispatch
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Subscribe to receive periodic essays, announcements of upcoming publications,
            and exclusive invitations to executive mentorship cohorts.
          </p>
          <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              required
              className="flex h-11 w-full rounded-md border border-input bg-background px-4 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <Button type="submit" size="md" className="h-11 px-6 whitespace-nowrap">
              Subscribe
            </Button>
          </form>
          <p className="mt-3 text-[11px] text-muted-foreground">
            We honor your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </div>
  );
}
