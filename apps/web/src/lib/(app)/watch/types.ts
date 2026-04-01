/**
 * Watch Types
 * Shared types for live streams and watch functionality
 */

export type StreamGameMode = 'Build' | 'Zero Build' | 'Box Fight' | 'Zone Wars' | 'Creative';
export type StreamRankTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Elite';

export interface StreamerInfo {
  id: string;
  displayName: string;
  avatar: string;
  isVerified: boolean;
  rank?: StreamRankTier;
}

export interface LiveStream {
  id: string;
  title: string;
  streamer: StreamerInfo;
  viewerCount: number;
  thumbnailUrl: string;
  gameMode: StreamGameMode;
  rankTier?: StreamRankTier;
  isLive: boolean;
  startedAt: string;
  language: string;
  tags: string[];
}

export interface WatchFilters {
  search?: string;
  gameMode?: StreamGameMode | 'All';
  rankTier?: StreamRankTier | 'All';
}

export interface WatchData {
  streams: LiveStream[];
  totalViewers: number;
  liveCount: number;
}