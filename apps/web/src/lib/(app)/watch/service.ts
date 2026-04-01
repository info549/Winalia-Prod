/**
 * Watch Service
 * API functions for live streams with Twitch integration
 */

import type { WatchFilters, LiveStream, StreamerInfo, StreamRankTier, StreamGameMode } from './types';
import type { TwitchStream } from '@/data/mocks/watchMocks';
import { fetchTwitchStreams, fetchTwitchUsers, getThumbnailUrl, getTwitchStreamUrl } from './twitchApi';

export interface WatchData {
  streams: TwitchStream[];
  totalViewers: number;
  liveCount: number;
}

/**
 * Parse game mode from stream title or tags
 */
function parseGameMode(title: string, tags: string[]): StreamGameMode {
  const text = (title + ' ' + tags.join(' ')).toLowerCase();
  
  if (text.includes('zero build') || text.includes('nobuild')) return 'Zero Build';
  if (text.includes('box fight') || text.includes('boxfight')) return 'Box Fight';
  if (text.includes('zone wars') || text.includes('zonewars')) return 'Zone Wars';
  if (text.includes('creative')) return 'Creative';
  
  return 'Build'; // Default
}

/**
 * Parse rank tier from stream title or tags
 */
function parseRankTier(title: string, tags: string[]): StreamRankTier | undefined {
  const text = (title + ' ' + tags.join(' ')).toLowerCase();
  
  if (text.includes('bronze')) return 'Bronze';
  if (text.includes('silver')) return 'Silver';
  if (text.includes('gold')) return 'Gold';
  if (text.includes('platinum')) return 'Platinum';
  if (text.includes('diamond')) return 'Diamond';
  if (text.includes('elite')) return 'Elite';
  
  return undefined;
}

/**
 * Fetch live streams from Twitch API with #winalia filter
 */
export async function getStreams(filters?: WatchFilters): Promise<WatchData> {
  // Check if Twitch credentials are configured
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;
  
  if (!clientId || !clientSecret) {
    throw new Error('Twitch API credentials not configured. Please set TWITCH_CLIENT_ID and TWITCH_CLIENT_SECRET environment variables.');
  }

  try {
    // Fetch streams from Twitch API
    const twitchStreams = await fetchTwitchStreams();
    
    if (twitchStreams.length === 0) {
      console.log('[WatchService] No #winalia streams found on Twitch');
      return { streams: [], totalViewers: 0, liveCount: 0 };
    }

    // Get unique user IDs to fetch avatars
    const userIds = [...new Set(twitchStreams.map(s => s.user_id))];
    const avatarMap = await fetchTwitchUsers(userIds);

    // Transform Twitch data to our format
    const streams = twitchStreams.map(stream => {
      const thumbnailUrl = getThumbnailUrl(stream.thumbnail_url, 440, 248);
      
      return {
        id: stream.id,
        title: stream.title,
        thumbnail: thumbnailUrl,
        viewerCount: stream.viewer_count,
        startedAt: new Date(stream.started_at),
        streamer: {
          name: stream.user_login,
          displayName: stream.user_name,
          avatar: avatarMap.get(stream.user_id) || '',
          verified: stream.tags.includes('verified') || stream.tags.includes('partner'),
          twitchUrl: getTwitchStreamUrl(stream.user_login),
        },
        gameMode: parseGameMode(stream.title, stream.tags),
        rankTier: parseRankTier(stream.title, stream.tags),
        tags: stream.tags,
      };
    });

    // Apply client-side filters
    let filteredStreams = [...streams];

    if (filters?.search) {
      const query = filters.search.toLowerCase();
      filteredStreams = filteredStreams.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.streamer.displayName.toLowerCase().includes(query)
      );
    }

    if (filters?.gameMode && filters.gameMode !== 'All') {
      filteredStreams = filteredStreams.filter((s) => s.gameMode === filters.gameMode);
    }

    if (filters?.rankTier && filters.rankTier !== 'All') {
      filteredStreams = filteredStreams.filter((s) => s.rankTier === filters.rankTier);
    }

    const totalViewers = filteredStreams.reduce((sum, s) => sum + s.viewerCount, 0);

    return {
      streams: filteredStreams,
      totalViewers,
      liveCount: filteredStreams.length,
    };
  } catch (error) {
    console.error('[WatchService] Error fetching streams:', error);
    // Return empty data on error - no mock fallback
    return { streams: [], totalViewers: 0, liveCount: 0 };
  }
}

/**
 * Format viewer count for display
 */
export function formatViewerCount(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
}

/**
 * Get Twitch stream URL for redirect
 */
export function getStreamRedirectUrl(stream: TwitchStream): string {
  // If stream has twitchUrl from API, use it
  if (stream.streamer.twitchUrl) {
    return stream.streamer.twitchUrl;
  }
  
  // Fallback: construct URL from streamer name
  const username = stream.streamer.name.toLowerCase().replace(/\s+/g, '');
  return `https://twitch.tv/${username}`;
}