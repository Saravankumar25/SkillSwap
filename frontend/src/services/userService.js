import api from './api';

/**
 * Get user profile
 */
export const getProfile = async () => {
  const response = await api.get('/users/profile');
  return response.data.data.user;
};

/**
 * Update user profile
 */
export const updateProfile = async (updates) => {
  const response = await api.put('/users/profile', updates);
  return response.data.data.user;
};

/**
 * Get user by ID
 */
export const getUserById = async (userId) => {
  const response = await api.get(`/users/${userId}`);
  return response.data.data.user;
};

/**
 * Search users by skills
 */
export const searchUsers = async (filters = {}) => {
  const response = await api.get('/users/search', { params: filters });
  return response.data.data;
};
