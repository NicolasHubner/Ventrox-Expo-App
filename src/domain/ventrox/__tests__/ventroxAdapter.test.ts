import { ventroxAdapter } from '../adapters/ventroxAdapter';
import type { ApiVentrox, ApiVentroxStats } from '../entities/ApiTypes';
import { VentroxStatus, VentroxType } from '../entities/Ventrox';

describe('ventroxAdapter', () => {
  describe('toVentrox', () => {
    it('should convert API ventrox to domain Ventrox entity', () => {
      const apiVentrox: ApiVentrox = {
        ventrox_id: '123',
        user_id: 'user-456',
        amount: 50,
        currency: 'USD',
        status: 'approved',
        type: 'match',
        description: 'Completed match challenge',
        created_at: '2024-01-01T00:00:00Z',
        paid_at: '2024-01-02T00:00:00Z',
      };

      const result = ventroxAdapter.toVentrox(apiVentrox);

      expect(result).toEqual({
        id: '123',
        userId: 'user-456',
        amount: 50,
        currency: 'USD',
        status: VentroxStatus.APPROVED,
        type: VentroxType.MATCH,
        description: 'Completed match challenge',
        createdAt: new Date('2024-01-01T00:00:00Z'),
        paidAt: new Date('2024-01-02T00:00:00Z'),
      });
    });

    it('should handle missing paid_at date', () => {
      const apiVentrox: ApiVentrox = {
        ventrox_id: '123',
        user_id: 'user-456',
        amount: 50,
        currency: 'USD',
        status: 'pending',
        type: 'referral',
        description: 'Referral bonus',
        created_at: '2024-01-01T00:00:00Z',
      };

      const result = ventroxAdapter.toVentrox(apiVentrox);

      expect(result.paidAt).toBeUndefined();
      expect(result.status).toBe(VentroxStatus.PENDING);
    });
  });

  describe('toVentroxStats', () => {
    it('should convert API ventrox stats to domain VentroxStats entity', () => {
      const apiStats: ApiVentroxStats = {
        total_earned: 1000,
        pending_amount: 200,
        paid_amount: 800,
        currency: 'USD',
      };

      const result = ventroxAdapter.toVentroxStats(apiStats);

      expect(result).toEqual({
        totalEarned: 1000,
        pendingAmount: 200,
        paidAmount: 800,
        currency: 'USD',
      });
    });
  });

  describe('toApiCreateVentroxRequest', () => {
    it('should convert CreateVentroxRequest to API request format', () => {
      const data = {
        userId: 'user-123',
        amount: 75,
        type: VentroxType.BONUS,
        description: 'Signup bonus',
      };

      const result = ventroxAdapter.toApiCreateVentroxRequest(data);

      expect(result).toEqual({
        user_id: 'user-123',
        amount: 75,
        type: 'bonus',
        description: 'Signup bonus',
      });
    });
  });

  describe('toVentroxList', () => {
    it('should convert array of API ventroxs to domain Ventrox entities', () => {
      const apiVentroxs: ApiVentrox[] = [
        {
          ventrox_id: '1',
          user_id: 'user-456',
          amount: 50,
          currency: 'USD',
          status: 'paid',
          type: 'match',
          description: 'Match 1',
          created_at: '2024-01-01T00:00:00Z',
        },
        {
          ventrox_id: '2',
          user_id: 'user-456',
          amount: 100,
          currency: 'USD',
          status: 'pending',
          type: 'referral',
          description: 'Referral bonus',
          created_at: '2024-01-02T00:00:00Z',
        },
      ];

      const result = ventroxAdapter.toVentroxList(apiVentroxs);

      expect(result).toHaveLength(2);
      expect(result[0].id).toBe('1');
      expect(result[1].id).toBe('2');
    });
  });
});
