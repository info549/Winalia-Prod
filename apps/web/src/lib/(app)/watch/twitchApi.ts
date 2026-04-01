/**
 * Twitch API Service
 * Fetches live streams from Twitch with #winalia hashtag
 * 
 * Note: Requires TWITCH_CLIENT_ID and TWITCH_CLIENT_SECRET environment variables
 * For production, you should store these in your deployment platform
 */

// Twitch API response types
interface TwitchStreamResponse {
  data: TwitchStreamData[];
  pagination?: { cursor?: string };
}

interface TwitchStreamData {
  id: string;
  user_id: string;
  user_login: string;
  user_name: string;
  game_id: string;
  game_name: string;
  type: 'live' | '';
  title: string;
  viewer_count: number;
  started_at: string;
  language: string;
  thumbnail_url: string;
  tag_ids: string[];
  tags: string[];
  is_mature: boolean;
}

interface TwitchUserResponse {
  data: {
    id: string;
    login: string;
    display_name: string;
    type: string;
    broadcaster_type: string;
    description: string;
    profile_image_url: string;
    offline_image_url: string;
    view_count: number;
    created_at: string;
  }[];
}

// App access token for server-side API calls
let accessToken: string | null = null;
let tokenExpiresAt: number = 0;

/**
 * Get OAuth access token from Twitch
 */
async function getAccessToken(): Promise<string> {
  // Return cached token if still valid
  if (accessToken && Date.now() < tokenExpiresAt) {
    return accessToken;
  }

  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('Twitch credentials not configured');
  }

  const response = await fetch(
    'https://id.twitch.tv/oauth2/token',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'client_credentials',
      }),
    }
  );

  if (!response.ok) {
    const errorBody = await response.text();
    console.error('[TwitchAPI] Token error response:', errorBody);
    throw new Error(`Failed to get Twitch access token: ${response.status} - ${errorBody}`);
  }

  const data = await response.json();
  const newToken: string = data.access_token;
  accessToken = newToken;
  tokenExpiresAt = Date.now() + (data.expires_in * 1000);

  return newToken;
}

/**
 * Fetch streams from Twitch API
 */
export async function fetchTwitchStreams(gameName?: string): Promise<TwitchStreamData[]> {
  try {
    const token = await getAccessToken();
    const clientId = process.env.TWITCH_CLIENT_ID;

    if (!clientId) {
      throw new Error('TWITCH_CLIENT_ID not configured');
    }

    // Build query params
    const params = new URLSearchParams();
    
    // Filter for Fortnite game (ID: 33214) - most common for winalia
    // You can change this or make it dynamic
    params.append('game_id', '33214'); // Fortnite
    params.append('type', 'live');
    params.append('first', '100'); // Max results

    const response = await fetch(
      `https://api.twitch.tv/helix/streams?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Client-Id': clientId,
        },
        next: { revalidate: 60 }, // Revalidate every 60 seconds
      }
    );

    if (!response.ok) {
      throw new Error(`Twitch API error: ${response.status}`);
    }

    const data: TwitchStreamResponse = await response.json();
    
    // Filter streams that have #winalia in title or tags
    const winaliaStreams = data.data.filter(stream => {
      const title = stream.title.toLowerCase();
      const tags = stream.tags.map(t => t.toLowerCase());
      
      return title.includes('#winalia') || 
             title.includes('winalia') ||
             tags.some(tag => tag.includes('winalia'));
    });

    return winaliaStreams;
  } catch (error) {
    console.error('[TwitchAPI] Error fetching streams:', error);
    return [];
  }
}

/**
 * Fetch user profile images for streamers
 */
export async function fetchTwitchUsers(userIds: string[]): Promise<Map<string, string>> {
  if (userIds.length === 0) return new Map();

  try {
    const token = await getAccessToken();
    const clientId = process.env.TWITCH_CLIENT_ID;

    if (!clientId) {
      throw new Error('TWITCH_CLIENT_ID not configured');
    }

    // Twitch API allows up to 100 user IDs per request
    const params = new URLSearchParams();
    userIds.forEach(id => params.append('id', id));

    const response = await fetch(
      `https://api.twitch.tv/helix/users?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Client-Id': clientId,
        },
        next: { revalidate: 300 }, // Cache for 5 minutes
      }
    );

    if (!response.ok) {
      throw new Error(`Twitch API error: ${response.status}`);
    }

    const data: TwitchUserResponse = await response.json();
    
    const avatarMap = new Map<string, string>();
    data.data.forEach(user => {
      avatarMap.set(user.id, user.profile_image_url);
    });

    return avatarMap;
  } catch (error) {
    console.error('[TwitchAPI] Error fetching users:', error);
    return new Map();
  }
}

/**
 * Generate Twitch stream URL for redirect
 */
export function getTwitchStreamUrl(username: string): string {
  return `https://twitch.tv/${username.toLowerCase()}`;
}

/**
 * Transform Twitch thumbnail URL to desired size
 */
export function getThumbnailUrl(thumbnailUrl: string, width = 440, height = 248): string {
  return thumbnailUrl
    .replace('{width}', width.toString())
    .replace('{height}', height.toString());
}
