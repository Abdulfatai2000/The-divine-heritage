import { env } from '@/lib/config/env';
import { GenerateDownloadUrlParams, StorageDriver } from './types';

/**
 * Storage driver placeholder.
 * A concrete S3/R2 client will be connected once the object storage provider is confirmed.
 */
class DefaultStorageDriver implements StorageDriver {
  async generateSignedDownloadUrl(
    params: GenerateDownloadUrlParams
  ): Promise<string> {
    const bucket = env.STORAGE_BUCKET_NAME;
    if (!bucket) {
      console.warn(
        '[Storage Warning]: STORAGE_BUCKET_NAME is not configured. Returning fallback download URL.'
      );
      // Returns a placeholder endpoint for development
      return `${env.NEXT_PUBLIC_APP_URL}/api/v1/downloads/file-placeholder?key=${encodeURIComponent(
        params.fileKey
      )}`;
    }

    // TODO: Connect confirmed S3/R2 client (@aws-sdk/client-s3 getSignedUrl)
    return `https://${bucket}.${env.STORAGE_ENDPOINT || 'r2.cloudflarestorage.com'}/${params.fileKey}?signed=true`;
  }

  async uploadFile(
    fileKey: string,
    _body: Buffer | Uint8Array,
    _contentType: string
  ): Promise<string> {
    // TODO: Implement with confirmed storage provider
    return fileKey;
  }

  async deleteFile(_fileKey: string): Promise<boolean> {
    // TODO: Implement with confirmed storage provider
    return true;
  }
}

export const storageDriver: StorageDriver = new DefaultStorageDriver();

export * from './types';
