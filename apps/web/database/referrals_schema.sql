-- Referrals Table Schema
-- Core table for storing referral relationships and tracking

-- Drop existing tables if they exist in incomplete state
DROP TABLE IF EXISTS referral_payouts CASCADE;
DROP TABLE IF EXISTS referral_rewards CASCADE;
DROP TABLE IF EXISTS referrals CASCADE;

-- Referrals table to track who referred whom
CREATE TABLE referrals (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- Referral relationship
    referrer_id UUID REFERENCES profiles(id) NOT NULL, -- Person who made the referral
    referred_id UUID REFERENCES profiles(id) NOT NULL, -- Person who was referred
    
    -- Referral tracking
    referral_code VARCHAR(10) NOT NULL, -- The code that was used
    referral_date TIMESTAMPTZ DEFAULT NOW(), -- When the referral was made
    
    -- Status tracking
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'active', 'completed', 'expired'
    
    -- Milestone tracking
    signup_completed BOOLEAN DEFAULT FALSE, -- Step 1: User signed up
    first_deposit BOOLEAN DEFAULT FALSE, -- Step 2: User made first deposit
    account_validated BOOLEAN DEFAULT FALSE, -- Step 3: Account fully validated
    
    -- Earnings tracking
    referrer_earnings DECIMAL(10,2) DEFAULT 0.00, -- How much referrer earned
    referred_bonus DECIMAL(10,2) DEFAULT 0.00, -- Bonus given to referred user
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraints
    UNIQUE(referrer_id, referred_id), -- One referral per pair
    CHECK (referrer_id != referred_id), -- Can't refer yourself
    CHECK (status IN ('pending', 'active', 'completed', 'expired'))
);

-- Referral rewards table to track different reward tiers
CREATE TABLE referral_rewards (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- Reward configuration
    milestone VARCHAR(50) NOT NULL, -- 'signup', 'first_deposit', 'account_validated'
    reward_type VARCHAR(20) NOT NULL, -- 'referrer', 'referred'
    reward_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    reward_currency VARCHAR(10) DEFAULT 'eur',
    
    -- Conditions
    min_conditions JSONB, -- Additional conditions for reward
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraints
    CHECK (reward_type IN ('referrer', 'referred')),
    CHECK (milestone IN ('signup', 'first_deposit', 'account_validated'))
);

-- Referral payouts table to track actual payments
CREATE TABLE referral_payouts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- Payout details
    referral_id UUID REFERENCES referrals(id) ON DELETE CASCADE NOT NULL,
    milestone VARCHAR(50) NOT NULL, -- Which milestone triggered this payout
    
    -- Payment details
    recipient_id UUID REFERENCES profiles(id) NOT NULL, -- Who received the payout
    amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(10) DEFAULT 'eur',
    
    -- Status
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'processed', 'failed'
    processed_at TIMESTAMPTZ,
    
    -- Metadata
    transaction_reference VARCHAR(255), -- External payment reference
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraints
    CHECK (status IN ('pending', 'processed', 'failed'))
);

-- Indexes for performance
CREATE INDEX idx_referrals_referrer_id ON referrals(referrer_id);
CREATE INDEX idx_referrals_referred_id ON referrals(referred_id);
CREATE INDEX idx_referrals_code ON referrals(referral_code);
CREATE INDEX idx_referrals_status ON referrals(status);
CREATE INDEX idx_referrals_date ON referrals(referral_date DESC);

CREATE INDEX idx_referral_rewards_milestone ON referral_rewards(milestone);
CREATE INDEX idx_referral_rewards_active ON referral_rewards(is_active);

CREATE INDEX idx_referral_payouts_referral_id ON referral_payouts(referral_id);
CREATE INDEX idx_referral_payouts_recipient_id ON referral_payouts(recipient_id);
CREATE INDEX idx_referral_payouts_status ON referral_payouts(status);

-- RLS Policies
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE referral_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE referral_payouts ENABLE ROW LEVEL SECURITY;

-- Users can see their own referrals (both sent and received)
CREATE POLICY "Users can view their own referrals" ON referrals
    FOR SELECT USING (
        auth.uid() = referrer_id OR 
        auth.uid() = referred_id
    );

-- Users can see referral rewards (public info)
CREATE POLICY "Anyone can view active referral rewards" ON referral_rewards
    FOR SELECT USING (is_active = TRUE);

-- Users can see their own payouts
CREATE POLICY "Users can view their own referral payouts" ON referral_payouts
    FOR SELECT USING (auth.uid() = recipient_id);

-- Only system can insert/update referrals (via RPC)
CREATE POLICY "Only system can modify referrals" ON referrals
    FOR ALL WITH CHECK (false);

-- Only system can modify rewards (admin only)
CREATE POLICY "Only system can modify referral rewards" ON referral_rewards
    FOR ALL WITH CHECK (false);

-- Only system can modify payouts (via RPC)
CREATE POLICY "Only system can modify referral payouts" ON referral_payouts
    FOR ALL WITH CHECK (false);

-- Comments for clarity
COMMENT ON TABLE referrals IS 'Tracks referral relationships and milestones';
COMMENT ON TABLE referral_rewards IS 'Configuration for different referral reward tiers';
COMMENT ON TABLE referral_payouts IS 'Tracks actual referral payments and bonuses';
