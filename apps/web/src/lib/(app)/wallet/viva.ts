/**
 * Viva Wallet API Integration for Winalia
 * Handles deposits and payment processing
 */

export interface VivaConfig {
  merchantId: string;
  apiKey: string;
  apiSecret: string;
  sourceCode: string;
  environment: 'demo' | 'production';
}

export interface VivaPaymentRequest {
  userId: string;
  amount: number;
  currency: string;
  description: string;
  customerTrns: string;
  email: string;
  fullName: string;
}

export interface VivaPaymentResponse {
  orderCode: number;
  checkoutUrl: string;
  paymentId: string;
}

export interface VivaWebhook {
  EventTypeId: number;
  MerchantId: string;
  OrderCode: number;
  CustomerTrns: string;
  TransactionId: string;
  Amount: number;
  StatusId: number;
  CreatedAt: string;
}

class VivaService {
  private config: VivaConfig;
  private baseUrl: string;
  private accessToken: string | null = null;
  private tokenExpiry: number | null = null;

  constructor(config: VivaConfig) {
    this.config = config;
    this.baseUrl = config.environment === 'demo' 
      ? 'https://demo.vivapayments.com' 
      : 'https://www.vivapayments.com';
  }

  /**
   * Get access token for API calls
   */
  private async getAccessToken(): Promise<string> {
    // Return cached token if still valid
    if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    try {
      const credentials = Buffer.from(`${this.config.apiKey}:${this.config.apiSecret}`).toString('base64');
      
      const response = await fetch(`${this.baseUrl}/api/messages/connect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${credentials}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Viva Wallet auth error: ${response.statusText}`);
      }

      const data = await response.json();
      
      // Cache token for 1 hour
      this.accessToken = data.AccessToken || '';
      this.tokenExpiry = Date.now() + (data.ExpiresIn * 1000);
      
      return this.accessToken || '';
    } catch (error) {
      console.error('[VivaService] Error getting access token:', error);
      throw new Error(error instanceof Error ? error.message : 'Authentication failed');
    }
  }

  /**
   * Create a payment order
   */
  async createPaymentOrder(request: VivaPaymentRequest): Promise<VivaPaymentResponse> {
    try {
      const token = await this.getAccessToken();
      
      const response = await fetch(`${this.baseUrl}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          Amount: request.amount * 100, // Viva uses amount in cents
          CustomerTrns: request.customerTrns,
          SourceCode: this.config.sourceCode,
          AllowRecurring: false,
          MaxInstallments: 0,
          RequestLang: 'en-GB',
          Email: request.email,
          FullName: request.fullName,
          BillAddress: '',
          ShipAddress: '',
          PaymentTimeout: 300,
          Preauth: false,
          SourceDescription: request.description,
          MerchantTrns: `Winalia-${request.userId}-${Date.now()}`,
          Tags: ['winalia', 'deposit', request.userId],
          DisableCash: true,
          ExactAmount: true,
          DisableBanks: false,
          DisableCards: false,
          CurrencyCode: request.currency,
        }),
      });

      if (!response.ok) {
        throw new Error(`Viva Wallet API error: ${response.statusText}`);
      }

      const data = await response.json();
      
      return {
        orderCode: data.OrderCode,
        checkoutUrl: `${this.baseUrl}/web/checkout?ref=${data.OrderCode}`,
        paymentId: data.OrderCode.toString(),
      };
    } catch (error) {
      console.error('[VivaService] Error creating payment order:', error);
      throw new Error(error instanceof Error ? error.message : 'Unknown error');
    }
  }

  /**
   * Verify webhook signature
   */
  verifyWebhookSignature(body: string, signature: string): boolean {
    const crypto = require('crypto');
    const hash = crypto
      .createHmac('sha256', this.config.apiSecret)
      .update(body)
      .digest('hex');
    
    return hash === signature;
  }

  /**
   * Process Viva Wallet webhook
   */
  async processWebhook(webhook: VivaWebhook): Promise<{ success: boolean; error?: string }> {
    try {
      // Handle different status codes
      switch (webhook.StatusId) {
        case 0: // Pending
          return { success: true };
        case 1: // Completed
          return await this.handlePaymentSuccess(webhook);
        case 2: // Failed
          return await this.handlePaymentFailure(webhook);
        case 3: // Cancelled
          return await this.handleCancellation(webhook);
        case 4: // Refunded
          return await this.handleRefund(webhook);
        default:
          console.log(`[VivaService] Unhandled status: ${webhook.StatusId}`);
          return { success: true };
      }
    } catch (error) {
      console.error('[VivaService] Error processing webhook:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  /**
   * Handle successful payment
   */
  private async handlePaymentSuccess(webhook: VivaWebhook): Promise<{ success: boolean; error?: string }> {
    const { creditWallet } = await import('./service');
    
    // Extract userId from tags or customerTrns
    const userId = this.extractUserIdFromWebhook(webhook);
    
    const result = await creditWallet(
      userId,
      webhook.Amount / 100, // Convert from cents
      'usd',
      'deposit',
      `Viva Wallet deposit - Order #${webhook.OrderCode}`,
      undefined
    );

    if (!result.success) {
      return { success: false, error: result.error };
    }

    // Update transaction status
    const { createServerClient } = await import('@/lib/supabase/server-helper');
    const supabase = await createServerClient();
    
    await supabase
      .from('transactions')
      .update({ 
        status: 'completed',
        provider_tx_id: webhook.TransactionId,
        processed_at: new Date().toISOString(),
      })
      .eq('provider_tx_id', webhook.TransactionId);

    return { success: true };
  }

  /**
   * Handle payment failure
   */
  private async handlePaymentFailure(webhook: VivaWebhook): Promise<{ success: boolean; error?: string }> {
    const { createServerClient } = await import('@/lib/supabase/server-helper');
    const supabase = await createServerClient();
    
    await supabase
      .from('transactions')
      .update({ 
        status: 'failed',
        provider_tx_id: webhook.TransactionId,
      })
      .eq('provider_tx_id', webhook.TransactionId);

    return { success: true };
  }

  /**
   * Handle payment cancellation
   */
  private async handleCancellation(webhook: VivaWebhook): Promise<{ success: boolean; error?: string }> {
    const { createServerClient } = await import('@/lib/supabase/server-helper');
    const supabase = await createServerClient();
    
    await supabase
      .from('transactions')
      .update({ 
        status: 'cancelled',
        provider_tx_id: webhook.TransactionId,
      })
      .eq('provider_tx_id', webhook.TransactionId);

    return { success: true };
  }

  /**
   * Handle refund
   */
  private async handleRefund(webhook: VivaWebhook): Promise<{ success: boolean; error?: string }> {
    const { debitWallet } = await import('./service');
    
    const userId = this.extractUserIdFromWebhook(webhook);
    
    const result = await debitWallet(
      userId,
      webhook.Amount / 100,
      'usd',
      'refund',
      `Viva Wallet refund - Order #${webhook.OrderCode}`,
      undefined
    );

    if (!result.success) {
      return { success: false, error: result.error };
    }

    return { success: true };
  }

  /**
   * Extract user ID from webhook
   */
  private extractUserIdFromWebhook(webhook: VivaWebhook): string {
    // Try to extract from CustomerTrns or use a default
    const trns = webhook.CustomerTrns || '';
    const match = trns.match(/user-([a-f0-9-]+)/);
    return match ? match[1] : 'unknown';
  }

  /**
   * Get transaction status
   */
  async getTransactionStatus(orderCode: number): Promise<any> {
    try {
      const token = await this.getAccessToken();
      
      const response = await fetch(`${this.baseUrl}/api/orders/${orderCode}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Viva Wallet API error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('[VivaService] Error getting transaction status:', error);
      throw new Error(error instanceof Error ? error.message : 'Unknown error');
    }
  }
}

// Singleton instance
let vivaService: VivaService;

export function getVivaService(): VivaService {
  if (!vivaService) {
    const config: VivaConfig = {
      merchantId: process.env.VIVA_MERCHANT_ID || '',
      apiKey: process.env.VIVA_API_KEY || '',
      apiSecret: process.env.VIVA_API_SECRET || '',
      sourceCode: process.env.VIVA_SOURCE_CODE || '',
      environment: process.env.NODE_ENV === 'production' ? 'production' : 'demo',
    };
    
    vivaService = new VivaService(config);
  }
  
  return vivaService;
}

// Helper function to create Viva Wallet deposit
export async function createVivaDeposit(
  userId: string,
  amount: number,
  email: string,
  fullName: string,
  description: string = 'Deposit to Winalia wallet'
): Promise<VivaPaymentResponse> {
  const viva = getVivaService();
  
  return await viva.createPaymentOrder({
    userId,
    amount,
    currency: 'USD',
    description,
    customerTrns: `Winalia user-${userId} ${new Date().toISOString()}`,
    email,
    fullName,
  });
}
