import { authenticatedApiClient } from './apiClient';

interface SuggestedUsernamesResponse {
  suggestions: string[];
}

export async function fetchSuggestedUsernames(): Promise<SuggestedUsernamesResponse> {
  const response = await authenticatedApiClient.get('/user/suggest-username');
  return response.data;
}

interface UpdateUsernamePayload {
  username: string;
}

export async function updateUsername(
  data: UpdateUsernamePayload
): Promise<void> {
  await authenticatedApiClient.put('/user/username', data);
}

type AvatarId = 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'A6' | 'A7' | 'A8';

interface UpdateAvatarPayload {
  avatarId: AvatarId;
}
export async function updateAvatar(data: UpdateAvatarPayload): Promise<void> {
  await authenticatedApiClient.put('/user/avatar-id', data);
}
