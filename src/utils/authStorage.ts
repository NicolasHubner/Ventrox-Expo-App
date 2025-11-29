import * as SecureStore from 'expo-secure-store';

export async function setAuthTokens(accessToken: string, refreshToken: string) {
  try {
    await Promise.all([
      SecureStore.setItemAsync('accessToken', accessToken),
      SecureStore.setItemAsync('refreshToken', refreshToken),
    ]);
    console.log('Access and Refresh tokens stored securely.');
  } catch (error) {
    // If either fails, clear both to maintain consistency
    await clearAuthTokens();
    throw error;
  }
}

export async function getAccessToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync('accessToken');
  } catch (error) {
    console.error('Failed to retrieve access token:', error);
    return null;
  }
}

export async function getRefreshToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync('refreshToken');
  } catch (error) {
    console.error('Failed to retrieve refresh token:', error);
    return null;
  }
}

export async function clearAuthTokens() {
  try {
    await SecureStore.deleteItemAsync('accessToken');
    await SecureStore.deleteItemAsync('refreshToken');
    console.log('Auth tokens cleared from secure storage.');
  } catch (error) {
    console.error('Failed to clear tokens:', error);
  }
}
