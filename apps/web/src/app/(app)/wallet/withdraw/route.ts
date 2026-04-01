import { withdrawAction } from '../actions';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const result = await withdrawAction(formData);
    
    return Response.json(result);
  } catch (error) {
    console.error('[Withdraw API] Error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
