import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateAvatar } from '@src/api/user';

export const useUpdateAvatarMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAvatar,

    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['user', 'profile'] });

      console.log(`Avatar updated successfully to ID: ${variables.avatarId}`);
    },

    onError: error => {
      console.error('Failed to update avatar:', error);
    },
  });
};
