import { useQuery } from '@tanstack/react-query';

import { authAdapter } from '../adapters/authAdapter';
import type { User } from '../entities/User';
import { authService } from '../services/authService';

/**
 * useCurrentUser - Fetch current authenticated user (useQuery example)
 *
 * @example
 * const { data: user, isLoading, error } = useCurrentUser();
 *
 * if (isLoading) return <Spinner />;
 * if (error) return <ErrorMessage />;
 *
 * return <Text>{user?.displayName}</Text>;
 */
export const useCurrentUser = () =>
  useQuery({
    queryKey: ['user', 'current'],
    queryFn: async (): Promise<User> => {
      // This would typically get user from token or /me endpoint
      const apiResponse = await authService.getCurrentUser();
      return authAdapter.toUser(apiResponse);
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
