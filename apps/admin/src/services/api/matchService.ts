import apiClient from './client';
import { Match } from '@/types';

export class MatchService {
  async getAll(params?: { page?: number; status?: string }): Promise<{ matches: Match[]; total: number }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.status) queryParams.append('status', params.status);
    const response = await apiClient.get<{ matches: Match[]; total: number }>(`/matches?${queryParams.toString()}`);
    return response.data;
  }

  async getById(matchId: string): Promise<Match> {
    const response = await apiClient.get<Match>(`/matches/${matchId}`);
    return response.data;
  }

  async cancel(matchId: string, reason: string): Promise<Match> {
    const response = await apiClient.post<Match>(`/matches/${matchId}/cancel`, { reason });
    return response.data;
  }
}

export const matchService = new MatchService();