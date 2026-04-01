-- Populate shop with items
-- This will insert all the mock items into the database

-- Clear existing items (optional)
-- DELETE FROM shop_items;

-- Insert Avatars
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description) VALUES
-- Legendary Avatars
('avatar-legendary-6ix9ine', '6ix9ine', 'avatar', 850, '/Avatars/Legendary/6ix9ine.png', 'Legendary', NULL),
('avatar-legendary-andrew-garfield', 'Andrew Garfield', 'avatar', 850, '/Avatars/Legendary/Andrew Garfield.png', 'Legendary', NULL),
('avatar-legendary-biggy', 'Biggy', 'avatar', 850, '/Avatars/Legendary/Biggy.png', 'Legendary', NULL),
('avatar-legendary-billie-eillish', 'Billie Eillish', 'avatar', 850, '/Avatars/Legendary/Billie Eillish.png', 'Legendary', NULL),
('avatar-legendary-brady', 'Brady', 'avatar', 850, '/Avatars/Legendary/Brady.png', 'Legendary', NULL),
('avatar-legendary-dembélé', 'Dembélé', 'avatar', 850, '/Avatars/Legendary/Dembélé.png', 'Legendary', NULL),
('avatar-legendary-dicaprio', 'Dicaprio', 'avatar', 850, '/Avatars/Legendary/Dicaprio.png', 'Legendary', NULL),
('avatar-legendary-drake', 'Drake', 'avatar', 850, '/Avatars/Legendary/Drake.png', 'Legendary', NULL),
('avatar-legendary-einstein', 'Einstein', 'avatar', 850, '/Avatars/Legendary/Einstein.png', 'Legendary', NULL),
('avatar-legendary-eminem', 'Eminem', 'avatar', 850, '/Avatars/Legendary/Eminem.png', 'Legendary', NULL),
('avatar-legendary-football-américain', 'Football Américain', 'avatar', 850, '/Avatars/Legendary/Football Américain.png', 'Legendary', NULL),
('avatar-legendary-hammilton', 'Hammilton', 'avatar', 850, '/Avatars/Legendary/Hammilton.png', 'Legendary', NULL),
('avatar-legendary-holland', 'Holland', 'avatar', 850, '/Avatars/Legendary/Holland.png', 'Legendary', NULL),
('avatar-legendary-jake-paul', 'Jake Paul', 'avatar', 850, '/Avatars/Legendary/Jake Paul.png', 'Legendary', NULL),
('avatar-legendary-johnsson', 'Johnsson', 'avatar', 850, '/Avatars/Legendary/Johnsson.png', 'Legendary', NULL),
('avatar-legendary-justin-bieber', 'Justin Bieber', 'avatar', 850, '/Avatars/Legendary/Justin Bieber.png', 'Legendary', NULL),
('avatar-legendary-kendrick-lamar', 'Kendrick Lamar', 'avatar', 850, '/Avatars/Legendary/Kendrick Lamar.png', 'Legendary', NULL),
('avatar-legendary-lebron-james', 'LebronJames', 'avatar', 850, '/Avatars/Legendary/LebronJames.png', 'Legendary', NULL),
('avatar-legendary-makhachev', 'Makhachev', 'avatar', 850, '/Avatars/Legendary/Makhachev.png', 'Legendary', NULL),
('avatar-legendary-mbappé', 'Mbappé', 'avatar', 850, '/Avatars/Legendary/Mbappé.png', 'Legendary', NULL),
('avatar-legendary-mcgregor', 'McGregor', 'avatar', 850, '/Avatars/Legendary/McGregor.png', 'Legendary', NULL),
('avatar-legendary-mercredi', 'Mercredi', 'avatar', 850, '/Avatars/Legendary/Mercredi.png', 'Legendary', NULL),
('avatar-legendary-messi', 'Messi', 'avatar', 850, '/Avatars/Legendary/Messi.png', 'Legendary', NULL),
('avatar-legendary-mickael-jordan', 'Micakel Jordan', 'avatar', 850, '/Avatars/Legendary/Micakel Jordan.png', 'Legendary', NULL),
('avatar-legendary-mickael-jackson', 'Mickael Jackson', 'avatar', 850, '/Avatars/Legendary/Mickael Jackson.png', 'Legendary', NULL),
('avatar-legendary-mike-tayson', 'Mike Tayson', 'avatar', 850, '/Avatars/Legendary/Mike Tayson.png', 'Legendary', NULL),
('avatar-legendary-murphy', 'Murphy', 'avatar', 850, '/Avatars/Legendary/Murphy.png', 'Legendary', NULL),
('avatar-legendary-neymar', 'Neymar', 'avatar', 850, '/Avatars/Legendary/Neymar.png', 'Legendary', NULL),
('avatar-legendary-ryan-garcia', 'Ryan Garcia', 'avatar', 850, '/Avatars/Legendary/Ryan Garcia.png', 'Legendary', NULL),
('avatar-legendary-shakira', 'Shakira', 'avatar', 850, '/Avatars/Legendary/Shakira.png', 'Legendary', NULL),
('avatar-legendary-stark', 'Stark', 'avatar', 850, '/Avatars/Legendary/Stark.png', 'Legendary', NULL),
('avatar-legendary-statham', 'Statham', 'avatar', 850, '/Avatars/Legendary/Statham.png', 'Legendary', NULL),
('avatar-legendary-the-weekend', 'The Weekend', 'avatar', 850, '/Avatars/Legendary/The Weekend.png', 'Legendary', NULL),
('avatar-legendary-the-rock', 'The rock', 'avatar', 850, '/Avatars/Legendary/The rock.png', 'Legendary', NULL),
('avatar-legendary-timothée-chalamet', 'Timothée Chalamet', 'avatar', 850, '/Avatars/Legendary/Timothée Chalamet.png', 'Legendary', NULL),
('avatar-legendary-travis-scott', 'Travis Scott', 'avatar', 850, '/Avatars/Legendary/Travis Scott.png', 'Legendary', NULL),
('avatar-legendary-vinicius-jr', 'Vinicius Jr', 'avatar', 850, '/Avatars/Legendary/Vinicius Jr.png', 'Legendary', NULL)
ON CONFLICT (item_id) DO NOTHING;

-- Epic Avatars
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description) VALUES
('avatar-epic-0883e03b', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/0883E03B-F522-43D8-8FE0-C0F49BEDE9CE.png', 'Epic', NULL),
('avatar-epic-1dcc0f10', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/1DCC0F10-DFEE-4345-BDBD-B587514529DE.png', 'Epic', NULL),
('avatar-epic-45a7c597', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/45A7C597-7A2F-4D19-916A-C555493F5296.png', 'Epic', NULL),
('avatar-epic-55b0e0ea', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/55B0E0EA-F6DA-4D5C-8B40-E00C6DB66F27.png', 'Epic', NULL),
('avatar-epic-591415b6', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/591415B6-37EC-4C48-B046-BCBD03D0B7E5.png', 'Epic', NULL),
('avatar-epic-5b588fc5', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/5B588FC5-A93A-4D64-93E2-1CE73C98DB41.png', 'Epic', NULL),
('avatar-epic-5e6a6bb4', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/5E6A6BB4-A9B7-41FA-9523-9FEC479DF31E.png', 'Epic', NULL),
('avatar-epic-786fbf32', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/786FBF32-6B24-4C96-9053-1D322EE43F27.png', 'Epic', NULL),
('avatar-epic-868203c8', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/868203C8-F1A6-47D2-8485-259739E70B8A.png', 'Epic', NULL),
('avatar-epic-8c5cdd48', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/8C5CDD48-C3FF-4667-BD6B-78A9D66FEA43.png', 'Epic', NULL),
('avatar-epic-90b79efd', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/90B79EFD-96D8-4CE9-81C3-1F2DA0845190.png', 'Epic', NULL),
('avatar-epic-99c043f7', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/99C043F7-9584-426A-8BC9-FF2B85022B51.png', 'Epic', NULL),
('avatar-epic-a9684816', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/A9684816-7E0F-40FA-889A-EB142F4B5D51.png', 'Epic', NULL),
('avatar-epic-aa8ea5ab', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/AA8EA5AB-CADA-4F07-A511-63FB0590986D.png', 'Epic', NULL),
('avatar-epic-bcd1f173', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/BCD1F173-AD6A-481E-8B4B-EBA6773D45F8.png', 'Epic', NULL),
('avatar-epic-c232d8df', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/C232D8DF-ABF6-42F6-9D2A-77CD866337DF.png', 'Epic', NULL),
('avatar-epic-cbaa3fe6', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/CBAA3FE6-56B7-4342-AA82-3FD10BFE5393.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_08_42', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_08_42.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_08_50', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_08_50.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_05', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_05.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_10', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_10.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_13', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_13.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_22', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_22.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_26', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_26.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_30', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_30.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_33', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_33.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_40', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_40.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_43', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_43.png', 'Epic', NULL),
('avatar-epic-chatgpt-11-avr-2025-10_09_47', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_47.png', 'Epic', NULL),
('avatar-epic-db25532c', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/DB25532C-8C75-4E34-8D29-87E8DCC51C8A.png', 'Epic', NULL),
('avatar-epic-eabb1595', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/EABB1595-DCFB-4A1A-8C2E-0EA3A91E5C95.png', 'Epic', NULL),
('avatar-epic-eeca601f', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/EECA601F-DF1C-494C-B4A0-C437F3FEE908.png', 'Epic', NULL),
('avatar-epic-ff726789', 'Epic Avatar', 'avatar', 620, '/Avatars/Epic/FF726789-F623-487A-B11F-69519D15E3C0.png', 'Epic', NULL),
('avatar-epic-ninja', 'Ninja', 'avatar', 620, '/Avatars/Epic/Ninja.png', 'Epic', NULL)
ON CONFLICT (item_id) DO NOTHING;

-- Mythical Avatars
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description) VALUES
('avatar-mythical-1', 'Mythical Avatar', 'avatar', 1250, '/Avatars/Mythical/1.png', 'Mythical', NULL),
('avatar-mythical-2', 'Mythical Avatar', 'avatar', 1250, '/Avatars/Mythical/2.png', 'Mythical', NULL)
ON CONFLICT (item_id) DO NOTHING;

-- Team Avatars
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description) VALUES
('team-avatar-1', 'Team Avatar 1', 'team_avatar', 750, '/Avatars/Teams/ChatGPT Image 4 janv. 2026, 00_56_13.png', NULL, NULL),
('team-avatar-2', 'Team Avatar 2', 'team_avatar', 750, '/Avatars/Teams/ChatGPT Image 4 janv. 2026, 00_56_25.png', NULL, NULL),
('team-avatar-3', 'Team Avatar 3', 'team_avatar', 750, '/Avatars/Teams/ChatGPT Image 4 janv. 2026, 00_56_29.png', NULL, NULL),
('team-avatar-4', 'Team Avatar 4', 'team_avatar', 750, '/Avatars/Teams/ChatGPT Image 4 janv. 2026, 00_56_32.png', NULL, NULL),
('team-avatar-5', 'Team Avatar 5', 'team_avatar', 750, '/Avatars/Teams/ChatGPT Image 4 janv. 2026, 00_58_30.png', NULL, NULL)
ON CONFLICT (item_id) DO NOTHING;

-- Name Colors
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description, color_hex) VALUES
('name-color-purple', 'Purple', 'name_color', 450, NULL, NULL, NULL, '#a855f7'),
('name-color-pink', 'Pink', 'name_color', 450, NULL, NULL, NULL, '#ec4899'),
('name-color-cyan', 'Cyan', 'name_color', 450, NULL, NULL, NULL, '#22d3ee'),
('name-color-amber', 'Amber', 'name_color', 450, NULL, NULL, NULL, '#f59e0b'),
('name-color-green', 'Green', 'name_color', 450, NULL, NULL, NULL, '#4ade80'),
('name-color-blue', 'Blue', 'name_color', 450, NULL, NULL, NULL, '#3b82f6'),
('name-color-red', 'Red', 'name_color', 450, NULL, NULL, NULL, '#ef4444'),
('name-color-pink-light', 'Pink Light', 'name_color', 450, NULL, NULL, NULL, '#ff7eb6'),
('name-color-violet', 'Violet', 'name_color', 450, NULL, NULL, NULL, '#8b5cf6'),
('name-color-emerald', 'Emerald', 'name_color', 450, NULL, NULL, NULL, '#10b981'),
('name-color-orange', 'Orange', 'name_color', 450, NULL, NULL, NULL, '#f97316'),
('name-color-sky', 'Sky', 'name_color', 450, NULL, NULL, NULL, '#38bdf8')
ON CONFLICT (item_id) DO NOTHING;

-- Name Effects
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description, effect_type, effect_color) VALUES
('name-effect-gradient-shift', 'Gradient Shift', 'name_effect', 560, NULL, NULL, NULL, 'Gradient Shift', '#a855f7'),
('name-effect-neon-pulse', 'Neon Pulse', 'name_effect', 540, NULL, NULL, NULL, 'Neon Pulse', '#ec4899'),
('name-effect-holographic', 'Holographic', 'name_effect', 520, NULL, NULL, NULL, 'Holographic', '#22d3ee'),
('name-effect-cosmic-drift', 'Cosmic Drift', 'name_effect', 510, NULL, NULL, NULL, 'Cosmic Drift', '#f59e0b'),
('name-effect-flame-wave', 'Flame Wave', 'name_effect', 500, NULL, NULL, NULL, 'Flame Wave', '#ef4444')
ON CONFLICT (item_id) DO NOTHING;

-- Decorations
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description, decoration_variant) VALUES
('decoration-aurora', 'Aurora Orbit', 'decoration', 640, NULL, NULL, NULL, 'aurora-orbit'),
('decoration-electric', 'Electric Storm', 'decoration', 610, NULL, NULL, NULL, 'electric-storm'),
('decoration-ember', 'Ember Core', 'decoration', 600, NULL, NULL, NULL, 'ember-core'),
('decoration-ocean', 'Ocean Tide', 'decoration', 630, NULL, NULL, NULL, 'ocean-tide')
ON CONFLICT (item_id) DO NOTHING;

-- Tokens
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description) VALUES
('token-snipe', 'Snipe', 'token', 150, '/images/snipe-icon.png', NULL, 'Reveal your opponent before joining a WinaMatch.'),
('token-anti-snipe', 'Anti-Snipe', 'token', 200, '/images/anti-snipe-icon.png', NULL, 'Protect yourself from being sniped in a WinaMatch.'),
('token-username-change', 'Change Username', 'token', 500, '/images/change-username-icon.png', NULL, 'Change your display name once.'),
('token-unlink-account', 'Unlink Game Account', 'token', 350, '/images/unlink-game-account-icon.png', NULL, 'Unlink your connected game account to link a different one.'),
('token-protect-streak', 'Protect Streak', 'token', 300, '/images/protect-streak-icon.png', NULL, 'Protect your win streak from resetting after a loss.'),
('token-reset-stats', 'Reset Stats', 'token', 400, '/images/reset-stats-icon.png', NULL, 'Reset all your match statistics to start fresh.')
ON CONFLICT (item_id) DO NOTHING;

-- Stickers
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description, quantity, remaining_quantity) VALUES
('sticker-1', 'Victory Burst', 'sticker', 320, '/stickers/1.png', NULL, 'Celebrate your wins', 50, 50),
('sticker-2', 'GG Pulse', 'sticker', 300, '/stickers/2.png', NULL, 'Classic good game', 0, 0),
('sticker-3', 'Clutch Mode', 'sticker', 350, '/stickers/3.png', NULL, 'For those epic moments', 75, 75),
('sticker-4', 'Hyper Wow', 'sticker', 300, '/stickers/4.png', NULL, 'Express amazement', 100, 100),
('sticker-5', 'Fire Streak', 'sticker', 380, '/stickers/5.png', NULL, 'On a hot streak', 60, 60),
('sticker-6', 'Champion Crown', 'sticker', 400, '/stickers/6.png', NULL, 'Show your dominance', 40, 40)
ON CONFLICT (item_id) DO NOTHING;

-- Boosts
INSERT INTO shop_items (item_id, title, type, price_coins, image_url, rarity, description, tag) VALUES
('boost-xp', 'XP Boost', 'boost', 400, NULL, NULL, 'Double XP for 24 hours', '2x for 24h'),
('boost-coins', 'Coin Boost', 'boost', 450, NULL, NULL, '1.5x coins for 48 hours', '1.5x for 48h'),
('boost-premium', 'Premium Pass', 'boost', 1200, NULL, NULL, 'All boosts + exclusive items', '30 days')
ON CONFLICT (item_id) DO NOTHING;
