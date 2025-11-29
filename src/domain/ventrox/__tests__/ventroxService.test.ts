import type { ApiVentrox, ApiVentroxListResponse } from '../entities/ApiTypes';
import { ventroxService } from '../services/ventroxService';

// Mock fetch
global.fetch = jest.fn();

describe('ventroxService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getUserVentroxs', () => {
    it('should fetch user ventroxs successfully', async () => {
      const mockResponse: ApiVentroxListResponse = {
        ventroxs: [
          {
            ventrox_id: '1',
            user_id: 'user-123',
            amount: 50,
            currency: 'USD',
            status: 'paid',
            type: 'match',
            description: 'Match completed',
            created_at: '2024-01-01T00:00:00Z',
          },
        ],
        total: 1,
        page: 1,
        limit: 10,
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await ventroxService.getUserVentroxs('user-123', 1, 10);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/ventroxs/user/user-123?page=1&limit=10'),
        expect.objectContaining({
          method: 'GET',
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('should throw error on failed request', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      await expect(ventroxService.getUserVentroxs('user-123')).rejects.toThrow(
        'Failed to fetch user ventroxs'
      );
    });
  });

  describe('getVentroxStats', () => {
    it('should fetch ventrox stats successfully', async () => {
      const mockStats = {
        total_earned: 1000,
        pending_amount: 200,
        paid_amount: 800,
        currency: 'USD',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockStats,
      });

      const result = await ventroxService.getVentroxStats('user-123');

      expect(result).toEqual(mockStats);
    });
  });

  describe('createVentrox', () => {
    it('should create ventrox successfully', async () => {
      const mockVentrox: ApiVentrox = {
        ventrox_id: '123',
        user_id: 'user-123',
        amount: 50,
        currency: 'USD',
        status: 'pending',
        type: 'match',
        description: 'New ventrox',
        created_at: '2024-01-01T00:00:00Z',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockVentrox,
      });

      const result = await ventroxService.createVentrox({
        user_id: 'user-123',
        amount: 50,
        type: 'match',
        description: 'New ventrox',
      });

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/ventroxs'),
        expect.objectContaining({
          method: 'POST',
        })
      );
      expect(result).toEqual(mockVentrox);
    });
  });

  describe('updateVentroxStatus', () => {
    it('should update ventrox status successfully', async () => {
      const mockVentrox: ApiVentrox = {
        ventrox_id: '123',
        user_id: 'user-123',
        amount: 50,
        currency: 'USD',
        status: 'approved',
        type: 'match',
        description: 'Updated ventrox',
        created_at: '2024-01-01T00:00:00Z',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockVentrox,
      });

      const result = await ventroxService.updateVentroxStatus('123', 'approved');

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/ventroxs/123/status'),
        expect.objectContaining({
          method: 'PATCH',
        })
      );
      expect(result.status).toBe('approved');
    });
  });
});
