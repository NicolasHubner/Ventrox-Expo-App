# State Management with Zustand & MMKV

This document explains how to use Zustand for state management and MMKV for persistent storage in the Wage Expo app.

## Table of Contents

- [Overview](#overview)
- [Why Zustand + MMKV?](#why-zustand--mmkv)
- [Architecture](#architecture)
- [Usage Guide](#usage-guide)
  - [Using Stores](#using-stores)
  - [Creating New Stores](#creating-new-stores)
  - [Direct Storage Access](#direct-storage-access)
- [Examples](#examples)
- [Best Practices](#best-practices)
- [API Reference](#api-reference)

## Overview

The app uses **Zustand** for client-side state management and **MMKV** for fast, persistent storage. These libraries work together to provide:

- ✅ Simple, hook-based state management
- ✅ Type-safe stores with TypeScript
- ✅ Automatic persistence to device storage
- ✅ Fast synchronous storage (faster than AsyncStorage)
- ✅ Encrypted storage support
- ✅ Minimal boilerplate

## Why Zustand + MMKV?

### Zustand Benefits
- Simpler than Redux (no actions, reducers, or context providers)
- Smaller bundle size (~1KB)
- No wrapper components required
- Easy to learn and use
- Built-in TypeScript support

### MMKV Benefits
- Up to **30x faster** than AsyncStorage
- Synchronous API (no async/await needed)
- Encrypted storage out of the box
- Cross-platform (iOS & Android)
- Built on Facebook's MMKV library

## Architecture

```
src/store/
├── storage.ts                  # MMKV instance and utilities
├── middleware/
│   └── mmkvPersist.ts         # Zustand persistence middleware
├── authStore.ts               # Authentication state
├── settingsStore.ts           # App settings state
└── index.ts                   # Central exports
```

## Usage Guide

### Using Stores

#### 1. Import the store hook

```tsx
import { useAuthStore } from '@/store';
```

#### 2. Use in component

```tsx
function ProfileScreen() {
  const { user, logout } = useAuthStore();

  return (
    <View>
      <Text>Welcome, {user?.displayName}</Text>
      <Button onPress={logout}>Logout</Button>
    </View>
  );
}
```

#### 3. Use selective subscriptions for performance

```tsx
// ❌ Bad - Re-renders on any state change
const { user, tokens, isLoading } = useAuthStore();

// ✅ Good - Only re-renders when user changes
const user = useAuthStore(state => state.user);

// ✅ Even better - Use provided selector hooks
import { useUser } from '@/store';
const user = useUser();
```

### Creating New Stores

Here's how to create a new store with MMKV persistence:

```typescript
import { create } from 'zustand';
import { persist } from '@/store/middleware/mmkvPersist';

interface GameState {
  score: number;
  level: number;
  incrementScore: (points: number) => void;
  levelUp: () => void;
  reset: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      // Initial state
      score: 0,
      level: 1,

      // Actions
      incrementScore: (points) => {
        set((state) => ({ score: state.score + points }));
      },

      levelUp: () => {
        set((state) => ({ level: state.level + 1 }));
      },

      reset: () => {
        set({ score: 0, level: 1 });
      },
    }),
    {
      name: 'game-state',
      version: 1,
      // Optional: Only persist specific fields
      partialize: (state) => ({
        score: state.score,
        level: state.level,
      }),
    }
  )
);

// Create selector hooks
export const useScore = () => useGameStore(state => state.score);
export const useLevel = () => useGameStore(state => state.level);
```

### Direct Storage Access

For simple key-value storage without Zustand:

```typescript
import { storageUtils, STORAGE_KEYS } from '@/store';

// Store a string
storageUtils.setString(STORAGE_KEYS.AUTH_TOKEN, 'abc123');

// Get a string
const token = storageUtils.getString(STORAGE_KEYS.AUTH_TOKEN);

// Store an object
storageUtils.setObject('user-preferences', {
  theme: 'dark',
  language: 'en',
});

// Get an object
const prefs = storageUtils.getObject<UserPreferences>('user-preferences');

// Store primitives
storageUtils.setBoolean('notifications-enabled', true);
storageUtils.setNumber('last-sync-timestamp', Date.now());

// Delete a key
storageUtils.delete(STORAGE_KEYS.AUTH_TOKEN);

// Check if key exists
if (storageUtils.contains(STORAGE_KEYS.USER_DATA)) {
  // Do something
}
```

## Examples

### Example 1: Authentication Flow

```tsx
import { useAuthStore } from '@/store';

function LoginScreen() {
  const { login, isLoading } = useAuthStore();

  const handleLogin = async (email: string, password: string) => {
    try {
      const response = await authApi.login(email, password);
      login(response.user, response.tokens);
      // State is automatically persisted to MMKV
      router.push('/(tabs)/home');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return <LoginForm onSubmit={handleLogin} />;
}
```

### Example 2: Theme Switching

```tsx
import { useTheme, useSettingsStore } from '@/store';

function ThemeToggle() {
  const theme = useTheme();
  const setTheme = useSettingsStore(state => state.setTheme);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
    // Theme preference is automatically saved
  };

  return (
    <Button onPress={toggleTheme}>
      Current: {theme}
    </Button>
  );
}
```

### Example 3: Notification Preferences

```tsx
import { useNotifications, useSettingsStore } from '@/store';

function NotificationSettings() {
  const notifications = useNotifications();
  const setNotifications = useSettingsStore(state => state.setNotifications);

  const handleToggle = (key: keyof NotificationSettings) => {
    setNotifications({ [key]: !notifications[key] });
  };

  return (
    <View>
      <Switch
        value={notifications.push}
        onValueChange={() => handleToggle('push')}
      />
      <Switch
        value={notifications.email}
        onValueChange={() => handleToggle('email')}
      />
    </View>
  );
}
```

### Example 4: Outside React Components

```typescript
import { authStore, settingsStore } from '@/store';

// In API interceptor
axios.interceptors.request.use((config) => {
  const tokens = authStore.tokens;
  if (tokens?.accessToken) {
    config.headers.Authorization = `Bearer ${tokens.accessToken}`;
  }
  return config;
});

// In utility function
function shouldPlaySound(): boolean {
  return settingsStore.soundEnabled;
}
```

## Best Practices

### 1. Use Selector Hooks

Always create and use selector hooks for commonly accessed state:

```typescript
// ✅ Good
export const useUser = () => useAuthStore(state => state.user);
const user = useUser();

// ❌ Avoid
const user = useAuthStore().user;
```

### 2. Partialize Large Stores

Only persist what you need:

```typescript
persist(
  (set, get) => ({ /* ... */ }),
  {
    name: 'my-store',
    partialize: (state) => ({
      // Only persist these fields
      user: state.user,
      preferences: state.preferences,
      // Exclude temporary UI state
    }),
  }
)
```

### 3. Handle Migrations

Plan for schema changes:

```typescript
{
  name: 'my-store',
  version: 2,
  migrate: (persistedState: any, version: number) => {
    if (version === 1) {
      // Migrate from v1 to v2
      return {
        ...persistedState,
        newField: 'default-value',
      };
    }
    return persistedState;
  },
}
```

### 4. Type Safety

Always define interfaces for your state:

```typescript
interface MyState {
  data: string[];
  addData: (item: string) => void;
}

export const useMyStore = create<MyState>()(/* ... */);
```

### 5. Keep Actions Simple

Avoid complex logic in store actions:

```typescript
// ❌ Bad
incrementScore: async (amount) => {
  const response = await api.updateScore(amount);
  set({ score: response.score });
}

// ✅ Good
incrementScore: (amount) => {
  set((state) => ({ score: state.score + amount }));
}

// Handle async in component
const handleIncrement = async () => {
  const response = await api.updateScore(10);
  incrementScore(response.points);
};
```

## API Reference

### Storage Utilities

#### `storageUtils.getString(key: string): string | undefined`
Get a string value from storage.

#### `storageUtils.setString(key: string, value: string): void`
Set a string value in storage.

#### `storageUtils.getNumber(key: string): number | undefined`
Get a number value from storage.

#### `storageUtils.setNumber(key: string, value: number): void`
Set a number value in storage.

#### `storageUtils.getBoolean(key: string): boolean | undefined`
Get a boolean value from storage.

#### `storageUtils.setBoolean(key: string, value: boolean): void`
Set a boolean value in storage.

#### `storageUtils.getObject<T>(key: string): T | undefined`
Get a JSON object from storage with type safety.

#### `storageUtils.setObject<T>(key: string, value: T): void`
Set a JSON object in storage.

#### `storageUtils.delete(key: string): void`
Delete a value from storage.

#### `storageUtils.contains(key: string): boolean`
Check if a key exists in storage.

#### `storageUtils.getAllKeys(): string[]`
Get all keys in storage.

#### `storageUtils.clearAll(): void`
Clear all data from storage (use with caution!).

### Persist Middleware

#### Options

```typescript
interface PersistOptions<T> {
  name: string;                    // Storage key name
  version?: number;                 // Version for migrations
  migrate?: (state: any, v: number) => T;  // Migration function
  partialize?: (state: T) => Partial<T>;   // Select what to persist
  onRehydrateStorage?: (state: T) => (state?: T, error?: unknown) => void;
}
```

### Auth Store

See `src/store/authStore.ts` for complete API.

**Key Actions:**
- `login(user, tokens)` - Authenticate user
- `logout()` - Clear authentication
- `updateUser(updates)` - Update user data
- `clearAuth()` - Clear all auth state

**Selector Hooks:**
- `useUser()` - Get user object
- `useIsAuthenticated()` - Get auth status
- `useTokens()` - Get auth tokens

### Settings Store

See `src/store/settingsStore.ts` for complete API.

**Key Actions:**
- `setTheme(theme)` - Change app theme
- `setLanguage(language)` - Change language
- `toggleSound()` - Toggle sound
- `setNotifications(settings)` - Update notifications
- `completeOnboarding()` - Mark onboarding complete
- `resetSettings()` - Reset to defaults

**Selector Hooks:**
- `useTheme()` - Get current theme
- `useLanguage()` - Get current language
- `useSoundEnabled()` - Get sound preference
- `useHasCompletedOnboarding()` - Get onboarding status

## Troubleshooting

### Store not persisting?

1. Check that you're using the `persist` middleware
2. Verify the storage key name is unique
3. Check for errors in `onRehydrateStorage` callback

### Performance issues?

1. Use selector hooks instead of full store subscriptions
2. Partialize your store to persist only needed data
3. Avoid storing large arrays or objects

### Type errors?

1. Make sure you define interfaces for your state
2. Use the double function invocation pattern: `create<T>()()`
3. Provide type parameter to `persist`: `persist<T>(...)`

## Additional Resources

- [Zustand Documentation](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [MMKV Documentation](https://github.com/mrousavy/react-native-mmkv)
- [Zustand Best Practices](https://docs.pmnd.rs/zustand/guides/practice-with-no-store-actions)
