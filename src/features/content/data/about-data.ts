/**
 * Structured content for the About experience.
 * Conforms to PRD Section 2.1 (Authenticity) — no simulated quotes or claims.
 */

export interface Pillar {
  number: string;
  title: string;
  summary: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface MilestoneItem {
  period: string;
  title: string;
  description: string;
  status: 'verified' | 'pending_confirmation';
}

export const ABOUT_PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'Authorship & Literary Stewardship',
    summary: 'Imparting divine insight and timeless principles through published works.',
    description:
      'Writing with clarity, theological depth, and practical relevance to guide readers toward purposeful living and spiritual maturity.',
  },
  {
    number: '02',
    title: 'Keynote & Speaking Mandates',
    summary: 'Addressing faith, leadership, governance, and institutional stewardship.',
    description:
      'Conveying convicting truth and strategic direction across conferences, executive roundtables, and ministerial assemblies.',
  },
  {
    number: '03',
    title: 'Generational Mentorship',
    summary: 'Equipping emerging leaders with character, discipline, and vision.',
    description:
      'Nurturing principled changemakers prepared to steward enterprise, family life, and societal responsibility with excellence.',
  },
];

export const CORE_VALUES: ValueItem[] = [
  {
    title: 'Divine Purpose',
    description: 'Every endeavour is anchored in eternal counsel, seeking to align human initiative with divine design.',
  },
  {
    title: 'Uncompromising Integrity',
    description: 'Stewardship demands transparency, moral consistency, and total fidelity to truth in private and public life.',
  },
  {
    title: 'Excellence as Worship',
    description: 'Pursuing the highest tier of quality, diligence, and intellectual rigour in all expressions of work.',
  },
  {
    title: 'Generational Vision',
    description: 'Building institutions and legacies structured to outlive immediate triumphs and empower posterity.',
  },
];

export const BIOGRAPHY_SUMMARY = {
  intro:
    'Mr Emmanuel is an author, speaker, and minister devoted to the articulation of divine truth, leadership excellence, and transformational stewardship.',
  mission:
    'To establish a credible, timeless platform that connects seekers, leaders, and communities to enduring wisdom, literary publications, and purposeful engagement.',
  narrativeNote:
    'Detailed biographical milestones, chronological narrative, and verified archival materials will be updated upon final stakeholder review with Mr Emmanuel.',
};

