// TODO: Re-add when auth providers are restored
type SocialProvider = 'google' | 'discord' | 'twitter' | 'twitch';

export type UserSocial = {
  provider: string; // Will be standardized to lowercase provider keys in future migration
  account: string;
  url?: string;
};

export type UserProfile = {
  id: string;
  username: string;
  email: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
  country: string | null;
  platform: string | null;
  region: string | null;
  dateOfBirth: string | null;
  level: number;
  experiencePoints: number;
  winRate: number;
  totalMatches: number;
  totalEarnings: number;
  rankProgress: number;
  referralCode: string;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
  // Old fields for backward compatibility
  countryFlag: string | null;
  epicUsername: string | null;
  socials: UserSocial[];
  nameColor?: string;
  decoration?: string;
  joinedAt: string;
  location?: string;
};

export type ProfileUpdateInput = {
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  country?: string;
  platform?: string;
  region?: string;
};

export type ProfileStats = {
  winRate: number;
  totalMatches: number;
  totalEarnings: number;
  wins: number;
  losses: number;
  currentStreak: number;
  bestStreak: number;
};

export type ProfileMatchHistory = {
  id: string;
  type: string;
  opponent: string;
  result: 'win' | 'loss';
  reward: number;
  date: string;
};

export type ProfileSettings = {
  privacyLevel: 'public' | 'friends' | 'private';
  showOnlineStatus: boolean;
  showMatchHistory: boolean;
  showEarnings: boolean;
  allowFriendRequests: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
};

export type ProfileSocial = {
  id: string;
  platform: string;
  url: string;
  verified: boolean;
};

export type ProfileAchievement = {
  id: string;
  achievementId: string;
  title: string;
  description: string;
  iconUrl: string | null;
  completed: boolean;
  progress: number;
  total: number;
  unlockedAt: string | null;
};

export type ProfileDataState = {
  data: UserProfile | null;
  isLoading: boolean;
  error: string | null;
};

export type UpdateProfilePayload = Partial<Omit<UserProfile, 'id' | 'email' | 'createdAt' | 'updatedAt' | 'referralCode'>>;