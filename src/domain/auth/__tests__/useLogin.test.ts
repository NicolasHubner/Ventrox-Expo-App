import React from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react-native';

import type { ApiAuthResponse } from '../entities/ApiTypes';
import { authService } from '../services/authService';
import { useLogin } from '../useCases/useLogin';

// Mock the auth service
jest.mock('../services/authService');

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  const Wrapper = ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);

  return Wrapper;
};

describe('useLogin', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should successfully login user', async () => {
    const mockResponse: ApiAuthResponse = {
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

    (authService.login as jest.Mock).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useLogin(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      email: 'test@example.com',
      password: 'password123',
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(authService.login).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123',
    });

    expect(result.current.data).toEqual({
      user: {
        id: '123',
        email: 'test@example.com',
        phoneNumber: '+1234567890',
        displayName: 'Test User',
        isVerified: true,
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-02T00:00:00Z'),
      },
      tokens: {
        accessToken: 'access_123',
        refreshToken: 'refresh_456',
        expiresAt: new Date('2024-01-01T01:00:00Z'),
      },
    });
  });

  it('should handle login error', async () => {
    const errorMessage = 'Invalid credentials';
    (authService.login as jest.Mock).mockRejectedValue(new Error(errorMessage));

    const { result } = renderHook(() => useLogin(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      email: 'test@example.com',
      password: 'wrong',
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toBeDefined();
  });

  it('should have loading state during mutation', async () => {
    (authService.login as jest.Mock).mockImplementation(
      () => new Promise(resolve => setTimeout(resolve, 100))
    );

    const { result } = renderHook(() => useLogin(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      email: 'test@example.com',
      password: 'password123',
    });

    expect(result.current.isPending).toBe(true);
  });
});
