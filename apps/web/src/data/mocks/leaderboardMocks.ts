import { MOCK_AVATARS } from './playerMocks';

export type LeaderboardPlayer = {
  rank: number;
  userId: string;
  username: string;
  avatar: string;
  verified?: boolean;
  points?: number;
  reward?: number;
  earnings?: string;
  matches?: number;
  winRate?: number;
  tier?: string;
  region?: string;
  gameMode?: string;
};

export const GAME_MODES = ['Build', 'Zero Build', 'Box Fight', 'Zone Wars', 'Creative'] as const;
export const RANK_TIERS = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Elite'] as const;
export const REGIONS = ['Global', 'NA', 'EU', 'ASIA', 'OCE'] as const;
export const TIME_PERIODS = ['Daily', 'Weekly', 'Monthly', 'All-Time'] as const;

export const SEASON_INFO = {
  number: 3,
  name: 'Winter Championship',
  startDate: new Date('2024-12-01'),
  endDate: new Date('2025-02-28'),
  prizePool: 10000,
  totalPlayers: 45234,
};

export const CURRENT_USER_RANK = {
  rank: 1234,
  points: 2450,
  tier: 'Gold',
  nextTierPoints: 3000,
};

const usernames = [
  'ProGamer2024', 'EliteBuilder', 'ShadowStrike', 'NightHawk', 'BlazeMaster',
  'StormRider', 'ThunderBolt', 'IcePhoenix', 'FireDragon', 'DarkKnight',
  'SwiftNinja', 'CyberWolf', 'GhostReaper', 'SteelTitan', 'VortexKing',
  'NeonStar', 'CrimsonBlade', 'SilverArrow', 'GoldenEagle', 'DiamondCore',
  'RubyHunter', 'EmeraldSage', 'SapphireFox', 'OnyxPanther', 'JadeWarrior',
  'TitanSlayer', 'DragonMaster', 'PhoenixRise', 'StormBreaker', 'ShadowLord',
  'BlitzKrieg', 'ThunderStorm', 'IceQueen', 'FireLord', 'DarkMatter',
  'SwiftShadow', 'CyberPunk', 'GhostRider', 'SteelWolf', 'VortexBlade',
  'NeonBurst', 'CrimsonFury', 'SilverFang', 'GoldenPhoenix', 'DiamondEdge',
  'RubyStorm', 'EmeraldKnight', 'SapphireBlaze', 'OnyxShadow', 'JadePhoenix',
  'AlphaWolf', 'BetaStrike', 'GammaRay', 'DeltaForce', 'OmegaKing',
  'ZeroGravity', 'QuantumLeap', 'NovaStar', 'PulsarBeat', 'CosmicDust',
  'SolarFlare', 'LunarEclipse', 'StarDust', 'MeteorShower', 'CometTail',
  'AuroraLight', 'NebulaMist', 'GalaxyCore', 'SuperNova', 'BlackHole',
  'WhiteDwarf', 'RedGiant', 'BlueStar', 'GreenNebula', 'PurpleMist',
  'OrangeBlaze', 'YellowFlash', 'PinkThunder', 'TealWave', 'IndigoNight',
  'VioletStorm', 'MagentaFury', 'CyanBolt', 'LimeShock', 'CoralReef',
  'MidnightRider', 'DawnBreaker', 'TwilightKing', 'SunriseHero', 'SunsetLord',
  'MorningStrike', 'EveningShade', 'NoonShadow', 'DuskWalker', 'NightOwl',
  'WinterFrost', 'SpringBloom', 'SummerHeat', 'AutumnLeaf', 'SeasonKing',
];

const generateRankedPlayers = (): LeaderboardPlayer[] => {
  const players: LeaderboardPlayer[] = [];
  const tiers = ['Elite', 'Elite', 'Diamond', 'Diamond', 'Platinum', 'Platinum', 'Gold', 'Gold', 'Silver', 'Bronze'];
  const regions: typeof REGIONS[number][] = ['NA', 'EU', 'ASIA', 'OCE'];
  const gameModes: typeof GAME_MODES[number][] = ['Build', 'Zero Build', 'Box Fight', 'Zone Wars', 'Creative'];

  for (let i = 0; i < 100; i++) {
    const rank = i + 1;
    const tierIndex = Math.min(Math.floor(i / 10), tiers.length - 1);
    const basePoints = 5000 - (i * 35) + Math.floor(Math.random() * 20);
    const baseReward = rank <= 3 ? [500, 300, 200][rank - 1] : Math.max(10, 150 - (i * 1.2));

    players.push({
      rank,
      userId: `u${rank}`,
      username: usernames[i % usernames.length] + (i >= usernames.length ? `_${Math.floor(i / usernames.length)}` : ''),
      avatar: MOCK_AVATARS[i % MOCK_AVATARS.length],
      verified: rank <= 20 || Math.random() > 0.7,
      points: Math.max(100, basePoints),
      reward: Math.round(baseReward),
      tier: tiers[tierIndex],
      winRate: Math.round((85 - (i * 0.4) + Math.random() * 10) * 10) / 10,
      matches: Math.floor(300 - (i * 1.5) + Math.random() * 50),
      region: regions[i % regions.length],
      gameMode: gameModes[Math.floor(Math.random() * gameModes.length)],
    });
  }

  return players;
};

const generateCashPlayers = (): LeaderboardPlayer[] => {
  const players: LeaderboardPlayer[] = [];
  const regions: typeof REGIONS[number][] = ['NA', 'EU', 'ASIA', 'OCE'];
  const gameModes: typeof GAME_MODES[number][] = ['Build', 'Zero Build', 'Box Fight', 'Zone Wars', 'Creative'];

  for (let i = 0; i < 100; i++) {
    const rank = i + 1;
    const baseEarnings = 15000 - (i * 120) + Math.floor(Math.random() * 500);

    players.push({
      rank,
      userId: `cu${rank}`,
      username: usernames[(i + 25) % usernames.length] + (i >= usernames.length - 25 ? `_${Math.floor((i + 25) / usernames.length)}` : ''),
      avatar: MOCK_AVATARS[(i + 5) % MOCK_AVATARS.length],
      verified: rank <= 15 || Math.random() > 0.75,
      earnings: Math.max(100, baseEarnings).toLocaleString(),
      winRate: Math.round((88 - (i * 0.35) + Math.random() * 8) * 10) / 10,
      matches: Math.floor(500 - (i * 3) + Math.random() * 80),
      region: regions[(i + 1) % regions.length],
      gameMode: gameModes[Math.floor(Math.random() * gameModes.length)],
    });
  }

  return players;
};

export const MOCK_RANKED_PLAYERS: LeaderboardPlayer[] = generateRankedPlayers();
export const MOCK_CASH_PLAYERS: LeaderboardPlayer[] = generateCashPlayers();