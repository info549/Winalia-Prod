/**
 * Server helper — Users
 * Single source of truth for user data fetching.
 * Replace mock imports with API/Supabase calls when ready.
 */
import { mockUsers, mockUserHistories } from '@/data/mockData';
import type { User, UserHistory } from '@/types';

export function getUsers(): User[] {
  return mockUsers;
}

export function getUserHistories(): Record<string, UserHistory> {
  return mockUserHistories;
}

export function getUserById(id: string): User | undefined {
  return mockUsers.find(u => u.id === id);
}

export function getUserHistory(userId: string): UserHistory | null {
  return mockUserHistories[userId] || null;
}