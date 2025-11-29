import type {
  ApiVentrox,
  ApiVentroxStats,
  ApiCreateVentroxRequest,
  ApiVentroxListResponse,
} from '../entities/ApiTypes';

/**
 * Ventrox Service - API communication layer
 * Handles raw HTTP requests to the ventrox API
 */

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.ventrox.app';

export const ventroxService = {
  /**
   * Get ventroxs for a user
   */
  getUserVentroxs: async (
    userId: string,
    page = 1,
    limit = 10
  ): Promise<ApiVentroxListResponse> => {
    const response = await fetch(
      `${API_BASE_URL}/ventroxs/user/${userId}?page=${page}&limit=${limit}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        // TODO: Add authorization header
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch user ventroxs');
    }

    return response.json();
  },

  /**
   * Get ventrox by ID
   */
  getVentroxById: async (ventroxId: string): Promise<ApiVentrox> => {
    const response = await fetch(`${API_BASE_URL}/ventroxs/${ventroxId}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch ventrox');
    }

    return response.json();
  },

  /**
   * Get ventrox statistics for a user
   */
  getVentroxStats: async (userId: string): Promise<ApiVentroxStats> => {
    const response = await fetch(`${API_BASE_URL}/ventroxs/user/${userId}/stats`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch ventrox stats');
    }

    return response.json();
  },

  /**
   * Create a new ventrox
   */
  createVentrox: async (data: ApiCreateVentroxRequest): Promise<ApiVentrox> => {
    const response = await fetch(`${API_BASE_URL}/ventroxs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create ventrox');
    }

    return response.json();
  },

  /**
   * Update ventrox status
   */
  updateVentroxStatus: async (
    ventroxId: string,
    status: string
  ): Promise<ApiVentrox> => {
    const response = await fetch(`${API_BASE_URL}/ventroxs/${ventroxId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      throw new Error('Failed to update ventrox status');
    }

    return response.json();
  },
};
