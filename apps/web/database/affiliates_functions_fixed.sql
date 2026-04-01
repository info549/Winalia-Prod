-- Affiliates RPC Functions - Fixed Version
-- Execute this to create/update the database functions

-- Drop and recreate the get_affiliates function
DROP FUNCTION IF EXISTS get_affiliates(UUID);

-- Function to get user's affiliate data including stats and referrals
CREATE OR REPLACE FUNCTION get_affiliates(p_user_id UUID)
RETURNS TABLE (
    is_affiliate BOOLEAN,
    code TEXT,
    link TEXT,
    tier TEXT,
    commission_rate DECIMAL,
    stats JSON,
    referrals JSON
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_affiliate RECORD;
    v_affiliate_data JSON;
    v_referrals_data JSON;
BEGIN
    -- Get affiliate data
    SELECT a.*, at.name as tier_name, at.commission_rate as tier_commission
    INTO v_affiliate
    FROM affiliates a
    LEFT JOIN affiliate_tiers at ON a.tier_id = at.id
    WHERE a.user_id = p_user_id;
    
    -- If user is not an affiliate, return empty data
    IF NOT FOUND THEN
        RETURN QUERY
        SELECT 
            FALSE as is_affiliate,
            NULL::TEXT as code,
            NULL::TEXT as link,
            NULL::TEXT as tier,
            0::DECIMAL as commission_rate,
            NULL::JSON as stats,
            '[]'::JSON as referrals;
        RETURN;
    END IF;
    
    -- Build affiliate stats
    v_affiliate_data := json_build_object(
        'totalClicks', COALESCE(v_affiliate.total_clicks, 0),
        'signups', COALESCE(v_affiliate.total_signups, 0),
        'conversions', COALESCE(v_affiliate.total_conversions, 0),
        'pendingPayout', COALESCE(v_affiliate.pending_payout, 0),
        'totalEarned', COALESCE(v_affiliate.total_earnings, 0)
    );
    
    -- Get referrals list with error handling
    BEGIN
        SELECT json_agg(
            json_build_object(
                'id', ar.id::TEXT,
                'name', COALESCE(p.display_name, p.username, 'Unknown'),
                'status', ar.status,
                'joinedDate', TO_CHAR(ar.referral_date, 'YYYY-MM-DD'),
                'earnings', ar.commission_earned,
                'progress', json_build_object(
                    'current',
                    CASE 
                        WHEN ar.signup_completed THEN 1 ELSE 0 END +
                        CASE WHEN ar.first_deposit THEN 1 ELSE 0 END +
                        CASE WHEN ar.first_bet THEN 1 ELSE 0 END,
                    'milestones', json_build_array(
                        json_build_object('step', 1, 'label', 'Signed up', 'completed', ar.signup_completed),
                        json_build_object('step', 2, 'label', 'First deposit', 'completed', ar.first_deposit),
                        json_build_object('step', 3, 'label', 'First bet placed', 'completed', ar.first_bet)
                    )
                )
            )
        ) INTO v_referrals_data
        FROM affiliate_referrals ar
        LEFT JOIN profiles p ON ar.referred_user_id = p.id
        WHERE ar.affiliate_id = v_affiliate.id
        ORDER BY ar.referral_date DESC;
        
        -- If no referrals, set empty array
        IF v_referrals_data IS NULL THEN
            v_referrals_data := '[]'::JSON;
        END IF;
    EXCEPTION
        WHEN OTHERS THEN
            v_referrals_data := '[]'::JSON;
    END;
    
    -- Return combined result
    RETURN QUERY
    SELECT 
        TRUE as is_affiliate,
        v_affiliate.affiliate_code as code,
        'https://winalia.com/a/' || v_affiliate.affiliate_code as link,
        COALESCE(v_affiliate.tier_name, 'Standard') as tier,
        COALESCE(v_affiliate.commission_rate, v_affiliate.tier_commission, 0) as commission_rate,
        v_affiliate_data as stats,
        v_referrals_data as referrals;
END;
$$;

-- Drop and recreate the create_affiliate function
DROP FUNCTION IF EXISTS create_affiliate(UUID);

CREATE OR REPLACE FUNCTION create_affiliate(p_user_id UUID)
RETURNS TABLE (
    success BOOLEAN,
    affiliate_id UUID,
    affiliate_code TEXT,
    error TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_affiliate_exists BOOLEAN;
    v_affiliate_id UUID;
    v_affiliate_code TEXT;
    v_tier_id UUID;
BEGIN
    -- Check if user is already an affiliate
    SELECT EXISTS(SELECT 1 FROM affiliates WHERE user_id = p_user_id) INTO v_affiliate_exists;
    
    IF v_affiliate_exists THEN
        RETURN QUERY SELECT FALSE, NULL::UUID, NULL::TEXT, 'User is already an affiliate';
        RETURN;
    END IF;
    
    -- Generate unique affiliate code
    v_affiliate_code := 'AFF_' || UPPER(SUBSTRING(MD5(p_user_id::TEXT), 1, 8));
    
    -- Get default tier (Bronze tier)
    SELECT id INTO v_tier_id
    FROM affiliate_tiers 
    WHERE is_active = TRUE 
    ORDER BY sort_order ASC 
    LIMIT 1;
    
    -- Create the affiliate
    INSERT INTO affiliates (
        user_id,
        affiliate_code,
        status,
        tier_id,
        commission_rate
    ) VALUES (
        p_user_id,
        v_affiliate_code,
        'pending',
        v_tier_id,
        10.0 -- Default 10% commission
    ) RETURNING id INTO v_affiliate_id;
    
    RETURN QUERY SELECT TRUE, v_affiliate_id, v_affiliate_code, NULL::TEXT;
END;
$$;

-- Drop and recreate the get_affiliate_link function
DROP FUNCTION IF EXISTS get_affiliate_link(UUID);

CREATE OR REPLACE FUNCTION get_affiliate_link(p_user_id UUID)
RETURNS TABLE (
    is_affiliate BOOLEAN,
    code TEXT,
    link TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        EXISTS(SELECT 1 FROM affiliates WHERE user_id = p_user_id) as is_affiliate,
        a.affiliate_code,
        'https://winalia.com/a/' || a.affiliate_code
    FROM affiliates a
    WHERE a.user_id = p_user_id;
END;
$$;

-- Test the functions
-- SELECT * FROM get_affiliates('your-user-id-here');
-- SELECT * FROM get_affiliate_link('your-user-id-here');
