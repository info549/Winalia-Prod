-- ==========================================
-- TEAMS DATABASE SCHEMA (FIXED)
-- ==========================================
-- Run this in your Supabase SQL Editor
-- ==========================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- TEAMS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS teams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  tag VARCHAR(10) NOT NULL,
  logo TEXT,
  description TEXT,
  wins INTEGER DEFAULT 0,
  losses INTEGER DEFAULT 0,
  is_public BOOLEAN DEFAULT true,
  recruiting BOOLEAN DEFAULT true,
  invite_code VARCHAR(20) UNIQUE,
  created_by UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraints
  CONSTRAINT teams_name_length CHECK (char_length(name) >= 3),
  CONSTRAINT teams_tag_length CHECK (char_length(tag) >= 2 AND char_length(tag) <= 10)
);

-- First, let's create the table without the foreign key constraint
CREATE TABLE IF NOT EXISTS teams_temp (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  tag VARCHAR(10) NOT NULL,
  logo TEXT,
  description TEXT,
  wins INTEGER DEFAULT 0,
  losses INTEGER DEFAULT 0,
  is_public BOOLEAN DEFAULT true,
  recruiting BOOLEAN DEFAULT true,
  invite_code VARCHAR(20) UNIQUE,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraints
  CONSTRAINT teams_name_length CHECK (char_length(name) >= 3),
  CONSTRAINT teams_tag_length CHECK (char_length(tag) >= 2 AND char_length(tag) <= 10)
);

-- Drop the original table if it exists and rename the temp table
DROP TABLE IF EXISTS teams CASCADE;
ALTER TABLE teams_temp RENAME TO teams;

-- ==========================================
-- TEAM MEMBERS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'member', -- 'owner', 'admin', 'captain', 'member'
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraints
  CONSTRAINT team_members_role CHECK (role IN ('owner', 'admin', 'captain', 'member')),
  CONSTRAINT unique_team_membership UNIQUE (team_id, user_id) -- One team per user
);

-- ==========================================
-- TEAM INVITES TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS team_invites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  recipient_id UUID NOT NULL,
  invited_by UUID NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending', -- 'pending', 'accepted', 'declined', 'expired'
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '7 days'),
  
  -- Constraints
  CONSTRAINT team_invites_status CHECK (status IN ('pending', 'accepted', 'declined', 'expired'))
  -- Note: We'll handle unique pending invites in application logic instead of DB constraint
);

-- ==========================================
-- INDEXES FOR PERFORMANCE
-- ==========================================

-- Teams table indexes
CREATE INDEX IF NOT EXISTS idx_teams_public_recruiting ON teams(is_public, recruiting) WHERE is_public = true;
CREATE INDEX IF NOT EXISTS idx_teams_created_by ON teams(created_by);
CREATE INDEX IF NOT EXISTS idx_teams_invite_code ON teams(invite_code);

-- Team members indexes
CREATE INDEX IF NOT EXISTS idx_team_members_user_id ON team_members(user_id);
CREATE INDEX IF NOT EXISTS idx_team_members_team_id ON team_members(team_id);
CREATE INDEX IF NOT EXISTS idx_team_members_role ON team_members(role);

-- Team invites indexes
CREATE INDEX IF NOT EXISTS idx_team_invites_recipient_id ON team_invites(recipient_id);
CREATE INDEX IF NOT EXISTS idx_team_invites_team_id ON team_invites(team_id);
CREATE INDEX IF NOT EXISTS idx_team_invites_status ON team_invites(status);
CREATE INDEX IF NOT EXISTS idx_team_invites_expires_at ON team_invites(expires_at);

-- ==========================================
-- RLS (ROW LEVEL SECURITY) POLICIES
-- ==========================================

-- Enable RLS on all tables
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_invites ENABLE ROW LEVEL SECURITY;

-- Teams RLS policies
CREATE POLICY "Teams are viewable by everyone" ON teams
  FOR SELECT USING (is_public = true);

CREATE POLICY "Teams are viewable by team members" ON teams
  FOR SELECT USING (
    id IN (
      SELECT team_id FROM team_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create teams" ON teams
  FOR INSERT WITH CHECK (created_by = auth.uid());

CREATE POLICY "Team owners can update teams" ON teams
  FOR UPDATE USING (
    created_by = auth.uid() OR
    id IN (
      SELECT team_id FROM team_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Team owners can delete teams" ON teams
  FOR DELETE USING (
    created_by = auth.uid()
  );

-- Team members RLS policies
CREATE POLICY "Team members are viewable by team members" ON team_members
  FOR SELECT USING (
    team_id IN (
      SELECT team_id FROM team_members 
      WHERE user_id = auth.uid()
    ) OR
    user_id = auth.uid()
  );

CREATE POLICY "Users can join teams" ON team_members
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Team admins can update member roles" ON team_members
  FOR UPDATE USING (
    team_id IN (
      SELECT team_id FROM team_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'captain')
    )
  );

CREATE POLICY "Users can leave teams" ON team_members
  FOR DELETE USING (user_id = auth.uid());

-- Team invites RLS policies
CREATE POLICY "Invites are viewable by recipient and team members" ON team_invites
  FOR SELECT USING (
    recipient_id = auth.uid() OR
    team_id IN (
      SELECT team_id FROM team_members 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Team members can create invites" ON team_invites
  FOR INSERT WITH CHECK (
    team_id IN (
      SELECT team_id FROM team_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'captain')
    )
  );

CREATE POLICY "Recipients can update invites" ON team_invites
  FOR UPDATE USING (recipient_id = auth.uid());

CREATE POLICY "Team admins can delete invites" ON team_invites
  FOR DELETE USING (
    team_id IN (
      SELECT team_id FROM team_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin', 'captain')
    ) OR
    recipient_id = auth.uid()
  );

-- ==========================================
-- FUNCTIONS AND TRIGGERS
-- ==========================================

-- Function to generate unique invite codes
CREATE OR REPLACE FUNCTION generate_invite_code()
RETURNS TEXT AS $$
DECLARE
  code TEXT;
  exists BOOLEAN;
BEGIN
  LOOP
    code := upper(substring(md5(random()::text), 1, 8));
    SELECT EXISTS(SELECT 1 FROM teams WHERE invite_code = code) INTO exists;
    IF NOT exists THEN
      EXIT;
    END IF;
  END LOOP;
  RETURN code;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate invite codes for new teams
CREATE OR REPLACE FUNCTION set_invite_code()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.invite_code IS NULL THEN
    NEW.invite_code := generate_invite_code();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_team_invite_code
  BEFORE INSERT ON teams
  FOR EACH ROW
  EXECUTE FUNCTION set_invite_code();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at
CREATE TRIGGER update_teams_updated_at
  BEFORE UPDATE ON teams
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ==========================================
-- SAMPLE DATA (OPTIONAL - FOR TESTING)
-- ==========================================

-- Uncomment these lines to insert sample data for testing

-- Sample team
-- INSERT INTO teams (name, tag, description, is_public, recruiting, created_by)
-- VALUES (
--   'Elite Squad',
--   'ELITE',
--   'A competitive team looking for skilled players',
--   true,
--   true,
--   auth.uid() -- Replace with actual user UUID or use current user
-- );

-- You can also create sample members and invites once you have teams

-- ==========================================
-- COMPLETION
-- ==========================================

-- The schema is now ready!
-- Teams functionality should work with the existing teams service
-- Run this script in your Supabase SQL Editor
-- ==========================================
