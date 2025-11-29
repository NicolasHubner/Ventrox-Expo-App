import { useMutation, useQueryClient } from '@tanstack/react-query';

import { verifyOtp } from '@src/api/auth';
import { useAuthStore } from '@src/store/authStore';
import { setAuthTokens } from '@src/utils/authStorage';

export const useVerifyOtpMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: verifyOtp,

    onSuccess: async data => {
      const { accessToken, refreshToken } = data;

      // Store tokens in SecureStore for security
      await setAuthTokens(accessToken, refreshToken);

      // Store user data in Zustand first (not tokens)
      useAuthStore.getState().setUser({
        id: data.user.userId,
        phoneNumber: data.user.phoneNumber,
        userName: data.user.userName || '',
        isVerified: true,
      });

      // Then invalidate queries to refetch fresh data
      await queryClient.invalidateQueries({ queryKey: ['user'] });
    },

    onError: error => {
      console.error('OTP Verification Failed:', error);
    },
  });
};
