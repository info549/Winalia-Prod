-- Complete Wallet Database Setup for Winalia
-- Run this entire script to create all tables and functions

-- 1. Wallets table - one per user
CREATE TABLE IF NOT EXISTS wallets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL UNIQUE,
  wcoins_balance DECIMAL(15,2) DEFAULT 0.00,
  usd_balance DECIMAL(15,2) DEFAULT 0.00,
  pending_balance DECIMAL(15,2) DEFAULT 0.00,
  total_earned DECIMAL(15,2) DEFAULT 0.00,
  total_withdrawn DECIMAL(15,2) DEFAULT 0.00,
  snipes_count INTEGER DEFAULT 0,
  last_deposit_at TIMESTAMPTZ,
  last_withdrawal_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Transactions table - all wallet movements
CREATE TABLE IF NOT EXISTS transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('earning', 'deposit', 'withdrawal', 'purchase', 'refund', 'snipe')),
  amount DECIMAL(15,2) NOT NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'USD' CHECK (currency IN ('USD', 'WCOINS')),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'cancelled', 'processing')),
  description TEXT,
  method VARCHAR(50), -- 'Xsolla', 'Viva Wallet', 'W-Coins', 'Admin'
  provider_tx_id VARCHAR(255), -- External transaction ID from PSP
  match_id UUID REFERENCES matches(id),
  processed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Payment methods table - saved payment methods
CREATE TABLE IF NOT EXISTS payment_methods (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('card', 'paypal', 'bank')),
  provider VARCHAR(20) NOT NULL CHECK (provider IN ('viva', 'xsolla')),
  provider_token_id VARCHAR(255), -- Token from PSP
  last4 VARCHAR(4),
  brand VARCHAR(50), -- 'Visa', 'Mastercard', etc.
  expiry_month INTEGER,
  expiry_year INTEGER,
  cardholder_name VARCHAR(100),
  email VARCHAR(255), -- For PayPal
  is_default BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Withdrawal requests table - manual approval system
CREATE TABLE IF NOT EXISTS withdrawal_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'USD',
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'processed')),
  payment_method_id UUID REFERENCES payment_methods(id),
  admin_notes TEXT,
  processed_by UUID REFERENCES profiles(id), -- Admin who processed
  processed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Withdrawal limits table - IMPORTANT: Create before functions
CREATE TABLE IF NOT EXISTS withdrawal_limits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL UNIQUE,
  daily_limit DECIMAL(15,2) DEFAULT 1000.00,
  weekly_limit DECIMAL(15,2) DEFAULT 5000.00,
  monthly_limit DECIMAL(15,2) DEFAULT 10000.00,
  daily_withdrawn DECIMAL(15,2) DEFAULT 0.00,
  weekly_withdrawn DECIMAL(15,2) DEFAULT 0.00,
  monthly_withdrawn DECIMAL(15,2) DEFAULT 0.00,
  last_reset_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Snipes table - track snipe activities
CREATE TABLE IF NOT EXISTS snipes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  target_user_id UUID REFERENCES profiles(id), -- Who was sniped
  match_id UUID REFERENCES matches(id),
  amount_won DECIMAL(10,2) DEFAULT 0.00,
  success BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Fraud detection logs
CREATE TABLE IF NOT EXISTS fraud_alerts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  alert_type VARCHAR(50) NOT NULL, -- 'rapid_withdrawals', 'suspicious_amount', etc.
  severity VARCHAR(20) DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  details JSONB,
  resolved BOOLEAN DEFAULT false,
  resolved_by UUID REFERENCES profiles(id),
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Currency conversion rates
CREATE TABLE IF NOT EXISTS currency_rates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  from_currency VARCHAR(10) NOT NULL,
  to_currency VARCHAR(10) NOT NULL,
  rate DECIMAL(15,6) NOT NULL,
  provider VARCHAR(50), -- 'Xsolla', 'Viva', 'Manual'
  valid_from TIMESTAMPTZ DEFAULT NOW(),
  valid_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(from_currency, to_currency, valid_from)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_wallets_user_id ON wallets(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(status);
CREATE INDEX IF NOT EXISTS idx_payment_methods_user_id ON payment_methods(user_id);
CREATE INDEX IF NOT EXISTS idx_payment_methods_active ON payment_methods(user_id, is_active);
CREATE INDEX IF NOT EXISTS idx_withdrawal_requests_user_id ON withdrawal_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_withdrawal_requests_status ON withdrawal_requests(status);
CREATE INDEX IF NOT EXISTS idx_snipes_user_id ON snipes(user_id);
CREATE INDEX IF NOT EXISTS idx_snipes_created_at ON snipes(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_fraud_alerts_user_id ON fraud_alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_fraud_alerts_unresolved ON fraud_alerts(resolved) WHERE resolved = false;
CREATE INDEX IF NOT EXISTS idx_withdrawal_limits_user_id ON withdrawal_limits(user_id);

-- RLS (Row Level Security)
ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE withdrawal_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE snipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE withdrawal_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE fraud_alerts ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own wallet" ON wallets
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own wallet" ON wallets
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own transactions" ON transactions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can insert transactions" ON transactions
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view own payment methods" ON payment_methods
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own payment methods" ON payment_methods
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own withdrawal requests" ON withdrawal_requests
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create withdrawal requests" ON withdrawal_requests
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Note: Admin policies will be added when admin system is implemented

CREATE POLICY "Users can view own snipes" ON snipes
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can insert snipes" ON snipes
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view own withdrawal limits" ON withdrawal_limits
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage withdrawal limits" ON withdrawal_limits
    FOR ALL WITH CHECK (true);

-- Triggers for updated_at
CREATE TRIGGER update_wallets_updated_at BEFORE UPDATE ON wallets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON transactions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payment_methods_updated_at BEFORE UPDATE ON payment_methods
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_withdrawal_requests_updated_at BEFORE UPDATE ON withdrawal_requests
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_withdrawal_limits_updated_at BEFORE UPDATE ON withdrawal_limits
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create wallet for new users
CREATE OR REPLACE FUNCTION create_user_wallet()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO wallets (user_id)
    VALUES (NEW.id);
    
    INSERT INTO withdrawal_limits (user_id)
    VALUES (NEW.id);
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create wallet when user signs up
CREATE TRIGGER on_user_create_wallet
    AFTER INSERT ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION create_user_wallet();

-- Insert default currency rates
INSERT INTO currency_rates (from_currency, to_currency, rate, provider)
VALUES 
    ('USD', 'WCOINS', 100.0, 'Manual'),
    ('WCOINS', 'USD', 0.01, 'Manual'),
    ('EUR', 'USD', 1.08, 'Manual'),
    ('GBP', 'USD', 1.27, 'Manual')
ON CONFLICT (from_currency, to_currency, valid_from) DO NOTHING;

-- NOW CREATE THE FUNCTIONS (after tables exist)

-- SQL function for incrementing withdrawal limits
CREATE OR REPLACE FUNCTION increment_withdrawal_limits(
  p_user_id UUID,
  p_amount DECIMAL
)
RETURNS void AS $$
DECLARE
  current_date_val DATE := CURRENT_DATE;
BEGIN
  -- Update daily, weekly, and monthly counters
  UPDATE withdrawal_limits 
  SET 
    daily_withdrawn = CASE 
      WHEN last_reset_date < current_date_val 
      THEN p_amount 
      ELSE daily_withdrawn + p_amount 
    END,
    weekly_withdrawn = weekly_withdrawn + p_amount,
    monthly_withdrawn = monthly_withdrawn + p_amount,
    last_reset_date = CASE 
      WHEN last_reset_date < current_date_val 
      THEN current_date_val 
      ELSE last_reset_date 
    END,
    updated_at = NOW()
  WHERE user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- Function to get user's current withdrawal limits
CREATE OR REPLACE FUNCTION get_withdrawal_limits(p_user_id UUID)
RETURNS TABLE(
  daily_limit DECIMAL,
  weekly_limit DECIMAL,
  monthly_limit DECIMAL,
  daily_withdrawn DECIMAL,
  weekly_withdrawn DECIMAL,
  monthly_withdrawn DECIMAL,
  can_withdraw_daily BOOLEAN,
  can_withdraw_weekly BOOLEAN,
  can_withdraw_monthly BOOLEAN
) AS $$
DECLARE
  limits_record withdrawal_limits%ROWTYPE;
  current_date_val DATE := CURRENT_DATE;
BEGIN
  -- Get or create limits record
  SELECT * INTO limits_record 
  FROM withdrawal_limits 
  WHERE user_id = p_user_id;
  
  IF NOT FOUND THEN
    -- Create default limits
    INSERT INTO withdrawal_limits(user_id, daily_limit, weekly_limit, monthly_limit)
    VALUES(p_user_id, 1000, 5000, 10000)
    RETURNING * INTO limits_record;
  END IF;
  
  -- Reset daily counter if needed
  IF limits_record.last_reset_date < current_date_val THEN
    UPDATE withdrawal_limits 
    SET daily_withdrawn = 0, last_reset_date = current_date_val
    WHERE user_id = p_user_id;
    limits_record.daily_withdrawn := 0;
  END IF;
  
  -- Return limits with availability flags
  RETURN QUERY
  SELECT 
    limits_record.daily_limit,
    limits_record.weekly_limit,
    limits_record.monthly_limit,
    limits_record.daily_withdrawn,
    limits_record.weekly_withdrawn,
    limits_record.monthly_withdrawn,
    (limits_record.daily_limit - limits_record.daily_withdrawn) > 0 AS can_withdraw_daily,
    (limits_record.weekly_limit - limits_record.weekly_withdrawn) > 0 AS can_withdraw_weekly,
    (limits_record.monthly_limit - limits_record.monthly_withdrawn) > 0 AS can_withdraw_monthly;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
