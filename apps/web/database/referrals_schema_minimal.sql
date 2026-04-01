-- Minimal Referrals Schema for Existing Database
-- Works with existing profiles table structure

-- Referrals table to track who referred whom
CREATE TABLE IF NOT EXISTS referrals (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    
    -- Referral relationship
    referrer_id UUID REFERENCES profiles(id) NOT NULL, -- Person who made the referral
    referred_user_id UUID REFERENCES profiles(id) NOT NULL, -- Person who was referred
    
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
    UNIQUE(referrer_id, referred_user_id), -- One referral per pair
    CHECK (referrer_id != referred_user_id), -- Can't refer yourself
    CHECK (status IN ('pending', 'active', 'completed', 'expired'))
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_referrals_referrer_id ON referrals(referrer_id);
CREATE INDEX IF NOT EXISTS idx_referrals_referred_user_id ON referrals(referred_user_id);
CREATE INDEX IF NOT EXISTS idx_referrals_code ON referrals(referral_code);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON referrals(status);
CREATE INDEX IF NOT EXISTS idx_referrals_date ON referrals(referral_date DESC);

-- RLS Policies
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;

-- Users can see their own referrals (both sent and received)
CREATE POLICY "Users can view their own referrals" ON referrals
    FOR SELECT USING (
        auth.uid() = referrer_id OR 
        auth.uid() = referred_user_id
    );

-- Only system can insert/update referrals (via RPC)
CREATE POLICY "Only system can modify referrals" ON referrals
    FOR ALL WITH CHECK (false);

-- Comments for clarity
COMMENT ON TABLE referrals IS 'Tracks referral relationships and milestones';
