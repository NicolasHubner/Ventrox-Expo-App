import { useQuery } from '@tanstack/react-query';

import { ventroxAdapter } from '../adapters/ventroxAdapter';
import type { VentroxStats } from '../entities/Ventrox';
import { ventroxService } from '../services/ventroxService';

/**
 * useVentroxStats - Fetch ventrox statistics (useQuery example)
 *
 * @example
 * const { data: stats, isLoading } = useVentroxStats('user-123');
 *
 * return (
 *   <View>
 *     <Text>Total Earned: ${stats?.totalEarned}</Text>
 *     <Text>Pending: ${stats?.pendingAmount}</Text>
 *   </View>
 * );
 */
export const useVentroxStats = (userId: string) =>
  useQuery({
    queryKey: ['ventroxs', 'stats', userId],
    queryFn: async (): Promise<VentroxStats> => {
      const response = await ventroxService.getVentroxStats(userId);
      return ventroxAdapter.toVentroxStats(response);
    },
    enabled: !!userId,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
