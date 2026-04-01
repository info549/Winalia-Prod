-- Premium Database Functions - Fixed SQL Syntax
-- Helper functions for premium subscription operations

-- Function to increment a numeric value in a table
CREATE OR REPLACE FUNCTION increment_numeric(table_name TEXT, column_name TEXT, user_id UUID, increment_value INTEGER)
RETURNS INTEGER AS $$
DECLARE
    current_value INTEGER;
    new_value INTEGER;
    sql_query TEXT;
BEGIN
    -- Build and execute dynamic SQL to get current value
    sql_query := format('SELECT COALESCE(%I, 0) FROM %I WHERE user_id = %L', 
                     column_name, table_name, user_id);
    
    EXECUTE sql_query INTO current_value;
    
    -- Calculate new value
    new_value := current_value + increment_value;
    
    -- Update the value
    sql_query := format('UPDATE %I SET %I = %L, updated_at = NOW() WHERE user_id = %L', 
                     table_name, column_name, new_value, user_id);
    
    EXECUTE sql_query;
    
    RETURN new_value;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check and update subscription expiry
CREATE OR REPLACE FUNCTION check_subscription_expiry()
RETURNS TABLE (
    user_id UUID,
    plan_id VARCHAR(20),
    status_updated BOOLEAN
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Update expired subscriptions
    UPDATE user_subscriptions 
    SET status = 'expired', updated_at = NOW()
    WHERE status = 'active' 
    AND expires_at < NOW();
    
    -- Return updated subscriptions
    RETURN QUERY
    SELECT 
        us.user_id,
        us.plan_id,
        TRUE as status_updated
    FROM user_subscriptions us
    WHERE us.status = 'expired'
    AND us.updated_at >= NOW() - INTERVAL '1 minute';
    
    -- Update battle pass premium status for expired subscriptions
    BEGIN
        UPDATE battle_pass_progress bpp
        SET is_premium = FALSE, updated_at = NOW()
        WHERE bpp.user_id IN (
            SELECT us.user_id 
            FROM user_subscriptions us 
            WHERE us.status = 'expired'
            AND us.updated_at >= NOW() - INTERVAL '1 minute'
        );
    EXCEPTION
        WHEN OTHERS THEN
            -- Battle pass table might not exist, ignore error
            NULL;
    END;
    
    RETURN;
END;
$$;

-- Function to process automatic renewals
CREATE OR REPLACE FUNCTION process_automatic_renewals()
RETURNS TABLE (
    user_id UUID,
    plan_id VARCHAR(20),
    renewal_processed BOOLEAN,
    error_message TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    renewal_record RECORD;
    new_expiry_date TIMESTAMP WITH TIME ZONE;
    payment_processed BOOLEAN;
    renewal_amount DECIMAL;
BEGIN
    -- Get subscriptions due for renewal (within 24 hours of expiry)
    FOR renewal_record IN 
        SELECT 
            us.*,
            pp.price_wcoins,
            pp.price_eur,
            pp.billing_cycle
        FROM user_subscriptions us
        JOIN premium_plans pp ON us.plan_id = pp.plan_id
        WHERE us.status = 'active'
        AND us.auto_renew = TRUE
        AND us.expires_at <= NOW() + INTERVAL '24 hours'
        AND us.expires_at > NOW()
    LOOP
        payment_processed := FALSE;
        
        -- Calculate renewal amount based on currency
        IF renewal_record.currency = 'wcoins' THEN
            renewal_amount := renewal_record.price_wcoins;
        ELSE
            renewal_amount := renewal_record.price_eur;
        END IF;
        
        -- Check if user has enough balance for W-Coins payment
        IF renewal_record.currency = 'wcoins' THEN
            DECLARE
                wallet_balance DECIMAL;
            BEGIN
                SELECT w.wcoins_balance INTO wallet_balance
                FROM wallets w
                WHERE w.user_id = renewal_record.user_id;
                
                IF wallet_balance >= renewal_record.price_wcoins THEN
                    -- Process W-Coins payment
                    UPDATE wallets 
                    SET wcoins_balance = wcoins_balance - renewal_record.price_wcoins,
                        updated_at = NOW()
                    WHERE user_id = renewal_record.user_id;
                    
                    -- Record transaction
                    INSERT INTO transactions (
                        user_id, type, amount, currency, description, status, created_at
                    ) VALUES (
                        renewal_record.user_id, 
                        'purchase', 
                        -renewal_record.price_wcoins, 
                        'WCOINS', 
                        'Premium subscription renewal: ' || renewal_record.plan_id,
                        'completed',
                        NOW()
                    );
                    
                    payment_processed := TRUE;
                ELSE
                    -- Insufficient balance, cancel auto-renew
                    UPDATE user_subscriptions 
                    SET auto_renew = FALSE, updated_at = NOW()
                    WHERE id = renewal_record.id;
                    
                    RETURN QUERY SELECT 
                        renewal_record.user_id,
                        renewal_record.plan_id,
                        FALSE,
                        'Insufficient W-Coins balance for renewal';
                    CONTINUE;
                END IF;
            EXCEPTION
                WHEN OTHERS THEN
                    -- Wallet table might not exist, skip W-Coins payment
                    payment_processed := FALSE;
            END;
        ELSE
            -- Process external payment (Stripe, PayPal, etc.)
            -- TODO: Implement external payment processing
            payment_processed := TRUE; -- Placeholder
        END IF;
        
        IF payment_processed THEN
            -- Calculate new expiry date
            new_expiry_date := renewal_record.expires_at;
            IF renewal_record.billing_cycle = 'monthly' THEN
                new_expiry_date := new_expiry_date + INTERVAL '1 month';
            ELSIF renewal_record.billing_cycle = 'yearly' THEN
                new_expiry_date := new_expiry_date + INTERVAL '1 year';
            END IF;
            
            -- Update subscription
            UPDATE user_subscriptions 
            SET expires_at = new_expiry_date,
                updated_at = NOW()
            WHERE id = renewal_record.id;
            
            -- Record in subscription history
            INSERT INTO subscription_history (
                user_id, subscription_id, plan_id, action, billing_cycle, 
                currency, amount, payment_method, payment_id, status, processed_at
            ) VALUES (
                renewal_record.user_id,
                renewal_record.id,
                renewal_record.plan_id,
                'renewed',
                renewal_record.billing_cycle,
                renewal_record.currency,
                renewal_amount,
                renewal_record.payment_method,
                renewal_record.payment_id,
                'completed',
                NOW()
            );
            
            RETURN QUERY SELECT 
                renewal_record.user_id,
                renewal_record.plan_id,
                TRUE,
                NULL::TEXT;
        END IF;
    END LOOP;
    
    RETURN;
END;
$$;

-- Function to get premium analytics
CREATE OR REPLACE FUNCTION get_premium_analytics(
    start_date DATE DEFAULT NULL,
    end_date DATE DEFAULT NULL
)
RETURNS TABLE (
    total_subscriptions INTEGER,
    active_subscriptions INTEGER,
    cancelled_subscriptions INTEGER,
    expired_subscriptions INTEGER,
    total_revenue DECIMAL,
    new_subscriptions INTEGER,
    churn_rate DECIMAL,
    mrr DECIMAL -- Monthly Recurring Revenue
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_start_date DATE;
    v_end_date DATE;
    v_total_revenue DECIMAL;
    v_new_subs INTEGER;
    v_cancelled_subs INTEGER;
    v_active_subs INTEGER;
    v_expired_subs INTEGER;
    v_total_subs INTEGER;
    v_churn_rate DECIMAL;
    v_mrr DECIMAL;
BEGIN
    -- Set default dates if not provided
    v_start_date := COALESCE(start_date, CURRENT_DATE - INTERVAL '30 days');
    v_end_date := COALESCE(end_date, CURRENT_DATE);
    
    -- Get subscription counts
    SELECT 
        COUNT(*),
        COUNT(*) FILTER (WHERE status = 'active'),
        COUNT(*) FILTER (WHERE status = 'cancelled'),
        COUNT(*) FILTER (WHERE status = 'expired')
    INTO 
        v_total_subs,
        v_active_subs,
        v_cancelled_subs,
        v_expired_subs
    FROM user_subscriptions;
    
    -- Get revenue from the period
    SELECT COALESCE(SUM(amount), 0)
    INTO v_total_revenue
    FROM subscription_history
    WHERE processed_at BETWEEN v_start_date AND v_end_date
    AND status = 'completed'
    AND action IN ('created', 'renewed');
    
    -- Get new subscriptions in the period
    SELECT COUNT(*)
    INTO v_new_subs
    FROM subscription_history
    WHERE processed_at BETWEEN v_start_date AND v_end_date
    AND action = 'created';
    
    -- Calculate churn rate (cancelled / active at start of period)
    v_cancelled_subs := COALESCE(v_cancelled_subs, 0);
    
    -- Calculate MRR (Monthly Recurring Revenue)
    -- This is a simplified calculation
    SELECT COALESCE(SUM(
        CASE 
            WHEN billing_cycle = 'monthly' THEN price_paid
            WHEN billing_cycle = 'yearly' THEN price_paid / 12
            ELSE 0
        END
    ), 0)
    INTO v_mrr
    FROM user_subscriptions
    WHERE status = 'active';
    
    -- Calculate churn rate
    v_churn_rate := CASE 
        WHEN v_active_subs > 0 THEN 
            (v_cancelled_subs::DECIMAL / v_active_subs::DECIMAL) * 100
        ELSE 0 
    END;
    
    RETURN QUERY
    SELECT 
        v_total_subs,
        v_active_subs,
        v_cancelled_subs,
        v_expired_subs,
        v_total_revenue,
        v_new_subs,
        v_churn_rate,
        v_mrr;
END;
$$;

-- Function to get user premium status
CREATE OR REPLACE FUNCTION get_user_premium_status(p_user_id UUID)
RETURNS TABLE (
    is_premium BOOLEAN,
    plan_id VARCHAR(20),
    plan_name VARCHAR(100),
    status VARCHAR(20),
    expires_at TIMESTAMP WITH TIME ZONE,
    days_remaining INTEGER,
    auto_renew BOOLEAN,
    features JSONB
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        CASE WHEN us.id IS NOT NULL AND us.status = 'active' THEN TRUE ELSE FALSE END as is_premium,
        COALESCE(us.plan_id, 'free') as plan_id,
        COALESCE(pp.name, 'Free Plan') as plan_name,
        COALESCE(us.status, 'active') as status,
        us.expires_at,
        CASE 
            WHEN us.expires_at IS NOT NULL THEN 
                GREATEST(0, EXTRACT(DAYS FROM us.expires_at - NOW())::INTEGER)
            ELSE NULL 
        END as days_remaining,
        COALESCE(us.auto_renew, FALSE) as auto_renew,
        COALESCE(pp.features, '[]'::JSONB) as features
    FROM user_subscriptions us
    FULL OUTER JOIN premium_plans pp ON us.plan_id = pp.plan_id
    WHERE us.user_id = p_user_id OR us.user_id IS NULL
    ORDER BY us.created_at DESC NULLS LAST
    LIMIT 1;
END;
$$;

-- Function to validate premium access
CREATE OR REPLACE FUNCTION validate_premium_access(
    p_user_id UUID,
    p_feature TEXT
)
RETURNS BOOLEAN AS $$
DECLARE
    has_access BOOLEAN;
BEGIN
    -- Check if user has active premium subscription with the feature
    SELECT EXISTS(
        SELECT 1 
        FROM user_subscriptions us
        JOIN premium_plans pp ON us.plan_id = pp.plan_id
        WHERE us.user_id = p_user_id
        AND us.status = 'active'
        AND us.expires_at > NOW()
        AND pp.features ? p_feature
    ) INTO has_access;
    
    RETURN COALESCE(has_access, FALSE);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
