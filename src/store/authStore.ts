import { create } from 'zustand';

import { clearAuthTokens } from '@src/utils/authStorage';

import { persist } from './middleware/mmkvPersist';
import { STORAGE_KEYS } from './storage';

/**
 * Auth Store Types
 * Note: Tokens are stored in SecureStore, not in this store
 */
export interface User {
  id: string;
  email?: string;
  userName?: string;
  phoneNumber: string;
  isVerified: boolean;
}

export interface AuthState {
  // State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  setUser: (user: User) => void;
  setPartialUser: (updates: Partial<User>) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  clearAuth: () => void;
}

/**
 * Auth Store with MMKV Persistence
 *
 * This store manages authentication state and automatically
 * persists user data and tokens to secure storage.
 *
 * @example
 * ```tsx
 * import { useAuthStore } from '@/store/authStore';
 *
 * function LoginScreen() {
 *   const { login, isAuthenticated } = useAuthStore();
 *
 *   const handleLogin = async () => {
 *     const user = await authApi.login(email, password);
 *     login(user.user, user.tokens);
 *   };
 *
 *   return <Button onPress={handleLogin}>Login</Button>;
 * }
 * ```
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isLoading: false,

      // Set user
      setUser: user => {
        set({ user, isAuthenticated: true });
      },

      setPartialUser: updates => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...updates },
          });
        }
      },

      // Logout action - also clears tokens from SecureStore
      logout: async () => {
        await clearAuthTokens();
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      // Update user data
      updateUser: updates => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...updates },
          });
        }
      },

      // Clear all auth data
      clearAuth: async () => {
        await clearAuthTokens();
        set({
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: STORAGE_KEYS.USER_DATA,
      version: 1,
      // Only persist user data, not loading states or tokens
      partialize: state => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      // Handle rehydration
      onRehydrateStorage: () => (_state, error) => {
        if (error) {
          console.error('Error rehydrating auth store:', error);
        } else {
          console.warn('Auth store rehydrated successfully');
        }
      },
    }
  )
);

/**
 * Selector hooks for optimized re-renders
 */

// Get user data
export const useUser = () => useAuthStore(state => state.user);

// Get authentication status
export const useIsAuthenticated = () =>
  useAuthStore(state => state.isAuthenticated);

// Get user display name
export const useUserName = () => useAuthStore(state => state.user?.userName);

/**
 * Non-hook access to store (for use outside React components)
 */
export const authStore = useAuthStore.getState();
