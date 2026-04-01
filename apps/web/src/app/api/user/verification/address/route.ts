'use server';

import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// Mock POST /api/user/verification/address
// Handles multipart/form-data uploads for proof of address.
// In a real implementation you would:
// - Validate the authenticated user from the token/session
// - Persist the uploaded file to object storage (S3, GCS, etc.)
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

    const proof = formData.get('proof');

    if (!(proof instanceof File)) {
      return NextResponse.json(
        {
          message: 'Invalid payload: expected a proof file in multipart/form-data.',
        },
        { status: 400 },
      );
    }

    // Mock "save" or forward to an external verification service.
    // In this mock implementation we simply log basic metadata.
    // eslint-disable-next-line no-console
    console.log('[address-verification] Received proof of address', {
      token,
      proof: { name: proof.name, size: proof.size, type: proof.type },
      receivedAt: new Date().toISOString(),
    });

    const mockVerificationId = `adv_${Math.random().toString(36).slice(2, 10)}`;

    return NextResponse.json({
      message: 'Proof of address uploaded successfully',
      verificationId: mockVerificationId,
      status: 'received',
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in POST /api/user/verification/address', error);
    return NextResponse.json({ message: 'Failed to upload proof of address' }, { status: 500 });
  }
}