-- Matches Table Schema
-- Core table for storing match data and results

-- Main matches table
CREATE TABLE IF NOT EXISTS matches (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- Match participants
    host_id UUID REFERENCES profiles(id) NOT NULL,
    opponent_id UUID REFERENCES profiles(id),
    
    -- Match details
    game_mode VARCHAR(50) NOT NULL DEFAULT '1v1',
    match_type VARCHAR(50) NOT NULL DEFAULT 'Build Fight',
    region VARCHAR(50) DEFAULT 'EU',
    platform VARCHAR(50) DEFAULT 'PC',
    
    -- Match status and timing
    status VARCHAR(50) NOT NULL DEFAULT 'waiting_for_opponent',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    
    -- Match results
    result VARCHAR(20), -- 'host_win', 'opponent_win', 'draw', 'cancelled'
    winner_id UUID REFERENCES profiles(id),
    
    -- Match settings
    entry_fee DECIMAL(10,2) DEFAULT 0.00,
    prize DECIMAL(10,2) DEFAULT 0.00,
    first_to INTEGER DEFAULT 1,
    
    -- Performance metrics
    host_kills INTEGER DEFAULT 0,
    opponent_kills INTEGER DEFAULT 0,
    host_placement INTEGER,
    opponent_placement INTEGER,
    
    -- Earnings and XP
    host_earnings DECIMAL(10,2) DEFAULT 0.00,
    opponent_earnings DECIMAL(10,2) DEFAULT 0.00,
    host_xp INTEGER DEFAULT 0,
    opponent_xp INTEGER DEFAULT 0,
    
    -- Match metadata
    duration_seconds INTEGER,
    server_region VARCHAR(50),
    match_data JSONB -- Additional match-specific data
);

-- Match participants table (for team matches)
CREATE TABLE IF NOT EXISTS match_participants (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    match_id UUID REFERENCES matches(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES profiles(id) NOT NULL,
    team VARCHAR(20) DEFAULT 'host', -- 'host', 'opponent', 'team1', 'team2'
    kills INTEGER DEFAULT 0,
    placement INTEGER,
    earnings DECIMAL(10,2) DEFAULT 0.00,
    xp INTEGER DEFAULT 0,
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    
    UNIQUE(match_id, user_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_matches_host_id ON matches(host_id);
CREATE INDEX IF NOT EXISTS idx_matches_opponent_id ON matches(opponent_id);
CREATE INDEX IF NOT EXISTS idx_matches_status ON matches(status);
CREATE INDEX IF NOT EXISTS idx_matches_created_at ON matches(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_matches_completed_at ON matches(completed_at DESC);

-- RLS Policies
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_participants ENABLE ROW LEVEL SECURITY;

-- Users can see their own matches
CREATE POLICY "Users can view their own matches" ON matches
    FOR SELECT USING (
        auth.uid() = host_id OR 
        auth.uid() = opponent_id
    );

-- Users can see their match participation
CREATE POLICY "Users can view their match participation" ON match_participants
    FOR SELECT USING (auth.uid() = user_id);

-- Only system can insert matches (via RPC)
CREATE POLICY "Only system can insert matches" ON matches
    FOR ALL WITH CHECK (false);

-- Only system can update matches (via RPC)
CREATE POLICY "Only system can update matches" ON matches
    FOR ALL WITH CHECK (false);

-- Comments for clarity
COMMENT ON TABLE matches IS 'Core table storing all match data and results';
COMMENT ON COLUMN matches.status IS 'Match status: waiting_for_opponent, in_progress, completed, cancelled';
COMMENT ON COLUMN matches.result IS 'Match result: host_win, opponent_win, draw, cancelled';
COMMENT ON COLUMN matches.game_mode IS 'Game mode: 1v1, 2v2, zone_wars, etc.';
COMMENT ON COLUMN matches.match_type IS 'Match type: Build Fight, Box Fight, Realistic, etc.';
COMMENT ON TABLE match_participants IS 'Participants in team matches or additional match data';
