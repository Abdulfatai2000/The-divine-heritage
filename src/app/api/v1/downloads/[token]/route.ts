import { NextResponse } from 'next/server';
import { storageDriver } from '@/lib/storage';

interface DownloadRouteProps {
  params: Promise<{ token: string }>;
}

export async function GET(request: Request, { params }: DownloadRouteProps) {
  try {
    const { token } = await params;

    if (!token) {
      return NextResponse.json(
        { error: 'Download token is required' },
        { status: 400 }
      );
    }

    // TODO: Verify entitlement in database:
    // 1. Fetch DownloadEntitlement record by token
    // 2. Verify entitlement.downloadCount < entitlement.maxDownloads
    // 3. Verify entitlement.expiresAt > new Date()
    // 4. Increment downloadCount
    // 5. Generate signed private storage URL

    const signedUrl = await storageDriver.generateSignedDownloadUrl({
      fileKey: `publications/${token}.pdf`,
      expiresInSeconds: 3600,
    });

    return NextResponse.redirect(signedUrl);
  } catch (error) {
    console.error('[Download Token Error]:', error);
    return NextResponse.json(
      { error: 'Failed to authorize download entitlement' },
      { status: 500 }
    );
  }
}
