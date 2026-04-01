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
