import { useMutation, useQueryClient } from '@tanstack/react-query';

import { ventroxAdapter } from '../adapters/ventroxAdapter';
import type { CreateVentroxRequest, Ventrox } from '../entities/Ventrox';
import { ventroxService } from '../services/ventroxService';

/**
 * useCreateVentrox - Create ventrox mutation (useMutation example)
 *
 * @example
 * const createVentrox = useCreateVentrox();
 *
 * const handleCreate = () => {
 *   createVentrox.mutate({
 *     userId: 'user-123',
 *     amount: 50,
 *     type: VentroxType.MATCH,
 *     description: 'Completed match challenge',
 *   });
 * };
 */
export const useCreateVentrox = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateVentroxRequest): Promise<Ventrox> => {
      const apiRequest = ventroxAdapter.toApiCreateVentroxRequest(data);
      const apiResponse = await ventroxService.createVentrox(apiRequest);
      return ventroxAdapter.toVentrox(apiResponse);
    },
    onSuccess: data => {
      // Invalidate ventroxs list to refetch
      queryClient.invalidateQueries({
        queryKey: ['ventroxs', 'user', data.userId],
      });

      // Invalidate stats to refetch
      queryClient.invalidateQueries({
        queryKey: ['ventroxs', 'stats', data.userId],
      });

      console.log('Ventrox created successfully', data);
    },
    onError: error => {
      console.error('Failed to create ventrox', error);
    },
  });
};
