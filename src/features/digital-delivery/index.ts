import { storageDriver } from '@/lib/storage';
import { DownloadEntitlement } from '@/types';

export class DigitalDeliveryService {
  static async verifyEntitlement(
    _token: string
  ): Promise<DownloadEntitlement | null> {
    // TODO: Connect database queries once PostgreSQL provider is confirmed
    return null;
  }

  static async generateDownloadUrl(fileKey: string): Promise<string> {
    return storageDriver.generateSignedDownloadUrl({
      fileKey,
      expiresInSeconds: 3600,
    });
  }
}

