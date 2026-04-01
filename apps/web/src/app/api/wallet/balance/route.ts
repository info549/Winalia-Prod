import { createClient } from '@/lib/supabase/server';
import { getWalletData } from '@/lib/(app)/wallet/service';
import { getSnipeTokenBalance } from '@/lib/(app)/wallet/snipes';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    console.log('[Wallet Balance API] Getting wallet balance...');
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    
    const { data: { user } } = await supabase.auth.getUser();
    console.log('[Wallet Balance API] User:', user?.id);
    
    if (!user) {
      console.log('[Wallet Balance API] No user found');
      return Response.json({ error: 'Not authenticated' }, { status: 401 });
    }

    // Get wallet data
    console.log('[Wallet Balance API] Getting wallet data...');
    const walletData = await getWalletData(user.id, cookieStore);
    console.log('[Wallet Balance API] Wallet data:', walletData);
    
    // Get snipe token balance
    console.log('[Wallet Balance API] Getting snipe balance...');
    const snipeBalance = await getSnipeTokenBalance(user.id, cookieStore);
    console.log('[Wallet Balance API] Snipe balance:', snipeBalance);
    
    const response = {
      balance: walletData.balance.available,
      snipeTokens: snipeBalance.tokens,
      pending: walletData.balance.pending,
      totalEarnings: walletData.balance.totalEarnings,
      // Add debug info
      debug: {
        walletBalance: walletData.balance,
        snipeBalanceFull: snipeBalance,
        userId: user.id
      }
    };
    
    console.log('[Wallet Balance API] Final response:', response);
    
    return Response.json(response);
  } catch (error) {
    console.error('[Wallet Balance API] Error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
