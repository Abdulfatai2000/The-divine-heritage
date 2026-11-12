import crypto from 'crypto';
import { env } from '@/lib/config/env';
import {
  InitializePaymentParams,
  InitializePaymentResult,
  VerifyPaymentResult,
} from './types';

const PAYSTACK_BASE_URL = 'https://api.paystack.co';

/**
 * Initializes a transaction with Paystack using server-verified amount in minor units (Kobo)
 */
export async function initializePaystackTransaction(
  params: InitializePaymentParams
): Promise<InitializePaymentResult> {
  const secretKey = env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    throw new Error('PAYSTACK_SECRET_KEY is not configured on the server.');
  }

  const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/initialize`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: params.email,
      amount: params.amountKobo,
      reference: params.reference,
      callback_url: params.callbackUrl,
      metadata: params.metadata,
    }),
  });

  const data = await response.json();
  if (!response.ok || !data.status) {
    throw new Error(
      `Paystack initialization failed: ${data.message || response.statusText}`
    );
  }

  return {
    authorizationUrl: data.data.authorization_url,
    accessCode: data.data.access_code,
    reference: data.data.reference,
  };
}

/**
 * Server-side verification of a Paystack transaction by reference
 */
export async function verifyPaystackTransaction(
  reference: string
): Promise<VerifyPaymentResult> {
  const secretKey = env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    throw new Error('PAYSTACK_SECRET_KEY is not configured on the server.');
  }

  const response = await fetch(
    `${PAYSTACK_BASE_URL}/transaction/verify/${encodeURIComponent(reference)}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${secretKey}`,
      },
    }
  );

  const data = await response.json();
  if (!response.ok || !data.status) {
    throw new Error(
      `Paystack verification failed: ${data.message || response.statusText}`
    );
  }

  const tx = data.data;
  return {
    status: tx.status === 'success' ? 'success' : tx.status === 'failed' ? 'failed' : 'abandoned',
    reference: tx.reference,
    amountKobo: tx.amount,
    paidAt: tx.paid_at,
    channel: tx.channel,
    gatewayResponse: tx.gateway_response,
    raw: tx,
  };
}

/**
 * Validates the HMAC SHA512 signature of incoming Paystack webhook requests
 */
export function verifyPaystackWebhookSignature(
  rawBody: string,
  signatureHeader: string | null
): boolean {
  const webhookSecret = env.PAYSTACK_WEBHOOK_SECRET;
  if (!webhookSecret || !signatureHeader) {
    return false;
  }

  const hash = crypto
    .createHmac('sha512', webhookSecret)
    .update(rawBody)
    .digest('hex');

  return hash === signatureHeader;
}
