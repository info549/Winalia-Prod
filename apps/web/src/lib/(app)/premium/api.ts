import type { PremiumPlan, PremiumBenefit, PremiumStat, ComparisonFeature } from '@/types/premium';

// Real API functions for premium data fetching
export async function fetchPremiumPlans(): Promise<PremiumPlan[]> {
  try {
    const response = await fetch('/api/premium/plans', {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to fetch premium plans');
    }
    
    const data = await response.json();
    return data.plans || [];
  } catch (error) {
    console.error('[Premium API] Error fetching plans:', error);
    throw new Error(
      `Failed to fetch premium plans: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

export async function fetchPremiumBenefits(planId?: string): Promise<PremiumBenefit[]> {
  try {
    const url = planId ? `/api/premium/benefits?planId=${planId}` : '/api/premium/benefits';
    const response = await fetch(url, {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to fetch premium benefits');
    }
    
    const data = await response.json();
    return data.benefits || [];
  } catch (error) {
    console.error('[Premium API] Error fetching benefits:', error);
    throw new Error(
      `Failed to fetch premium benefits: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

export async function fetchPremiumStats(): Promise<PremiumStat[]> {
  try {
    const response = await fetch('/api/premium/stats', {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to fetch premium stats');
    }
    
    const data = await response.json();
    return data.stats || [];
  } catch (error) {
    console.error('[Premium API] Error fetching stats:', error);
    throw new Error(
      `Failed to fetch premium stats: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

export async function fetchComparisonFeatures(): Promise<ComparisonFeature[]> {
  try {
    const response = await fetch('/api/premium/comparison', {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to fetch comparison features');
    }
    
    const data = await response.json();
    return data.features || [];
  } catch (error) {
    console.error('[Premium API] Error fetching comparison features:', error);
    throw new Error(
      `Failed to fetch comparison features: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

export async function fetchCurrentUserPlan(): Promise<string> {
  try {
    const response = await fetch('/api/premium/subscription', {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to fetch current subscription');
    }
    
    const data = await response.json();
    return data.subscription?.planId || 'free';
  } catch (error) {
    console.error('[Premium API] Error fetching current plan:', error);
    return 'free'; // Default to free plan on error
  }
}

// Subscription management functions
export async function createSubscription(params: {
  planId: string;
  billingCycle: 'monthly' | 'yearly';
  currency: 'wcoins' | 'eur';
  paymentMethod?: string;
  paymentId?: string;
}): Promise<any> {
  try {
    const response = await fetch('/api/premium/subscription', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to create subscription');
    }
    
    const data = await response.json();
    return data.subscription;
  } catch (error) {
    console.error('[Premium API] Error creating subscription:', error);
    throw new Error(
      `Failed to create subscription: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

export async function updateSubscription(action: 'cancel' | 'renew' | 'upgrade' | 'downgrade'): Promise<any> {
  try {
    const response = await fetch('/api/premium/subscription', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ action }),
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to update subscription');
    }
    
    const data = await response.json();
    return data.subscription;
  } catch (error) {
    console.error('[Premium API] Error updating subscription:', error);
    throw new Error(
      `Failed to update subscription: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

export async function getCurrentSubscription(): Promise<any> {
  try {
    const response = await fetch('/api/premium/subscription', {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to fetch subscription');
    }
    
    const data = await response.json();
    return data.subscription;
  } catch (error) {
    console.error('[Premium API] Error fetching subscription:', error);
    return null;
  }
}