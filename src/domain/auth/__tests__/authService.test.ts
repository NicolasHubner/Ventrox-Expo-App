import type { ApiLoginRequest, ApiSignupRequest } from '../entities/ApiTypes';
import { authService } from '../services/authService';

// Mock fetch
global.fetch = jest.fn();

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should successfully login user', async () => {
      const mockResponse = {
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

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const credentials: ApiLoginRequest = {
        email: 'test@example.com',
        password: 'password123',
      };

      const result = await authService.login(credentials);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/auth/login'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(credentials),
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('should throw error on failed login', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 401,
      });

      const credentials: ApiLoginRequest = {
        email: 'test@example.com',
        password: 'wrong',
      };

      await expect(authService.login(credentials)).rejects.toThrow(
        'Login failed'
      );
    });
  });

  describe('signup', () => {
    it('should successfully signup user', async () => {
      const mockResponse = {
        user: {
          user_id: '123',
          email_address: 'test@example.com',
          phone_number: '+1234567890',
          display_name: 'Test User',
          is_verified: false,
          created_at: '2024-01-01T00:00:00Z',
          updated_at: '2024-01-02T00:00:00Z',
        },
        tokens: {
          access_token: 'access_123',
          refresh_token: 'refresh_456',
          expires_at: '2024-01-01T01:00:00Z',
        },
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const signupData: ApiSignupRequest = {
        email: 'test@example.com',
        password: 'password123',
        phone_number: '+1234567890',
        display_name: 'Test User',
      };

      const result = await authService.signup(signupData);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/auth/signup'),
        expect.objectContaining({
          method: 'POST',
        })
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('verifyPhone', () => {
    it('should verify phone successfully', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      });

      const result = await authService.verifyPhone({
        phone_number: '+1234567890',
        verification_code: '123456',
      });

      expect(result).toEqual({ success: true });
    });
  });

  describe('getCurrentUser', () => {
    it('should fetch current user successfully', async () => {
      const mockUser = {
        user_id: '123',
        email_address: 'test@example.com',
        phone_number: '+1234567890',
        display_name: 'Test User',
        is_verified: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser,
      });

      const result = await authService.getCurrentUser();

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/auth/me'),
        expect.objectContaining({
          method: 'GET',
        })
      );
      expect(result).toEqual(mockUser);
    });
  });
});
