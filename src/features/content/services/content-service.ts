import { PageContent } from '../types';

export class ContentService {
  static async getPageBySlug(slug: string): Promise<PageContent | null> {
    if (!slug) return null;
    // TODO: Connect database query for page content
    return null;
  }
}
