import api from './api';

/**
 * Get all projects with filters
 */
export const getAllProjects = async (filters = {}) => {
  const response = await api.get('/projects', { params: filters });
  return response.data.data;
};

/**
 * Get project by ID
 */
export const getProjectById = async (projectId) => {
  const response = await api.get(`/projects/${projectId}`);
  return response.data.data.project;
};

/**
 * Create new project
 */
export const createProject = async (projectData) => {
  const response = await api.post('/projects', projectData);
  return response.data.data.project;
};

/**
 * Update project
 */
export const updateProject = async (projectId, updates) => {
  const response = await api.put(`/projects/${projectId}`, updates);
  return response.data.data.project;
};

/**
 * Delete project
 */
export const deleteProject = async (projectId) => {
  const response = await api.delete(`/projects/${projectId}`);
  return response.data;
};

/**
 * Get user's own projects
 */
export const getMyProjects = async () => {
  const response = await api.get('/projects/my-projects');
  return response.data.data;
};
