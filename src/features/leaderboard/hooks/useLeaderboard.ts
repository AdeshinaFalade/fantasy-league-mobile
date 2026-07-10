import { useQuery } from '@tanstack/react-query';
import { leaderboardApi } from '../api/leaderboardApi';

export const leaderboardQueryKeys = {
  leaderboard: (groupId: string) => ['leaderboard', groupId] as const,
};

export const useLeaderboard = (groupId: string) => {
  const query = useQuery({
    queryKey: leaderboardQueryKeys.leaderboard(groupId),
    queryFn: () => leaderboardApi.byGroup(groupId),
    enabled: !!groupId,
  });

  return {
    leaderboard: query.data,
    rankings: query.data?.rankings ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
};
