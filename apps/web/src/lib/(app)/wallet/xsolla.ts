/**
 * Xsolla API Integration for Winalia
 * Handles deposits and payment processing
 */

import { createClient } from '@/lib/supabase/server';
import { createServerClient } from '@/lib/supabase/server-helper';

export interface XsollaConfig {
  projectId: number;
  apiId: string;
  apiKey: string;
  apiSecret: string;
  sandboxMode: boolean;
}

export interface XsollaPaymentRequest {
  userId: string;
  amount: number;
  currency: string;
  description: string;
  customParameters?: Record<string, string>;
}

export interface XsollaPaymentResponse {
  paymentToken: string;
  paymentUrl: string;
  transactionId: string;
}

export interface XsollaWebhook {
  eventType: string;
  transactionId: string;
  userId: string;
  amount: number;
  currency: string;
  status: string;
  customParameters?: Record<string, string>;
  signature: string;
}

class XsollaService {
  private config: XsollaConfig;
  private baseUrl: string;

  constructor(config: XsollaConfig) {
    this.config = config;
    this.baseUrl = config.sandboxMode 
      ? 'https://api-sandbox.xsolla.com' 
      : 'https://api.xsolla.com';
  }

  /**
   * Create a payment token for checkout
   */
  async createPaymentToken(request: XsollaPaymentRequest): Promise<XsollaPaymentResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/v2/project/${this.config.projectId}/payment/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${Buffer.from(`${this.config.apiId}:${this.config.apiKey}`).toString('base64')}`,
        },
        body: JSON.stringify({
          amount: request.amount,
          currency: request.currency,
          description: request.description,
          user: {
            id: request.userId,
            name: request.customParameters?.username || 'Player',
          },
          custom_parameters: {
            ...request.customParameters,
            platform: 'winalia',
          },
          settings: {
            language: 'en',
            return_url: `${process.env.NEXT_PUBLIC_APP_URL}/wallet?payment=success`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/wallet?payment=cancelled`,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Xsolla API error: ${response.statusText}`);
      }

      const data = await response.json();
      
      return {
        paymentToken: data.token,
        paymentUrl: data.redirect_url,
        transactionId: data.transaction_id,
      };
    } catch (error) {
      console.error('[XsollaService] Error creating payment token:', error);
      throw new Error(error instanceof Error ? error.message : 'Unknown error');
    }
  }

  /**
   * Verify webhook signature
   */
  verifyWebhookSignature(body: string, signature: string): boolean {
    const crypto = require('crypto');
    const hash = crypto
      .createHmac('sha1', this.config.apiSecret)
      .update(body)
      .digest('hex');
    
    return hash === signature;
  }

  /**
   * Process Xsolla webhook
   */
  async processWebhook(webhook: XsollaWebhook): Promise<{ success: boolean; error?: string }> {
    try {
      // Verify signature
      const body = JSON.stringify(webhook);
      if (!this.verifyWebhookSignature(body, webhook.signature)) {
        return { success: false, error: 'Invalid signature' };
      }

      // Handle different event types
      switch (webhook.eventType) {
        case 'payment':
          return await this.handlePaymentSuccess(webhook);
        case 'refund':
          return await this.handleRefund(webhook);
        case 'cancel':
          return await this.handleCancellation(webhook);
        default:
          console.log(`[XsollaService] Unhandled event type: ${webhook.eventType}`);
          return { success: true };
      }
    } catch (error) {
      console.error('[XsollaService] Error processing webhook:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  /**
   * Handle successful payment
   */
  private async handlePaymentSuccess(webhook: XsollaWebhook): Promise<{ success: boolean; error?: string }> {
    const { creditWallet } = await import('./service');
    
    const result = await creditWallet(
      webhook.userId,
      webhook.amount,
      'usd',
      'deposit',
      `Xsolla deposit - ${webhook.transactionId}`,
      undefined
    );

    if (!result.success) {
      return { success: false, error: result.error };
    }

    // Update transaction status
    const supabase = await createServerClient();
    
    await supabase
      .from('transactions')
      .update({ 
        status: 'completed',
        provider_tx_id: webhook.transactionId,
        processed_at: new Date().toISOString(),
      })
      .eq('provider_tx_id', webhook.transactionId);

    return { success: true };
  }

  /**
   * Handle refund
   */
  private async handleRefund(webhook: XsollaWebhook): Promise<{ success: boolean; error?: string }> {
    const { debitWallet } = await import('./service');
    
    const result = await debitWallet(
      webhook.userId,
      webhook.amount,
      'usd',
      'refund',
      `Xsolla refund - ${webhook.transactionId}`,
      undefined
    );

    if (!result.success) {
      return { success: false, error: result.error };
    }

    return { success: true };
  }

  /**
   * Handle payment cancellation
   */
  private async handleCancellation(webhook: XsollaWebhook): Promise<{ success: boolean; error?: string }> {
    const supabase = await createServerClient();
    
    await supabase
      .from('transactions')
      .update({ 
        status: 'cancelled',
        provider_tx_id: webhook.transactionId,
      })
      .eq('provider_tx_id', webhook.transactionId);

    return { success: true };
  }

  /**
   * Get payment status
   */
  async getPaymentStatus(transactionId: string): Promise<any> {
    try {
      const response = await fetch(
        `${this.baseUrl}/v2/project/${this.config.projectId}/transaction/${transactionId}`,
        {
          headers: {
            'Authorization': `Basic ${Buffer.from(`${this.config.apiId}:${this.config.apiKey}`).toString('base64')}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Xsolla API error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('[XsollaService] Error getting payment status:', error);
      throw error;
    }
  }
}

// Singleton instance
let xsollaService: XsollaService;

export function getXsollaService(): XsollaService {
  if (!xsollaService) {
    const config: XsollaConfig = {
      projectId: parseInt(process.env.XSOLLA_PROJECT_ID || '0'),
      apiId: process.env.XSOLLA_API_ID || '',
      apiKey: process.env.XSOLLA_API_KEY || '',
      apiSecret: process.env.XSOLLA_API_SECRET || '',
      sandboxMode: process.env.NODE_ENV !== 'production',
    };
    
    xsollaService = new XsollaService(config);
  }
  
  return xsollaService;
}

// Helper function to create Xsolla deposit
export async function createXsollaDeposit(
  userId: string,
  amount: number,
  description: string = 'Deposit to Winalia wallet'
): Promise<XsollaPaymentResponse> {
  const xsolla = getXsollaService();
  
  return await xsolla.createPaymentToken({
    userId,
    amount,
    currency: 'USD',
    description,
    customParameters: {
      timestamp: Date.now().toString(),
    },
  });
}
