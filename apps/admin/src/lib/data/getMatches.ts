/**
 * Server helper — Matches
 * Single source of truth for match data fetching.
 */
import { mockMatches } from '@/data/mockData';
import type { Match } from '@/types';

export function getMatches(): Match[] {
  return mockMatches;
}

export function getMatchById(id: string): Match | undefined {
  return mockMatches.find(m => m.id === id);
}