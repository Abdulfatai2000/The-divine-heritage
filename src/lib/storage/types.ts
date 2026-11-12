export interface GenerateDownloadUrlParams {
  fileKey: string;
  expiresInSeconds?: number;
  fileName?: string;
}

export interface StorageDriver {
  generateSignedDownloadUrl(params: GenerateDownloadUrlParams): Promise<string>;
  uploadFile(fileKey: string, body: Buffer | Uint8Array, contentType: string): Promise<string>;
  deleteFile(fileKey: string): Promise<boolean>;
}
