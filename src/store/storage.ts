import { MMKV } from 'react-native-mmkv';

/**
 * MMKV Storage Instance
 *
 * A fast, efficient key-value storage for React Native.
 * Much faster than AsyncStorage with synchronous API.
 */
export const storage = new MMKV({
  id: 'ventrox-app-storage',
  encryptionKey: 'your-encryption-key-here', // Replace with secure key in production
});

/**
 * Storage utility functions for type-safe operations
 */
export const storageUtils = {
  /**
   * Get a string value from storage
   */
  getString: (key: string): string | undefined => storage.getString(key),

  /**
   * Set a string value in storage
   */
  setString: (key: string, value: string): void => {
    storage.set(key, value);
  },

  /**
   * Get a number value from storage
   */
  getNumber: (key: string): number | undefined => storage.getNumber(key),

  /**
   * Set a number value in storage
   */
  setNumber: (key: string, value: number): void => {
    storage.set(key, value);
  },

  /**
   * Get a boolean value from storage
   */
  getBoolean: (key: string): boolean | undefined => storage.getBoolean(key),

  /**
   * Set a boolean value in storage
   */
  setBoolean: (key: string, value: boolean): void => {
    storage.set(key, value);
  },

  /**
   * Get a JSON object from storage
   */
  getObject: <T>(key: string): T | undefined => {
    const jsonString = storage.getString(key);
    if (!jsonString) return undefined;
    try {
      return JSON.parse(jsonString) as T;
    } catch (error) {
      console.error(`Error parsing JSON for key ${key}:`, error);
      return undefined;
    }
  },

  /**
   * Set a JSON object in storage
   */
  setObject: <T>(key: string, value: T): void => {
    try {
      storage.set(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error stringifying object for key ${key}:`, error);
    }
  },

  /**
   * Delete a value from storage
   */
  delete: (key: string): void => {
    storage.delete(key);
  },

  /**
   * Check if a key exists in storage
   */
  contains: (key: string): boolean => storage.contains(key),

  /**
   * Get all keys in storage
   */
  getAllKeys: (): string[] => storage.getAllKeys(),

  /**
   * Clear all data from storage
   */
  clearAll: (): void => {
    storage.clearAll();
  },
};

/**
 * Storage keys constants
 * Define all storage keys here for type safety and consistency
 */
export const STORAGE_KEYS = {
  // Auth
  AUTH_TOKEN: 'auth.token',
  REFRESH_TOKEN: 'auth.refreshToken',
  USER_DATA: 'auth.userData',

  // App Settings
  THEME: 'settings.theme',
  LANGUAGE: 'settings.language',
  NOTIFICATIONS_ENABLED: 'settings.notificationsEnabled',

  // Onboarding
  HAS_COMPLETED_ONBOARDING: 'onboarding.completed',
  LAST_SEEN_TOUR_STEP: 'onboarding.lastTourStep',

  // User Preferences
  PREFERRED_CURRENCY: 'preferences.currency',
  SOUND_ENABLED: 'preferences.soundEnabled',
} as const;
