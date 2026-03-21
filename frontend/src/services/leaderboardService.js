import api from './api';

/**
 * Get leaderboard
 */
export const getLeaderboard = async (filters = {}) => {
  const response = await api.get('/leaderboard', { params: filters });
  return response.data.data;
};

/**
 * Get current user's rank
 */
export const getMyRank = async () => {
  const response = await api.get('/leaderboard/me');
  return response.data.data;
};
