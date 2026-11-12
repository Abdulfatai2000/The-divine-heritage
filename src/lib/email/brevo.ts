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
