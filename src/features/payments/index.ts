import { initializePaystackTransaction, verifyPaystackTransaction } from '@/lib/payments';

export class PaymentService {
  static async initializeOrderPayment(params: {
    email: string;
    amountKobo: number;
    reference: string;
    callbackUrl?: string;
  }) {
    return initializePaystackTransaction(params);
  }

  static async verifyPayment(reference: string) {
    return verifyPaystackTransaction(reference);
  }
}

export * from '@/lib/payments';

