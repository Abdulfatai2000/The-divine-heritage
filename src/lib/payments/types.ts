/**
 * Paystack Payment Integration Types
 */

export interface InitializePaymentParams {
  email: string;
  amountKobo: number;
  reference: string;
  callbackUrl?: string;
  metadata?: Record<string, unknown>;
}

export interface InitializePaymentResult {
  authorizationUrl: string;
  accessCode: string;
  reference: string;
}

export interface VerifyPaymentResult {
  status: 'success' | 'failed' | 'abandoned';
  reference: string;
  amountKobo: number;
  paidAt?: string;
  channel?: string;
  gatewayResponse?: string;
  raw: Record<string, unknown>;
}

export interface PaystackWebhookEvent {
  event: string;
  data: {
    reference: string;
    amount: number;
    status: string;
    channel: string;
    paid_at: string;
    customer: {
      email: string;
      first_name?: string;
      last_name?: string;
      phone?: string;
    };
    metadata?: Record<string, unknown>;
  };
}
