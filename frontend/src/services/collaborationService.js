import api from './api';

/**
 * Apply to collaborate on a project
 */
export const applyToProject = async (applicationData) => {
  const response = await api.post('/collaborations/apply', applicationData);
  return response.data.data.collaboration;
};

/**
 * Get all applications for a project (owner only)
 */
export const getProjectApplications = async (projectId) => {
  const response = await api.get(`/collaborations/project/${projectId}`);
  return response.data.data;
};

/**
 * Get user's own applications
 */
export const getMyApplications = async () => {
  const response = await api.get('/collaborations/my-applications');
  return response.data.data;
};

/**
 * Accept collaboration (owner only)
 */
export const acceptCollaboration = async (collaborationId) => {
  const response = await api.put(`/collaborations/${collaborationId}/accept`);
  return response.data.data.collaboration;
};

/**
 * Reject collaboration (owner only)
 */
export const rejectCollaboration = async (collaborationId) => {
  const response = await api.put(`/collaborations/${collaborationId}/reject`);
  return response.data.data.collaboration;
};

/**
 * Award points (owner only)
 */
export const awardPoints = async (collaborationId, points) => {
  const response = await api.post(
    `/collaborations/${collaborationId}/award-points`,
    { points }
  );
  return response.data.data.collaboration;
};

/**
 * Withdraw application (applicant only)
 */
export const withdrawApplication = async (collaborationId) => {
  const response = await api.put(`/collaborations/${collaborationId}/withdraw`);
  return response.data.data.collaboration;
};
