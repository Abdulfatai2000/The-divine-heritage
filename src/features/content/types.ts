export interface PageContent {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  blocks: Record<string, unknown>[];
  isPublished: boolean;
}
