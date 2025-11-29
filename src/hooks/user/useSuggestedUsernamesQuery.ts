import { useQuery } from '@tanstack/react-query';

import { fetchSuggestedUsernames } from '@src/api/user';

export const SuggestedUsernamesQueryKey = ['user', 'suggestedUsernames'];

export const useSuggestedUsernamesQuery = () =>
  useQuery({
    queryKey: SuggestedUsernamesQueryKey,
    queryFn: fetchSuggestedUsernames,

    staleTime: 5 * 60 * 1000,

    gcTime: 60 * 60 * 1000,
  });
