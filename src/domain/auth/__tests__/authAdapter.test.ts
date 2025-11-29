import { authAdapter } from '../adapters/authAdapter';
import type {
  ApiUser,
  ApiAuthTokens,
  ApiAuthResponse,
} from '../entities/ApiTypes';

describe('authAdapter', () => {
  describe('toUser', () => {
    it('should convert API user to domain User entity', () => {
      const apiUser: ApiUser = {
        user_id: '123',
        email_address: 'test@example.com',
        phone_number: '+1234567890',
        display_name: 'Test User',
        avatar_url: 'https://example.com/avatar.jpg',
        is_verified: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      };

      const result = authAdapter.toUser(apiUser);

      expect(result).toEqual({
        id: '123',
        email: 'test@example.com',
        phoneNumber: '+1234567890',
        displayName: 'Test User',
        avatarUrl: 'https://example.com/avatar.jpg',
        isVerified: true,
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-02T00:00:00Z'),
      });
    });

    it('should handle optional avatar URL', () => {
      const apiUser: ApiUser = {
        user_id: '123',
        email_address: 'test@example.com',
        phone_number: '+1234567890',
        display_name: 'Test User',
        is_verified: false,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      };

      const result = authAdapter.toUser(apiUser);

      expect(result.avatarUrl).toBeUndefined();
    });
  });

  describe('toAuthTokens', () => {
    it('should convert API tokens to domain AuthTokens entity', () => {
      const apiTokens: ApiAuthTokens = {
        access_token: 'access_123',
        refresh_token: 'refresh_456',
        expires_at: '2024-01-01T01:00:00Z',
      };

      const result = authAdapter.toAuthTokens(apiTokens);

      expect(result).toEqual({
        accessToken: 'access_123',
        refreshToken: 'refresh_456',
        expiresAt: new Date('2024-01-01T01:00:00Z'),
      });
    });
  });

  describe('toAuthResponse', () => {
    it('should convert API auth response to domain AuthResponse', () => {
      const apiResponse: ApiAuthResponse = {
        user: {
          user_id: '123',
          email_address: 'test@example.com',
          phone_number: '+1234567890',
          display_name: 'Test User',
          is_verified: true,
          created_at: '2024-01-01T00:00:00Z',
          updated_at: '2024-01-02T00:00:00Z',
        },
        tokens: {
          access_token: 'access_123',
          refresh_token: 'refresh_456',
          expires_at: '2024-01-01T01:00:00Z',
        },
      };

      const result = authAdapter.toAuthResponse(apiResponse);

      expect(result.user).toBeDefined();
      expect(result.tokens).toBeDefined();
      expect(result.user.id).toBe('123');
      expect(result.tokens.accessToken).toBe('access_123');
    });
  });

  describe('toApiLoginRequest', () => {
    it('should convert LoginCredentials to API request format', () => {
      const credentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      const result = authAdapter.toApiLoginRequest(credentials);

      expect(result).toEqual({
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });

  describe('toApiSignupRequest', () => {
    it('should convert SignupData to API request format', () => {
      const data = {
        email: 'test@example.com',
        password: 'password123',
        phoneNumber: '+1234567890',
        displayName: 'Test User',
      };

      const result = authAdapter.toApiSignupRequest(data);

      expect(result).toEqual({
        email: 'test@example.com',
        password: 'password123',
        phone_number: '+1234567890',
        display_name: 'Test User',
      });
    });
  });
});
