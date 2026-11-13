import { NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/validations';
import { sendTransactionalEmail } from '@/lib/email';
import { EnquiryRepository } from '@/lib/database/repositories';

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = enquirySchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid enquiry form submission', details: result.error.format() },
        { status: 400 }
      );
    }

    const { name, email, subject, type, message } = result.data;

    // Persist to EnquiryRepository
    await EnquiryRepository.create({
      fullName: name,
      email,
      subject,
      message,
      category:
        type === 'SPEAKING_INVITATION'
          ? 'INVITATION'
          : type === 'BOOK_ORDER'
          ? 'STORE'
          : 'GENERAL',
    });

    // Notify administrator via Brevo transactional email
    await sendTransactionalEmail({
      to: [{ email: process.env.BREVO_SENDER_EMAIL || 'admin@thedivineheritage.com', name: 'TDH Operations' }],
      subject: `[New Enquiry - ${type}]: ${subject}`,
      htmlContent: `
        <h2>New Official Enquiry Submitted</h2>
        <p><strong>From:</strong> ${name} (&lt;${email}&gt;)</p>
        <p><strong>Type:</strong> ${type}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${message}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: 'Your enquiry has been received by The Divine Heritage office.',
    });
  } catch (error) {
    console.error('[Enquiries API Error]:', error);
    return NextResponse.json(
      { error: 'Failed to process enquiry' },
      { status: 500 }
    );
  }
}
