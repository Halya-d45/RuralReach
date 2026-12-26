import axios from 'axios';

/**
 * Centralized Axios API configuration for RuralReach.
 *
 * Backend Integration (Member 2):
 * 1. Create a `.env` file in `frontend/` based on `.env.example`.
 * 2. Set `VITE_API_BASE_URL=http://localhost:5000/api` (or deployed URL).
 * 3. Set `VITE_USE_MOCK_DATA=false`.
 */
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim();
export const USE_MOCK_DATA =
  import.meta.env.VITE_USE_MOCK_DATA !== 'false' || !API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL || '/api',
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach auth token automatically once backend authentication is connected
api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem('ruralreach_auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // Ignore storage errors
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Normalize common network/server errors for user-friendly display
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject(
        new Error('Network unavailable. Check your internet connection or use Offline Access.')
      );
    }
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      `Request failed (${error.response.status}).`;
    return Promise.reject(new Error(message));
  }
);

export default api;

