export type TwitchStream = {
  id: string;
  title: string;
  thumbnail: string;
  viewerCount: number;
  startedAt: Date;
  streamer: {
    name: string;
    displayName: string;
    avatar: string;
    verified: boolean;
    twitchUrl: string;
  };
  gameMode: string;
  rankTier?: string;
  tags: string[];
};

export const GAME_MODES = ['Build', 'Zero Build', 'Box Fight', 'Zone Wars', 'Creative'] as const;
export const RANK_TIERS = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Elite'] as const;

// Mock data - will be replaced with real Twitch API data
export const MOCK_STREAMS: TwitchStream[] = [
  {
    id: 'stream1',
    title: 'Elite Ranked Grind - Road to #1 #Winalia',
    thumbnail: '/watch/thumb-01.jpg',
    viewerCount: 1245,
    startedAt: new Date(Date.now() - 3600000 * 2),
    streamer: {
      name: 'proplayer_ttv',
      displayName: 'ProPlayer_TTV',
      avatar: '/Avatars/Legendary/Drake.png',
      verified: true,
      twitchUrl: 'https://twitch.tv/proplayer_ttv',
    },
    gameMode: 'Build',
    rankTier: 'Elite',
    tags: ['Winalia', 'Ranked', 'Elite'],
  },
  {
    id: 'stream2',
    title: 'Diamond Ranked Grind | !discord !winalia #Winalia',
    thumbnail: '/watch/thumb-02.jpg',
    viewerCount: 856,
    startedAt: new Date(Date.now() - 3600000),
    streamer: {
      name: 'fortnitemaster',
      displayName: 'FortniteMaster',
      avatar: '/Avatars/Legendary/Messi.png',
      verified: true,
      twitchUrl: 'https://twitch.tv/fortnitemaster',
    },
    gameMode: 'Zero Build',
    rankTier: 'Diamond',
    tags: ['Winalia', 'Ranked', 'Diamond'],
  },
  {
    id: 'stream3',
    title: 'Box Fight Tournament Practice #Winalia',
    thumbnail: '/watch/thumb-03.jpg',
    viewerCount: 2341,
    startedAt: new Date(Date.now() - 3600000 * 3),
    streamer: {
      name: 'winaliaofficial',
      displayName: 'WinaliaOfficial',
      avatar: '/Avatars/Legendary/Eminem.png',
      verified: true,
      twitchUrl: 'https://twitch.tv/winaliaofficial',
    },
    gameMode: 'Box Fight',
    tags: ['Winalia', 'Tournament', 'BoxFight'],
  },
  {
    id: 'stream4',
    title: 'Teaching Build Mechanics | #Winalia Community',
    thumbnail: '/watch/thumb-04.jpg',
    viewerCount: 432,
    startedAt: new Date(Date.now() - 3600000 * 4),
    streamer: {
      name: 'coachingpro',
      displayName: 'CoachingPro',
      avatar: '/Avatars/Legendary/McGregor.png',
      verified: false,
      twitchUrl: 'https://twitch.tv/coachingpro',
    },
    gameMode: 'Build',
    tags: ['Winalia', 'Tutorial', 'Coaching'],
  },
  {
    id: 'stream5',
    title: 'Elite Ranked vs Top Players #Winalia',
    thumbnail: '/watch/thumb-05.jpg',
    viewerCount: 678,
    startedAt: new Date(Date.now() - 3600000 * 1.5),
    streamer: {
      name: 'elitegamer99',
      displayName: 'EliteGamer99',
      avatar: '/Avatars/Legendary/Neymar.png',
      verified: true,
      twitchUrl: 'https://twitch.tv/elitegamer99',
    },
    gameMode: 'Build',
    rankTier: 'Elite',
    tags: ['Winalia', 'Elite', 'Ranked'],
  },
  {
    id: 'stream6',
    title: 'Zero Build WinaMatch #Winalia Tournament',
    thumbnail: '/watch/thumb-06.jpg',
    viewerCount: 1534,
    startedAt: new Date(Date.now() - 3600000 * 0.5),
    streamer: {
      name: 'zerobuildking',
      displayName: 'ZeroBuildKing',
      avatar: '/Avatars/Legendary/LebronJames.png',
      verified: true,
      twitchUrl: 'https://twitch.tv/zerobuildking',
    },
    gameMode: 'Zero Build',
    tags: ['Winalia', 'Tournament', 'ZeroBuild'],
  },
  {
    id: 'stream7',
    title: 'Platinum Grind Session | #Winalia Ranked',
    thumbnail: '/watch/thumb-08.jpg',
    viewerCount: 289,
    startedAt: new Date(Date.now() - 3600000 * 2.5),
    streamer: {
      name: 'rankupgaming',
      displayName: 'RankUpGaming',
      avatar: '/Avatars/Legendary/Statham.png',
      verified: false,
      twitchUrl: 'https://twitch.tv/rankupgaming',
    },
    gameMode: 'Build',
    rankTier: 'Platinum',
    tags: ['Winalia', 'Ranked', 'Platinum'],
  },
];

export function formatStreamDuration(startedAt: Date): string {
  const hours = Math.floor((Date.now() - startedAt.getTime()) / 3600000);
  const minutes = Math.floor(((Date.now() - startedAt.getTime()) % 3600000) / 60000);
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

export function formatViews(views: number): string {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  }
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }
  return views.toString();
}

export function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  return `${weeks}w ago`;
}