export interface LeaderboardEntry {
  userId: string;
  name: string;
  score: number;
  rank: number;
}

export interface Leaderboard {
  id: string;
  groupId: string;
  rankings: LeaderboardEntry[];
  computedAt: string;
  updatedAt: string;
}
