-- Fix Battle Pass and Shop Rotation tables
-- Drop and recreate with correct schema

DROP TABLE IF EXISTS battle_pass_ownership CASCADE;
DROP TABLE IF EXISTS shop_rotations CASCADE;
DROP TABLE IF EXISTS rotation_items CASCADE;
DROP TABLE IF EXISTS battle_pass_rewards CASCADE;

-- Battle Pass ownership table
CREATE TABLE battle_pass_ownership (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL UNIQUE,
  purchased_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ, -- When the Battle Pass expires (if applicable)
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Shop rotations table
CREATE TABLE shop_rotations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  day_id DATE NOT NULL UNIQUE, -- The date for this rotation
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rotation items mapping
CREATE TABLE rotation_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  rotation_id UUID REFERENCES shop_rotations(id) ON DELETE CASCADE,
  item_id UUID REFERENCES shop_items(id) ON DELETE CASCADE,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(rotation_id, item_id)
);

-- Battle Pass rewards mapping
CREATE TABLE battle_pass_rewards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  item_id UUID REFERENCES shop_items(id) ON DELETE CASCADE,
  tier INTEGER NOT NULL, -- Free tier (0) or Premium tier (1)
  is_claimed BOOLEAN DEFAULT false,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  claimed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, item_id)
);

-- Indexes
CREATE INDEX idx_battle_pass_ownership_user_id ON battle_pass_ownership(user_id);
CREATE INDEX idx_battle_pass_ownership_active ON battle_pass_ownership(is_active);
CREATE INDEX idx_shop_rotations_active ON shop_rotations(is_active);
CREATE INDEX idx_shop_rotations_date ON shop_rotations(day_id);
CREATE INDEX idx_rotation_items_rotation_id ON rotation_items(rotation_id);
CREATE INDEX idx_battle_pass_rewards_user_id ON battle_pass_rewards(user_id);
CREATE INDEX idx_battle_pass_rewards_tier ON battle_pass_rewards(tier);

-- RLS Policies
ALTER TABLE battle_pass_ownership ENABLE ROW LEVEL SECURITY;
ALTER TABLE shop_rotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE rotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE battle_pass_rewards ENABLE ROW LEVEL SECURITY;

-- Battle Pass ownership policies
CREATE POLICY "Users can view own battle pass" ON battle_pass_ownership
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can insert battle pass ownership" ON battle_pass_ownership
    FOR INSERT WITH CHECK (true);

CREATE POLICY "System can update battle pass ownership" ON battle_pass_ownership
    FOR UPDATE WITH CHECK (true);

-- Shop rotations policies (public read for active rotations)
CREATE POLICY "Anyone can view active rotations" ON shop_rotations
    FOR SELECT USING (is_active = true);

CREATE POLICY "System can manage rotations" ON shop_rotations
    FOR ALL WITH CHECK (true);

-- Rotation items policies
CREATE POLICY "Anyone can view rotation items" ON rotation_items
    FOR SELECT USING (true);

CREATE POLICY "System can manage rotation items" ON rotation_items
    FOR ALL WITH CHECK (true);

-- Battle Pass rewards policies
CREATE POLICY "Users can view own rewards" ON battle_pass_rewards
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage rewards" ON battle_pass_rewards
    FOR ALL WITH CHECK (true);

-- Updated at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_battle_pass_ownership_updated_at BEFORE UPDATE ON battle_pass_ownership
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shop_rotations_updated_at BEFORE UPDATE ON shop_rotations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Stored procedure to purchase Battle Pass
CREATE OR REPLACE FUNCTION purchase_battle_pass(
  p_user_id UUID,
  p_price INTEGER
)
RETURNS TABLE(
  success BOOLEAN,
  message TEXT,
  new_balance INTEGER
) AS $$
DECLARE
  current_balance INTEGER;
  has_pass BOOLEAN;
BEGIN
  -- Check if user already has Battle Pass
  SELECT EXISTS(SELECT 1 FROM battle_pass_ownership WHERE user_id = p_user_id AND is_active = true) INTO has_pass;
  
  IF has_pass THEN
    RETURN QUERY SELECT false, 'You already own the Battle Pass', NULL::INTEGER;
    RETURN;
  END IF;
  
  -- Get user balance
  SELECT wcoins_balance INTO current_balance
  FROM wallets
  WHERE user_id = p_user_id;
  
  IF current_balance IS NULL THEN
    RETURN QUERY SELECT false, 'Wallet not found', NULL::INTEGER;
    RETURN;
  END IF;
  
  -- Check balance
  IF current_balance < p_price THEN
    RETURN QUERY SELECT false, 'Insufficient balance', current_balance;
    RETURN;
  END IF;
  
  -- Deduct from wallet
  UPDATE wallets
  SET wcoins_balance = wcoins_balance - p_price,
      total_earned = total_earned + p_price
  WHERE user_id = p_user_id;
  
  -- Grant Battle Pass
  INSERT INTO battle_pass_ownership (user_id, expires_at)
  VALUES (p_user_id, NOW() + INTERVAL '30 days');
  
  -- Get new balance
  SELECT wcoins_balance INTO current_balance
  FROM wallets
  WHERE user_id = p_user_id;
  
  RETURN QUERY SELECT true, 'Battle Pass purchased successfully!', current_balance;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Stored procedure to get current rotation items
CREATE OR REPLACE FUNCTION get_current_rotation_items()
RETURNS TABLE(
  item_id UUID,
  item_title VARCHAR,
  item_type VARCHAR,
  price_coins INTEGER,
  image_url TEXT,
  is_featured BOOLEAN
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    si.id,
    si.title,
    si.type,
    si.price_coins,
    si.image_url,
    ri.is_featured
  FROM shop_rotations sr
  JOIN rotation_items ri ON sr.id = ri.rotation_id
  JOIN shop_items si ON ri.item_id = si.id
  WHERE sr.is_active = true
    AND si.is_active = true
    AND si.is_visible = true
    AND sr.ends_at > NOW()
  ORDER BY ri.is_featured DESC, si.title;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Stored procedure to decrement remaining quantity
CREATE OR REPLACE FUNCTION decrement_remaining_quantity(
  p_item_id VARCHAR,
  p_amount INTEGER
)
RETURNS INTEGER AS $$
DECLARE
  current_quantity INTEGER;
BEGIN
  -- Get current quantity
  SELECT remaining_quantity INTO current_quantity
  FROM shop_items
  WHERE item_id = p_item_id;
  
  IF current_quantity IS NULL THEN
    RETURN 0;
  END IF;
  
  -- Update quantity
  UPDATE shop_items
  SET remaining_quantity = GREATEST(0, remaining_quantity - p_amount)
  WHERE item_id = p_item_id;
  
  RETURN GREATEST(0, current_quantity - p_amount);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Initialize with current rotation
INSERT INTO shop_rotations (day_id, starts_at, ends_at, is_active)
VALUES (
  CURRENT_DATE,
  NOW(),
  (CURRENT_DATE + INTERVAL '1 day')::TIMESTAMPTZ,
  true
) ON CONFLICT (day_id) DO NOTHING;

-- Add some items to rotation (sample)
INSERT INTO rotation_items (rotation_id, item_id, is_featured)
SELECT 
  sr.id,
  si.id,
  RANDOM() < 0.2 -- 20% chance to be featured
FROM shop_rotations sr
CROSS JOIN shop_items si
WHERE sr.is_active = true
  AND si.is_active = true
  AND si.is_visible = true
  AND NOT EXISTS (
    SELECT 1 FROM rotation_items ri 
    WHERE ri.rotation_id = sr.id AND ri.item_id = si.id
  )
LIMIT 20 -- Only 20 items in rotation
ON CONFLICT (rotation_id, item_id) DO NOTHING;
