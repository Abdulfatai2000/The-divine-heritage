export interface SendEmailParams {
  to: { email: string; name?: string }[];
  subject: string;
  htmlContent?: string;
  textContent?: string;
  templateId?: number;
  params?: Record<string, unknown>;
}

export interface SendEmailResult {
  messageId?: string;
  success: boolean;
}

export interface NewsletterSubscribeParams {
  email: string;
  attributes?: Record<string, unknown>;
  listIds?: number[];
}
