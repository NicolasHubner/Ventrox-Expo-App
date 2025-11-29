import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

import { env } from '@src/env';
import { useAuthStore } from '@src/store/authStore';
import { getAccessToken } from '@src/utils/authStorage';

const BASE_URL = env.BASE_API_URL;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    accept: 'application/json',
  },
});

export const authenticatedApiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    accept: 'application/json',
  },
});

authenticatedApiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const accessToken = await getAccessToken();

    if (!accessToken) {
      // Optionally throw an error if no token is available
      // This ensures authenticated routes fail fast if user is not logged in
      console.error(
        'Auth token missing from SecureStore when making request to:',
        config.url
      );
      throw new Error('Authentication token missing. User must be logged in.');
    }

    config.headers.Authorization = `Bearer ${accessToken}`;

    return config;
  },
  error => Promise.reject(error)
);

// Optional: Response interceptor for handling 401 errors and token refresh
authenticatedApiClient.interceptors.response.use(
  response => response,
  async error => {
    // Handle 401 Unauthorized errors
    if (error.response?.status === 401) {
      //TODO: Implement refresh token logic
      await useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);
