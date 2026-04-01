'use server';

import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// Mock POST /api/user/verification/id
// Handles multipart/form-data uploads for identity documents.
// In a real implementation you would:
// - Validate the authenticated user from the token/session
// - Persist the uploaded files to object storage (S3, GCS, etc.)
// - Forward metadata and file references to your verification / KYC provider
// - Track a verification request ID and status

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    if (!token) {
      return NextResponse.json({ message: 'Authentication required' }, { status: 401 });
    }

    const formData = await request.formData();

    const frontFile = formData.get('frontId');
    const backFile = formData.get('backId');

    if (!(frontFile instanceof File) || !(backFile instanceof File)) {
      return NextResponse.json(
        {
          message: 'Invalid payload: expected frontId and backId files in multipart/form-data.',
        },
        { status: 400 },
      );
    }

    // Mock "save" or forward to an external verification service.
    // In this mock implementation we simply log basic metadata.
    // eslint-disable-next-line no-console
    console.log('[identity-verification] Received identity documents', {
      token,
      front: { name: frontFile.name, size: frontFile.size, type: frontFile.type },
      back: { name: backFile.name, size: backFile.size, type: backFile.type },
      receivedAt: new Date().toISOString(),
    });

    const mockVerificationId = `idv_${Math.random().toString(36).slice(2, 10)}`;

    return NextResponse.json({
      message: 'Identity documents uploaded successfully',
      verificationId: mockVerificationId,
      status: 'received',
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in POST /api/user/verification/id', error);
    return NextResponse.json({ message: 'Failed to upload identity documents' }, { status: 500 });
  }
}