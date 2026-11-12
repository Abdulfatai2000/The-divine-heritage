import { Enquiry } from '@/types';
import { sendTransactionalEmail } from '@/lib/email';
import { env } from '@/lib/config/env';

export class EnquiryService {
  static async submitEnquiry(enquiry: Omit<Enquiry, 'id' | 'status' | 'createdAt'>): Promise<boolean> {
    const result = await sendTransactionalEmail({
      to: [{ email: env.BREVO_SENDER_EMAIL || 'admin@thedivineheritage.com' }],
      subject: `[New Official Enquiry]: ${enquiry.subject}`,
      htmlContent: `<p><strong>Name:</strong> ${enquiry.name}</p><p><strong>Email:</strong> ${enquiry.email}</p><p><strong>Message:</strong></p><p>${enquiry.message}</p>`,
    });

    return result.success;
  }
}

