export interface Engagement {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  featuredImageUrl: string;
  eventDate?: string | null;
  isFeatured: boolean;
}
