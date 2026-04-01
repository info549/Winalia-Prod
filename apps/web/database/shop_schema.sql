-- Shop Database Schema for Winalia
-- Run this to create shop-related tables

-- 1. Shop items catalog
CREATE TABLE IF NOT EXISTS shop_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  item_id VARCHAR(255) UNIQUE NOT NULL, -- e.g., 'avatar-legendary-messi'
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN (
    'avatar', 'team_avatar', 'name_color', 'name_effect', 
    'decoration', 'token', 'sticker', 'boost'
  )),
  price_coins INTEGER NOT NULL,
  image_url TEXT,
  description TEXT,
  rarity VARCHAR(20) CHECK (rarity IN ('Legendary', 'Epic', 'Mythical')),
  color_hex VARCHAR(7), -- For name colors
  effect_type VARCHAR(50), -- For name effects
  effect_color VARCHAR(7), -- For name effects
  decoration_variant VARCHAR(50), -- For decorations
  quantity INTEGER DEFAULT NULL, -- For limited items
  remaining_quantity INTEGER DEFAULT NULL,
  tag VARCHAR(100), -- For boosts (e.g., '2x for 24h')
  is_active BOOLEAN DEFAULT true,
  is_visible BOOLEAN DEFAULT true,
  rotation_start TIMESTAMPTZ,
  rotation_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. User inventory
CREATE TABLE IF NOT EXISTS user_inventory (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  item_id UUID REFERENCES shop_items(id) NOT NULL,
  purchased_at TIMESTAMPTZ DEFAULT NOW(),
  is_equipped BOOLEAN DEFAULT false,
  UNIQUE(user_id, item_id)
);

-- 3. Shop purchases history
CREATE TABLE IF NOT EXISTS shop_purchases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  item_id UUID REFERENCES shop_items(id) NOT NULL,
  price_coins INTEGER NOT NULL,
  purchase_type VARCHAR(20) DEFAULT 'purchase' CHECK (purchase_type IN ('purchase', 'gift')),
  recipient_id UUID REFERENCES profiles(id), -- For gifts
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Shop gifts
CREATE TABLE IF NOT EXISTS shop_gifts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_id UUID REFERENCES profiles(id) NOT NULL,
  recipient_id UUID REFERENCES profiles(id) NOT NULL,
  item_id UUID REFERENCES shop_items(id) NOT NULL,
  message TEXT,
  is_accepted BOOLEAN DEFAULT false,
  accepted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Active boosts
CREATE TABLE IF NOT EXISTS user_boosts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  boost_type VARCHAR(50) NOT NULL, -- 'xp', 'coins', 'premium'
  multiplier DECIMAL(3,2) DEFAULT 1.0, -- 1.5, 2.0, etc.
  expires_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, boost_type)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_shop_items_type ON shop_items(type);
CREATE INDEX IF NOT EXISTS idx_shop_items_active ON shop_items(is_active, is_visible);
CREATE INDEX IF NOT EXISTS idx_shop_items_rotation ON shop_items(rotation_start, rotation_end);
CREATE INDEX IF NOT EXISTS idx_user_inventory_user_id ON user_inventory(user_id);
CREATE INDEX IF NOT EXISTS idx_user_inventory_item_id ON user_inventory(item_id);
CREATE INDEX IF NOT EXISTS idx_shop_purchases_user_id ON shop_purchases(user_id);
CREATE INDEX IF NOT EXISTS idx_shop_gifts_recipient_id ON shop_gifts(recipient_id);
CREATE INDEX IF NOT EXISTS idx_user_boosts_user_id ON user_boosts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_boosts_expires_at ON user_boosts(expires_at);

-- RLS Policies
ALTER TABLE shop_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE shop_purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE shop_gifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_boosts ENABLE ROW LEVEL SECURITY;

-- Shop items - public read access
CREATE POLICY "Anyone can view active shop items" ON shop_items
    FOR SELECT USING (is_active = true AND is_visible = true);

-- User inventory - user can view own items
CREATE POLICY "Users can view own inventory" ON user_inventory
    FOR SELECT USING (auth.uid() = user_id);

-- User inventory - system can insert purchases
CREATE POLICY "System can insert inventory items" ON user_inventory
    FOR INSERT WITH CHECK (true);

-- Shop purchases - user can view own purchases
CREATE POLICY "Users can view own purchases" ON shop_purchases
    FOR SELECT USING (auth.uid() = user_id);

-- Shop purchases - system can insert
CREATE POLICY "System can insert purchases" ON shop_purchases
    FOR INSERT WITH CHECK (true);

-- Shop gifts - users can view gifts sent/received
CREATE POLICY "Users can view own gifts" ON shop_gifts
    FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = recipient_id);

-- Shop gifts - system can insert
CREATE POLICY "System can insert gifts" ON shop_gifts
    FOR INSERT WITH CHECK (true);

-- User boosts - user can view own boosts
CREATE POLICY "Users can view own boosts" ON user_boosts
    FOR SELECT USING (auth.uid() = user_id);

-- User boosts - system can manage
CREATE POLICY "System can manage user boosts" ON user_boosts
    FOR ALL WITH CHECK (true);

-- Updated at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_shop_items_updated_at BEFORE UPDATE ON shop_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample shop items
INSERT INTO shop_items (id, item_id, title, type, price_coins, image_url, rarity, description) VALUES
-- Snipe tokens
(gen_random_uuid(), 'token-snipe', 'Snipe', 'token', 150, '/images/snipe-icon.png', NULL, 'Reveal your opponent before joining a WinaMatch.'),
(gen_random_uuid(), 'token-anti-snipe', 'Anti-Snipe', 'token', 200, '/images/anti-snipe-icon.png', NULL, 'Protect yourself from being sniped in a WinaMatch.'),
(gen_random_uuid(), 'token-username-change', 'Change Username', 'token', 500, '/images/change-username-icon.png', NULL, 'Change your display name once.'),
-- Boosts
(gen_random_uuid(), 'boost-xp', 'XP Boost', 'boost', 400, NULL, NULL, 'Double XP for 24 hours'),
(gen_random_uuid(), 'boost-coins', 'Coin Boost', 'boost', 450, NULL, NULL, '1.5x coins for 48 hours'),
(gen_random_uuid(), 'boost-premium', 'Premium Pass', 'boost', 1200, NULL, NULL, 'All boosts + exclusive items')
ON CONFLICT (item_id) DO NOTHING;

-- Stored procedure for purchasing items
CREATE OR REPLACE FUNCTION purchase_shop_item(
  p_user_id UUID,
  p_item_id UUID,
  p_price INTEGER
)
RETURNS TABLE(
  success BOOLEAN,
  message TEXT,
  new_balance INTEGER
) AS $$
DECLARE
  current_balance INTEGER;
  item_exists BOOLEAN;
BEGIN
  -- Check if item exists and is active
  SELECT EXISTS(SELECT 1 FROM shop_items WHERE id = p_item_id AND is_active = true) INTO item_exists;
  
  IF NOT item_exists THEN
    RETURN QUERY SELECT false, 'Item not available', NULL::INTEGER;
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
  
  -- Add to inventory
  INSERT INTO user_inventory (user_id, item_id)
  VALUES (p_user_id, p_item_id)
  ON CONFLICT (user_id, item_id) DO NOTHING;
  
  -- Record purchase
  INSERT INTO shop_purchases (user_id, item_id, price_coins)
  VALUES (p_user_id, p_item_id, p_price);
  
  -- Return new balance
  SELECT wcoins_balance INTO current_balance
  FROM wallets
  WHERE user_id = p_user_id;
  
  RETURN QUERY SELECT true, 'Purchase successful', current_balance;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Stored procedure for sending gifts
CREATE OR REPLACE FUNCTION send_shop_gift(
  p_sender_id UUID,
  p_recipient_id UUID,
  p_item_id UUID,
  p_price INTEGER,
  p_message TEXT DEFAULT NULL
)
RETURNS TABLE(
  success BOOLEAN,
  message TEXT
) AS $$
DECLARE
  current_balance INTEGER;
  item_exists BOOLEAN;
BEGIN
  -- Check if item exists and is active
  SELECT EXISTS(SELECT 1 FROM shop_items WHERE id = p_item_id AND is_active = true) INTO item_exists;
  
  IF NOT item_exists THEN
    RETURN QUERY SELECT false, 'Item not available';
    RETURN;
  END IF;
  
  -- Get sender balance
  SELECT wcoins_balance INTO current_balance
  FROM wallets
  WHERE user_id = p_sender_id;
  
  IF current_balance IS NULL OR current_balance < p_price THEN
    RETURN QUERY SELECT false, 'Insufficient balance';
    RETURN;
  END IF;
  
  -- Deduct from sender
  UPDATE wallets
  SET wcoins_balance = wcoins_balance - p_price
  WHERE user_id = p_sender_id;
  
  -- Add to recipient inventory
  INSERT INTO user_inventory (user_id, item_id)
  VALUES (p_recipient_id, p_item_id)
  ON CONFLICT (user_id, item_id) DO NOTHING;
  
  -- Record gift
  INSERT INTO shop_gifts (sender_id, recipient_id, item_id, message)
  VALUES (p_sender_id, p_recipient_id, p_item_id, p_message);
  
  RETURN QUERY SELECT true, 'Gift sent successfully';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
