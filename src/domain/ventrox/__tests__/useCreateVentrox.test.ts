import React from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react-native';

import type { ApiVentrox } from '../entities/ApiTypes';
import { VentroxType } from '../entities/Ventrox';
import { ventroxService } from '../services/ventroxService';
import { useCreateVentrox } from '../useCases/useCreateVentrox';

// Mock the ventrox service
jest.mock('../services/ventroxService');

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

describe('useCreateVentrox', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should successfully create ventrox', async () => {
    const mockResponse: ApiVentrox = {
      ventrox_id: '123',
      user_id: 'user-456',
      amount: 50,
      currency: 'USD',
      status: 'pending',
      type: 'match',
      description: 'Match completed',
      created_at: '2024-01-01T00:00:00Z',
    };

    (ventroxService.createVentrox as jest.Mock).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useCreateVentrox(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      userId: 'user-456',
      amount: 50,
      type: VentroxType.MATCH,
      description: 'Match completed',
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(ventroxService.createVentrox).toHaveBeenCalledWith({
      user_id: 'user-456',
      amount: 50,
      type: 'match',
      description: 'Match completed',
    });

    expect(result.current.data).toEqual({
      id: '123',
      userId: 'user-456',
      amount: 50,
      currency: 'USD',
      status: 'pending',
      type: VentroxType.MATCH,
      description: 'Match completed',
      createdAt: new Date('2024-01-01T00:00:00Z'),
      paidAt: undefined,
    });
  });

  it('should handle creation error', async () => {
    const errorMessage = 'Failed to create ventrox';
    (ventroxService.createVentrox as jest.Mock).mockRejectedValue(
      new Error(errorMessage)
    );

    const { result } = renderHook(() => useCreateVentrox(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      userId: 'user-456',
      amount: 50,
      type: VentroxType.MATCH,
      description: 'Match completed',
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toBeDefined();
  });

  it('should have loading state during mutation', async () => {
    (ventroxService.createVentrox as jest.Mock).mockImplementation(
      () => new Promise(resolve => setTimeout(resolve, 100))
    );

    const { result } = renderHook(() => useCreateVentrox(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      userId: 'user-456',
      amount: 50,
      type: VentroxType.MATCH,
      description: 'Match completed',
    });

    expect(result.current.isPending).toBe(true);
  });
});
