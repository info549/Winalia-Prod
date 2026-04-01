-- Battle Pass Database Schema - Migration Safe Version
-- Handles existing tables and conflicts

-- Drop existing tables to recreate with correct schema
DROP TABLE IF EXISTS user_battle_pass_rewards CASCADE;
DROP TABLE IF EXISTS battle_pass_rewards CASCADE;
DROP TABLE IF EXISTS battle_pass_progress CASCADE;

-- Battle Pass Progress table
CREATE TABLE battle_pass_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  current_tier INTEGER DEFAULT 1,
  max_tier INTEGER DEFAULT 25,
  xp_current INTEGER DEFAULT 0,
  xp_required INTEGER DEFAULT 100,
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Battle Pass Rewards table
CREATE TABLE battle_pass_rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tier INTEGER NOT NULL,
  name VARCHAR(200) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'free', 'premium'
  premium BOOLEAN DEFAULT FALSE,
  description TEXT,
  icon_url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(tier, premium)
);

-- User Battle Pass Rewards (claimed rewards)
CREATE TABLE user_battle_pass_rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  reward_id UUID REFERENCES battle_pass_rewards(id) ON DELETE CASCADE,
  claimed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, reward_id)
);

-- Insert sample battle pass rewards
INSERT INTO battle_pass_rewards (tier, name, type, premium, description, icon_url) VALUES
-- Free Rewards
(1, '5 Snipes', 'free', FALSE, 'Get 5 free Snipes for your next matches', null),
(3, '1 Anti-Snipes', 'free', FALSE, 'Protect yourself from 1 Snipe attack', null),
(5, '1 Stickers', 'free', FALSE, 'Unlock exclusive profile stickers', null),
(7, '5 Snipes', 'free', FALSE, 'Get 5 more free Snipes', null),
(9, '2 Anti-Snipes', 'free', FALSE, 'Protect yourself from 2 Snipe attacks', null),
(11, '1 Stickers', 'free', FALSE, 'More exclusive profile stickers', null),
(13, '1 Protect Streak', 'free', FALSE, 'Protect your current win streak', null),
(15, '1 Stickers', 'free', FALSE, 'Even more exclusive stickers', null),
(17, '2 Anti-Snipes', 'free', FALSE, 'More protection against Snipes', null),
(19, '1 Stickers', 'free', FALSE, 'Collect all sticker sets', null),
(21, '1 Protect Streak', 'free', FALSE, 'Another streak protection', null),
(23, '1 Stickers', 'free', FALSE, 'Final sticker set', null),
(25, 'Victory Crown', 'free', FALSE, 'Special crown for completing battle pass', null),

-- Premium Rewards
(2, 'Avatar - Battle Dragon', 'premium', TRUE, 'Exclusive Battle Dragon avatar', '/Avatars/Battle Pass/Tier 2.png'),
(4, '1.00', 'premium', TRUE, 'Win 1.00 in prize money', null),
(6, 'Avatar - Fire Warrior', 'premium', TRUE, 'Exclusive Fire Warrior avatar', null),
(8, '0.50', 'premium', TRUE, 'Win 0.50 in prize money', null),
(10, 'Avatar - Ice Queen', 'premium', TRUE, 'Exclusive Ice Queen avatar', '/Avatars/Battle Pass/Tier 10.png'),
(12, 'Reset Stats', 'premium', TRUE, 'Reset your match statistics', null),
(14, '1.00', 'premium', TRUE, 'Win 1.00 in prize money', null),
(16, '0.50', 'premium', TRUE, 'Win 0.50 in prize money', null),
(18, 'Avatar - Shadow Knight', 'premium', TRUE, 'Exclusive Shadow Knight avatar', '/Avatars/Battle Pass/Tier 18.png'),
(20, 'Reset Stats', 'premium', TRUE, 'Another stats reset opportunity', null),
(22, '1.00', 'premium', TRUE, 'Win 1.00 in prize money', null),
(24, '0.50', 'premium', TRUE, 'Win 0.50 in prize money', null),
(25, 'Avatar - Legendary Phoenix', 'premium', TRUE, 'Ultimate Legendary Phoenix avatar', '/Avatars/Battle Pass/Tier 25.png');

-- Enable RLS
ALTER TABLE battle_pass_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE battle_pass_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_battle_pass_rewards ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users can view their own battle pass progress" ON battle_pass_progress;
DROP POLICY IF EXISTS "Users can update their own battle pass progress" ON battle_pass_progress;
DROP POLICY IF EXISTS "Users can insert their own battle pass progress" ON battle_pass_progress;
DROP POLICY IF EXISTS "Everyone can view battle pass rewards" ON battle_pass_rewards;
DROP POLICY IF EXISTS "Users can view their claimed rewards" ON user_battle_pass_rewards;
DROP POLICY IF EXISTS "Users can insert their claimed rewards" ON user_battle_pass_rewards;

-- Create policies
CREATE POLICY "Users can view their own battle pass progress" ON battle_pass_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own battle pass progress" ON battle_pass_progress
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own battle pass progress" ON battle_pass_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Everyone can view battle pass rewards" ON battle_pass_rewards
  FOR SELECT USING (true);

CREATE POLICY "Users can view their claimed rewards" ON user_battle_pass_rewards
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their claimed rewards" ON user_battle_pass_rewards
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_battle_pass_progress_user_id ON battle_pass_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_battle_pass_rewards_tier ON battle_pass_rewards(tier);
CREATE INDEX IF NOT EXISTS idx_user_battle_pass_rewards_user_id ON user_battle_pass_rewards(user_id);

-- Drop existing triggers
DROP TRIGGER IF EXISTS update_battle_pass_progress_updated_at ON battle_pass_progress;
DROP TRIGGER IF EXISTS on_auth_user_created_battle_pass ON auth.users;

-- Function to update updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers
CREATE TRIGGER update_battle_pass_progress_updated_at 
  BEFORE UPDATE ON battle_pass_progress 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create battle pass progress for new users
CREATE OR REPLACE FUNCTION create_battle_pass_progress()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO battle_pass_progress (user_id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for new users
CREATE TRIGGER on_auth_user_created_battle_pass
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION create_battle_pass_progress();
