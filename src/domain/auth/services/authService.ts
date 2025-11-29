import type {
  ApiAuthResponse,
  ApiLoginRequest,
  ApiSignupRequest,
  ApiVerifyPhoneRequest,
  ApiUser,
} from '../entities/ApiTypes';

/**
 * Auth Service - API communication layer
 * Handles raw HTTP requests to the authentication API
 */

// Mock API base URL - replace with your actual API
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.wage.app';

export const authService = {
  /**
   * Login user with email and password
   */
  login: async (credentials: ApiLoginRequest): Promise<ApiAuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    return response.json();
  },

  /**
   * Sign up new user
   */
  signup: async (data: ApiSignupRequest): Promise<ApiAuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Signup failed');
    }

    return response.json();
  },

  /**
   * Verify phone number with code
   */
  verifyPhone: async (
    data: ApiVerifyPhoneRequest
  ): Promise<{ success: boolean }> => {
    const response = await fetch(`${API_BASE_URL}/auth/verify-phone`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Phone verification failed');
    }

    return response.json();
  },

  /**
   * Logout user
   */
  logout: async (refreshToken: string): Promise<void> => {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
  },

  /**
   * Refresh access token
   */
  refreshToken: async (refreshToken: string): Promise<ApiAuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    if (!response.ok) {
      throw new Error('Token refresh failed');
    }

    return response.json();
  },

  /**
   * Get current authenticated user
   */
  getCurrentUser: async (): Promise<ApiUser> => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      // TODO: Add authorization header with token
    });

    if (!response.ok) {
      throw new Error('Failed to fetch current user');
    }

    return response.json();
  },
};
