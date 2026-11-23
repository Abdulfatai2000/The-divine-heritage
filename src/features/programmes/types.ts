export type ProgrammeStatus = 'UPCOMING' | 'CURRENT' | 'PAST';

export type ProgrammeCategory =
  | 'EXECUTIVE_INTENSIVE'
  | 'MINISTERIAL_SUMMIT'
  | 'LEADERSHIP_COHORT'
  | 'WRITING_MASTERCLASS'
  | 'KEYNOTE_LECTURE';

export interface CurriculumModule {
  moduleNumber: string;
  title: string;
  description: string;
}

export interface ProgrammeEvent {
  id: string;
  slug: string;
  title: string;
  theme: string;
  category: ProgrammeCategory;
  categoryLabel: string;
  status: ProgrammeStatus;
  startDate: string; // ISO String
  endDate: string;
  countdownTarget: string; // ISO String for upcoming timer
  duration: string;
  format: 'VIRTUAL' | 'IN_PERSON' | 'HYBRID';
  location: string;
  summary: string;
  fullDescription: string[];
  curriculum: CurriculumModule[];
  targetAudience: string[];
  prerequisites?: string[];
  fee: {
    amount: number;
    currency: 'NGN' | 'USD';
    formattedPrice: string;
    isFree?: boolean;
    scholarshipAvailable?: boolean;
    note?: string;
  };
  whatsappUrl: string;
  flyerImage?: string;
  featured?: boolean;
  registrationOpen: boolean;
  registrationDeadline?: string;
  cohortCapacity?: number;
  enrolledCount?: number;
  impactRecap?: {
    attendees: number;
    locationsRepresented: string;
    keyOutcome: string;
  };
}

export interface ProgrammeApplicationInput {
  programmeId: string;
  programmeTitle?: string;
  fullName: string;
  email: string;
  phone?: string;
  phoneOrWhatsApp?: string;
  city?: string;
  country?: string;
  organization?: string;
  organizationOrInstitution?: string;
  designation?: string;
  currentRole?: string;
  attendanceMode: 'IN_PERSON' | 'VIRTUAL';
  statementOfIntent: string;
}

