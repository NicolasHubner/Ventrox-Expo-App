import { useMutation, useQueryClient } from '@tanstack/react-query';

import { ventroxAdapter } from '../adapters/ventroxAdapter';
import type { Ventrox, VentroxStatus } from '../entities/Ventrox';
import { ventroxService } from '../services/ventroxService';

interface UpdateVentroxStatusParams {
  ventroxId: string;
  status: VentroxStatus;
}

/**
 * useUpdateVentroxStatus - Update ventrox status mutation (useMutation example)
 *
 * @example
 * const updateStatus = useUpdateVentroxStatus();
 *
 * const handleApprove = (ventroxId: string) => {
 *   updateStatus.mutate({
 *     ventroxId,
 *     status: VentroxStatus.APPROVED,
 *   });
 * };
 */
export const useUpdateVentroxStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ventroxId,
      status,
    }: UpdateVentroxStatusParams): Promise<Ventrox> => {
      const apiResponse = await ventroxService.updateVentroxStatus(ventroxId, status);
      return ventroxAdapter.toVentrox(apiResponse);
    },
    onSuccess: data => {
      // Update the specific ventrox in cache
      queryClient.setQueryData(['ventroxs', data.id], data);

      // Invalidate ventroxs list to refetch
      queryClient.invalidateQueries({
        queryKey: ['ventroxs', 'user', data.userId],
      });

      // Invalidate stats to refetch
      queryClient.invalidateQueries({
        queryKey: ['ventroxs', 'stats', data.userId],
      });

      console.log('Ventrox status updated', data);
    },
    onError: error => {
      console.error('Failed to update ventrox status', error);
    },
  });
};
