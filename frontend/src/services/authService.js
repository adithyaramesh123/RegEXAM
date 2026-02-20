import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important for session cookies
  headers: {
    'Content-Type': 'application/json'
  }
});

// Auth API calls
const authService = {
  register: (userData) => {
    return api.post('/api/auth/register', userData);
  },

  login: (email, password) => {
    return api.post('/api/auth/login', { email, password });
  },

  logout: () => {
    return api.post('/api/auth/logout');
  },

  getCurrentUser: () => {
    return api.get('/api/auth/me');
  }
};

export default authService;
