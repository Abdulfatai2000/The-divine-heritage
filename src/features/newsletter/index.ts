import { addNewsletterSubscriber } from '@/lib/email';

export class NewsletterService {
  static async subscribe(email: string): Promise<boolean> {
    return addNewsletterSubscriber({ email });
  }
}

