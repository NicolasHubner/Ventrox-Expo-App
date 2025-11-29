import { useMutation } from '@tanstack/react-query';

import { authAdapter } from '../adapters/authAdapter';
import type { SignupData, AuthResponse } from '../entities/User';
import { authService } from '../services/authService';

/**
 * useSignup - Signup mutation hook
 *
 * @example
 * const signup = useSignup();
 *
 * const handleSignup = () => {
 *   signup.mutate({
 *     email: 'user@example.com',
 *     password: 'password123',
 *     phoneNumber: '+1234567890',
 *     displayName: 'John Doe',
 *   });
 * };
 */
export const useSignup = () =>
  useMutation({
    mutationFn: async (data: SignupData): Promise<AuthResponse> => {
      const apiRequest = authAdapter.toApiSignupRequest(data);
      const apiResponse = await authService.signup(apiRequest);
      return authAdapter.toAuthResponse(apiResponse);
    },
    onSuccess: data => {
      console.log('Signup successful', data);
      // Navigate to verification screen or login
    },
    onError: error => {
      console.error('Signup failed', error);
    },
  });
