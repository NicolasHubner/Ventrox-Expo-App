/**
 * Store Index
 *
 * Central export point for all Zustand stores and utilities
 */

// Storage utilities
export { STORAGE_KEYS, storage, storageUtils } from './storage';

// Middleware
export { persist } from './middleware/mmkvPersist';
export type { PersistOptions, PersistedState } from './middleware/mmkvPersist';

// Auth Store
export {
  authStore,
  useAuthStore,
  useIsAuthenticated,
  useUser,
  useUserName,
} from './authStore';
export type { AuthState, User } from './authStore';

// Settings Store
export {
  settingsStore,
  useHapticEnabled,
  useHasCompletedOnboarding,
  useLanguage,
  useNotifications,
  usePreferredCurrency,
  useSettingsStore,
  useSoundEnabled,
  useTheme,
} from './settingsStore';
export type {
  Language,
  NotificationSettings,
  SettingsState,
  Theme,
} from './settingsStore';

// Matchmaking Store
export {
  matchmakingStore,
  useCategory,
  useDuration,
  useMatchmakingStore,
  useMatchmakingSummary,
  useOpponentType,
  useVentroxAmount,
} from './matchmakingStore';
export type {
  CategoryType,
  DurationType,
  MatchmakingState,
  OpponentType,
} from './matchmakingStore';
