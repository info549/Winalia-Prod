-- Affiliates Table Schema
-- Core table for storing affiliate relationships and tracking

-- Drop existing tables if they exist in incomplete state
DROP TABLE IF EXISTS affiliate_clicks CASCADE;
DROP TABLE IF EXISTS affiliate_payouts CASCADE;
DROP TABLE IF EXISTS affiliate_referrals CASCADE;
DROP TABLE IF EXISTS affiliates CASCADE;
DROP TABLE IF EXISTS affiliate_tiers CASCADE;

-- Affiliate tiers table for different commission levels (must be created first)
CREATE TABLE affiliate_tiers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- Tier details
    name VARCHAR(50) NOT NULL, -- 'Bronze', 'Silver', 'Gold', 'Platinum'
    description TEXT,
    
    -- Commission structure
    commission_rate DECIMAL(5,2) NOT NULL, -- Base commission rate
    bonus_rate DECIMAL(5,2) DEFAULT 0.00, -- Additional bonus rate
    
    -- Requirements
    min_conversions INTEGER DEFAULT 0, -- Minimum conversions to reach this tier
    min_earnings DECIMAL(10,2) DEFAULT 0.00, -- Minimum earnings to reach this tier
    min_referrals INTEGER DEFAULT 0, -- Minimum referrals to reach this tier
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0, -- For ordering tiers
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraints
    CHECK (commission_rate >= 0 AND commission_rate <= 100),
    CHECK (bonus_rate >= 0 AND bonus_rate <= 100)
);

-- Main affiliates table to track affiliate users
CREATE TABLE affiliates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- User relationship
    user_id UUID REFERENCES profiles(id) NOT NULL UNIQUE,
    
    -- Affiliate details
    affiliate_code VARCHAR(15) UNIQUE NOT NULL, -- Unique affiliate code
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'active', 'suspended', 'terminated'
    
    -- Commission and tier
    tier_id UUID REFERENCES affiliate_tiers(id),
    commission_rate DECIMAL(5,2) DEFAULT 10.00, -- Percentage commission
    
    -- Tracking
    total_clicks INTEGER DEFAULT 0,
    total_signups INTEGER DEFAULT 0,
    total_conversions INTEGER DEFAULT 0,
    total_earnings DECIMAL(10,2) DEFAULT 0.00,
    pending_payout DECIMAL(10,2) DEFAULT 0.00,
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    approved_at TIMESTAMPTZ,
    
    -- Constraints
    CHECK (status IN ('pending', 'active', 'suspended', 'terminated')),
    CHECK (commission_rate >= 0 AND commission_rate <= 100)
);

-- Affiliate referrals table to track who came through affiliate links
CREATE TABLE affiliate_referrals (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- Relationship
    affiliate_id UUID REFERENCES affiliates(id) NOT NULL,
    referred_user_id UUID REFERENCES profiles(id) NOT NULL,
    
    -- Tracking
    affiliate_code VARCHAR(15) NOT NULL, -- The code that was used
    referral_date TIMESTAMPTZ DEFAULT NOW(),
    ip_address INET, -- IP address for fraud detection
    user_agent TEXT, -- Browser user agent
    
    -- Status and milestones
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'active', 'converted', 'cancelled'
    signup_completed BOOLEAN DEFAULT FALSE,
    first_deposit BOOLEAN DEFAULT FALSE,
    first_bet BOOLEAN DEFAULT FALSE,
    
    -- Financial tracking
    conversion_amount DECIMAL(10,2) DEFAULT 0.00, -- Amount that triggered conversion
    commission_earned DECIMAL(10,2) DEFAULT 0.00, -- Commission earned from this referral
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    converted_at TIMESTAMPTZ,
    
    -- Constraints
    UNIQUE(affiliate_id, referred_user_id), -- One referral per pair
    CHECK (affiliate_id != referred_user_id), -- Can't refer yourself
    CHECK (status IN ('pending', 'active', 'converted', 'cancelled'))
);

-- Affiliate clicks table for tracking link clicks
CREATE TABLE affiliate_clicks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- Click details
    affiliate_id UUID REFERENCES affiliates(id) NOT NULL,
    affiliate_code VARCHAR(15) NOT NULL,
    
    -- Tracking
    ip_address INET,
    user_agent TEXT,
    referrer_url TEXT,
    landing_page TEXT,
    
    -- Conversion tracking
    converted BOOLEAN DEFAULT FALSE,
    referral_id UUID REFERENCES affiliate_referrals(id), -- Links to referral if converted
    
    -- Timestamps
    clicked_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraints
    CHECK (converted = FALSE OR referral_id IS NOT NULL)
);

-- Affiliate payouts table for tracking payments
CREATE TABLE affiliate_payouts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- Payout details
    affiliate_id UUID REFERENCES affiliates(id) NOT NULL,
    amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(10) DEFAULT 'eur',
    
    -- Period
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    
    -- Status
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'processed', 'failed', 'cancelled'
    processed_at TIMESTAMPTZ,
    
    -- Payment details
    payment_method VARCHAR(50),
    transaction_reference VARCHAR(255),
    notes TEXT,
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraints
    CHECK (status IN ('pending', 'processed', 'failed', 'cancelled')),
    CHECK (period_start <= period_end)
);

-- Insert default affiliate tiers
INSERT INTO affiliate_tiers (name, description, commission_rate, sort_order) VALUES
('Bronze', 'Entry-level affiliate tier', 10.0, 1),
('Silver', 'Mid-tier affiliate with better commission', 15.0, 2),
('Gold', 'High-performing affiliate tier', 20.0, 3),
('Platinum', 'Top-tier affiliate with maximum commission', 25.0, 4);

-- Indexes for performance
CREATE INDEX idx_affiliate_tiers_active ON affiliate_tiers(is_active);
CREATE INDEX idx_affiliate_tiers_sort_order ON affiliate_tiers(sort_order);

CREATE INDEX idx_affiliates_user_id ON affiliates(user_id);
CREATE INDEX idx_affiliates_code ON affiliates(affiliate_code);
CREATE INDEX idx_affiliates_status ON affiliates(status);
CREATE INDEX idx_affiliates_tier_id ON affiliates(tier_id);

CREATE INDEX idx_affiliate_referrals_affiliate_id ON affiliate_referrals(affiliate_id);
CREATE INDEX idx_affiliate_referrals_referred_user_id ON affiliate_referrals(referred_user_id);
CREATE INDEX idx_affiliate_referrals_status ON affiliate_referrals(status);
CREATE INDEX idx_affiliate_referrals_date ON affiliate_referrals(referral_date DESC);

CREATE INDEX idx_affiliate_clicks_affiliate_id ON affiliate_clicks(affiliate_id);
CREATE INDEX idx_affiliate_clicks_code ON affiliate_clicks(affiliate_code);
CREATE INDEX idx_affiliate_clicks_clicked_at ON affiliate_clicks(clicked_at DESC);
CREATE INDEX idx_affiliate_clicks_converted ON affiliate_clicks(converted);

CREATE INDEX idx_affiliate_payouts_affiliate_id ON affiliate_payouts(affiliate_id);
CREATE INDEX idx_affiliate_payouts_status ON affiliate_payouts(status);
CREATE INDEX idx_affiliate_payouts_period ON affiliate_payouts(period_start, period_end);

-- RLS Policies
ALTER TABLE affiliate_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE affiliates ENABLE ROW LEVEL SECURITY;
ALTER TABLE affiliate_referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE affiliate_clicks ENABLE ROW LEVEL SECURITY;
ALTER TABLE affiliate_payouts ENABLE ROW LEVEL SECURITY;

-- Anyone can view active affiliate tiers
CREATE POLICY "Anyone can view active affiliate tiers" ON affiliate_tiers
    FOR SELECT USING (is_active = TRUE);

-- Users can see their own affiliate data
CREATE POLICY "Users can view their own affiliate data" ON affiliates
    FOR SELECT USING (auth.uid() = user_id);

-- Users can see their own referrals
CREATE POLICY "Users can view their own affiliate referrals" ON affiliate_referrals
    FOR SELECT USING (auth.uid() = affiliate_id);

-- Users can see their own clicks
CREATE POLICY "Users can view their own affiliate clicks" ON affiliate_clicks
    FOR SELECT USING (auth.uid() = affiliate_id);

-- Users can see their own payouts
CREATE POLICY "Users can view their own affiliate payouts" ON affiliate_payouts
    FOR SELECT USING (auth.uid() = affiliate_id);

-- Only system can modify affiliate data (via RPC)
CREATE POLICY "Only system can modify affiliate tiers" ON affiliate_tiers
    FOR ALL WITH CHECK (false);

CREATE POLICY "Only system can modify affiliates" ON affiliates
    FOR ALL WITH CHECK (false);

-- Only system can modify referrals and clicks (via RPC)
CREATE POLICY "Only system can modify affiliate referrals" ON affiliate_referrals
    FOR ALL WITH CHECK (false);

CREATE POLICY "Only system can modify affiliate clicks" ON affiliate_clicks
    FOR ALL WITH CHECK (false);

-- Only system can modify payouts (via RPC)
CREATE POLICY "Only system can modify affiliate payouts" ON affiliate_payouts
    FOR ALL WITH CHECK (false);

-- Comments for clarity
COMMENT ON TABLE affiliate_tiers IS 'Different commission tiers for affiliates';
COMMENT ON TABLE affiliates IS 'Main affiliate users and their settings';
COMMENT ON TABLE affiliate_referrals IS 'Users who came through affiliate links';
COMMENT ON TABLE affiliate_clicks IS 'Tracking of affiliate link clicks';
COMMENT ON TABLE affiliate_payouts IS 'Payment tracking for affiliate commissions';
