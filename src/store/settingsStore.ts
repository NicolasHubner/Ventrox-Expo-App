import { create } from 'zustand';

import { persist } from './middleware/mmkvPersist';

/**
 * Settings Store Types
 */
export type Theme = 'light' | 'dark' | 'system';
export type Language = 'en' | 'es' | 'fr' | 'de';

export interface NotificationSettings {
  push: boolean;
  email: boolean;
  sms: boolean;
  matchUpdates: boolean;
  promotions: boolean;
}

export interface SettingsState {
  // State
  theme: Theme;
  language: Language;
  notifications: NotificationSettings;
  soundEnabled: boolean;
  hapticEnabled: boolean;
  preferredCurrency: string;
  hasCompletedOnboarding: boolean;

  // Actions
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  setNotifications: (notifications: Partial<NotificationSettings>) => void;
  toggleSound: () => void;
  toggleHaptic: () => void;
  setPreferredCurrency: (currency: string) => void;
  completeOnboarding: () => void;
  resetSettings: () => void;
}

/**
 * Default settings
 */
const defaultSettings = {
  theme: 'dark' as Theme,
  language: 'en' as Language,
  notifications: {
    push: true,
    email: true,
    sms: false,
    matchUpdates: true,
    promotions: false,
  },
  soundEnabled: true,
  hapticEnabled: true,
  preferredCurrency: 'USD',
  hasCompletedOnboarding: false,
};

/**
 * Settings Store with MMKV Persistence
 *
 * This store manages app settings and user preferences.
 * All settings are automatically persisted to storage.
 *
 * @example
 * ```tsx
 * import { useSettingsStore } from '@/store/settingsStore';
 *
 * function SettingsScreen() {
 *   const { theme, setTheme, toggleSound, soundEnabled } = useSettingsStore();
 *
 *   return (
 *     <View>
 *       <ThemeSelector value={theme} onChange={setTheme} />
 *       <Switch value={soundEnabled} onToggle={toggleSound} />
 *     </View>
 *   );
 * }
 * ```
 */
export const useSettingsStore = create<SettingsState>()(
  persist(
    set => ({
      // Initial state
      ...defaultSettings,

      // Set theme
      setTheme: (theme: Theme) => {
        set({ theme });
      },

      // Set language
      setLanguage: (language: Language) => {
        set({ language });
      },

      // Update notification settings
      setNotifications: (notifications: Partial<NotificationSettings>) => {
        set((state: SettingsState) => ({
          notifications: { ...state.notifications, ...notifications },
        }));
      },

      // Toggle sound
      toggleSound: () => {
        set((state: SettingsState) => ({ soundEnabled: !state.soundEnabled }));
      },

      // Toggle haptic feedback
      toggleHaptic: () => {
        set((state: SettingsState) => ({
          hapticEnabled: !state.hapticEnabled,
        }));
      },

      // Set preferred currency
      setPreferredCurrency: (currency: string) => {
        set({ preferredCurrency: currency });
      },

      // Mark onboarding as completed
      completeOnboarding: () => {
        set({ hasCompletedOnboarding: true });
      },

      // Reset to default settings
      resetSettings: () => {
        set(defaultSettings);
      },
    }),
    {
      name: 'app-settings',
      version: 1,
      // Handle migrations if needed
      migrate: (persistedState: any, version: number) => {
        if (version === 0) {
          // Migration from v0 to v1
          return {
            ...defaultSettings,
            ...persistedState,
            // Add any new fields or transform old ones
          };
        }
        return persistedState;
      },
    }
  )
);

/**
 * Selector hooks for optimized re-renders
 */

// Get theme
export const useTheme = () => useSettingsStore(state => state.theme);

// Get language
export const useLanguage = () => useSettingsStore(state => state.language);

// Get notification settings
export const useNotifications = () =>
  useSettingsStore(state => state.notifications);

// Get sound enabled status
export const useSoundEnabled = () =>
  useSettingsStore(state => state.soundEnabled);

// Get haptic enabled status
export const useHapticEnabled = () =>
  useSettingsStore(state => state.hapticEnabled);

// Get preferred currency
export const usePreferredCurrency = () =>
  useSettingsStore(state => state.preferredCurrency);

// Get onboarding status
export const useHasCompletedOnboarding = () =>
  useSettingsStore(state => state.hasCompletedOnboarding);

/**
 * Non-hook access to store (for use outside React components)
 */
export const settingsStore = useSettingsStore.getState();
