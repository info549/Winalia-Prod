-- Teams Database Schema Fix
-- Drop existing functions and recreate with correct schema

-- Drop existing stored procedures
DROP FUNCTION IF EXISTS create_team_with_member(UUID, VARCHAR, VARCHAR, TEXT, UUID) CASCADE;
DROP FUNCTION IF EXISTS invite_player_to_team(UUID, UUID, UUID, TEXT) CASCADE;
DROP FUNCTION IF EXISTS accept_team_invite(UUID, UUID) CASCADE;
DROP FUNCTION IF EXISTS leave_team(UUID, UUID) CASCADE;
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

-- Drop existing tables
DROP TABLE IF EXISTS team_invites CASCADE;
DROP TABLE IF EXISTS team_members CASCADE;
DROP TABLE IF EXISTS teams CASCADE;

-- Teams table
CREATE TABLE teams (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  tag VARCHAR(10) NOT NULL,
  logo TEXT,
  wins INTEGER DEFAULT 0,
  losses INTEGER DEFAULT 0,
  total_earnings DECIMAL(15,2) DEFAULT 0,
  is_public BOOLEAN DEFAULT true,
  recruiting BOOLEAN DEFAULT true,
  invite_code VARCHAR(20) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Team members table
CREATE TABLE team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('Captain', 'Co-Captain', 'Member')),
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(team_id, user_id)
);

-- Team invites table
CREATE TABLE team_invites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  recipient_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  invited_by UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_teams_recruiting ON teams(recruiting);
CREATE INDEX idx_teams_public ON teams(is_public);
CREATE INDEX idx_teams_invite_code ON teams(invite_code);
CREATE INDEX idx_team_members_team_id ON team_members(team_id);
CREATE INDEX idx_team_members_user_id ON team_members(user_id);
CREATE INDEX idx_team_members_role ON team_members(role);
CREATE INDEX idx_team_invites_team_id ON team_invites(team_id);
CREATE INDEX idx_team_invites_recipient_id ON team_invites(recipient_id);
CREATE INDEX idx_team_invites_status ON team_invites(status);

-- RLS Policies
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_invites ENABLE ROW LEVEL SECURITY;

-- Teams policies
CREATE POLICY "Anyone can view public teams" ON teams
    FOR SELECT USING (is_public = true);

CREATE POLICY "Team members can view their team" ON teams
    FOR SELECT USING (
      id IN (
        SELECT team_id FROM team_members 
        WHERE user_id = auth.uid()
      )
    );

CREATE POLICY "Authenticated users can create teams" ON teams
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Team captains can update their team" ON teams
    FOR UPDATE USING (
      id IN (
        SELECT team_id FROM team_members 
        WHERE user_id = auth.uid() AND role = 'Captain'
      )
    );

CREATE POLICY "Team captains can delete their team" ON teams
    FOR DELETE USING (
      id IN (
        SELECT team_id FROM team_members 
        WHERE user_id = auth.uid() AND role = 'Captain'
      )
    );

-- Team members policies
CREATE POLICY "Anyone can view team members" ON team_members
    FOR SELECT USING (
      team_id IN (
        SELECT id FROM teams WHERE is_public = true
      ) OR
      team_id IN (
        SELECT team_id FROM team_members 
        WHERE user_id = auth.uid()
      )
    );

CREATE POLICY "Team captains can add members" ON team_members
    FOR INSERT WITH CHECK (
      team_id IN (
        SELECT team_id FROM team_members 
        WHERE user_id = auth.uid() AND role = 'Captain'
      )
    );

CREATE POLICY "Team captains can update member roles" ON team_members
    FOR UPDATE USING (
      team_id IN (
        SELECT team_id FROM team_members 
        WHERE user_id = auth.uid() AND role = 'Captain'
      )
    );

CREATE POLICY "Users can leave their team" ON team_members
    FOR DELETE USING (user_id = auth.uid());

-- Team invites policies
CREATE POLICY "Users can view invites sent to them" ON team_invites
    FOR SELECT USING (recipient_id = auth.uid());

CREATE POLICY "Team captains can view team invites" ON team_invites
    FOR SELECT USING (
      team_id IN (
        SELECT team_id FROM team_members 
        WHERE user_id = auth.uid() AND role = 'Captain'
      )
    );

CREATE POLICY "Team captains can create invites" ON team_invites
    FOR INSERT WITH CHECK (
      team_id IN (
        SELECT team_id FROM team_members 
        WHERE user_id = auth.uid() AND role = 'Captain'
      )
    );

CREATE POLICY "Users can update their invites" ON team_invites
    FOR UPDATE USING (recipient_id = auth.uid());

CREATE POLICY "Team captains can delete invites" ON team_invites
    FOR DELETE USING (
      team_id IN (
        SELECT team_id FROM team_members 
        WHERE user_id = auth.uid() AND role = 'Captain'
      )
    );

-- Updated at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_teams_updated_at BEFORE UPDATE ON teams
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_team_invites_updated_at BEFORE UPDATE ON team_invites
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Stored procedures

-- Create team with member
CREATE OR REPLACE FUNCTION create_team_with_member(
  p_name VARCHAR(100),
  p_tag VARCHAR(10),
  p_logo TEXT,
  p_user_id UUID
)
RETURNS TABLE(
  success BOOLEAN,
  message TEXT,
  team_id UUID
) AS $$
DECLARE
  new_team_id UUID;
  invite_code VARCHAR(20);
BEGIN
  -- Check if user is already in a team
  IF EXISTS(SELECT 1 FROM team_members WHERE user_id = p_user_id) THEN
    RETURN QUERY SELECT false, 'You are already in a team', NULL::UUID;
    RETURN;
  END IF;
  
  -- Generate unique invite code
  LOOP
    invite_code := UPPER(SUBSTRING(p_tag, 1, 3)) || '-' || UPPER(SUBSTRING(MD5(CLOCK_TIMESTAMP()::TEXT), 1, 4));
    EXIT WHEN NOT EXISTS(SELECT 1 FROM teams WHERE invite_code = invite_code);
  END LOOP;
  
  -- Create team
  INSERT INTO teams (name, tag, logo, invite_code)
  VALUES (p_name, p_tag, p_logo, invite_code)
  RETURNING id INTO new_team_id;
  
  -- Add user as captain
  INSERT INTO team_members (team_id, user_id, role)
  VALUES (new_team_id, p_user_id, 'Captain');
  
  RETURN QUERY SELECT true, 'Team created successfully!', new_team_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Invite player to team
CREATE OR REPLACE FUNCTION invite_player_to_team(
  p_team_id UUID,
  p_recipient_id UUID,
  p_inviter_id UUID,
  p_message TEXT DEFAULT NULL
)
RETURNS TABLE(
  success BOOLEAN,
  message TEXT,
  invite_id UUID
) AS $$
DECLARE
  new_invite_id UUID;
  is_captain BOOLEAN;
BEGIN
  -- Check if inviter is captain
  SELECT EXISTS(
    SELECT 1 FROM team_members 
    WHERE team_id = p_team_id AND user_id = p_inviter_id AND role = 'Captain'
  ) INTO is_captain;
  
  IF NOT is_captain THEN
    RETURN QUERY SELECT false, 'Only captains can invite players', NULL::UUID;
    RETURN;
  END IF;
  
  -- Check if recipient is already in a team
  IF EXISTS(SELECT 1 FROM team_members WHERE user_id = p_recipient_id) THEN
    RETURN QUERY SELECT false, 'Player is already in a team', NULL::UUID;
    RETURN;
  END IF;
  
  -- Check if invite already exists
  IF EXISTS(
    SELECT 1 FROM team_invites 
    WHERE team_id = p_team_id AND recipient_id = p_recipient_id AND status = 'pending'
  ) THEN
    RETURN QUERY SELECT false, 'Invite already sent', NULL::UUID;
    RETURN;
  END IF;
  
  -- Create invite
  INSERT INTO team_invites (team_id, recipient_id, invited_by, message)
  VALUES (p_team_id, p_recipient_id, p_inviter_id, p_message)
  RETURNING id INTO new_invite_id;
  
  RETURN QUERY SELECT true, 'Invite sent successfully!', new_invite_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Accept team invite
CREATE OR REPLACE FUNCTION accept_team_invite(
  p_invite_id UUID,
  p_user_id UUID
)
RETURNS TABLE(
  success BOOLEAN,
  message TEXT
) AS $$
DECLARE
  team_id UUID;
  invite_status VARCHAR(20);
BEGIN
  -- Get invite details
  SELECT team_id, status INTO team_id, invite_status
  FROM team_invites
  WHERE id = p_invite_id AND recipient_id = p_user_id;
  
  IF NOT FOUND THEN
    RETURN QUERY SELECT false, 'Invite not found';
    RETURN;
  END IF;
  
  IF invite_status != 'pending' THEN
    RETURN QUERY SELECT false, 'Invite is no longer valid';
    RETURN;
  END IF;
  
  -- Check if user is already in a team
  IF EXISTS(SELECT 1 FROM team_members WHERE user_id = p_user_id) THEN
    -- Update invite status to declined
    UPDATE team_invites SET status = 'declined' WHERE id = p_invite_id;
    RETURN QUERY SELECT false, 'You are already in a team';
    RETURN;
  END IF;
  
  -- Add user to team
  INSERT INTO team_members (team_id, user_id, role)
  VALUES (team_id, p_user_id, 'Member');
  
  -- Update invite status
  UPDATE team_invites SET status = 'accepted' WHERE id = p_invite_id;
  
  -- Decline all other pending invites for this user
  UPDATE team_invites 
  SET status = 'declined' 
  WHERE recipient_id = p_user_id AND status = 'pending' AND id != p_invite_id;
  
  RETURN QUERY SELECT true, 'Successfully joined the team!';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Leave team
CREATE OR REPLACE FUNCTION leave_team(
  p_team_id UUID,
  p_user_id UUID
)
RETURNS TABLE(
  success BOOLEAN,
  message TEXT
) AS $$
DECLARE
  member_count INTEGER;
  user_role VARCHAR(20);
BEGIN
  -- Get user's role and member count
  SELECT role INTO user_role
  FROM team_members
  WHERE team_id = p_team_id AND user_id = p_user_id;
  
  IF NOT FOUND THEN
    RETURN QUERY SELECT false, 'You are not a member of this team';
    RETURN;
  END IF;
  
  -- Get member count
  SELECT COUNT(*) INTO member_count
  FROM team_members
  WHERE team_id = p_team_id;
  
  -- Captain can't leave if there are other members
  IF user_role = 'Captain' AND member_count > 1 THEN
    RETURN QUERY SELECT false, 'Captain cannot leave team with other members';
    RETURN;
  END IF;
  
  -- Remove member
  DELETE FROM team_members WHERE team_id = p_team_id AND user_id = p_user_id;
  
  -- If captain left and was last member, delete team
  IF user_role = 'Captain' AND member_count = 1 THEN
    DELETE FROM teams WHERE id = p_team_id;
    RETURN QUERY SELECT true, 'Team disbanded';
  END IF;
  
  RETURN QUERY SELECT true, 'Left team successfully';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
