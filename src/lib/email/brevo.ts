import { env } from '@/lib/config/env';
import {
  SendEmailParams,
  SendEmailResult,
  NewsletterSubscribeParams,
} from './types';

const BREVO_API_URL = 'https://api.brevo.com/v3';

/**
 * Sends a transactional email using the Brevo API
 */
export async function sendTransactionalEmail(
  params: SendEmailParams
): Promise<SendEmailResult> {
  const apiKey = env.BREVO_API_KEY;
  if (!apiKey) {
    console.warn(
      '[Brevo Warning]: BREVO_API_KEY is not configured. Email will not be sent.'
    );
    return { success: false };
  }

  const response = await fetch(`${BREVO_API_URL}/smtp/email`, {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      sender: {
        name: env.BREVO_SENDER_NAME,
        email: env.BREVO_SENDER_EMAIL || 'noreply@thedivineheritage.com',
      },
      to: params.to,
      subject: params.subject,
      htmlContent: params.htmlContent,
      textContent: params.textContent,
      templateId: params.templateId,
      params: params.params,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('[Brevo Error]: Failed to send email:', errorText);
    return { success: false };
  }

  const data = await response.json();
  return { success: true, messageId: data.messageId };
}

/**
 * Dispatches a password reset email to an administrator.
 * In development or when BREVO_API_KEY is not configured, provides safe local inspection.
 */
export async function sendPasswordResetEmail(
  email: string,
  resetUrl: string
): Promise<{ success: boolean; simulated?: boolean }> {
  const isBrevoConfigured = Boolean(env.BREVO_API_KEY);

  if (!isBrevoConfigured) {
    if (env.NODE_ENV !== 'production') {
      console.info(
        `[Email Dev Simulation]: Password reset requested for ${email}. Access link: ${resetUrl}`
      );
      return { success: true, simulated: true };
    }
    console.warn(
      `[Email Warning]: BREVO_API_KEY is not configured in production. Password reset email for ${email} could not be delivered.`
    );
    return { success: false, simulated: false };
  }

  const result = await sendTransactionalEmail({
    to: [{ email }],
    subject: 'Action Required: Reset Your Administrator Password | The Divine Heritage',
    htmlContent: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #FCFBF9; border: 1px solid #E5E7EB; border-radius: 8px;">
        <h2 style="color: #0B1321; font-size: 22px; font-weight: bold; margin-bottom: 16px;">The Divine Heritage</h2>
        <p style="color: #4B5563; font-size: 15px; line-height: 1.6;">You have received this communication because a password reset was requested for your administrator account on The Divine Heritage executive portal.</p>
        <p style="color: #4B5563; font-size: 15px; line-height: 1.6;">Click the button below to establish a new password. This single-use link will expire in 60 minutes.</p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${resetUrl}" style="background-color: #C5A059; color: #FFFFFF; padding: 12px 28px; text-decoration: none; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block;">Reset Administrator Password</a>
        </div>
        <p style="color: #9CA3AF; font-size: 12px; line-height: 1.5; border-top: 1px solid #E5E7EB; padding-top: 16px;">If you did not initiate this request, no action is required. Your existing credentials remain secure.</p>
      </div>
    `,
    textContent: `A password reset was requested for your administrator account on The Divine Heritage. Use this link to reset your password: ${resetUrl} (Expires in 60 minutes).`,
  });

  return { success: result.success };
}

/**
 * Adds or updates a subscriber in the Brevo newsletter contact list
 */
export async function addNewsletterSubscriber(
  params: NewsletterSubscribeParams
): Promise<boolean> {
  const apiKey = env.BREVO_API_KEY;
  if (!apiKey) {
    console.warn(
      '[Brevo Warning]: BREVO_API_KEY is not configured. Subscriber cannot be added.'
    );
    return false;
  }

  const defaultList = env.BREVO_NEWSLETTER_LIST_ID
    ? [env.BREVO_NEWSLETTER_LIST_ID]
    : [];

  const response = await fetch(`${BREVO_API_URL}/contacts`, {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      email: params.email,
      attributes: params.attributes,
      listIds: params.listIds || defaultList,
      updateEnabled: true,
    }),
  });

  return response.ok;
}
