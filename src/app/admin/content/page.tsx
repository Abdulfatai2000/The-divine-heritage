import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ContentRepository, ProductRepository } from '@/lib/database/repositories';
import {
  Home,
  UserCheck,
  Briefcase,
  Award,
  PenTool,
  ShieldAlert,
  Calendar,
  ArrowRight,
  Sparkles,
  FileText,
  CheckCircle2,
} from 'lucide-react';

export const metadata = {
  title: 'Website Content Management System | The Divine Heritage Admin',
};

export default async function AdminContentPage() {
  const homepage = await ContentRepository.getHomepage();
  const portfolio = await ContentRepository.getPortfolio();
  const achievements = await ContentRepository.getAchievements();
  const articles = await ContentRepository.getArticles();
  const policies = await ContentRepository.getPolicies();
  const programmes = await ContentRepository.getProgrammes();

  const sections = [
    {
      title: 'Homepage Editor',
      description: 'Hero headline, brand positioning, central quote statement, and selected showcase works.',
      href: '/admin/content/homepage',
      icon: Home,
      stat: `Flagship: ${homepage.featuredBookSlug}`,
      status: 'Live',
    },
    {
      title: 'About & Story Pillars',
      description: 'Biographical narrative, ministerial mandate, and the 4 Core Values defining Mr Emmanuel’s work.',
      href: '/admin/content/about',
      icon: UserCheck,
      stat: '4 Core Values Configured',
      status: 'Live',
    },
    {
      title: 'Portfolio & Creative Works',
      description: 'Campaigns, publication branding, event flyers, and visual identity projects.',
      href: '/admin/content/portfolio',
      icon: Briefcase,
      stat: `${portfolio.length} Projects Documented`,
      status: 'Live',
    },
    {
      title: 'Achievements & Honors',
      description: 'Citations, peer awards, leadership honors, and verified credential references.',
      href: '/admin/content/achievements',
      icon: Award,
      stat: `${achievements.length} Verified Milestones`,
      status: 'Live',
    },
    {
      title: 'Writing & Essays Archive',
      description: 'Published reflections, theological monographs, essays, and reading time parameters.',
      href: '/admin/content/writing',
      icon: PenTool,
      stat: `${articles.length} Essays Published`,
      status: 'Live',
    },
    {
      title: 'Legal Governance Policies',
      description: 'Terms of sale, privacy charter, return & refund parameters, and courier shipping policies.',
      href: '/admin/content/policies',
      icon: ShieldAlert,
      stat: `${policies.length} Active Policies`,
      status: 'Live',
    },
    {
      title: 'Programmes & Fellowships',
      description: 'Internal curriculum staging for Generational Leaders Fellowship and Masterclasses.',
      href: '/admin/content/programmes',
      icon: Calendar,
      stat: `${programmes.length} Staged Cohorts`,
      status: 'Internal Only',
      badgeVariant: 'secondary' as const,
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
            Website Governance & Publishing
          </span>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Website Content Management (CMS)
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Administer public copy, biographical narrative, creative archives, intellectual writing, and policies.
          </p>
        </div>
      </div>

      {/* Grid of Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <Link key={sec.href} href={sec.href} className="group block">
              <Card className="h-full border border-border/80 hover:border-primary/50 transition-all hover:shadow-md bg-card flex flex-col justify-between p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </span>
                    <Badge
                      variant={sec.badgeVariant || 'outline'}
                      className="text-[10px] font-mono"
                    >
                      {sec.status}
                    </Badge>
                  </div>
                  <h3 className="font-serif text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {sec.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {sec.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {sec.stat}
                  </span>
                  <span className="text-primary flex items-center gap-1 font-medium group-hover:translate-x-0.5 transition-transform">
                    <span>Manage</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
