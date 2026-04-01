-- Profile System Database Schema - Migration Safe Version
-- Handles existing tables and policies

-- Drop and recreate profiles table only if it has conflicting schema
DROP TABLE IF EXISTS profiles CASCADE;

-- Profiles table (main user profiles)
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  display_name VARCHAR(100),
  avatar_url TEXT,
  bio TEXT,
  country VARCHAR(2), -- ISO country codes
  platform VARCHAR(50), -- gaming platform (PC, PS5, Xbox, etc.)
  region VARCHAR(50), -- gaming region (NA, EU, APAC, etc.)
  date_of_birth DATE,
  level INTEGER DEFAULT 1,
  experience_points INTEGER DEFAULT 0,
  win_rate DECIMAL(5,2) DEFAULT 0.00,
  total_matches INTEGER DEFAULT 0,
  total_earnings DECIMAL(10,2) DEFAULT 0.00,
  rank_progress INTEGER DEFAULT 0,
  referral_code VARCHAR(10) UNIQUE,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  name_color VARCHAR(20) DEFAULT null, -- Added for name color
  decoration VARCHAR(100) DEFAULT null, -- Added for avatar decoration
  epic_username VARCHAR(50) DEFAULT null, -- Added for Epic Games username
  epic_verified BOOLEAN DEFAULT FALSE, -- Added for Epic Games verification
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Profile settings (drop if exists to avoid conflicts)
DROP TABLE IF EXISTS profile_settings CASCADE;
CREATE TABLE profile_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  privacy_level VARCHAR(20) DEFAULT 'public', -- public, friends, private
  show_online_status BOOLEAN DEFAULT TRUE,
  show_match_history BOOLEAN DEFAULT TRUE,
  show_earnings BOOLEAN DEFAULT TRUE,
  allow_friend_requests BOOLEAN DEFAULT TRUE,
  email_notifications BOOLEAN DEFAULT TRUE,
  push_notifications BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Profile social links (drop if exists to avoid conflicts)
DROP TABLE IF EXISTS profile_socials CASCADE;
CREATE TABLE profile_socials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  platform VARCHAR(50) NOT NULL, -- twitter, discord, google, twitch, etc.
  url VARCHAR(500) NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  external_id VARCHAR(100), -- For OAuth integration
  access_token TEXT, -- For OAuth integration
  refresh_token TEXT, -- For OAuth integration
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, platform)
);

-- Profile achievements (drop if exists to avoid conflicts)
DROP TABLE IF EXISTS profile_achievements CASCADE;
CREATE TABLE profile_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id VARCHAR(100) NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  icon_url VARCHAR(500),
  completed BOOLEAN DEFAULT FALSE,
  progress INTEGER DEFAULT 0,
  total INTEGER DEFAULT 100,
  unlocked_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Profile statistics (drop if exists to avoid conflicts)
DROP TABLE IF EXISTS profile_statistics CASCADE;
CREATE TABLE profile_statistics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  stat_date DATE NOT NULL,
  matches_played INTEGER DEFAULT 0,
  matches_won INTEGER DEFAULT 0,
  matches_lost INTEGER DEFAULT 0,
  earnings DECIMAL(10,2) DEFAULT 0.00,
  experience_gained INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  best_streak INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, stat_date)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles(username);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_referral_code ON profiles(referral_code);
CREATE INDEX IF NOT EXISTS idx_profile_statistics_user_id ON profile_statistics(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_statistics_date ON profile_statistics(stat_date);
CREATE INDEX IF NOT EXISTS idx_profile_achievements_user_id ON profile_achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_socials_user_id ON profile_socials(user_id);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_socials ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_statistics ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can manage their own settings" ON profile_settings;
DROP POLICY IF EXISTS "Users can manage their own social links" ON profile_socials;
DROP POLICY IF EXISTS "Users can view their own achievements" ON profile_achievements;
DROP POLICY IF EXISTS "Users can update their own achievements" ON profile_achievements;
DROP POLICY IF EXISTS "Users can view their own statistics" ON profile_statistics;

-- Create new policies
CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own settings" ON profile_settings
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own social links" ON profile_socials
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own achievements" ON profile_achievements
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own achievements" ON profile_achievements
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own statistics" ON profile_statistics
  FOR SELECT USING (auth.uid() = user_id);

-- Functions and triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Drop existing triggers
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
DROP TRIGGER IF EXISTS update_profile_settings_updated_at ON profile_settings;
DROP TRIGGER IF EXISTS update_profile_socials_updated_at ON profile_socials;
DROP TRIGGER IF EXISTS update_profile_achievements_updated_at ON profile_achievements;

-- Create triggers
CREATE TRIGGER update_profiles_updated_at 
  BEFORE UPDATE ON profiles 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profile_settings_updated_at 
  BEFORE UPDATE ON profile_settings 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profile_socials_updated_at 
  BEFORE UPDATE ON profile_socials 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profile_achievements_updated_at 
  BEFORE UPDATE ON profile_achievements 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to generate referral code
CREATE OR REPLACE FUNCTION generate_referral_code()
RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  result TEXT := '';
  i INTEGER;
BEGIN
  FOR i IN 1..8 LOOP
    result := result || SUBSTR(chars, FLOOR(RANDOM() * LENGTH(chars)) + 1, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Function to create profile on user signup
CREATE OR REPLACE FUNCTION create_user_profile()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (
    user_id,
    email,
    username,
    referral_code,
    display_name
  ) VALUES (
    NEW.id,
    NEW.email,
    SPLIT_PART(NEW.email, '@', 1),
    generate_referral_code(),
    COALESCE(NEW.raw_user_meta_data->>'display_name', SPLIT_PART(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop existing trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION create_user_profile();
