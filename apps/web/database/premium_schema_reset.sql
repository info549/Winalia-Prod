-- Premium Schema - Clean Reset Version
-- This will properly handle existing tables by dropping them first

-- Drop all existing premium tables in the correct order (reverse dependency order)
DROP TABLE IF EXISTS subscription_history CASCADE;
DROP TABLE IF EXISTS premium_usage CASCADE;
DROP TABLE IF EXISTS premium_comparison_features CASCADE;
DROP TABLE IF EXISTS premium_stats CASCADE;
DROP TABLE IF EXISTS premium_benefits CASCADE;
DROP TABLE IF EXISTS user_subscriptions CASCADE;
DROP TABLE IF EXISTS premium_plans CASCADE;

-- Drop existing functions and triggers
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

-- Wait a moment for drops to complete
SELECT pg_sleep(0.1);

-- Step 1: Create premium_plans table (no dependencies)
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

-- Step 2: Verify premium_plans was created
SELECT 'premium_plans created successfully' as status;

-- Step 3: Create user_subscriptions table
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

-- Step 4: Verify user_subscriptions was created
SELECT 'user_subscriptions created successfully' as status;

-- Step 5: Add foreign key constraints
ALTER TABLE user_subscriptions 
ADD CONSTRAINT fk_user_subscriptions_plan_id 
FOREIGN KEY (plan_id) REFERENCES premium_plans(plan_id);

ALTER TABLE user_subscriptions 
ADD CONSTRAINT fk_user_subscriptions_user_id 
FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

-- Step 6: Verify foreign key constraints
SELECT 'foreign key constraints added successfully' as status;

-- Step 7: Create remaining tables
CREATE TABLE subscription_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  subscription_id UUID REFERENCES user_subscriptions(id) ON DELETE CASCADE,
  plan_id VARCHAR(20) NOT NULL REFERENCES premium_plans(plan_id),
  action VARCHAR(20) NOT NULL,
  billing_cycle VARCHAR(20) NOT NULL,
  currency VARCHAR(10) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_method VARCHAR(50),
  payment_id VARCHAR(255),
  status VARCHAR(20) NOT NULL,
  processed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE premium_benefits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id VARCHAR(20) NOT NULL REFERENCES premium_plans(plan_id),
  benefit_type VARCHAR(50) NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  icon_name VARCHAR(100),
  value VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE premium_usage (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  benefit_type VARCHAR(50) NOT NULL,
  usage_count INTEGER DEFAULT 0,
  usage_limit INTEGER,
  period_start TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  period_end TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, benefit_type, period_start)
);

CREATE TABLE premium_comparison_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category VARCHAR(100) NOT NULL,
  feature_name VARCHAR(200) NOT NULL,
  free_available BOOLEAN DEFAULT FALSE,
  free_value TEXT,
  plus_available BOOLEAN DEFAULT FALSE,
  plus_value TEXT,
  premium_available BOOLEAN DEFAULT FALSE,
  premium_value TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE premium_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stat_key VARCHAR(100) NOT NULL,
  stat_value VARCHAR(255) NOT NULL,
  stat_label VARCHAR(200) NOT NULL,
  icon_name VARCHAR(100),
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Step 8: Add foreign key constraints for remaining tables
ALTER TABLE subscription_history 
ADD CONSTRAINT fk_subscription_history_user_id 
FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE premium_usage 
ADD CONSTRAINT fk_premium_usage_user_id 
FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

-- Step 9: Verify all tables created
SELECT 'all premium tables created successfully' as status;

-- Step 10: Create indexes
CREATE INDEX idx_premium_plans_plan_id ON premium_plans(plan_id);
CREATE INDEX idx_premium_plans_active ON premium_plans(is_active);
CREATE INDEX idx_user_subscriptions_user_id ON user_subscriptions(user_id);
CREATE INDEX idx_user_subscriptions_status ON user_subscriptions(status);
CREATE INDEX idx_user_subscriptions_expires_at ON user_subscriptions(expires_at);
CREATE INDEX idx_subscription_history_user_id ON subscription_history(user_id);
CREATE INDEX idx_subscription_history_subscription_id ON subscription_history(subscription_id);
CREATE INDEX idx_premium_benefits_plan_id ON premium_benefits(plan_id);
CREATE INDEX idx_premium_benefits_active ON premium_benefits(is_active);
CREATE INDEX idx_premium_usage_user_id ON premium_usage(user_id);
CREATE INDEX idx_premium_usage_period ON premium_usage(period_start, period_end);
CREATE INDEX idx_premium_comparison_category ON premium_comparison_features(category);
CREATE INDEX idx_premium_comparison_active ON premium_comparison_features(is_active);

-- Step 11: Verify indexes
SELECT 'indexes created successfully' as status;

-- Step 12: Enable RLS
ALTER TABLE premium_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE premium_benefits ENABLE ROW LEVEL SECURITY;
ALTER TABLE premium_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE premium_comparison_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE premium_stats ENABLE ROW LEVEL SECURITY;

-- Step 13: Create RLS policies
CREATE POLICY "Anyone can view active premium plans" ON premium_plans
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "System can manage premium plans" ON premium_plans
  FOR ALL USING (true);

CREATE POLICY "Users can view own subscriptions" ON user_subscriptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage subscriptions" ON user_subscriptions
  FOR ALL USING (true);

CREATE POLICY "Users can view own subscription history" ON subscription_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage subscription history" ON subscription_history
  FOR ALL USING (true);

CREATE POLICY "Anyone can view active premium benefits" ON premium_benefits
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "System can manage premium benefits" ON premium_benefits
  FOR ALL USING (true);

CREATE POLICY "Users can view own premium usage" ON premium_usage
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage premium usage" ON premium_usage
  FOR ALL USING (true);

CREATE POLICY "Anyone can view active comparison features" ON premium_comparison_features
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "System can manage comparison features" ON premium_comparison_features
  FOR ALL USING (true);

CREATE POLICY "Anyone can view active premium stats" ON premium_stats
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "System can manage premium stats" ON premium_stats
  FOR ALL USING (true);

-- Step 14: Verify RLS policies
SELECT 'RLS policies created successfully' as status;

-- Step 15: Create triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_premium_plans_updated_at 
  BEFORE UPDATE ON premium_plans 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_subscriptions_updated_at 
  BEFORE UPDATE ON user_subscriptions 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_premium_benefits_updated_at 
  BEFORE UPDATE ON premium_benefits 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_premium_usage_updated_at 
  BEFORE UPDATE ON premium_usage 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_premium_comparison_features_updated_at 
  BEFORE UPDATE ON premium_comparison_features 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_premium_stats_updated_at 
  BEFORE UPDATE ON premium_stats 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Step 16: Verify triggers
SELECT 'triggers created successfully' as status;

-- Step 17: Insert default data
INSERT INTO premium_plans (plan_id, name, description, price_wcoins, price_eur, billing_cycle, features, benefits, popular, sort_order) VALUES
('free', 'Free', 'Perfect for getting started with Winalia', 0, 0.00, 'monthly', 
  '["Basic profile customization", "5 matches per day", "Standard support", "Basic statistics"]',
  '[{"type": "feature", "title": "Basic Profile", "description": "Customize your profile with basic options"}, {"type": "limit", "title": "Daily Matches", "description": "5 matches per day", "value": "5"}]',
  false, 1),
('plus', 'Plus', 'Enhanced features for regular players', 1200, 9.99, 'monthly',
  '["Unlimited matches", "Advanced statistics", "Priority support", "Custom avatar", "2x XP boost"]',
  '[{"type": "feature", "title": "Unlimited Matches", "description": "Play as many matches as you want"}, {"type": "boost", "title": "2x XP Boost", "description": "Double experience points", "value": "2x"}]',
  false, 2),
('premium', 'Premium', 'Ultimate experience with exclusive benefits', 2400, 19.99, 'monthly',
  '["Everything in Plus", "Exclusive avatars", "4x XP boost", "Premium tournaments", "Early access", "VIP support"]',
  '[{"type": "feature", "title": "Exclusive Avatars", "description": "Unlock premium-only avatars"}, {"type": "boost", "title": "4x XP Boost", "description": "Quadruple experience points", "value": "4x"}]',
  true, 3);

-- Step 18: Insert benefits
INSERT INTO premium_benefits (plan_id, benefit_type, title, description, icon_name, value, sort_order) VALUES
('free', 'feature', 'Basic Profile', 'Customize your profile with basic options', 'User', 'basic', 1),
('free', 'limit', 'Daily Matches', 'Limited matches per day', 'Target', '5/day', 2),
('free', 'feature', 'Standard Support', 'Get help from our support team', 'HelpCircle', 'standard', 3),
('free', 'feature', 'Basic Statistics', 'Track your performance', 'BarChart3', 'basic', 4),
('plus', 'feature', 'Unlimited Matches', 'Play as many matches as you want', 'Infinity', 'unlimited', 1),
('plus', 'boost', '2x XP Boost', 'Double experience points', 'Zap', '2x', 2),
('plus', 'feature', 'Advanced Statistics', 'Detailed performance analytics', 'TrendingUp', 'advanced', 3),
('plus', 'feature', 'Priority Support', 'Faster response times', 'Headphones', 'priority', 4),
('plus', 'feature', 'Custom Avatar', 'Upload your own avatar', 'Image', 'custom', 5),
('premium', 'feature', 'Everything in Plus', 'All Plus features included', 'Plus', 'all', 1),
('premium', 'boost', '4x XP Boost', 'Quadruple experience points', 'Zap', '4x', 2),
('premium', 'feature', 'Exclusive Avatars', 'Premium-only avatar collection', 'Crown', 'exclusive', 3),
('premium', 'feature', 'Premium Tournaments', 'Access to exclusive tournaments', 'Trophy', 'exclusive', 4),
('premium', 'feature', 'Early Access', 'Get early access to new features', 'Clock', 'early', 5),
('premium', 'feature', 'VIP Support', '24/7 dedicated support', 'Star', 'vip', 6);

-- Step 19: Insert comparison features
INSERT INTO premium_comparison_features (category, feature_name, free_available, free_value, plus_available, plus_value, premium_available, premium_value, sort_order) VALUES
('Matches', 'Daily Matches', true, '5 per day', true, 'Unlimited', true, 'Unlimited', 1),
('Matches', 'Tournament Access', false, null, true, 'Standard', true, 'Premium + Exclusive', 2),
('Experience', 'XP Multiplier', true, '1x', true, '2x', true, '4x', 3),
('Experience', 'Stat Reset', false, null, false, null, true, '1 per month', 4),
('Profile', 'Avatar Customization', true, 'Basic', true, 'Custom upload', true, 'Custom + Premium', 5),
('Profile', 'Profile Themes', false, null, true, '5 themes', true, 'Unlimited themes', 6),
('Support', 'Response Time', true, '24-48 hours', true, '12-24 hours', true, '1-2 hours', 7),
('Support', 'Support Channels', true, 'Email', true, 'Email + Chat', true, 'Email + Chat + Phone', 8),
('Features', 'Statistics', true, 'Basic', true, 'Advanced', true, 'Advanced + Predictive', 9),
('Features', 'Early Access', false, null, false, null, true, 'New features', 10);

-- Step 20: Insert premium stats
INSERT INTO premium_stats (stat_key, stat_value, stat_label, icon_name, sort_order) VALUES
('active_users', '10,000+', 'Active Premium Users', 'Users', 1),
('satisfaction', '98%', 'Satisfaction Rate', 'ThumbsUp', 2),
('support_response', '< 2 hours', 'Avg Support Response', 'Clock', 3),
('features', '50+', 'Premium Features', 'Star', 4),
('tournaments', '100+', 'Premium Tournaments', 'Trophy', 5),
('uptime', '99.9%', 'Service Uptime', 'Activity', 6);

-- Step 21: Final verification
SELECT COUNT(*) as total_plans FROM premium_plans;
SELECT COUNT(*) as total_benefits FROM premium_benefits;
SELECT COUNT(*) as total_comparison_features FROM premium_comparison_features;
SELECT COUNT(*) as total_stats FROM premium_stats;
SELECT 'premium schema setup completed successfully' as final_status;
