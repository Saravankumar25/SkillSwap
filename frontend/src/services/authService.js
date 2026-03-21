import api from './api';

/**
 * Exchange Firebase ID token for JWT
 */
export const exchangeToken = async (idToken, profileData = null) => {
  const response = await api.post('/auth/exchange-token', {
    idToken,
    profileData,
  });
  return response.data.data;
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data.data.user;
};

/**
 * Logout (client-side)
 */
export const logout = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};
