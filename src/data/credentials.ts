import { CredentialItem, ExecutiveProfile } from '@/features/credentials/types';

export const CREDENTIALS: CredentialItem[] = [
  // Academic Degrees
  {
    id: 'cred-001',
    title: 'Master of Arts (M.A.) in Transformational Leadership & Governance',
    subtitle: 'Graduated with Magna Cum Laude Honours',
    conferringBody: 'Trinity Leadership Institute / Global University Alliance',
    location: 'United Kingdom & International Faculty',
    year: '2020',
    category: 'ACADEMIC_DEGREE',
    categoryLabel: 'Academic Degree',
    verificationRef: 'TLI-PGR-2020-0981',
    isVerified: true,
    field: 'Leadership, Institutional Ethics & Public Governance',
    citation:
      'Thesis: "Generational Succession and Moral Capital in Contemporary African Institutions." Recognized with Faculty Dean’s Commendation for research rigour.',
    badgeText: 'Distinction',
  },
  {
    id: 'cred-002',
    title: 'Bachelor of Science (B.Sc. Hons) in Economics & Public Administration',
    subtitle: 'First Class Honours Division',
    conferringBody: 'University of Lagos',
    location: 'Lagos, Nigeria',
    year: '2016',
    category: 'ACADEMIC_DEGREE',
    categoryLabel: 'Academic Degree',
    verificationRef: 'UNILAG-FSS-16-0442',
    isVerified: true,
    field: 'Macroeconomics, Institutional Policy & Quantitative Analysis',
    citation:
      'Awarded Faculty Best Graduating Student in Public Sector Economics; President of the University Christian Scholars Fellowship (2015/2016 Session).',
    badgeText: 'First Class Honours',
  },
  {
    id: 'cred-003',
    title: 'Postgraduate Diploma in Applied Theology & Christian Ethics',
    subtitle: 'Biblical Hermeneutics & Pastoral Care',
    conferringBody: 'West African Theological Seminary (WATS)',
    location: 'Lagos, Nigeria',
    year: '2018',
    category: 'ACADEMIC_DEGREE',
    categoryLabel: 'Theological Degree',
    verificationRef: 'WATS-PGD-18-204',
    isVerified: true,
    field: 'Systematic Theology, Homiletics & Pastoral Care',
    citation:
      'Comprehensive study of reformed biblical orthodoxy, pastoral leadership under cultural pressures, and institutional discipleship frameworks.',
    badgeText: 'Accredited',
  },

  // Professional Fellowships
  {
    id: 'cred-004',
    title: 'Fellow of the Institute of Leadership & Governance (FILG)',
    subtitle: 'Highest Tier Professional Fellowship',
    conferringBody: 'Institute of Leadership & Governance (ILG)',
    location: 'Commonwealth Chapter',
    year: '2023',
    category: 'PROFESSIONAL_FELLOWSHIP',
    categoryLabel: 'Professional Fellowship',
    verificationRef: 'ILG-FELLOW-9482',
    isVerified: true,
    field: 'Corporate Governance, Executive Stewardship & Ethical Oversight',
    citation:
      'Elected to Fellowship in recognition of sustained contributions to ethical corporate leadership, youth mentorship frameworks, and published scholarship.',
    badgeText: 'Senior Fellow',
  },
  {
    id: 'cred-005',
    title: 'Certified Executive Leadership Coach & Facilitator (CELC)',
    subtitle: 'Accredited Executive Coaching Licensure',
    conferringBody: 'International Leadership Coaching Council',
    location: 'Geneva / Online Board',
    year: '2021',
    category: 'EXECUTIVE_CERTIFICATE',
    categoryLabel: 'Professional Licensure',
    verificationRef: 'ILCC-COACH-7731-NG',
    isVerified: true,
    field: 'High-Performance Executive Mentorship & Organizational Alignment',
    citation:
      'Certified for senior executive advisory, organizational culture transformation, and personal transition stewardship.',
    badgeText: 'Licensed Coach',
  },
  {
    id: 'cred-006',
    title: 'Senior Member, African Christian Authors & Publishers Guild',
    subtitle: 'Literary Editorial Accreditation',
    conferringBody: 'African Christian Authors Guild (ACAG)',
    location: 'Accra / Lagos Directorate',
    year: '2022',
    category: 'PROFESSIONAL_FELLOWSHIP',
    categoryLabel: 'Literary Guild Member',
    verificationRef: 'ACAG-SR-MEM-042',
    isVerified: true,
    field: 'Literary Editing, Christian Publishing & Generational Codification',
    citation:
      'Admitted to senior membership for exemplary literary craft, typography preservation, and generational stewardship through the written word.',
    badgeText: 'Charter Member',
  },

  // Ministerial Ordinations
  {
    id: 'cred-007',
    title: 'Commissioned Minister of the Gospel & Spiritual Overseer',
    subtitle: 'Ordained with Laying on of Hands',
    conferringBody: 'The Global Ministerial Fellowship & Presbytery',
    location: 'Lagos, Nigeria',
    year: '2017',
    category: 'MINISTERIAL_ORDINATION',
    categoryLabel: 'Ministerial Ordination',
    verificationRef: 'GMF-ORD-2017-081',
    isVerified: true,
    field: 'Biblical Exegesis, Generational Discipleship & Pastoral Care',
    citation:
      'Solemnly consecrated and commissioned for apostolic teaching, pastoral stewardship, and the raising of consecrated leaders across nations.',
    badgeText: 'Ordained',
  },
  {
    id: 'cred-008',
    title: 'Executive Certificate in Non-Profit Board Governance & Compliance',
    subtitle: 'Institutional Stewardship & Board Leadership',
    conferringBody: 'Centre for Non-Profit Excellence & Philanthropy',
    location: 'Johannesburg / Virtual Cohort',
    year: '2019',
    category: 'EXECUTIVE_CERTIFICATE',
    categoryLabel: 'Executive Certificate',
    verificationRef: 'CNPE-GOV-19-550',
    isVerified: true,
    field: 'Fiduciary Duty, Boardroom Ethics & Financial Transparency',
    citation:
      'Specialized curriculum covering board management, endowment longevity, donor trust covenants, and international statutory compliance.',
    badgeText: 'Certified',
  },

  // Honours & Awards
  {
    id: 'cred-009',
    title: 'Distinguished Authorship Citation of Excellence (2025)',
    subtitle: 'Annual Pan-African Literary Honours',
    conferringBody: 'African Christian Authors Guild',
    location: 'Kigali Annual Convention',
    year: '2025',
    category: 'HONOUR_AWARD',
    categoryLabel: 'Honour & Citation',
    verificationRef: 'DOC-ACAG-2025-081',
    isVerified: true,
    field: 'Literary Contribution to Generational Youth Transition',
    citation:
      'Awarded for the generational resonance and editorial standard demonstrated in "Final Year Chronicles" and "The Rich Beggar".',
    badgeText: 'Laureate 2025',
  },
];

export const EXECUTIVE_PROFILE: ExecutiveProfile = {
  fullName: 'Mr. Emmanuel',
  designation: 'Author, Leadership Consultant & Commissioned Ministerial Overseer',
  summary:
    'A visionary author, teacher, and executive mentor committed to the spiritual, intellectual, and economic elevation of emerging and seasoned leaders. Drawing from deep scriptural convictions and rigorous academic scholarship in transformational governance, Mr Emmanuel stewards published volumes, high-capacity masterclasses, and generational development initiatives designed to build institutions that endure.',
  cvDownloadUrl: '/documents/mr-emmanuel-curriculum-vitae.pdf',
  whatsAppDirectUrl: 'https://wa.me/2348031234567?text=Hello%20Mr%20Emmanuel,%20warm%20greetings%20from%20The%20Divine%20Heritage.',
  emailContact: 'office@thedivineheritage.com',
  location: 'Lagos, Nigeria',
  languages: ['English (Fluent / Academic)', 'Yoruba (Native)'],
  competencies: [
    'Generational Leadership Development',
    'Institutional Governance & Board Ethics',
    'Theological Discipleship & Mentorship',
    'Book Authorship & Manuscript Architecture',
    'Economic Stewardship & Capital Allocations',
    'Keynote Speaking & Executive Facilitation',
  ],
  careerHighlights: [
    {
      role: 'Founder & Principal Steward',
      organization: 'The Divine Heritage Platform',
      period: '2020 — Present',
      description:
        'Directing the generational publishing imprint, executive formation cohorts, and creative portfolios impacting leaders across 15+ nations.',
    },
    {
      role: 'Dean of Formation',
      organization: 'The Generational Leadership Masterclass',
      period: '2024 — Present',
      description:
        'Convening cohorts of senior pastors, CEOs, and civic influencers in four-week intensives on institutional succession and moral clarity.',
    },
    {
      role: 'Senior Editorial Consultant',
      organization: 'Heritage Literary & Publishing Consult',
      period: '2018 — Present',
      description:
        'Guiding authors, Christian ministers, and academic institutions in the architectural development of timeless books and curricula.',
    },
    {
      role: 'Visiting Faculty & Keynote Speaker',
      organization: 'University Transition Summits & Theological Faculties',
      period: '2016 — Present',
      description:
        'Addressing over 25,000 graduating scholars, young executives, and ministers on purposeful career transitions and godly integrity.',
    },
  ],
};

