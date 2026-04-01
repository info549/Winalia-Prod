import { NextRequest, NextResponse } from 'next/server';
import { getXsollaService } from '@/lib/(app)/wallet/xsolla';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('Authorization') || ''; // Xsolla uses Authorization header
    
    const xsolla = getXsollaService();
    
    // Verify webhook signature
    if (!xsolla.verifyWebhookSignature(body, signature)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }
    
    const webhook = JSON.parse(body);
    
    // Process the webhook
    const result = await xsolla.processWebhook(webhook);
    
    if (!result.success) {
      console.error('[Xsolla Webhook] Processing failed:', result.error);
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Xsolla Webhook] Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
