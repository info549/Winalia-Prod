import { Gift, Gamepad2, Users, Headset, Sparkles, ShieldCheck, Trophy, TrendingUp, Award, UserPlus, Target, Coins, Sword, Play, Zap, DollarSign, Shield, AlertTriangle, XCircle, CheckCircle, Users2, Wallet, Quote, Calculator, Activity, Crown, Clock, MessageCircle, Mail, HelpCircle, Lock } from 'lucide-react';
import type { 
  Step, Feature, Stat, Testimonial, FAQItem, InfoCard, QuickLink,
  AffiliateTier, AffiliateMetric, WinaMatch, RecentMatch, LeaderboardEntry,
  RankedPlayer, SeasonReward, RewardTier, ComparisonFeature, RuleCategory,
  MapRule, Penalty, ContactOption, Resource, RewardEntry, ValueItem
} from '@/lib/(main)/types';

// ============================================================================
// ABOUT PAGE MOCKS
// ============================================================================

export const ABOUT_REWARD_ENTRIES: RewardEntry[] = [
  { avatar: '/Avatars/Legendary/Drake.png', amount: '0.21' },
  { avatar: '/Avatars/Legendary/Messi.png', amount: '0.78' },
  { avatar: '/Avatars/Legendary/Eminem.png', amount: '1.90' },
  { avatar: '/Avatars/Legendary/McGregor.png', amount: '2.87' },
  { avatar: '/Avatars/Legendary/Neymar.png', amount: '3.45' },
  { avatar: '/Avatars/Legendary/LebronJames.png', amount: '4.12' },
  { avatar: '/Avatars/Legendary/Holland.png', amount: '5.06' },
  { avatar: '/Avatars/Legendary/Statham.png', amount: '6.38' },
];

export const ABOUT_STATS: Stat[] = [
  { label: 'Prizes distributed to players', value: '50,000+', icon: Gift },
  { label: 'Matches played', value: '100,000+', icon: Gamepad2 },
  { label: 'Monthly active users', value: '1,000+', icon: Users },
];

export const ABOUT_VALUES: ValueItem[] = [
  {
    title: '24/7 Support',
    description: "We're here for you at any time, with a support team available 24/7",
    icon: Headset,
  },
  {
    title: '100% Free',
    description: 'Compete in Ranked and WinaMatch without paying anything.',
    icon: Sparkles,
  },
  {
    title: 'Protected Competition',
    description: "You're always protected. Every match is monitored - if cheating happens, we cancel the game and refund you.",
    icon: ShieldCheck,
  },
];

// ============================================================================
// AFFILIATE PAGE MOCKS
// ============================================================================

export const AFFILIATE_STEPS: Step[] = [
  {
    icon: Users2,
    title: 'Share your reach',
    description: 'Invite players from your audience using a custom affiliate link.',
  },
  {
    icon: Gift,
    title: 'They join & deposit',
    description: 'Every referred player completes signup and makes their first deposit.',
  },
  {
    icon: Wallet,
    title: 'You earn instantly',
    description: 'Guaranteed affiliate rewards are credited after every successful invite.',
  },
];

export const AFFILIATE_TESTIMONIALS: Testimonial[] = [
  { name: 'Luna', quote: 'Affiliate was a no-brainer - every creator we onboarded earned us instant bonuses and long-term revenue.' },
  { name: 'Mako', quote: 'We joined as an esports team and had cash in our wallet the same week. The program felt built for us.' },
  { name: 'Nova', quote: 'I bring my viewers into Winalia, and they see value right away. It keeps my community engaged and rewarded.' },
  { name: 'Rey', quote: 'Winalia handles payouts quickly, so I focus entirely on activating my audience.' },
];

export const AFFILIATE_FAQS: FAQItem[] = [
  { question: "What's the Winalia Affiliate program?", answer: 'The Winalia Referral program is designed for professional Fortnite players, influencers and esports teams to introduce Winalia to their audience and earn rewards by referring new players to Winalia.gg.' },
  { question: 'Who can apply to the program?', answer: 'You are eligible if you are a professional Fortnite player, gaming influencer, or esports team looking to grow your community and earn rewards.' },
  { question: 'Does my audience benefit from the rewards too?', answer: 'Yes. Every time someone from your audience joins through your referral, both you and your audience member earn rewards instantly.' },
  { question: 'When and how do I get paid?', answer: 'Rewards are credited directly to your Winalia account - no waiting, no manual steps.' },
  { question: "What's required to unlock rewards?", answer: "Your referral must create an account and make their first deposit. That's it - the rewards unlock automatically." },
  { question: 'Want better rewards or a custom partnership plan?', answer: "Contact our team, and we'll help you unlock better rewards or create a personalized partnership plan that fits your needs." },
];

export const AFFILIATE_TIERS: AffiliateTier[] = [
  { label: 'Small Creator', slug: 'small_creator', commissionRate: 15 },
  { label: 'Big Creator', slug: 'big_creator', commissionRate: 20 },
  { label: 'Esport Team', slug: 'esport_team', commissionRate: 15 },
];

export const AFFILIATE_METRICS: AffiliateMetric[] = [
  { label: 'Commission on first deposits', value: '15% - 20%' },
  { label: 'Player bonus on signup', value: '+1€ on first deposit' },
  { label: 'Approval time', value: 'Under 48 hours' },
];

export const AFFILIATE_PARTNER_PERKS = ['Premium payouts', 'Priority support', 'Analytics dashboard', 'Official partner badge'];
export const AFFILIATE_PARTNER_TYPES = ['Professional Player', 'Influencer', 'Esports Team'];

// ============================================================================
// HOW TO PLAY PAGE MOCKS
// ============================================================================

export const HOW_TO_PLAY_STEPS: Step[] = [
  { icon: UserPlus, number: '1', title: 'Sign up', description: "Make a free account, then link your Epic Games account to verify your identity." } as Step & { number: string },
  { icon: Gamepad2, number: '2', title: 'Choose your mode', description: 'Play Ranked for free, or access WinaMatch to earn real rewards instantly.' } as Step & { number: string },
  { icon: Trophy, number: '3', title: 'Play and earn', description: 'Win your match, confirm the score, and get paid instantly.' } as Step & { number: string },
];

export const HOW_TO_PLAY_TIMELINE: Step[] = [
  { icon: UserPlus, title: 'Get started', description: "Create your Winalia account and link your Epic Games profile. You're ready to compete." },
  { icon: Gamepad2, title: 'Choose your mode', description: 'Play Ranked for free, or access WinaMatch to compete for real money.' },
  { icon: Target, title: 'Play your match', description: 'Add your opponent on Fortnite using their Epic ID and compete.' },
  { icon: Trophy, title: 'Submit your result', description: 'Once the match ends, report your win or loss instantly on Winalia.' },
  { icon: Coins, title: 'Get paid instantly', description: 'Earn real money, W-Coins, and exclusive cosmetics - every match rewards you instantly.' },
];

export const HOW_TO_PLAY_MODES = [
  {
    name: 'WinaMatch',
    description: 'Turn your Fortnite competitive matches into money.',
    features: [
      { icon: Sword, text: '1v1, 2v2, 3v3, 4v4 formats' },
      { icon: Gamepad2, text: 'Choose your game mode & access amount' },
      { icon: Coins, text: 'Win real money instantly' },
    ],
    cta: 'Create match',
    href: '/winamatch',
    accent: 'violet',
  },
  {
    name: 'Ranked',
    description: 'Compete in free 1v1 Realistic matches, climb the ranks, and earn monthly rewards.',
    features: [
      { icon: Trophy, text: 'Climb ranks from Bronze to Master' },
      { icon: Gamepad2, text: 'Earn Elo' },
      { icon: Award, text: 'Unlock monthly cash & cosmetic rewards' },
    ],
    cta: 'Play now',
    href: '/ranked',
    accent: 'rose',
  },
];

export const HOW_TO_PLAY_RESOURCES = [
  { title: 'WinaMatch', description: 'Challenge other players and get rewarded instantly.', cta: 'Create match', href: '/winamatch', icon: Coins },
  { title: 'How to Play', description: 'Understand how Ranked and WinaMatch work.', cta: 'How to Play', href: '/how-to-play', icon: Play },
  { title: 'Ranked', description: 'Climb the leaderboard and earn seasonal rewards.', cta: 'Play now', href: '/ranked', icon: Trophy },
];

// ============================================================================
// LEADERBOARD PAGE MOCKS
// ============================================================================

export const LEADERBOARD_STATS: Stat[] = [
  { label: 'Active Players', value: '10,000+', icon: TrendingUp },
  { label: 'Total Prizes', value: '100K+', icon: Award },
  { label: 'Matches Played', value: '50K+', icon: Trophy },
];

export const LEADERBOARD_QUICK_LINKS: QuickLink[] = [
  { title: 'WinaMatch', description: 'Challenge other players and get rewarded instantly.', href: '/winamatch', cta: 'Create match', icon: Gamepad2 },
  { title: 'Ranked', description: 'Climb the leaderboard and earn seasonal rewards.', href: '/ranked', cta: 'Play now', icon: Trophy },
];

export const CASH_MATCHES_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, player: 'Tarokkk', avatar: '/Avatars/Legendary/Drake.png', earnings: '412', matches: 24 },
  { rank: 2, player: 'Nexus', avatar: '/Avatars/Legendary/Messi.png', earnings: '389', matches: 22 },
  { rank: 3, player: 'Kira', avatar: '/Avatars/Legendary/Eminem.png', earnings: '326', matches: 19 },
  { rank: 4, player: 'Lynx', avatar: '/Avatars/Legendary/McGregor.png', earnings: '278', matches: 17 },
  { rank: 5, player: 'ZeroOne', avatar: '/Avatars/Legendary/Neymar.png', earnings: '241', matches: 15 },
  { rank: 6, player: 'Shadow', avatar: '/Avatars/Legendary/LebronJames.png', earnings: '223', matches: 14 },
  { rank: 7, player: 'Nova', avatar: '/Avatars/Legendary/Holland.png', earnings: '208', matches: 13 },
  { rank: 8, player: 'Rex', avatar: '/Avatars/Legendary/Statham.png', earnings: '187', matches: 11 },
  { rank: 9, player: 'Pulse', avatar: '/Avatars/Legendary/Shakira.png', earnings: '178', matches: 10 },
  { rank: 10, player: 'Nira', avatar: '/Avatars/Legendary/Einstein.png', earnings: '162', matches: 9 },
];

export const RANKED_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, player: 'Tarokkk', avatar: '/Avatars/Legendary/Brady.png', earnings: '300', matches: 24 },
  { rank: 2, player: 'Nexus', avatar: '/Avatars/Legendary/Jake Paul.png', earnings: '200', matches: 22 },
  { rank: 3, player: 'Kira', avatar: '/Avatars/Legendary/Kendrick Lamar.png', earnings: '150', matches: 19 },
  { rank: 4, player: 'Lynx', avatar: '/Avatars/Legendary/Dicaprio.png', earnings: '100', matches: 17 },
  { rank: 5, player: 'ZeroOne', avatar: '/Avatars/Legendary/Stark.png', earnings: '70', matches: 15 },
  { rank: 6, player: 'Shadow', avatar: '/Avatars/Legendary/Drake.png', earnings: '50', matches: 14 },
  { rank: 7, player: 'Nova', avatar: '/Avatars/Legendary/Messi.png', earnings: '40', matches: 13 },
  { rank: 8, player: 'Rex', avatar: '/Avatars/Legendary/Eminem.png', earnings: '30', matches: 11 },
  { rank: 9, player: 'Pulse', avatar: '/Avatars/Legendary/McGregor.png', earnings: '30', matches: 10 },
  { rank: 10, player: 'Kira', avatar: '/Avatars/Legendary/Neymar.png', earnings: '30', matches: 9 },
];

export const RANKED_REWARDS: SeasonReward[] = [
  { rank: '1st', reward: '300' },
  { rank: '2nd', reward: '200' },
  { rank: '3rd', reward: '150' },
  { rank: '4th', reward: '100' },
  { rank: '5th', reward: '70' },
  { rank: '6th', reward: '50' },
  { rank: '7th', reward: '40' },
  { rank: '8-10th', reward: '30' },
];

export const LEADERBOARD_CASH_FAQS: FAQItem[] = [
  { question: 'Can I really win money on Winalia?', answer: 'Yes. Every WinaMatch has a real-money prize. When you win, your rewards are instantly added to your Winalia wallet.' },
  { question: 'Do I need to pay to join a match?', answer: 'Yes. Each match has a small entry fee starting at only 0.20 W-Coins. Both players stake the same amount, and the winner takes the prize.' },
  { question: 'Can I withdraw my rewards?', answer: 'You can withdraw your earnings once you reach 10 W-Coins. Withdrawals are processed securely to your linked payment method.' },
  { question: 'What if my opponent cheats or lies about the result?', answer: 'If both players claim victory, a Winalia admin reviews the match proofs. Decisions are made based on screenshots or video evidence.' },
  { question: 'Do WinaMatch games give XP for the Battle Pass?', answer: 'Yes. You earn XP whether you win or lose. Winners get 100% XP, losers 50%. Your XP advances the Battle Pass, unlocking W-Coins, cosmetics, and profile items.' },
];

export const LEADERBOARD_RANKED_FAQS: FAQItem[] = [
  { question: 'Can I play Ranked for free?', answer: 'Yes. Ranked is completely free to play. You never have to spend money to compete. Every match helps you improve your rank and win real rewards based only on your skill.' },
  { question: 'How do I climb the leaderboard?', answer: 'You earn or lose Rank Points after every match depending on your performance. Winning increases your points while losing decreases them. The better you play, the higher you go.' },
  { question: 'Can I earn money without spending any?', answer: 'Yes. Everyone can win rewards for free by reaching the Top 10 at the end of each season. Every 30 days, the Top 10 players share a total of 1 000 W-Coins in prizes.' },
  { question: "Do I get something even if I don't reach the Top 10?", answer: 'Yes. Each season includes exclusive cosmetics and items from the shop. You can unlock avatars, stickers, and profile upgrades just by competing in Ranked matches.' },
  { question: 'What happens after each season?', answer: 'Every 30 days, a new season starts with fresh rankings. Top players receive their rewards and special badges while everyone keeps their progress history.' },
];

// ============================================================================
// CONTACT PAGE MOCKS
// ============================================================================

export const CONTACT_OPTIONS: ContactOption[] = [
  { icon: MessageCircle, title: 'Get support instantly', description: "We're available 24/7, connect with us through Discord.", buttonText: 'Join Discord', buttonHref: '#' },
  { icon: Mail, title: 'Email our support team', description: "Send us a message and we'll get back to you within 24 hours.", buttonText: 'Contact support', buttonHref: '#' },
  { icon: Users, title: 'Become an affiliate', description: 'Get rewarded for every player who joins Winalia through your affiliate link.', buttonText: 'Affiliate program', buttonHref: '#', arrow: true },
];

export const CONTACT_RESOURCES: Resource[] = [
  { icon: Gamepad2, title: 'How to Play', description: 'Learn how Winalia works and start competing in minutes.', linkText: 'Learn more', linkHref: '/how-to-play' },
  { icon: HelpCircle, title: 'FAQ', description: 'Find answers to the most common questions about Winalia, matches and rewards.', linkText: 'Visit FAQ', linkHref: '#faq' },
  { icon: Shield, title: 'Rules', description: "Everything you need to know about what you can (and can't) do to maintain fairness and have fun.", linkText: 'View Rules', linkHref: '#rules' },
];

// ============================================================================
// REFERRAL PAGE MOCKS
// ============================================================================

export const REFERRAL_STEPS: Step[] = [
  { icon: Users2, title: 'Share your link', description: 'Invite friends, viewers, or community members with your personal link.' },
  { icon: Gift, title: 'They sign up & deposit', description: 'Each referral creates an account and makes their first deposit on Winalia.' },
  { icon: Wallet, title: 'You both earn instantly', description: 'Both you and your friend receive 0.50 instantly.' },
];

export const REFERRAL_TESTIMONIALS: Testimonial[] = [
  { name: 'Thomas', quote: 'The best part? My friend got 0.50 just for signing up. We both won.' },
  { name: 'Obscur', quote: "With every friend I invite, I get 0.50. It's the first time a gaming platform actually gives back for real." },
  { name: 'Dave', quote: 'Thanks to referrals, I unlocked exclusive items faster - it boosted my whole Winalia experience.' },
  { name: 'Zeqo', quote: 'I invited one friend, then another... and suddenly rewards kept coming in. Every match outside the game was paying off too.' },
];

export const REFERRAL_FAQS: FAQItem[] = [
  { question: "What's the Winalia Referral program?", answer: 'The Winalia Referral program allows individuals and influencers to earn rewards by referring new players to Winalia.gg.' },
  { question: 'Do both me and my friend get rewards?', answer: 'Yes. Every time you refer someone, both you and your friend receive 0.50 once they join and deposit.' },
  { question: 'When and how do I get paid?', answer: 'Rewards are credited directly to your Winalia account - no waiting, no manual steps.' },
  { question: "What's required to unlock rewards?", answer: "Your referral must create an account and make their first deposit. That's it - the rewards unlock automatically." },
];

// ============================================================================
// WinaMatch INFO PAGE MOCKS
// ============================================================================

export const CASH_MATCHES_STATS: Stat[] = [
  { icon: Gift, value: '50,000+', label: 'Prizes distributed to players', gradient: 'from-winalia-violet to-winalia-rose' },
  { icon: Gamepad2, value: '100,000+', label: 'Matches played', gradient: 'from-winalia-rose to-winalia-violet' },
  { icon: Users, value: '1,000+', label: 'Monthly active users', gradient: 'from-winalia-violet to-winalia-rose' },
];

export const CASH_MATCHES_FEATURES: Feature[] = [
  { title: 'Personalization', description: 'Create your own match: choose the game mode, the number of rounds, and the access amount to enter.', icon: Gamepad2, gradient: 'from-winalia-violet to-winalia-rose' },
  { title: 'Real-time competition', description: 'Add your opponent on Fortnite, play your match, and compete live to take the win.', icon: Zap, gradient: 'from-winalia-rose to-winalia-violet' },
  { title: 'Get paid instantly', description: 'Win your match and watch your balance increase immediately.', icon: DollarSign, gradient: 'from-winalia-violet to-winalia-rose' },
];

export const LIVE_WINA_MATCHES: WinaMatch[] = [
  { status: 'Live', title: '1v1 Realistic', region: 'EU', firstTo: '4+2', platform: 'PC', access: 0.5, winnings: 0.9, timeLeft: '14m' },
  { status: 'Live', title: '2v2 Boxfight', region: 'NAC', firstTo: '3+2', platform: 'Console', access: 1, winnings: 3.6, timeLeft: '9m' },
  { status: 'Live', title: '1v1 Zonewars', region: 'NAW', firstTo: '1', platform: 'PC', access: 3, winnings: 5.4, timeLeft: '14m' },
  { status: 'Live', title: '3v3 Boxfight', region: 'EU', firstTo: '2+1', platform: 'Cross-platform', access: 2, winnings: 10.8, timeLeft: '5m' },
];

export const RECENT_WINA_MATCHES: RecentMatch[] = [
  { status: 'Created', player: 'Kenzo', gameMode: '1v1 Realistic', access: 1, winnings: 1.80 },
  { status: 'Live', player: 'Raz & Ahmed', gameMode: '2v2 Boxfight', access: 1, winnings: 3.60 },
  { status: 'Finished', player: 'Flow', gameMode: '1v1 Zonewars', access: 5, winnings: 9, highlight: true },
];

export const WINA_MATCHES_FAQS: FAQItem[] = [
  { question: 'What is a WinaMatch?', answer: 'A WinaMatch is a 1v1, 2v2, 3v3 or 4v4 match where players pay an access amount and the winner receives the winnings instantly without being scammed.' },
  { question: 'How do I create a WinaMatch?', answer: 'Select your game mode (Realistic, Boxfight, Zonewars or Kill Race), choose the rounds and your access amount - your match is created instantly.' },
  { question: "How do I join someone else's match?", answer: 'Browse live matches, pick the one you want, click on "Join now", and you\'ll be added instantly.' },
  { question: 'How do payouts work?', answer: 'Once your match is completed and the result is confirmed, the winnings are added to your Winalia balance instantly.' },
  { question: 'What happens if my opponent cheats?', answer: 'Winalia monitors every report. If cheating is confirmed, the match is cancelled and you receive the winnings.' },
  { question: "What happens if my opponent doesn't show up?", answer: "If your opponent doesn't join within 10 minutes, you can claim a forfeit and receive the winnings automatically." },
  { question: 'Can console players join PC players?', answer: 'Console players can join PC matches, but PC players cannot join console-hosted matches.' },
  { question: 'What game modes can I play for WinaMatch?', answer: 'You can choose between Realistic, Zero Build Realistic, Boxfight, Zone Wars, Piece Control, Build Fight, Kill Race and many other game modes, in 1v1 up to 4v4 formats.' },
  { question: 'How do I withdraw my earnings?', answer: 'You can withdraw anytime via your Winalia wallet once you reach the minimum withdrawal amount of 10.' },
];

// ============================================================================
// BATTLE PASS PAGE MOCKS
// ============================================================================

export const BATTLE_PASS_REWARD_TIERS: RewardTier[] = [
  {
    tier: 'FREE',
    rewards: [
      { id: 1, coins: 5, claimed: false, level: 1 },       // 5 Snipes
      { id: 3, coins: 1, claimed: false, level: 3 },       // 1 Anti-Snipes
      { id: 5, coins: 1, claimed: false, level: 5 },       // 1 Stickers
      { id: 7, coins: 5, locked: true, level: 7 },         // 5 Snipes
      { id: 9, coins: 2, locked: true, level: 9 },         // 2 Anti-Snipes
      { id: 11, coins: 1, locked: true, level: 11 },       // 1 Stickers
      { id: 13, coins: 1, locked: true, level: 13 },       // 1 Protect Streak
      { id: 15, coins: 1, locked: true, level: 15 },       // 1 Team Avatar
      { id: 17, coins: 1, locked: true, level: 17 },       // 1 Protect Streak
      { id: 19, coins: 0, locked: true, level: 19 },       // Violet Name Color
      { id: 21, coins: 0, locked: true, level: 21 },       // 0,50      { id: 23, coins: 15, locked: true, level: 23 },      // 15 Snipes
      { id: 25, coins: 1, locked: true, level: 25 },       // 1 Avatar
    ],
  },
  {
    tier: 'PREMIUM',
    rewards: [
      { id: 2, coins: 1, locked: true, level: 2 },         // 1 Avatar
      { id: 4, coins: 1, locked: true, level: 4 },         // 1      { id: 6, coins: 1, locked: true, level: 6 },         // 1 Protect Streak
      { id: 8, coins: 0, locked: true, level: 8 },         // 0,50      { id: 10, coins: 1, locked: true, level: 10 },       // 1 Avatar
      { id: 12, coins: 1, locked: true, level: 12 },       // 1 Reset Stats
      { id: 14, coins: 1, locked: true, level: 14 },       // 1 Avatar Orbit
      { id: 16, coins: 0, locked: true, level: 16 },       // Holographic Pseudo
      { id: 18, coins: 10, locked: true, level: 18 },      // 10 Snipes
      { id: 20, coins: 1, locked: true, level: 20 },       // 1      { id: 22, coins: 1, locked: true, level: 22 },       // 1 Avatar
      { id: 24, coins: 5, locked: true, level: 24 },       // 5 Anti-Snipes
    ],
  },
];

export const BATTLE_PASS_HOW_IT_WORKS: Feature[] = [
  { icon: Gamepad2, title: 'Play WinaMatch', description: 'Win or lose, every match gives you XP.', gradient: 'from-winalia-violet to-winalia-rose' },
  { icon: Zap, title: 'Earn XP instantly', description: 'Winners earn 100% XP, runners-up 50%. Every match moves you forward.', gradient: 'from-winalia-rose to-winalia-violet' },
  { icon: Gift, title: 'Unlock  rewards', description: 'Level up to claim avatars, stickers, and real money rewards.', gradient: 'from-winalia-violet to-winalia-rose' },
];

// ============================================================================
// VIP PAGE MOCKS
// ============================================================================

export const VIP_COMPARISON_FEATURES: ComparisonFeature[] = [
  { name: '24h withdrawals', free: false, standard: false, plus: true, premium: true },
  { name: 'Simultaneous matches', free: '1', standard: '1', plus: '3', premium: '3' },
  { name: 'No-fee tips', free: false, standard: false, plus: true, premium: true },
  { name: 'Free Snipes', free: '0', standard: '3', plus: '5', premium: '10' },
  { name: 'Exclusive badges & avatars', free: false, standard: true, plus: true, premium: true },
  { name: 'Priority moderation', free: false, standard: false, plus: true, premium: true },
  { name: 'Dedicated referral code', free: true, standard: true, plus: true, premium: true },
  { name: 'Exclusive tournaments & giveaways', free: false, standard: false, plus: true, premium: true },
  { name: 'Premium Battle Pass Rewards', free: false, standard: false, plus: false, premium: true },
];

export const VIP_FAQS: FAQItem[] = [
  { question: 'What is Winalia Premium?', answer: "Winalia Premium is our VIP subscription that gives you access to exclusive features, benefits, and rewards on the platform. It's a way to enhance your experience with additional perks." },
  { question: 'How does the Winalia Premium trial work?', answer: 'The free trial lets you enjoy all Premium features for 30 days with no cost and no commitment. After 30 days, your subscription renews at the regular price unless you cancel anytime from your profile before renewal. You can cancel anytime from your profile.' },
  { question: 'Can I cancel my subscription anytime?', answer: 'Yes. You can cancel your Premium subscription at any time from your account settings. If you cancel, your plan stays active until the next billing date. Then automatically switches to the free tier.' },
  { question: "What's the best plan for me?", answer: "It depends on how often you play. Standard is perfect if you're starting out. You get the standard upgrades compared to the free plan - perfect to discover tournaments, and a smoother competitive experience. It's the best value to benefit ratio. Premium is for players who want everything unlocked: exclusive Battle Pass rewards, 24h withdrawals, the fastest confirmations, the highest amount of free Snipes, and full prestige. If you play daily or want a competitive edge, this is the plan that maximizes your ROI." },
  { question: 'How can I pay?', answer: 'You can subscribe using your Winalia balance or a credit card, through our secure payment partners. If you choose a monthly plan, the subscription renews every 30 days and the charge is made at the start of each billing cycle. We accept payments in one-time purchases and renew automatically. All invoices and payment details are available directly in your account.' },
  { question: 'Can I switch plans later?', answer: 'Yes. You can upgrade your plan at any time from your profile. If you upgrade, the new perks activate instantly. If you cancel, your current plan remains active until the next billing date, and then your account switches automatically to the selected tier.' },
];

export const VIP_SOCIAL_STATS: Stat[] = [
  { value: '98%', label: 'Satisfaction rate among premium members' },
  { value: '24h', label: 'Maximum withdrawal time for VIP members' },
  { value: '3x', label: 'More earnings compared to free users' },
];

// ============================================================================
// RULES PAGE MOCKS
// ============================================================================

export const GENERAL_RULES: RuleCategory[] = [
  {
    icon: Shield,
    title: 'Fair Play & Behavior',
    description: 'Winalia is a merit-based platform. All players must:',
    rules: [
      'Compete honestly - no cheating, scripting, or exploits.',
      'Respect others - no toxic, offensive, or abusive behavior.',
      'Use only one account - no account sharing or duplicates.',
      'Follow moderator instructions - failure to cooperate may lead to permanent bans.',
    ],
    footer: 'Winalia promotes a safe, competitive, and respectful environment for everyone.',
  },
  {
    icon: Users,
    title: 'Match Participation',
    description: 'To keep games fair for all:',
    rules: [
      'Join matches within 15 minutes of start time.',
      "Don't leave early or go AFK without reason.",
      "If an opponent doesn't show up, proof is required to claim victory.",
      'If a player disconnects mid-match, others must finish the round.',
      'Matches paused for over 10 minutes without reason are forfeited.',
    ],
    footer: 'Consistent presence is key to earning trust, XP, and rank.',
  },
  {
    icon: Gamepad2,
    title: 'Match Setup & Game Rules',
    description: 'Before starting:',
    rules: [
      'Use correct game settings and regions.',
      'Both teams must agree on custom rules or special modes.',
      'Spectators are only allowed if everyone agrees.',
      'Do not kick opponents or modify the game unfairly.',
    ],
    footer: 'If settings are incorrect, fix them within 15 seconds. Otherwise, rounds still count.',
  },
  {
    icon: AlertTriangle,
    title: 'Disputes & Reporting',
    description: 'If something goes wrong:',
    rules: [
      'Always finish the round before reporting a rule break.',
      'Use the Report button on the match page right after the game.',
      'Provide clear evidence (screenshots, video, timestamps).',
      'Fake reports, unclear proof, or spam will lead to suspension.',
      'Only staff can cancel or replay matches.',
    ],
    footer: 'Moderation ensures Winalia stays fair. Use it responsibly.',
  },
];

export const PENALTIES: Penalty[] = [
  { icon: AlertTriangle, severity: 'Warning', color: 'yellow', description: 'First-time minor infractions result in a warning and temporary restrictions.' },
  { icon: XCircle, severity: 'Suspension', color: 'orange', description: 'Repeated violations or moderate infractions lead to temporary account suspension (1-30 days).' },
  { icon: Shield, severity: 'Permanent Ban', color: 'red', description: 'Severe violations (cheating, fraud, harassment) result in permanent account termination.' },
];

export const MAP_RULES = [
  {
    name: 'Realistic',
    icon: Target,
    color: 'violet',
    mapCodes: ['1v1: 0000-0000-0000 (Yamato 1v1)', '2v2: 0000-0000-0000 (Yamato 2v2)', '3v3: 0000-0000-0000 (Yamato 3v3)', '4v4: 0000-0000-0000 (Yamato 4v4)'],
    rules: [
      'Any replication or glitches (backup-bag, invisible-builds, shooting through walls) will result in a round loss or disqualification.',
      'If a player leaves after loss, the round must start over. Do not quit, respawning during a round is not allowed.',
      'Abide sure zone flows and Como Winds are available.',
    ],
  },
  {
    name: 'Zero Build Realistic',
    icon: Shield,
    color: 'rose',
    mapCode: '5224-4834-3943 (Fortnite AK Ranked)',
    rules: [
      'Only use the code ultra and execute in-map shotgun.',
      'Use full open shields, armor, bodies, or pick up grayed loot.',
      'Using footstep results in a no-refund.',
      'If a player leaves after loss, the round must start over.',
    ],
  },
  {
    name: 'Zone Wars',
    icon: Gamepad2,
    color: 'violet',
    mapCode: '5224-4820-5848 (Clix ZoneWars)',
    rules: [
      'If a player leaves after loss, the round must start over.',
      'Allowed loot: Ultra AK, Gold Pump, Blue Minis, Blue Shield, and Rift Jar etc.',
      'If the wrong map is loaded, you may restart, but granted rounds still count.',
      'A round begins when a player middle in death-damage.',
      'SMG is allowed.',
    ],
  },
  {
    name: 'Boxfight',
    icon: Sword,
    color: 'rose',
    mapCode: '0432-6174-5942 (Clix Boxfight)',
    rules: [
      'The Pump Shotgun is declared by default.',
      'You may change the setup or use a different preset only if both teams agree.',
      'Respawning at the allowed where a player is blocked.',
      'GG is allowed = round loss or disqualification.',
      'If a player leaves after loss, the round must start over.',
      'Respawning without reason = automatic disqualification.',
    ],
  },
  {
    name: 'Kill Race',
    icon: Trophy,
    color: 'violet',
    mapCode: 'No map code required.',
    rules: [
      'Join a public duos (no trio because ELO).',
      'Play a standard 1v1 player match.',
      'The team with the most kills at the end is the team that survives longest wins.',
      'No direct damage, stacking, turbo-camping, spinning = disqualification for all.',
    ],
  },
  {
    name: 'Zero Build Kill Race',
    icon: Target,
    color: 'rose',
    mapCode: 'No map code required.',
    rules: [
      'Play Duos (full or Squads) (2v2) in high level mode.',
      'Start in normal (no-duos) do a full match.',
      'The team with the most kills at the end, if tied, the team that survives longest wins.',
      'No direct damage, stacking, turbo-camping = disqualification for all.',
      'No outside help, no AFK, no teaming = ban or loss.',
    ],
  },
];

// ============================================================================
// RANKED INFO PAGE MOCKS
// ============================================================================

export const RANKED_PLAYERS: RankedPlayer[] = [
  { rank: 1, username: 'Tundra', points: 350, reward: '300', avatar: '/Avatars/Legendary/Brady.png' },
  { rank: 2, username: 'Jack', points: 340, reward: '200', avatar: '/Avatars/Legendary/Jake Paul.png' },
  { rank: 3, username: 'Riven', points: 335, reward: '150', avatar: '/Avatars/Legendary/Kendrick Lamar.png' },
  { rank: 4, username: 'Nova', points: 330, reward: '140', avatar: '/Avatars/Legendary/Dicaprio.png' },
  { rank: 5, username: 'Echo', points: 325, reward: '90', avatar: '/Avatars/Legendary/Stark.png' },
  { rank: 6, username: 'Frost', points: 310, reward: '40', avatar: '/Avatars/Legendary/Drake.png' },
  { rank: 7, username: 'Blaze', points: 300, reward: '30', avatar: '/Avatars/Legendary/Messi.png' },
  { rank: 8, username: 'Storm', points: 290, reward: '25', avatar: '/Avatars/Legendary/Eminem.png' },
  { rank: 9, username: 'Shadow', points: 280, reward: '20', avatar: '/Avatars/Legendary/McGregor.png' },
  { rank: 10, username: 'Viper', points: 270, reward: '15', avatar: '/Avatars/Legendary/Neymar.png' },
];

export const RANKED_INFO_FAQS: FAQItem[] = [
  { question: 'What is Ranked?', answer: "Ranked is Winalia's competitive mode in which Fortnite players compete in Realistic 1v1 matches. Players climb this global live rank, and win monthly rewards of 1,000." },
  { question: 'Do I need money to play Ranked?', answer: 'No, Winalia Ranked is completely free. You only need a Winalia account and your linked Epic Games account.' },
  { question: 'How do I earn Elo?', answer: "Ranked Elo rises when you win a Ranked match, and loses some when you're defeated. The more matches you play, the more Elo that you gain or lose." },
  { question: 'How can I join Ranked?', answer: 'Players with a Winalia account can play Ranked. PC and console players are welcome, and matches currently run on Europe servers only.' },
  { question: 'How do I play a Ranked match?', answer: 'Simply go to the Ranked page, click "Play now" and you\'ll be matched automatically with a player of similar skill level.' },
  { question: 'What game mode do I play in Ranked?', answer: 'You play Realistic 1v1 only. Every match follows the same format to make competition fair and skill-based.' },
  { question: 'How do Ranked rewards work?', answer: 'Players earn rewards based on their rank. The more matches you win, the faster you move up through Bronze, Silver, Gold, Platinum, Diamond, and Elite tiers.' },
  { question: 'When do I get my Ranked rewards?', answer: 'Rewards are given at the end of each monthly season. Cash goes to your Winalia balance, and cosmetics unlock instantly based on your final rank.' },
];

export const RANKED_INFO_BOXES: InfoCard[] = [
  { title: 'Rules', description: 'Everything you need to know to play Ranked correctly.', cta: 'Learn more', href: '/rules', icon: Shield, color: 'from-blue-600 to-blue-400' },
  { title: 'How to Play', description: 'Step-by-step guide to start playing Ranked today.', cta: 'Learn more', href: '/how-to-play', icon: Zap, color: 'from-purple-600 to-purple-400' },
  { title: 'Premium', description: 'Get faster withdrawals and bonus cosmetics.', cta: 'Learn more', href: '/premium', icon: Crown, color: 'from-amber-500 to-amber-300' },
];

// Player avatars for battle pass
export { MOCK_AVATARS as PLAYER_AVATARS } from './playerMocks';

// VIP avatars for social proof
export const VIP_AVATARS = [
  '/Avatars/Legendary/Holland.png',
  '/Avatars/Legendary/Messi.png',
  '/Avatars/Legendary/Eminem.png',
  '/Avatars/Legendary/McGregor.png',
  '/Avatars/Legendary/Neymar.png',
  '/Avatars/Legendary/LebronJames.png',
  '/Avatars/Legendary/Drake.png',
  '/Avatars/Legendary/Messi.png',
  '/Avatars/Legendary/Eminem.png',
];