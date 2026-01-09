import axios from 'axios';

/**
 * Axios instance
 */
const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  withCredentials: true
});

/**
 * Attach access token to every request
 */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only reject if truly an error
    if (!error.response) {
      return Promise.reject(error);
    }

    if (error.response.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);


export default api;
