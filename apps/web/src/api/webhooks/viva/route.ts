import { NextRequest, NextResponse } from 'next/server';
import { getVivaService } from '@/lib/(app)/wallet/viva';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('X-Viva-Signature') || '';
    
    const viva = getVivaService();
    
    // Verify webhook signature
    if (!viva.verifyWebhookSignature(body, signature)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }
    
    const webhook = JSON.parse(body);
    
    // Process the webhook
    const result = await viva.processWebhook(webhook);
    
    if (!result.success) {
      console.error('[Viva Webhook] Processing failed:', result.error);
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Viva Webhook] Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
