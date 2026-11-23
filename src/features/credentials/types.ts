export type CredentialCategory =
  | 'ACADEMIC_DEGREE'
  | 'PROFESSIONAL_FELLOWSHIP'
  | 'MINISTERIAL_ORDINATION'
  | 'EXECUTIVE_CERTIFICATE'
  | 'HONOUR_AWARD';

export interface CredentialItem {
  id: string;
  title: string;
  subtitle?: string;
  conferringBody: string;
  location?: string;
  year: string;
  category: CredentialCategory;
  categoryLabel: string;
  verificationRef?: string;
  isVerified: boolean;
  field: string;
  citation?: string;
  badgeText?: string;
}

export interface ExecutiveProfile {
  fullName: string;
  designation: string;
  summary: string;
  cvDownloadUrl: string;
  whatsAppDirectUrl: string;
  emailContact: string;
  location: string;
  languages: string[];
  competencies: string[];
  careerHighlights: {
    role: string;
    organization: string;
    period: string;
    description: string;
  }[];
}

