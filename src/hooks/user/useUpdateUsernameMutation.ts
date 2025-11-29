import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateUsername } from '@src/api/user';
import { useAuthStore } from '@src/store/authStore';

export const useUpdateUsernameMutation = () => {
  const queryClient = useQueryClient();
  const setPartialUser = useAuthStore(state => state.setPartialUser);

  return useMutation({
    mutationFn: updateUsername,

    // Actions to take upon successful update
    onSuccess: async (data, variables) => {
      // Update Zustand first for instant feedback
      setPartialUser({ userName: variables.username });

      // Then invalidate queries to refetch fresh data
      await queryClient.invalidateQueries({ queryKey: ['user', 'profile'] });

      console.log(`Username updated successfully to: ${variables.username}`);
    },

    onError: error => {
      console.error('Failed to update username:', error);
    },
  });
};
