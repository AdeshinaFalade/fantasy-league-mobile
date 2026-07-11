import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useSocket } from '../../../services/socketContext';
import { leaderboardQueryKeys } from './useLeaderboard';

export const useLeaderboardSocket = (groupId: string | null) => {
  const { socket, isConnected } = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!socket || !isConnected || !groupId) {
      return;
    }

    console.log(`[Socket] Joining group room: ${groupId}`);
    
    // Join the group room on the backend
    socket.emit('joinGroup', { groupId });

    // Listen to real-time updates
    const handleLeaderboardUpdate = (updatedRankings: any) => {
      console.log(`[Socket] Received leaderboardUpdated for group: ${groupId}`, updatedRankings);
      
      // Invalidate the leaderboard query cache so React Query re-fetches the latest standings
      queryClient.invalidateQueries({
        queryKey: leaderboardQueryKeys.leaderboard(groupId),
      });
    };

    socket.on('leaderboardUpdated', handleLeaderboardUpdate);

    return () => {
      console.log(`[Socket] Cleaning up listeners for group room: ${groupId}`);
      socket.off('leaderboardUpdated', handleLeaderboardUpdate);
    };
  }, [socket, isConnected, groupId, queryClient]);

  return { isConnected };
};
