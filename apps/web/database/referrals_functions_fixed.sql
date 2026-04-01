-- Simplified Referrals Functions - Fixed Version
-- Execute this to update the database functions

-- Drop and recreate the get_referrals function
DROP FUNCTION IF EXISTS get_referrals(UUID);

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
    
    -- Get referrals list as JSON - simplified to avoid GROUP BY issues
    BEGIN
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
    EXCEPTION
        WHEN OTHERS THEN
            v_referrals_data := '[]'::JSON;
    END;
    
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

-- Test the function
-- SELECT * FROM get_referrals('your-user-id-here');
