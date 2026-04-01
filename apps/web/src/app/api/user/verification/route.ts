import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { z } from 'zod';

// Mock POST /api/user/verification
// In a real implementation you would:
// - Validate the authenticated user from the token/session
// - Persist the verification payload (KYC details) in your database
// - Queue the request for manual/automated review
// - Optionally trigger an email or notification about the review status

const verificationSchema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required'),
    lastName: z.string().trim().min(1, 'Last name is required'),
    day: z.string().min(1, 'Day is required'),
    month: z.string().min(1, 'Month is required'),
    year: z.string().min(1, 'Year is required'),
    nationality: z.string().min(1, 'Nationality is required'),
    address: z.string().trim().min(1, 'Residential address is required'),
    city: z.string().trim().min(1, 'City is required'),
    postalCode: z.string().trim().min(1, 'Postal code is required'),
    employmentStatus: z.enum(['employed', 'unemployed', 'retired', 'student'], {
      errorMap: () => ({ message: 'Employment status is required' }),
    }),
  })
  .superRefine((data, ctx) => {
    const dayNumber = Number.parseInt(data.day, 10);
    const monthNumber = Number.parseInt(data.month, 10);
    const yearNumber = Number.parseInt(data.year, 10);

    if (
      Number.isNaN(dayNumber) ||
      Number.isNaN(monthNumber) ||
      Number.isNaN(yearNumber) ||
      monthNumber < 1 ||
      monthNumber > 12 ||
      dayNumber < 1 ||
      dayNumber > 31
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['dateOfBirth'],
        message: 'Please enter a valid date of birth.',
      });
      return;
    }

    const candidate = new Date(yearNumber, monthNumber - 1, dayNumber);
    if (
      candidate.getFullYear() !== yearNumber ||
      candidate.getMonth() !== monthNumber - 1 ||
      candidate.getDate() !== dayNumber
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['dateOfBirth'],
        message: 'Please enter a valid date of birth.',
      });
    }
  });

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    if (!token) {
      return NextResponse.json({ message: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const parseResult = verificationSchema.safeParse(body);

    if (!parseResult.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parseResult.error.issues) {
        const key = (issue.path[0] as string | undefined) ?? 'form';
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }

      return NextResponse.json(
        {
          message: 'Invalid verification payload',
          errors: fieldErrors,
        },
        { status: 400 },
      );
    }

    const payload = parseResult.data;

    // eslint-disable-next-line no-console
    console.log('[verification] Received verification payload for review', {
      token,
      payload,
      receivedAt: new Date().toISOString(),
    });

    // In a real system you would enqueue this for review and return a tracking id.
    const mockReviewId = `vrf_${Math.random().toString(36).slice(2, 10)}`;

    return NextResponse.json({
      message: 'Verification submitted for review',
      reviewId: mockReviewId,
      status: 'pending',
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in POST /api/user/verification', error);
    return NextResponse.json({ message: 'Failed to submit verification' }, { status: 500 });
  }
}