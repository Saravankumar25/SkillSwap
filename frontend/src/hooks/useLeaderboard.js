import { useState, useEffect } from 'react';
import * as leaderboardService from '../services/leaderboardService';

export const useLeaderboard = (limit = 50) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await leaderboardService.getLeaderboard(limit);
      setLeaderboard(data.data || data.leaderboard || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch leaderboard');
      console.error('Error fetching leaderboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserRank = async () => {
    try {
      const data = await leaderboardService.getUserRank();
      setUserRank(data.data || data);
    } catch (err) {
      console.error('Error fetching user rank:', err);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
    fetchUserRank();
  }, [limit]);

  return { leaderboard, userRank, loading, error, refetch: fetchLeaderboard };
};
