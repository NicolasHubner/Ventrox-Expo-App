import { useQuery } from '@tanstack/react-query';

import { ventroxAdapter } from '../adapters/ventroxAdapter';
import type { Ventrox } from '../entities/Ventrox';
import { ventroxService } from '../services/ventroxService';

/**
 * useUserVentroxs - Fetch user ventroxs (useQuery example)
 *
 * @example
 * const { data: ventroxs, isLoading, error } = useUserVentroxs('user-123');
 *
 * if (isLoading) return <Spinner />;
 * if (error) return <ErrorMessage />;
 *
 * return ventroxs?.map(ventrox => <VentroxCard key={ventrox.id} ventrox={ventrox} />);
 */
export const useUserVentroxs = (userId: string, page = 1, limit = 10) =>
  useQuery({
    queryKey: ['ventroxs', 'user', userId, page, limit],
    queryFn: async (): Promise<Ventrox[]> => {
      const response = await ventroxService.getUserVentroxs(userId, page, limit);
      return ventroxAdapter.toVentroxList(response.ventroxs);
    },
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
