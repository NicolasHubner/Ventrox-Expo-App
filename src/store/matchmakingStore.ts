import { create } from 'zustand';

import { persist } from './middleware/mmkvPersist';

export type OpponentType = 'friends' | 'random';
export type CategoryType = 'crypto' | 'stocks' | 'commodities';
export type DurationType = '1h' | '2h' | '4h';

export interface MatchmakingState {
  ventroxAmount: number;
  opponentType: OpponentType;
  category: CategoryType | undefined;
  duration: DurationType;

  setVentroxAmount: (amount: number) => void;
  setOpponentType: (type: OpponentType) => void;
  setCategory: (category: CategoryType | undefined) => void;
  setDuration: (duration: DurationType) => void;
  resetMatchmaking: () => void;
}

const defaultMatchmakingState: Omit<
  MatchmakingState,
  | 'setVentroxAmount'
  | 'setOpponentType'
  | 'setCategory'
  | 'setDuration'
  | 'resetMatchmaking'
> = {
  ventroxAmount: 10,
  opponentType: 'random',
  category: 'crypto',
  duration: '1h',
};

export const useMatchmakingStore = create<MatchmakingState>()(
  persist(
    set => ({
      // Initial state
      ...defaultMatchmakingState,

      // Set ventrox amount
      setVentroxAmount: amount => {
        set({ ventroxAmount: amount });
      },

      // Set opponent type
      setOpponentType: type => {
        set({ opponentType: type });
      },

      // Set category
      setCategory: (category: CategoryType | undefined) => {
        set({ category });
      },

      // Set duration
      setDuration: duration => {
        set({ duration });
      },

      // Reset matchmaking state
      resetMatchmaking: () => {
        set(defaultMatchmakingState);
      },
    }),
    {
      name: 'matchmaking-data',
      version: 1,
      // Persist all matchmaking data
      partialize: state => ({
        ventroxAmount: state.ventroxAmount,
        opponentType: state.opponentType,
        category: state.category,
        duration: state.duration,
      }),
      // Handle rehydration
      onRehydrateStorage: () => (_state, error) => {
        if (error) {
          console.error('Error rehydrating matchmaking store:', error);
        }
      },
    }
  )
);

// Get ventrox amount
export const useVentroxAmount = () =>
  useMatchmakingStore(state => state.ventroxAmount);

// Get opponent type
export const useOpponentType = () =>
  useMatchmakingStore(state => state.opponentType);

// Get category
export const useCategory = () => useMatchmakingStore(state => state.category);

// Get duration
export const useDuration = () => useMatchmakingStore(state => state.duration);

export const useMatchmakingSummary = () => {
  const ventroxAmount = useMatchmakingStore(state => state.ventroxAmount);
  const opponentType = useMatchmakingStore(state => state.opponentType);
  const category = useMatchmakingStore(state => state.category);
  const duration = useMatchmakingStore(state => state.duration);

  return { ventroxAmount, opponentType, category, duration };
};

export const matchmakingStore = useMatchmakingStore;
