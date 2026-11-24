import { ProgrammeEvent } from '@/features/programmes/types';

// Dynamic future targets so the countdown timer is always actively ticking with authentic duration
const now = new Date();
const targetCohortIV = new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000);
const targetWorkshop = new Date(now.getTime() + 45 * 24 * 60 * 60 * 1000 + 9 * 60 * 60 * 1000);
const targetSummit = new Date(now.getTime() + 35 * 24 * 60 * 60 * 1000 + 10 * 60 * 60 * 1000);
const targetAcademy = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000 + 18 * 60 * 60 * 1000);

export const WHATSAPP_CONTACT_NUMBER = '+2348031234567'; // Mr Emmanuel's Secretariat Desk

export function getWhatsAppProgrammeUrl(programmeTitle: string): string {
  const message = encodeURIComponent(
    `Hello Mr. Emmanuel & Secretariat, I would like to inquire about "${programmeTitle}". Could you please guide me on registration and participation details?`
  );
  return `https://wa.me/2348031234567?text=${message}`;
}

export function getWhatsAppDirectUrl(): string {
  const message = encodeURIComponent(
    `Hello Mr. Emmanuel, warm greetings from The Divine Heritage platform. I would like to make an inquiry regarding your executive leadership and ministerial programmes.`
  );
  return `https://wa.me/2348031234567?text=${message}`;
}

export const PROGRAMMES: ProgrammeEvent[] = [
  {
    id: 'prog-001',
    slug: 'generational-leadership-masterclass-iv',
    title: 'The Generational Leadership Masterclass (Cohort IV)',
    theme: 'Building Institutions and Deposits That Outlive Transient Seasons',
    category: 'EXECUTIVE_INTENSIVE',
    categoryLabel: 'Executive Masterclass',
    status: 'UPCOMING',
    startDate: targetCohortIV.toISOString(),
    endDate: new Date(targetCohortIV.getTime() + 28 * 24 * 60 * 60 * 1000).toISOString(),
    countdownTarget: targetCohortIV.toISOString(),
    duration: '4-Week Executive Intensive (Saturdays 10:00 AM – 2:00 PM WAT)',
    format: 'HYBRID',
    location: 'Victoria Island, Lagos & Encrypted Global Live Stream',
    summary:
      'A bespoke executive and spiritual formation programme designed for senior pastors, organizational executives, and authors who bear generational mandates.',
    fullDescription: [
      'The Generational Leadership Masterclass is the flagship executive formation cohort convened by Mr Emmanuel. Over four intensive weeks, participants engage in deep intellectual, strategic, and spiritual immersion into the principles of generational stewardship.',
      'Unlike short-lived motivational seminars, this curriculum is built around the architecture of enduring institutions: moral authority, succession planning, publishing as a tool of heritage, and multiplying leaders who carry institutional DNA without compromise.',
      'Each delegate participates in closed-door syndicate discussions, receives rigorous manuscript critiques, and develops a 10-year generational blueprint for their organization or ministerial assignment.',
    ],
    curriculum: [
      {
        moduleNumber: 'Module 01',
        title: 'The Theology & Architecture of Generational Stewardship',
        description:
          'Distinguishing transient success from eternal weight. Establishing moral clarity, institutional covenants, and biblical governance structures.',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Deep Work, Character Audits & Uncompromising Craft',
        description:
          'Developing internal mental discipline and spiritual fortitude to withstand the pressures of public prominence and organizational expansion.',
      },
      {
        moduleNumber: 'Module 03',
        title: 'The Written Word as Generational Deposit',
        description:
          'How published volumes, curricula, and codified thought frameworks create lasting influence far beyond physical presence and lifetime.',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Succession Planning, Spiritual Lineage & Legacy Multiplication',
        description:
          'Passing on vision, values, and stewardship to the next generation without losing philosophical fidelity or theological velocity.',
      },
    ],
    targetAudience: [
      'Senior Pastors, Commissioned Ministers & Apostles',
      'CEOs, Institutional Founders & Civic Leaders',
      'Authors, Educators & Thought Leaders',
      'Emerging Ministry Successors & Executive Directors',
    ],
    prerequisites: [
      'Minimum of 5 years active vocational, ministerial, or organizational leadership experience.',
      'Commitment to attend all four Saturday master sessions in person or via live video feed.',
      'Submission of a 500-word statement of intent explaining your generational mandate.',
    ],
    fee: {
      amount: 75000,
      currency: 'NGN',
      formattedPrice: '₦75,000 / $120',
      isFree: false,
      scholarshipAvailable: true,
      note: 'Partial tuition scholarships available for young ministers and scholars under 30.',
    },
    whatsappUrl: getWhatsAppProgrammeUrl('The Generational Leadership Masterclass (Cohort IV)'),
    flyerImage: '/images/programmes/flyer-generational-leadership.jpg',
    featured: true,
    registrationOpen: true,
    registrationDeadline: 'Limited to 35 Confirmed Delegates per Cohort',
    cohortCapacity: 35,
    enrolledCount: 22,
  },
  {
    id: 'prog-002',
    slug: 'young-ministers-scholars-transition-intensive',
    title: 'The Young Ministers & Scholars Transition Intensive',
    theme: 'Navigating Defining Seasons with Conviction, Depth and Purity',
    category: 'LEADERSHIP_COHORT',
    categoryLabel: 'Scholars Intensive',
    status: 'CURRENT',
    startDate: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    countdownTarget: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    duration: '6-Week Cohort (Currently in Session — Week 3)',
    format: 'VIRTUAL',
    location: 'Closed Zoom Academy & Private Syndicate Forum',
    summary:
      'An intimate coaching and mentorship intensive for graduating university scholars and young ministers transitioning from academia into vocational ministry.',
    fullDescription: [
      'Drawn directly from the core insights of Mr Emmanuel’s seminal book "Final Year Chronicles", this programme addresses the critical transition window between post-graduate preparation and generational deployment.',
      'Participants explore how to navigate career crossroads, maintain spiritual fervour in demanding secular marketplaces, and resist the allure of premature visibility over deep character formation.',
    ],
    curriculum: [
      {
        moduleNumber: 'Module 01',
        title: 'Discerning the Call in Transitional Wilderness Seasons',
        description:
          'Learning to interpret delay, divine preparation, and personal sanctification before public launching.',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Financial Independence & The Rich Beggar Mindset',
        description:
          'Overcoming scarcity theology and mastering ethical value creation, stewardship, and personal wealth principles.',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Mind Mastery & Spiritual Quietude',
        description:
          'Defeating anxiety, identity crises, and comparison through continuous renewal in biblical meditation.',
      },
    ],
    targetAudience: [
      'Graduating University Seniors & Recent Postgraduates',
      'Emerging Campus Ministers & Youth Pastors',
      'Young Christian Professionals entering Corporate or Creative Sectors',
    ],
    fee: {
      amount: 35000,
      currency: 'NGN',
      formattedPrice: '₦35,000 / $50',
      isFree: false,
      scholarshipAvailable: true,
      note: 'Cohort is actively underway. Late observer registrations available upon secretariat approval.',
    },
    whatsappUrl: getWhatsAppProgrammeUrl('The Young Ministers & Scholars Transition Intensive'),
    flyerImage: '/images/programmes/flyer-young-ministers.jpg',
    featured: true,
    registrationOpen: true,
    registrationDeadline: 'Limited observer seats open',
    cohortCapacity: 50,
    enrolledCount: 46,
  },
  {
    id: 'prog-003',
    slug: 'authorship-literary-mandate-workshop',
    title: 'Authorship & Literary Mandate Masterclass',
    theme: 'Discerning, Crafting and Publishing Books of Enduring Weight',
    category: 'WRITING_MASTERCLASS',
    categoryLabel: 'Literary Workshop',
    status: 'UPCOMING',
    startDate: targetWorkshop.toISOString(),
    endDate: new Date(targetWorkshop.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    countdownTarget: targetWorkshop.toISOString(),
    duration: '2-Weekend Masterclass (Fridays & Saturdays)',
    format: 'VIRTUAL',
    location: 'Live Interactive Studio & Editorial Lab',
    summary:
      'A masterclass on the theological, artistic, and technical discipline of authorship, manuscript architecture, and generational publishing.',
    fullDescription: [
      'Mr Emmanuel shares over a decade of personal authorship and creative direction discipline. This masterclass strips away the superficial formulas of self-help publishing to focus on the spiritual discipline of deep research, enduring prose, and timeless literary aesthetics.',
      'Writers will dissect successful chapter architectures, receive live editorial critiques on their book proposals, and learn the practicalities of distribution, cover design, typography, and international copyright protection.',
    ],
    curriculum: [
      {
        moduleNumber: 'Module 01',
        title: 'The Author’s Burden: Discerning Message vs Market Trend',
        description:
          'Identifying themes that carry generational stamina and clarifying your unique authorial voice.',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Prose Craft, Editorial Rigour & Structural Cohesion',
        description:
          'The anatomy of compelling introductions, persuasive theological arguments, and memorable storytelling.',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Production Excellence: Typography, Binding & Imprint Strategy',
        description:
          'Working with editors, type designers, and printers to deliver books that look and feel like museum-grade heirlooms.',
      },
    ],
    targetAudience: [
      'Aspiring & Published Authors',
      'Theologians, Teachers & Academics',
      'Content Creators Seeking to Codify Their Ideas into Print',
    ],
    fee: {
      amount: 50000,
      currency: 'NGN',
      formattedPrice: '₦50,000 / $80',
      isFree: false,
      scholarshipAvailable: false,
    },
    whatsappUrl: getWhatsAppProgrammeUrl('Authorship & Literary Mandate Masterclass'),
    flyerImage: '/images/programmes/flyer-authorship-masterclass.jpg',
    featured: false,
    registrationOpen: true,
    registrationDeadline: 'Registration closes 1 week before commencement',
    cohortCapacity: 40,
    enrolledCount: 14,
  },
  {
    id: 'prog-006',
    slug: 'kingdom-economics-endowment-summit',
    title: 'Kingdom Economics & Generational Endowment Summit',
    theme: 'Building Sovereign Assets, Capital Discipline & Lasting Family Endowments',
    category: 'MINISTERIAL_SUMMIT',
    categoryLabel: 'Economic Summit',
    status: 'UPCOMING',
    startDate: targetSummit.toISOString(),
    endDate: new Date(targetSummit.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    countdownTarget: targetSummit.toISOString(),
    duration: '3-Day National Executive Summit · Hybrid',
    format: 'HYBRID',
    location: 'Civic Centre, Victoria Island, Lagos & Encrypted Global Stream',
    summary:
      'A high-level executive and theological summit exploring generational wealth creation, capital allocation, institutional governance, and sovereign endowments.',
    fullDescription: [
      'Convened by Mr Emmanuel, this 3-day executive summit brings together kingdom leaders, Christian entrepreneurs, and institutional trustees to redefine stewardship beyond consumerism.',
      'Drawing from the core frameworks of "The Rich Beggar", sessions dissect the transition from personal income to multi-generational family and institutional endowments, ethical capital deployment, and kingdom wealth creation.',
    ],
    curriculum: [
      {
        moduleNumber: 'Day 01',
        title: 'The Theology of Capital: From Scarcity to Generational Abundance',
        description: 'Redefining wealth through covenantal theology and institutional architecture.',
      },
      {
        moduleNumber: 'Day 02',
        title: 'Building Sovereign Family & Ministerial Endowments',
        description: 'Practical governance structures, legal frameworks, and long-term asset custody.',
      },
      {
        moduleNumber: 'Day 03',
        title: 'Venture Stewardship & Community Economic Multipliers',
        description: 'Deploying capital for community transformation and generational legacy.',
      },
    ],
    targetAudience: [
      'Entrepreneurs & Institutional Founders',
      'Trustees, Board Members & Senior Pastors',
      'High-Net-Worth Stewards & Philanthropists',
    ],
    fee: {
      amount: 85000,
      currency: 'NGN',
      formattedPrice: '₦85,000 / $130',
      isFree: false,
      scholarshipAvailable: true,
      note: 'Early bird registration open. Group passes available for institutional leadership boards.',
    },
    whatsappUrl: getWhatsAppProgrammeUrl('Kingdom Economics & Generational Endowment Summit'),
    flyerImage: '/images/programmes/flyer-kingdom-economics.jpg',
    featured: false,
    registrationOpen: true,
    registrationDeadline: 'Limited to 120 In-Person Executive Delegates',
    cohortCapacity: 120,
    enrolledCount: 68,
  },
  {
    id: 'prog-007',
    slug: 'systematic-hermeneutics-biblical-exegesis-academy',
    title: 'Systematic Hermeneutics & Biblical Exegesis Academy',
    theme: 'Mastering the Sacred Text: Original Context, Grammar and Theological Rigour',
    category: 'EXECUTIVE_INTENSIVE',
    categoryLabel: 'Theological Academy',
    status: 'UPCOMING',
    startDate: targetAcademy.toISOString(),
    endDate: new Date(targetAcademy.getTime() + 42 * 24 * 60 * 60 * 1000).toISOString(),
    countdownTarget: targetAcademy.toISOString(),
    duration: '6-Week Advanced Intensive (Tuesdays & Thursdays WAT)',
    format: 'VIRTUAL',
    location: 'The Divine Heritage Virtual Seminary & Research Syndicate',
    summary:
      'A rigorous academic and spiritual formation academy on biblical hermeneutics, grammatical-historical exegesis, and covenantal systematic theology.',
    fullDescription: [
      'Designed for teachers of the Word, scholars, and ministers who desire to handle the scriptures with uncompromising intellectual integrity and spiritual depth.',
      'Participants study biblical languages in translation, historical-cultural contexts, redemptive-historical interpretation, and how to construct Christocentric sermons and treatises.',
    ],
    curriculum: [
      {
        moduleNumber: 'Module 01',
        title: 'Foundations of Biblical Hermeneutics: History & Methods',
        description: 'Navigating literal, historical, and grammatical frameworks without eisegesis.',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Syntax, Discourse Analysis & Contextual Boundaries',
        description: 'Extracting authorial intent across Old and New Testament canonical genres.',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Systematic Exegesis to Homiletic Proclamation',
        description: 'Translating rigorous exegetical work into transformative, prophetic preaching.',
      },
    ],
    targetAudience: [
      'Pastors, Teachers & Seminary Scholars',
      'Bible Study Leaders & Fellowship Ministers',
      'Theological Writers & Apologists',
    ],
    fee: {
      amount: 60000,
      currency: 'NGN',
      formattedPrice: '₦60,000 / $95',
      isFree: false,
      scholarshipAvailable: true,
      note: 'Partial bursary grants available for full-time campus ministers.',
    },
    whatsappUrl: getWhatsAppProgrammeUrl('Systematic Hermeneutics & Biblical Exegesis Academy'),
    flyerImage: '/images/programmes/flyer-hermeneutics-academy.jpg',
    featured: false,
    registrationOpen: true,
    registrationDeadline: 'Limited to 45 Enrolled Fellows',
    cohortCapacity: 45,
    enrolledCount: 29,
  },
  {
    id: 'prog-004',
    slug: 'the-rich-beggar-economic-stewardship-forum-2025',
    title: 'The Rich Beggar: Economic Stewardship & Kingdom Wealth Forum',
    theme: 'Unlocking the Riches Within and Around You for Community Transformation',
    category: 'MINISTERIAL_SUMMIT',
    categoryLabel: 'Economic Forum',
    status: 'PAST',
    startDate: '2025-10-14T09:00:00Z',
    endDate: '2025-10-16T17:00:00Z',
    countdownTarget: '2025-10-14T09:00:00Z',
    duration: '3-Day National Summit',
    format: 'IN_PERSON',
    location: 'Muson Centre, Onikan, Lagos',
    summary:
      'A historic 3-day conference examining wealth creation, capital allocation, and biblical economics based on Mr Emmanuel’s book "The Rich Beggar".',
    fullDescription: [
      'Conducted in October 2025, this landmark conference gathered over 420 church leaders, entrepreneurs, and young visionaries from across Nigeria, Ghana, and the diaspora.',
      'Key sessions unpacked practical frameworks for breaking generational poverty, establishing community endowments, and navigating macro-economic volatility with poise and integrity.',
    ],
    curriculum: [
      {
        moduleNumber: 'Keynote 01',
        title: 'De-mystifying Capital: Recognizing Intrinsic Divine Endowments',
        description: 'How intellectual property, moral credibility, and relational capital precede monetary assets.',
      },
      {
        moduleNumber: 'Keynote 02',
        title: 'Building Enterprise for Generational Endowment',
        description: 'Corporate structures that sustain kingdom impact across multiple family generations.',
      },
    ],
    targetAudience: ['Entrepreneurs', 'Pastoral Councils', 'Civic Leaders'],
    fee: {
      amount: 0,
      currency: 'NGN',
      formattedPrice: 'Admission by Registration',
      isFree: true,
    },
    whatsappUrl: getWhatsAppProgrammeUrl('The Rich Beggar Forum Archive Inquiry'),
    flyerImage: '/images/programmes/flyer-rich-beggar-forum.svg',
    featured: false,
    registrationOpen: false,
    impactRecap: {
      attendees: 420,
      locationsRepresented: '12 Nigerian States & 4 West African Nations',
      keyOutcome:
        'Over 80 community micro-endowments established and 400+ copies of The Rich Beggar deployed to theological faculties.',
    },
  },
  {
    id: 'prog-005',
    slug: 'final-year-chronicles-transition-summit-unilag',
    title: 'Final Year Scholars Transition Summit: University of Lagos',
    theme: 'Stepping into Your Defining Decade with Moral Clarity and Mastery',
    category: 'KEYNOTE_LECTURE',
    categoryLabel: 'University Keynote',
    status: 'PAST',
    startDate: '2025-06-22T10:00:00Z',
    endDate: '2025-06-22T16:00:00Z',
    countdownTarget: '2025-06-22T10:00:00Z',
    duration: 'Full-Day Campus Summit',
    format: 'IN_PERSON',
    location: 'Main Auditorium, University of Lagos, Akoka',
    summary:
      'A high-impact campus-wide transition keynote for 850 graduating scholars, student fellowship presidents, and young professionals.',
    fullDescription: [
      'An electrifying convocation-season keynote gathering addressing post-graduate anxiety, ethical navigation in contemporary corporate Africa, and discovering divine purpose.',
      'Students received personal autographed copies of "Final Year Chronicles" and engaged in an extensive 90-minute open interactive question-and-answer session with Mr Emmanuel.',
    ],
    curriculum: [
      {
        moduleNumber: 'Session 01',
        title: 'The Myth of the Straight Line Career',
        description: 'Embracing divine detours and refining seasons as vital training grounds.',
      },
      {
        moduleNumber: 'Session 02',
        title: 'The Crucible of Integrity in Corporate Governance',
        description: 'Staying incorruptible and uncompromising in complex modern institutions.',
      },
    ],
    targetAudience: ['Graduating Scholars', 'Fellowship Leaders', 'Postgraduates'],
    fee: {
      amount: 0,
      currency: 'NGN',
      formattedPrice: 'Free Campus Fellowship Mandate',
      isFree: true,
    },
    whatsappUrl: getWhatsAppProgrammeUrl('Final Year Scholars Transition Summit Archive'),
    flyerImage: '/images/programmes/flyer-unilag-summit.svg',
    featured: false,
    registrationOpen: false,
    impactRecap: {
      attendees: 850,
      locationsRepresented: '6 Universities Across South-West Nigeria',
      keyOutcome:
        '650 complimentary student handbook editions gifted; 120 transition accountability circles formed.',
    },
  },
];

export const getProgrammeBySlug = (slug: string) =>
  PROGRAMMES.find((p) => p.slug === slug);

export const getUpcomingProgrammes = () =>
  PROGRAMMES.filter((p) => p.status === 'UPCOMING' || p.status === 'CURRENT');

export const getPastProgrammes = () =>
  PROGRAMMES.filter((p) => p.status === 'PAST');

export const getFlagshipProgramme = () =>
  PROGRAMMES.find((p) => p.featured && p.status === 'UPCOMING') || PROGRAMMES[0];

