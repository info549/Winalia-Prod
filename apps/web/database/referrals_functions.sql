-- Referrals RPC Functions
-- Database functions for referral operations

-- Function to get user's referral data including summary and referrals list
CREATE OR REPLACE FUNCTION get_referrals(p_user_id UUID)
RETURNS TABLE (
    summary JSON,
    referrals JSON
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_referral_code TEXT;
    v_referral_link TEXT;
    v_total_referrals BIGINT;
    v_active_referrals BIGINT;
    v_pending_rewards DECIMAL;
    v_total_earned DECIMAL;
    v_referrals_data JSON;
BEGIN
    -- Get user's referral code
    SELECT referral_code INTO v_referral_code
    FROM profiles 
    WHERE id = p_user_id;
    
    -- Build referral link
    v_referral_link := 'https://winalia.com/ref/' || COALESCE(v_referral_code, 'UNKNOWN');
    
    -- Get total referrals
    SELECT COUNT(*) INTO v_total_referrals
    FROM referrals r
    WHERE r.referrer_id = p_user_id;
    
    -- Get active referrals
    SELECT COUNT(*) INTO v_active_referrals
    FROM referrals r
    WHERE r.referrer_id = p_user_id AND r.status = 'active';
    
    -- Calculate pending rewards (simplified)
    SELECT COALESCE(SUM(
        CASE 
            WHEN NOT (r.signup_completed AND r.first_deposit AND r.account_validated) THEN 10
            ELSE 0
        END
    ), 0) INTO v_pending_rewards
    FROM referrals r
    WHERE r.referrer_id = p_user_id;
    
    -- Get total earned
    SELECT COALESCE(SUM(r.referrer_earnings), 0) INTO v_total_earned
    FROM referrals r
    WHERE r.referrer_id = p_user_id;
    
    -- Get referrals list as JSON
    SELECT json_agg(
        json_build_object(
            'id', r.id::TEXT,
            'name', COALESCE(p.display_name, p.username, 'Unknown'),
            'status', r.status,
            'joinedDate', TO_CHAR(r.referral_date, 'YYYY-MM-DD'),
            'earnings', r.referrer_earnings,
            'progress', json_build_object(
                'current', 
                CASE 
                    WHEN r.signup_completed THEN 1 ELSE 0 END +
                    CASE WHEN r.first_deposit THEN 1 ELSE 0 END +
                    CASE WHEN r.account_validated THEN 1 ELSE 0 END,
                'milestones', json_build_array(
                    json_build_object('step', 1, 'label', 'Inscription', 'completed', r.signup_completed),
                    json_build_object('step', 2, 'label', 'Deposit & 1st bet', 'completed', r.first_deposit),
                    json_build_object('step', 3, 'label', 'Account validated', 'completed', r.account_validated)
                )
            )
        )
    ) INTO v_referrals_data
    FROM referrals r
    LEFT JOIN profiles p ON r.referred_id = p.id
    WHERE r.referrer_id = p_user_id
    ORDER BY r.referral_date DESC;
    
    -- If no referrals, set empty array
    IF v_referrals_data IS NULL THEN
        v_referrals_data := '[]'::JSON;
    END IF;
    
    -- Return combined result
    RETURN QUERY
    SELECT 
        json_build_object(
            'code', COALESCE(v_referral_code, 'NONE'),
            'link', v_referral_link,
            'totalReferrals', v_total_referrals,
            'activeReferrals', v_active_referrals,
            'pendingRewards', v_pending_rewards,
            'totalEarned', v_total_earned
        ) as summary,
        v_referrals_data as referrals;
END;
$$;

-- Function to create a referral when a user signs up with a code
CREATE OR REPLACE FUNCTION create_referral(
    p_referrer_code VARCHAR(10),
    p_referred_id UUID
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
    v_referrer_id UUID;
    v_referral_exists BOOLEAN;
    v_self_referral BOOLEAN;
    v_referral_id UUID;
BEGIN
    -- Find referrer by code
    SELECT id INTO v_referrer_id
    FROM profiles 
    WHERE referral_code = p_referrer_code;
    
    IF v_referrer_id IS NULL THEN
        RETURN QUERY SELECT FALSE, NULL::UUID, 'Invalid referral code';
        RETURN;
    END IF;
    
    -- Check if user is trying to refer themselves
    v_self_referral := (v_referrer_id = p_referred_id);
    IF v_self_referral THEN
        RETURN QUERY SELECT FALSE, NULL::UUID, 'Cannot refer yourself';
        RETURN;
    END IF;
    
    -- Check if referral already exists
    SELECT EXISTS(
        SELECT 1 FROM referrals 
        WHERE referrer_id = v_referrer_id AND referred_id = p_referred_id
    ) INTO v_referral_exists;
    
    IF v_referral_exists THEN
        RETURN QUERY SELECT FALSE, NULL::UUID, 'Referral already exists';
        RETURN;
    END IF;
    
    -- Create the referral
    INSERT INTO referrals (
        referrer_id,
        referred_id,
        referral_code,
        status,
        signup_completed
    ) VALUES (
        v_referrer_id,
        p_referred_id,
        p_referrer_code,
        'pending',
        TRUE -- Signup is completed as they're creating the account
    ) RETURNING id INTO v_referral_id;
    
    RETURN QUERY SELECT TRUE, v_referral_id, NULL::TEXT;
END;
$$;

-- Function to update referral milestone and process rewards
CREATE OR REPLACE FUNCTION process_referral_milestone(
    p_referral_id UUID,
    p_milestone VARCHAR(50) -- 'signup', 'first_deposit', 'account_validated'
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
BEGIN
    -- Check if referral exists
    SELECT EXISTS(SELECT 1 FROM referrals WHERE id = p_referral_id) INTO v_referral_exists;
    
    IF NOT v_referral_exists THEN
        RETURN QUERY SELECT FALSE, 'Referral not found';
        RETURN;
    END IF;
    
    -- Update the milestone
    CASE p_milestone
        WHEN 'signup' THEN
            UPDATE referrals SET signup_completed = TRUE WHERE id = p_referral_id;
        WHEN 'first_deposit' THEN
            UPDATE referrals SET first_deposit = TRUE WHERE id = p_referral_id;
        WHEN 'account_validated' THEN
            UPDATE referrals SET account_validated = TRUE WHERE id = p_referral_id;
    END CASE;
    
    -- Check if all milestones are completed
    IF (SELECT signup_completed AND first_deposit AND account_validated 
        FROM referrals WHERE id = p_referral_id) THEN
        UPDATE referrals SET status = 'completed' WHERE id = p_referral_id;
    ELSIF (SELECT signup_completed OR first_deposit OR account_validated 
           FROM referrals WHERE id = p_referral_id) THEN
        UPDATE referrals SET status = 'active' WHERE id = p_referral_id;
    END IF;
    
    RETURN QUERY SELECT TRUE, NULL::TEXT;
END;
$$;

-- Function to get referral link and code for sharing
CREATE OR REPLACE FUNCTION get_referral_link(p_user_id UUID)
RETURNS TABLE (
    code TEXT,
    link TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        p.referral_code,
        'https://winalia.com/ref/' || p.referral_code
    FROM profiles p
    WHERE p.id = p_user_id;
END;
$$;
