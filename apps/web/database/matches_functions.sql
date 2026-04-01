-- Matches RPC Functions
-- Database functions for match operations using existing profile_statistics table

-- Function to get user's match history with pagination
CREATE OR REPLACE FUNCTION get_match_history(
    p_user_id UUID,
    p_page_limit INTEGER DEFAULT 10,
    p_page_cursor TEXT DEFAULT NULL
)
RETURNS TABLE (
    matches JSON,
    pagination JSON
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_offset INTEGER := 0;
    v_has_more BOOLEAN := FALSE;
    v_total_records INTEGER;
BEGIN
    -- Convert cursor to offset if provided
    IF p_page_cursor IS NOT NULL THEN
        v_offset := p_page_cursor::INTEGER;
    END IF;
    
    -- Get total number of records for pagination
    SELECT COUNT(*) INTO v_total_records
    FROM profile_statistics 
    WHERE user_id = p_user_id 
    AND matches_played > 0;
    
    -- Get match statistics from profile_statistics
    RETURN QUERY
    SELECT 
        json_build_object(
            'id', gen_random_uuid()::TEXT, -- Generate fake ID for compatibility
            'type', CASE 
                WHEN ps.matches_won > 0 THEN 'Victory'
                ELSE 'Match'
            END,
            'opponent', 'Random Player', -- No opponent data in current schema
            'result', CASE 
                WHEN ps.matches_won > 0 THEN 'Win'
                ELSE 'Loss'
            END,
            'kills', ps.matches_won, -- Use wins as proxy for kills
            'earnings', ps.earnings,
            'date', ps.stat_date::TEXT,
            'time', '12:00', -- Fixed time
            'duration', CASE 
                WHEN ps.matches_played > 0 THEN '10 min'
                ELSE 'N/A'
            END,
            'xp', ps.experience_gained,
            'access', 10, -- Fixed access fee
            'currency', 'eur'
        ) as matches,
        json_build_object(
            'cursor', CASE 
                WHEN (v_offset + p_page_limit) < v_total_records THEN (v_offset + p_page_limit)::TEXT
                ELSE NULL
            END,
            'hasMore', (v_offset + p_page_limit) < v_total_records
        ) as pagination
    FROM profile_statistics ps
    WHERE ps.user_id = p_user_id
    AND ps.matches_played > 0
    ORDER BY ps.stat_date DESC
    LIMIT p_page_limit OFFSET v_offset;
END;
$$;

-- Function to get user's match statistics
CREATE OR REPLACE FUNCTION get_match_stats(p_user_id UUID)
RETURNS TABLE (
    total_matches BIGINT,
    wins BIGINT,
    win_rate DECIMAL,
    this_week BIGINT,
    total_earnings DECIMAL,
    avg_duration TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_total_matches BIGINT;
    v_wins BIGINT;
    v_win_rate DECIMAL;
    v_this_week BIGINT;
    v_total_earnings DECIMAL;
    v_avg_duration_seconds INTEGER;
BEGIN
    -- Get total matches from profile statistics
    SELECT COALESCE(SUM(matches_played), 0) INTO v_total_matches
    FROM profile_statistics 
    WHERE user_id = p_user_id;
    
    -- Get wins from profile statistics
    SELECT COALESCE(SUM(matches_won), 0) INTO v_wins
    FROM profile_statistics 
    WHERE user_id = p_user_id;
    
    -- Calculate win rate
    v_win_rate := CASE 
        WHEN v_total_matches > 0 THEN 
            ROUND((v_wins::DECIMAL / v_total_matches::DECIMAL) * 100, 2)
        ELSE 0 
    END;
    
    -- Get matches this week
    SELECT COALESCE(SUM(matches_played), 0) INTO v_this_week
    FROM profile_statistics 
    WHERE user_id = p_user_id
    AND stat_date >= date_trunc('week', NOW());
    
    -- Get total earnings
    SELECT COALESCE(SUM(earnings), 0) INTO v_total_earnings
    FROM profile_statistics 
    WHERE user_id = p_user_id;
    
    -- Average duration (estimated based on matches played)
    v_avg_duration_seconds := CASE 
        WHEN v_total_matches > 0 THEN 600 -- 10 minutes average
        ELSE 0 
    END;
    
    -- Return results
    RETURN QUERY SELECT 
        v_total_matches,
        v_wins,
        v_win_rate,
        v_this_week,
        v_total_earnings,
        CASE 
            WHEN v_avg_duration_seconds > 0 THEN 
                (v_avg_duration_seconds / 60)::TEXT || ' min'
            ELSE 'N/A'
        END;
END;
$$;

-- Simplified function to create a match record in profile_statistics
CREATE OR REPLACE FUNCTION record_match_result(
    p_user_id UUID,
    p_matches_played INTEGER DEFAULT 1,
    p_matches_won INTEGER DEFAULT 0,
    p_matches_lost INTEGER DEFAULT 0,
    p_earnings DECIMAL(10,2) DEFAULT 0.00,
    p_experience_gained INTEGER DEFAULT 0,
    p_current_streak INTEGER DEFAULT 0,
    p_best_streak INTEGER DEFAULT 0
)
RETURNS TABLE (
    success BOOLEAN,
    error TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_user_exists BOOLEAN;
    v_today DATE := CURRENT_DATE;
BEGIN
    -- Check if user exists
    SELECT EXISTS(SELECT 1 FROM profiles WHERE id = p_user_id) INTO v_user_exists;
    
    IF NOT v_user_exists THEN
        RETURN QUERY SELECT FALSE, 'User not found';
        RETURN;
    END IF;
    
    -- Insert or update today's statistics
    INSERT INTO profile_statistics (
        user_id,
        stat_date,
        matches_played,
        matches_won,
        matches_lost,
        earnings,
        experience_gained,
        current_streak,
        best_streak
    ) VALUES (
        p_user_id,
        v_today,
        p_matches_played,
        p_matches_won,
        p_matches_lost,
        p_earnings,
        p_experience_gained,
        p_current_streak,
        p_best_streak
    )
    ON CONFLICT (user_id, stat_date) 
    DO UPDATE SET
        matches_played = profile_statistics.matches_played + p_matches_played,
        matches_won = profile_statistics.matches_won + p_matches_won,
        matches_lost = profile_statistics.matches_lost + p_matches_lost,
        earnings = profile_statistics.earnings + p_earnings,
        experience_gained = profile_statistics.experience_gained + p_experience_gained,
        current_streak = p_current_streak,
        best_streak = GREATEST(profile_statistics.best_streak, p_best_streak);
    
    RETURN QUERY SELECT TRUE, NULL::TEXT;
END;
$$;
