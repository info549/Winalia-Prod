-- Step 2: Create indexes, RLS, triggers, and functions (Clean Version)
-- Run this AFTER step 1 completes successfully

-- Drop existing triggers if they exist
DROP TRIGGER IF EXISTS update_wallets_updated_at ON wallets;
DROP TRIGGER IF EXISTS update_transactions_updated_at ON transactions;
DROP TRIGGER IF EXISTS update_payment_methods_updated_at ON payment_methods;
DROP TRIGGER IF EXISTS update_withdrawal_requests_updated_at ON withdrawal_requests;
DROP TRIGGER IF EXISTS update_withdrawal_limits_updated_at ON withdrawal_limits;
DROP TRIGGER IF EXISTS on_user_create_wallet ON profiles;

-- Drop existing functions if they exist
DROP FUNCTION IF EXISTS increment_withdrawal_limits(UUID, DECIMAL);
DROP FUNCTION IF EXISTS get_withdrawal_limits(UUID);
DROP FUNCTION IF EXISTS create_user_wallet();
DROP FUNCTION IF EXISTS update_updated_at_column();

-- Create indexes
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

-- Enable RLS
ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE withdrawal_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE snipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE withdrawal_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE fraud_alerts ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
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

CREATE POLICY "Users can view own snipes" ON snipes
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can insert snipes" ON snipes
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view own withdrawal limits" ON withdrawal_limits
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage withdrawal limits" ON withdrawal_limits
    FOR ALL WITH CHECK (true);

-- Create helper function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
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

-- Create user wallet creation function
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

-- Create trigger for user signup
CREATE TRIGGER on_user_create_wallet
    AFTER INSERT ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION create_user_wallet();

-- Create withdrawal limit functions
CREATE OR REPLACE FUNCTION increment_withdrawal_limits(
  p_user_id UUID,
  p_amount DECIMAL
)
RETURNS void AS $$
DECLARE
  current_date_val DATE := CURRENT_DATE;
BEGIN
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
  SELECT * INTO limits_record 
  FROM withdrawal_limits 
  WHERE user_id = p_user_id;
  
  IF NOT FOUND THEN
    INSERT INTO withdrawal_limits(user_id, daily_limit, weekly_limit, monthly_limit)
    VALUES(p_user_id, 1000, 5000, 10000)
    RETURNING * INTO limits_record;
  END IF;
  
  IF limits_record.last_reset_date < current_date_val THEN
    UPDATE withdrawal_limits 
    SET daily_withdrawn = 0, last_reset_date = current_date_val
    WHERE user_id = p_user_id;
    limits_record.daily_withdrawn := 0;
  END IF;
  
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
