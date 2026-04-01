-- Premium Schema - Minimal Test Version
-- Let's create tables one by one to isolate the issue

-- Step 1: Create premium_plans table first (no dependencies)
CREATE TABLE premium_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price_wcoins INTEGER NOT NULL DEFAULT 0,
  price_eur DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  billing_cycle VARCHAR(20) NOT NULL DEFAULT 'monthly',
  features JSONB NOT NULL DEFAULT '[]',
  benefits JSONB NOT NULL DEFAULT '[]',
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  popular BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Step 2: Test that the table was created successfully
SELECT 'premium_plans created successfully' as status;

-- Step 3: Insert test data to verify the table works
INSERT INTO premium_plans (plan_id, name, description, price_wcoins, price_eur, features, benefits, popular, sort_order) VALUES
('free', 'Free', 'Perfect for getting started', 0, 0.00, 
  '["Basic features"]', '[{"type": "feature", "title": "Basic"}]', false, 1);

-- Step 4: Verify data was inserted
SELECT * FROM premium_plans WHERE plan_id = 'free';

-- Step 5: Create user_subscriptions table
CREATE TABLE user_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  plan_id VARCHAR(20) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  billing_cycle VARCHAR(20) NOT NULL DEFAULT 'monthly',
  currency VARCHAR(10) NOT NULL DEFAULT 'eur',
  price_paid DECIMAL(10,2) NOT NULL,
  payment_method VARCHAR(50),
  payment_id VARCHAR(255),
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  cancelled_at TIMESTAMP WITH TIME ZONE,
  auto_renew BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Step 6: Test that user_subscriptions was created
SELECT 'user_subscriptions created successfully' as status;

-- Step 7: Add foreign key constraints after tables exist
ALTER TABLE user_subscriptions 
ADD CONSTRAINT fk_user_subscriptions_plan_id 
FOREIGN KEY (plan_id) REFERENCES premium_plans(plan_id);

ALTER TABLE user_subscriptions 
ADD CONSTRAINT fk_user_subscriptions_user_id 
FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

-- Step 8: Test foreign key constraints
SELECT 'foreign key constraints added successfully' as status;

-- Step 9: Create indexes
CREATE INDEX idx_premium_plans_plan_id ON premium_plans(plan_id);
CREATE INDEX idx_premium_plans_active ON premium_plans(is_active);
CREATE INDEX idx_user_subscriptions_user_id ON user_subscriptions(user_id);
CREATE INDEX idx_user_subscriptions_status ON user_subscriptions(status);
CREATE INDEX idx_user_subscriptions_expires_at ON user_subscriptions(expires_at);

-- Step 10: Test indexes
SELECT 'indexes created successfully' as status;

-- Step 11: Insert remaining premium plans
INSERT INTO premium_plans (plan_id, name, description, price_wcoins, price_eur, billing_cycle, features, benefits, popular, sort_order) VALUES
('plus', 'Plus', 'Enhanced features for regular players', 1200, 9.99, 'monthly',
  '["Unlimited matches", "Advanced statistics", "Priority support", "Custom avatar", "2x XP boost"]',
  '[{"type": "feature", "title": "Unlimited Matches"}, {"type": "boost", "title": "2x XP Boost", "value": "2x"}]',
  false, 2),
('premium', 'Premium', 'Ultimate experience with exclusive benefits', 2400, 19.99, 'monthly',
  '["Everything in Plus", "Exclusive avatars", "4x XP boost", "Premium tournaments", "Early access", "VIP support"]',
  '[{"type": "feature", "title": "Exclusive Avatars"}, {"type": "boost", "title": "4x XP Boost", "value": "4x"}]',
  true, 3);

-- Step 12: Final verification
SELECT COUNT(*) as total_plans FROM premium_plans;
SELECT 'premium schema setup completed successfully' as final_status;
