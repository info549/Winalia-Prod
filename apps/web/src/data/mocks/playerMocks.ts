/**
 * Player Mock Data
 * Mock data for player search and selection
 * TODO: Replace with Supabase queries
 */

import type { PlayerProfile } from '@/lib/(app)/teams/types';

export const MOCK_AVATARS = [
  '/Avatars/Legendary/Drake.png',
  '/Avatars/Legendary/Messi.png',
  '/Avatars/Legendary/Eminem.png',
  '/Avatars/Legendary/McGregor.png',
  '/Avatars/Legendary/Neymar.png',
  '/Avatars/Legendary/LebronJames.png',
  '/Avatars/Legendary/Holland.png',
  '/Avatars/Legendary/Statham.png',
  '/Avatars/Legendary/Shakira.png',
  '/Avatars/Legendary/Einstein.png',
  '/Avatars/Legendary/Brady.png',
  '/Avatars/Legendary/Jake Paul.png',
  '/Avatars/Legendary/Kendrick Lamar.png',
  '/Avatars/Legendary/Dicaprio.png',
  '/Avatars/Legendary/Stark.png',
];

export interface GiftRecipient {
  id: number;
  username: string;
  avatar: string;
}

export const MOCK_GIFT_RECIPIENTS: GiftRecipient[] = [
  { id: 1, username: 'Player123', avatar: '🎮' },
  { id: 2, username: 'GamerPro', avatar: '🎯' },
  { id: 3, username: 'SnipeKing', avatar: '👑' },
  { id: 4, username: 'BattleAce', avatar: '⚔️' },
  { id: 5, username: 'VictoryRush', avatar: '🏆' },
];

export const MOCK_PLAYER_PROFILES: PlayerProfile[] = [
  { id: 1, name: 'Alex Mercer', username: 'alexm', avatar: '/Avatars/Legendary/Drake.png', role: 'Captain' },
  { id: 2, name: 'Jordan Lee', username: 'jlee', avatar: '/Avatars/Legendary/Messi.png', role: 'Co-Leader' },
  { id: 3, name: 'Mia Chen', username: 'miac', avatar: '/Avatars/Legendary/Eminem.png', role: 'Support' },
  { id: 4, name: 'Riley Stone', username: 'rstone', avatar: '/Avatars/Legendary/McGregor.png', role: 'Fragger' },
  { id: 5, name: 'Samir Khan', username: 'samirk', avatar: '/Avatars/Legendary/Neymar.png', role: 'IGL' },
  { id: 6, name: 'Lena Park', username: 'lpark', avatar: '/Avatars/Legendary/LebronJames.png', role: 'Flex' },
];