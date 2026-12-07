import api, { TOKEN_STORAGE_KEY } from './api';

export const getStoredToken = () => localStorage.getItem(TOKEN_STORAGE_KEY);

export const setStoredToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  }
};

export const clearStoredToken = () => {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
};

export const extractApiErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.code === 'ECONNABORTED') {
    return 'Request timed out. Please check your connection and try again.';
  }
  if (error?.request && !error?.response) {
    return 'Unable to reach the server. Make sure the DailyMate backend is running.';
  }
  return error?.message || fallback;
};

/**
 * POST /api/auth/register
 * Required fields: { name, email, password }
 * Returns: { success, message, token, user }
 */
export const registerUser = async ({ name, email, password }) => {
  const response = await api.post('/api/auth/register', {
    name: name.trim(),
    email: email.trim(),
    password,
  });
  return response.data;
};

/**
 * POST /api/auth/login
 * Required fields: { email, password }
 * Returns: { success, message, token, user }
 */
export const loginUser = async ({ email, password }) => {
  const response = await api.post('/api/auth/login', {
    email: email.trim(),
    password,
  });
  return response.data;
};

/**
 * GET /api/auth/me
 * Protected via Authorization: Bearer <token>
 * Returns: { success, user }
 */
export const fetchCurrentUser = async () => {
  const response = await api.get('/api/auth/me');
  return response.data;
};
