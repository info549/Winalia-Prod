import { depositAction } from '../actions';
import { redirect } from 'next/navigation';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const result = await depositAction(formData);
    
    if (result?.success && (result as any).paymentUrl) {
      redirect((result as any).paymentUrl);
    }
    
    return Response.json(result);
  } catch (error) {
    console.error('[Deposit API] Error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
