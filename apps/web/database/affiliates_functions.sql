-- Affiliates RPC Functions
-- Database functions for affiliate operations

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
        'totalClicks', v_affiliate.total_clicks,
        'signups', v_affiliate.total_signups,
        'conversions', v_affiliate.total_conversions,
        'pendingPayout', v_affiliate.pending_payout,
        'totalEarned', v_affiliate.total_earnings
    );
    
    -- Get referrals list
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

-- Function to create a new affiliate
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

-- Function to track affiliate click
CREATE OR REPLACE FUNCTION track_affiliate_click(
    p_affiliate_code TEXT,
    p_ip_address INET DEFAULT NULL,
    p_user_agent TEXT DEFAULT NULL,
    p_referrer_url TEXT DEFAULT NULL,
    p_landing_page TEXT DEFAULT NULL
)
RETURNS TABLE (
    success BOOLEAN,
    click_id UUID,
    error TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_affiliate_id UUID;
    v_affiliate_exists BOOLEAN;
    v_click_id UUID;
BEGIN
    -- Find affiliate by code
    SELECT id INTO v_affiliate_id
    FROM affiliates 
    WHERE affiliate_code = p_affiliate_code AND status = 'active';
    
    IF v_affiliate_id IS NULL THEN
        RETURN QUERY SELECT FALSE, NULL::UUID, 'Invalid or inactive affiliate code';
        RETURN;
    END IF;
    
    -- Create the click record
    INSERT INTO affiliate_clicks (
        affiliate_id,
        affiliate_code,
        ip_address,
        user_agent,
        referrer_url,
        landing_page
    ) VALUES (
        v_affiliate_id,
        p_affiliate_code,
        p_ip_address,
        p_user_agent,
        p_referrer_url,
        p_landing_page
    ) RETURNING id INTO v_click_id;
    
    -- Update affiliate click count
    UPDATE affiliates 
    SET total_clicks = total_clicks + 1 
    WHERE id = v_affiliate_id;
    
    RETURN QUERY SELECT TRUE, v_click_id, NULL::TEXT;
END;
$$;

-- Function to create affiliate referral when user signs up
CREATE OR REPLACE FUNCTION create_affiliate_referral(
    p_affiliate_code TEXT,
    p_referred_user_id UUID,
    p_ip_address INET DEFAULT NULL,
    p_user_agent TEXT DEFAULT NULL
)
RETURNS TABLE (
    success BOOLEAN,
    referral_id UUID,
    error TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_affiliate_id UUID;
    v_referral_id UUID;
    v_affiliate_exists BOOLEAN;
BEGIN
    -- Find affiliate by code
    SELECT id INTO v_affiliate_id
    FROM affiliates 
    WHERE affiliate_code = p_affiliate_code AND status = 'active';
    
    IF v_affiliate_id IS NULL THEN
        RETURN QUERY SELECT FALSE, NULL::UUID, 'Invalid or inactive affiliate code';
        RETURN;
    END IF;
    
    -- Check if referral already exists
    SELECT EXISTS(
        SELECT 1 FROM affiliate_referrals 
        WHERE affiliate_id = v_affiliate_id AND referred_user_id = p_referred_user_id
    ) INTO v_affiliate_exists;
    
    IF v_affiliate_exists THEN
        RETURN QUERY SELECT FALSE, NULL::UUID, 'Referral already exists';
        RETURN;
    END IF;
    
    -- Create the referral
    INSERT INTO affiliate_referrals (
        affiliate_id,
        referred_user_id,
        affiliate_code,
        ip_address,
        user_agent,
        status,
        signup_completed
    ) VALUES (
        v_affiliate_id,
        p_referred_user_id,
        p_affiliate_code,
        p_ip_address,
        p_user_agent,
        'pending',
        TRUE -- Signup is completed as they're creating the account
    ) RETURNING id INTO v_referral_id;
    
    -- Update affiliate signup count
    UPDATE affiliates 
    SET total_signups = total_signups + 1 
    WHERE id = v_affiliate_id;
    
    RETURN QUERY SELECT TRUE, v_referral_id, NULL::TEXT;
END;
$$;

-- Function to update affiliate referral milestone
CREATE OR REPLACE FUNCTION update_affiliate_referral_milestone(
    p_referral_id UUID,
    p_milestone VARCHAR(50) -- 'first_deposit', 'first_bet'
)
RETURNS TABLE (
    success BOOLEAN,
    error TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_referral_exists BOOLEAN;
    v_affiliate_id UUID;
    v_commission_rate DECIMAL;
    v_conversion_amount DECIMAL DEFAULT 0.00;
    v_commission DECIMAL DEFAULT 0.00;
BEGIN
    -- Check if referral exists and get affiliate info
    SELECT EXISTS(SELECT 1 FROM affiliate_referrals WHERE id = p_referral_id) INTO v_referral_exists;
    
    IF NOT v_referral_exists THEN
        RETURN QUERY SELECT FALSE, 'Referral not found';
        RETURN;
    END IF;
    
    -- Get affiliate commission rate
    SELECT ar.affiliate_id, COALESCE(a.commission_rate, at.commission_rate, 10.0)
    INTO v_affiliate_id, v_commission_rate
    FROM affiliate_referrals ar
    LEFT JOIN affiliates a ON ar.affiliate_id = a.id
    LEFT JOIN affiliate_tiers at ON a.tier_id = at.id
    WHERE ar.id = p_referral_id;
    
    -- Update the milestone
    CASE p_milestone
        WHEN 'first_deposit' THEN
            UPDATE affiliate_referrals SET first_deposit = TRUE WHERE id = p_referral_id;
            v_conversion_amount := 50.00; -- Example deposit amount
        WHEN 'first_bet' THEN
            UPDATE affiliate_referrals SET first_bet = TRUE WHERE id = p_referral_id;
            v_conversion_amount := 25.00; -- Example bet amount
    END CASE;
    
    -- Calculate commission
    v_commission := v_conversion_amount * (v_commission_rate / 100.0);
    
    -- Update referral with conversion data
    UPDATE affiliate_referrals 
    SET 
        status = 'converted',
        commission_earned = v_commission,
        converted_at = NOW()
    WHERE id = p_referral_id;
    
    -- Update affiliate stats
    UPDATE affiliates 
    SET 
        total_conversions = total_conversions + 1,
        total_earnings = total_earnings + v_commission,
        pending_payout = pending_payout + v_commission
    WHERE id = v_affiliate_id;
    
    RETURN QUERY SELECT TRUE, NULL::TEXT;
END;
$$;

-- Function to get affiliate link and code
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
