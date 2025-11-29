import { useMutation, useQueryClient } from '@tanstack/react-query';

import { authAdapter } from '../adapters/authAdapter';
import type { LoginCredentials, AuthResponse } from '../entities/User';
import { authService } from '../services/authService';

/**
 * useLogin - Login mutation hook
 *
 * @example
 * const login = useLogin();
 *
 * const handleLogin = () => {
 *   login.mutate({ email: 'user@example.com', password: 'password123' });
 * };
 */
export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      credentials: LoginCredentials
    ): Promise<AuthResponse> => {
      const apiRequest = authAdapter.toApiLoginRequest(credentials);
      const apiResponse = await authService.login(apiRequest);
      return authAdapter.toAuthResponse(apiResponse);
    },
    onSuccess: data => {
      // Store tokens in secure storage
      // TODO: Implement token storage
      console.log('Login successful', data);

      // Invalidate and refetch user data
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: error => {
      console.error('Login failed', error);
    },
  });
};
