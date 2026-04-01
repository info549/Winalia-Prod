/**
 * Snipes Logic for Winalia
 * Snipes are tokens purchased from shop to reveal opponent information
 */

import { createClient } from '@/lib/supabase/server';

export interface Snipe {
  id: string;
  userId: string;
  targetUserId?: string;
  matchId?: string;
  success: boolean;
  revealedInfo: {
    username: string;
    rank: number;
    division: string;
    winRate: number;
    recentMatches: Array<{
      result: 'win' | 'loss';
      opponent: string;
      date: string;
    }>;
  };
  createdAt: string;
}

export interface CreateSnipeRequest {
  targetUserId?: string;
  matchId?: string;
}

export interface SnipeTokenBalance {
  tokens: number;
  purchased: number;
  used: number;
}

/**
 * Get user's snipe token balance
 */
export async function getSnipeTokenBalance(userId: string, cookieStore?: any): Promise<SnipeTokenBalance> {
  try {
    console.log('[Snipe Balance] Getting balance for user:', userId);
    
    // Handle client-side vs server-side
    let supabase;
    if (cookieStore) {
      // Server-side with cookieStore
      const { createClient: createServerClient } = await import('@/lib/supabase/server');
      supabase = createServerClient(cookieStore);
    } else {
      // Client-side without cookieStore
      const { createClient: createBrowserClient } = await import('@/lib/supabase/client');
      supabase = createBrowserClient();
    }
    
    // Check auth context
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    console.log('[Snipe Balance] Auth user:', user?.id);
    console.log('[Snipe Balance] Auth error:', authError);
    
    // Get purchased tokens from wallet_transactions (both shop purchases and battle pass rewards)
    const { data: purchases, error: purchasesError } = await supabase
      .from('wallet_transactions')
      .select('amount, transaction_type, currency_type, status, source, created_at')
      .eq('user_id', userId)
      .eq('transaction_type', 'credit')
      .eq('currency_type', 'snipes')
      .eq('status', 'completed');
    
    console.log('[Snipe Balance] Raw purchases data:', purchases);
    console.log('[Snipe Balance] Purchases error:', purchasesError);
    
    // If no purchases, try a broader query to see what's in the table
    if (!purchases || purchases.length === 0) {
      console.log('[Snipe Balance] No purchases found, trying broader query...');
      const { data: allTransactions, error: allError } = await supabase
        .from('wallet_transactions')
        .select('*')
        .eq('user_id', userId)
        .eq('currency_type', 'snipes');
      
      console.log('[Snipe Balance] All snipe transactions:', allTransactions);
      console.log('[Snipe Balance] All transactions error:', allError);
    }
    
    const purchased = purchases?.reduce((sum, p) => sum + p.amount, 0) || 0;
    console.log('[Snipe Balance] Calculated purchased amount:', purchased);
    
    // Get used tokens from snipes table
    const { data: usedSnipes, error: usedError } = await supabase
      .from('snipes')
      .select('id, created_at')
      .eq('user_id', userId);
    
    console.log('[Snipe Balance] Raw used snipes data:', usedSnipes);
    console.log('[Snipe Balance] Used snipes error:', usedError);
    
    const used = usedSnipes?.length || 0;
    console.log('[Snipe Balance] Calculated used amount:', used);
    
    const available = purchased - used;
    console.log('[Snipe Balance] Final balance:', { purchased, used, available });
    
    return {
      tokens: available,
      purchased,
      used,
    };
  } catch (error) {
    console.error('[SnipeService] Error getting token balance:', error);
    return { tokens: 0, purchased: 0, used: 0 };
  }
}

/**
 * Use a snipe token to reveal opponent information
 */
export async function useSnipeToken(
  userId: string,
  request: CreateSnipeRequest,
  cookieStore?: any
): Promise<{ success: boolean; snipeId?: string; error?: string; revealedInfo?: any }> {
  try {
    // Handle client-side vs server-side
    let supabase;
    if (cookieStore) {
      // Server-side with cookieStore
      const { createClient: createServerClient } = await import('@/lib/supabase/server');
      supabase = createServerClient(cookieStore);
    } else {
      // Client-side without cookieStore
      const { createClient: createBrowserClient } = await import('@/lib/supabase/client');
      supabase = createBrowserClient();
    }
    
    // Check user has snipe tokens available
    const tokenBalance = await getSnipeTokenBalance(userId, cookieStore);
    
    if (tokenBalance.tokens <= 0) {
      return { success: false, error: 'No snipe tokens available. Purchase from shop first.' };
    }
    
    // Get target user information
    let targetInfo;
    if (request.targetUserId) {
      // Specific target
      const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', request.targetUserId)
        .single();
      
      const { data: ranking } = await supabase
        .from('player_rankings')
        .select('rank, division, win_rate, wins, losses')
        .eq('user_id', request.targetUserId)
        .single();
      
      const { data: recentMatches } = await supabase
        .from('match_results')
        .select('placement, opponent, created_at')
        .eq('user_id', request.targetUserId)
        .order('created_at', { ascending: false })
        .limit(5);
      
      targetInfo = {
        username: profile?.username || 'Unknown',
        rank: ranking?.rank || 0,
        division: ranking?.division || 'Bronze',
        winRate: ranking?.win_rate || 0,
        recentMatches: recentMatches?.map(m => ({
          result: m.placement <= 3 ? 'win' : 'loss',
          opponent: m.opponent || 'Unknown',
          date: new Date(m.created_at).toLocaleDateString(),
        })) || [],
      };
    } else {
      // Random opponent from match
      if (request.matchId) {
        const { data: matchParticipants } = await supabase
          .from('match_participants')
          .select('user_id')
          .eq('match_id', request.matchId)
          .neq('user_id', userId);
        
        if (matchParticipants && matchParticipants.length > 0) {
          const randomTarget = matchParticipants[Math.floor(Math.random() * matchParticipants.length)];
          
          // Get target info (same as above but with random user)
          const { data: profile } = await supabase
            .from('profiles')
            .select('username')
            .eq('id', randomTarget.user_id)
            .single();
          
          const { data: ranking } = await supabase
            .from('player_rankings')
            .select('rank, division, win_rate')
            .eq('user_id', randomTarget.user_id)
            .single();
          
          targetInfo = {
            username: profile?.username || 'Unknown',
            rank: ranking?.rank || 0,
            division: ranking?.division || 'Bronze',
            winRate: ranking?.win_rate || 0,
            recentMatches: [], // Could fetch if needed
          };
        }
      }
    }
    
    if (!targetInfo) {
      return { success: false, error: 'Unable to find opponent information' };
    }
    
    // Create snipe record
    const { data: snipe, error } = await supabase
      .from('snipes')
      .insert({
        user_id: userId,
        target_user_id: request.targetUserId,
        match_id: request.matchId,
        success: true, // Always successful since it's just revealing info
        amount_won: 0, // No winnings, just information
      })
      .select()
      .single();
    
    if (error) {
      console.error('[SnipeService] Error creating snipe:', error);
      return { success: false, error: error.message };
    }
    
    return { 
      success: true, 
      snipeId: snipe.id,
      revealedInfo: targetInfo,
    };
  } catch (error) {
    console.error('[SnipeService] Unexpected error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Get user's snipe history
 */
export async function getSnipeHistory(
  userId: string,
  limit: number = 20,
  cookieStore?: any
): Promise<Snipe[]> {
  try {
    // Handle client-side vs server-side
    let supabase;
    if (cookieStore) {
      // Server-side with cookieStore
      const { createClient: createServerClient } = await import('@/lib/supabase/server');
      supabase = createServerClient(cookieStore);
    } else {
      // Client-side without cookieStore
      const { createClient: createBrowserClient } = await import('@/lib/supabase/client');
      supabase = createBrowserClient();
    }
    
    const { data, error } = await supabase
      .from('snipes')
      .select(`
        *,
        profiles!snipes_target_user_id_fkey (
          username
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) {
      console.error('[SnipeService] Error fetching snipe history:', error);
      return [];
    }
    
    return data?.map(s => ({
      id: s.id,
      userId: s.user_id,
      targetUserId: s.target_user_id,
      matchId: s.match_id,
      success: s.success,
      revealedInfo: {
        username: (s as any).profiles?.username || 'Unknown',
        rank: 0,
        division: 'Bronze',
        winRate: 0,
        recentMatches: [],
      },
      createdAt: s.created_at,
    })) || [];
  } catch (error) {
    console.error('[SnipeService] Unexpected error:', error);
    return [];
  }
}

/**
 * Get global snipe statistics
 */
export async function getSnipeStatistics(cookieStore?: any): Promise<{
  totalSnipes: number;
  totalTokensPurchased: number;
  totalTokensUsed: number;
  topSnipers: Array<{
    userId: string;
    username: string;
    snipes: number;
    tokensUsed: number;
  }>;
}> {
  try {
    // Handle client-side vs server-side
    let supabase;
    if (cookieStore) {
      // Server-side with cookieStore
      const { createClient: createServerClient } = await import('@/lib/supabase/server');
      supabase = createServerClient(cookieStore);
    } else {
      // Client-side without cookieStore
      const { createClient: createBrowserClient } = await import('@/lib/supabase/client');
      supabase = createBrowserClient();
    }
    
    // Get total snipes
    const { count: totalSnipes } = await supabase
      .from('snipes')
      .select('*', { count: 'exact', head: true });
    
    // Get total tokens purchased
    const { data: purchases } = await supabase
      .from('wallet_transactions')
      .select('amount, user_id')
      .eq('transaction_type', 'credit')
      .eq('currency_type', 'snipes')
      .eq('status', 'completed');
    
    const totalTokensPurchased = purchases?.reduce((sum, p) => sum + p.amount, 0) || 0;
    
    // Get top snipers by usage
    const { data: snipesByUser } = await supabase
      .from('snipes')
      .select(`
        user_id,
        profiles!snipes_user_id_fkey (
          username
        )
      `);
    
    const userSnipeCounts = new Map();
    
    snipesByUser?.forEach(snipe => {
      const userId = snipe.user_id;
      const username = (snipe as any).profiles?.username || 'Unknown';
      
      if (!userSnipeCounts.has(userId)) {
        userSnipeCounts.set(userId, { userId, username, snipes: 0 });
      }
      
      const stats = userSnipeCounts.get(userId);
      stats.snipes++;
    });
    
    const topSnipers = Array.from(userSnipeCounts.values())
      .sort((a, b) => b.snipes - a.snipes)
      .slice(0, 10)
      .map(stats => ({
        ...stats,
        tokensUsed: stats.snipes,
      }));
    
    return {
      totalSnipes: totalSnipes || 0,
      totalTokensPurchased,
      totalTokensUsed: totalSnipes || 0,
      topSnipers,
    };
  } catch (error) {
    console.error('[SnipeService] Error getting stats:', error);
    return {
      totalSnipes: 0,
      totalTokensPurchased: 0,
      totalTokensUsed: 0,
      topSnipers: [],
    };
  }
}

/**
 * Add snipe tokens to user's account (called from shop)
 */
export async function addSnipeTokens(
  userId: string,
  amount: number,
  purchaseId: string,
  cookieStore?: any
): Promise<{ success: boolean; error?: string }> {
  try {
    // Handle client-side vs server-side
    let supabase;
    if (cookieStore) {
      // Server-side with cookieStore
      const { createClient: createServerClient } = await import('@/lib/supabase/server');
      supabase = createServerClient(cookieStore);
    } else {
      // Client-side without cookieStore
      const { createClient: createBrowserClient } = await import('@/lib/supabase/client');
      supabase = createBrowserClient();
    }
    
    // Create transaction record for snipe token purchase
    const { error } = await supabase.from('wallet_transactions').insert({
      user_id: userId,
      transaction_type: 'credit',
      amount: amount,
      balance_before: 0, // Will be calculated by trigger/function
      balance_after: 0,  // Will be calculated by trigger/function
      source: 'shop_purchase',
      currency_type: 'snipes',
      status: 'completed',
      metadata: {
        purchase_id: purchaseId,
        description: `Snipe tokens x${amount} - Purchase #${purchaseId}`,
        method: 'Shop'
      }
    });
    
    if (error) {
      console.error('[SnipeService] Error adding tokens:', error);
      return { success: false, error: error.message };
    }
    
    return { success: true };
  } catch (error) {
    console.error('[SnipeService] Unexpected error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}
