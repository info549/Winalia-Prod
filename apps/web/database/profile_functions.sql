-- Profile Database Functions
-- Helper functions for profile operations

-- Function to increment a numeric value
CREATE OR REPLACE FUNCTION increment(current_value TEXT, increment INTEGER)
RETURNS INTEGER AS $$
BEGIN
  -- This is a placeholder - in a real implementation, you'd need to handle this differently
  -- For now, we'll use a simple approach with direct SQL updates
  RETURN COALESCE(current_value::INTEGER, 0) + increment;
END;
$$ LANGUAGE plpgsql;

-- Alternative approach using a more robust increment function
CREATE OR REPLACE FUNCTION safe_increment(table_name TEXT, column_name TEXT, user_id UUID, increment_value INTEGER)
RETURNS VOID AS $$
DECLARE
  sql_query TEXT;
BEGIN
  -- Build and execute dynamic SQL for increment operation
  sql_query := format('UPDATE %I SET %I = GREATEST(%I + %L, 0) WHERE user_id = %L', 
                     table_name, column_name, column_name, increment_value, user_id);
  
  EXECUTE sql_query;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get comprehensive profile statistics
CREATE OR REPLACE FUNCTION get_comprehensive_profile_stats(p_user_id UUID)
RETURNS TABLE (
  total_matches INTEGER,
  total_wins INTEGER,
  total_losses INTEGER,
  total_earnings DECIMAL,
  win_rate DECIMAL,
  current_streak INTEGER,
  best_streak INTEGER,
  experience_points INTEGER,
  level INTEGER,
  recent_matches INTEGER,
  recent_wins INTEGER,
  recent_earnings DECIMAL
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_total_matches INTEGER;
    v_total_wins INTEGER;
    v_total_losses INTEGER;
    v_total_earnings DECIMAL;
    v_win_rate DECIMAL;
    v_current_streak INTEGER;
    v_best_streak INTEGER;
    v_experience_points INTEGER;
    v_level INTEGER;
    v_recent_matches INTEGER;
    v_recent_wins INTEGER;
    v_recent_earnings DECIMAL;
BEGIN
    -- Get all-time stats from profiles table
    SELECT 
        COALESCE(total_matches, 0),
        COALESCE(total_earnings, 0),
        COALESCE(win_rate, 0),
        COALESCE(experience_points, 0),
        COALESCE(level, 1)
    INTO v_total_matches, v_total_earnings, v_win_rate, v_experience_points, v_level
    FROM profiles 
    WHERE user_id = p_user_id;
    
    -- Get recent stats (last 30 days)
    SELECT 
        COALESCE(SUM(matches_played), 0),
        COALESCE(SUM(matches_won), 0),
        COALESCE(SUM(earnings), 0),
        COALESCE(MAX(current_streak), 0),
        COALESCE(MAX(best_streak), 0)
    INTO v_recent_matches, v_recent_wins, v_recent_earnings, v_current_streak, v_best_streak
    FROM profile_statistics 
    WHERE user_id = p_user_id 
    AND stat_date >= CURRENT_DATE - INTERVAL '30 days';
    
    -- Calculate wins and losses
    v_total_wins := FLOOR(v_total_matches * (v_win_rate / 100));
    v_total_losses := v_total_matches - v_total_wins;
    
    -- Return combined statistics
    RETURN QUERY
    SELECT 
        v_total_matches,
        v_total_wins,
        v_total_losses,
        v_total_earnings,
        v_win_rate,
        v_current_streak,
        v_best_streak,
        v_experience_points,
        v_level,
        v_recent_matches,
        v_recent_wins,
        v_recent_earnings;
END;
$$;

-- Function to update profile statistics after a match
CREATE OR REPLACE FUNCTION update_match_statistics(
    p_user_id UUID,
    p_matches_played INTEGER DEFAULT 1,
    p_matches_won INTEGER DEFAULT 0,
    p_earnings DECIMAL DEFAULT 0,
    p_experience_gained INTEGER DEFAULT 0,
    p_current_streak INTEGER DEFAULT 0
)
RETURNS TABLE (
    success BOOLEAN,
    message TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_matches_lost INTEGER;
    v_new_win_rate DECIMAL;
    v_new_level INTEGER;
BEGIN
    -- Calculate matches lost
    v_matches_lost := p_matches_played - p_matches_won;
    
    -- Update profile statistics
    UPDATE profiles 
    SET 
        total_matches = total_matches + p_matches_played,
        total_earnings = total_earnings + p_earnings,
        experience_points = experience_points + p_experience_gained,
        updated_at = NOW()
    WHERE user_id = p_user_id;
    
    -- Recalculate win rate
    SELECT 
        CASE 
            WHEN total_matches > 0 THEN ROUND((total_wins::DECIMAL / total_matches::DECIMAL) * 100, 2)
            ELSE 0
        END,
        CASE 
            WHEN experience_points >= (level * 1000) THEN level + 1
            ELSE level
        END
    INTO v_new_win_rate, v_new_level
    FROM (
        SELECT 
            total_matches,
            total_wins,
            experience_points,
            level,
            -- Calculate wins from win rate and total matches
            FLOOR(total_matches * (win_rate / 100)) as total_wins
        FROM profiles 
        WHERE user_id = p_user_id
    ) profile_stats;
    
    -- Update win rate and level
    UPDATE profiles 
    SET 
        win_rate = v_new_win_rate,
        level = v_new_level
    WHERE user_id = p_user_id;
    
    -- Insert today's statistics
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
        CURRENT_DATE,
        p_matches_played,
        p_matches_won,
        v_matches_lost,
        p_earnings,
        p_experience_gained,
        p_current_streak,
        p_current_streak
    )
    ON CONFLICT (user_id, stat_date) 
    DO UPDATE SET
        matches_played = profile_statistics.matches_played + p_matches_played,
        matches_won = profile_statistics.matches_won + p_matches_won,
        matches_lost = profile_statistics.matches_lost + v_matches_lost,
        earnings = profile_statistics.earnings + p_earnings,
        experience_gained = profile_statistics.experience_gained + p_experience_gained,
        current_streak = GREATEST(profile_statistics.current_streak, p_current_streak),
        best_streak = GREATEST(profile_statistics.best_streak, p_current_streak);
    
    RETURN QUERY
    SELECT TRUE, 'Statistics updated successfully';
END;
$$;

-- Function to check and award achievements
CREATE OR REPLACE FUNCTION check_achievements(p_user_id UUID)
RETURNS TABLE (
    achievement_id TEXT,
    title TEXT,
    description TEXT,
    completed BOOLEAN,
    progress INTEGER,
    total INTEGER
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Check for various achievements based on profile statistics
    
    -- First win achievement
    RETURN QUERY
    SELECT 
        'first_win' as achievement_id,
        'First Victory' as title,
        'Win your first match' as description,
        CASE WHEN total_matches > 0 AND win_rate > 0 THEN TRUE ELSE FALSE END as completed,
        CASE WHEN total_matches > 0 AND win_rate > 0 THEN 1 ELSE 0 END as progress,
        1 as total
    FROM profiles 
    WHERE user_id = p_user_id;
    
    -- Win streak achievement
    RETURN QUERY
    SELECT 
        'win_streak_5' as achievement_id,
        'Hot Streak' as title,
        'Win 5 matches in a row' as description,
        CASE WHEN EXISTS(
            SELECT 1 FROM profile_statistics 
            WHERE user_id = p_user_id 
            AND current_streak >= 5
        ) THEN TRUE ELSE FALSE END as completed,
        COALESCE(
            (SELECT current_streak FROM profile_statistics 
             WHERE user_id = p_user_id 
             ORDER BY current_streak DESC LIMIT 1), 0
        ) as progress,
        5 as total;
    
    -- Experience achievement
    RETURN QUERY
    SELECT 
        'experienced_player' as achievement_id,
        'Experienced Player' as title,
        'Reach 1000 experience points' as description,
        CASE WHEN experience_points >= 1000 THEN TRUE ELSE FALSE END as completed,
        LEAST(experience_points, 1000) as progress,
        1000 as total
    FROM profiles 
    WHERE user_id = p_user_id;
    
    -- Earnings achievement
    RETURN QUERY
    SELECT 
        'big_earner' as achievement_id,
        'Big Earner' as title,
        'Earn 100 total' as description,
        CASE WHEN total_earnings >= 100 THEN TRUE ELSE FALSE END as completed,
        LEAST(total_earnings::INTEGER, 100) as progress,
        100 as total
    FROM profiles 
    WHERE user_id = p_user_id;
END;
$$;
