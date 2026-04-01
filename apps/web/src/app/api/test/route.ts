import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  console.log('[Test API] Route reached successfully');
  
  return NextResponse.json({ 
    message: 'Test API working',
    timestamp: new Date().toISOString(),
    success: true
  });
}
