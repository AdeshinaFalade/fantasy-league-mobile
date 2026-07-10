import { apiClient } from '../../../services/apiClient';
import { Leaderboard } from '../types';

export const leaderboardApi = {
  byGroup: async (groupId: string): Promise<Leaderboard> => {
    const response = await apiClient.get<Leaderboard>(`/leaderboard/${groupId}`);
    return response.data;
  },
};
