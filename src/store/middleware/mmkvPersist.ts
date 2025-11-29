import { StateCreator } from 'zustand';

import { storageUtils } from '../storage';

/**
 * MMKV Persistence Middleware for Zustand
 *
 * This middleware automatically persists your Zustand store state to MMKV storage
 * and rehydrates it on app launch.
 */

export interface PersistOptions<T> {
  /**
   * Unique name for the storage key
   */
  name: string;

  /**
   * Optional version number for migrations
   */
  version?: number;

  /**
   * Optional migrate function to handle version upgrades
   */
  migrate?: (persistedState: unknown, version: number) => T;

  /**
   * Optional partialize function to select which parts of state to persist
   * By default, the entire state is persisted
   */
  partialize?: (state: T) => Partial<T>;

  /**
   * Optional onRehydrateStorage callback
   * Called before and after rehydration
   */
  onRehydrateStorage?: (state: T) => (state?: T, error?: unknown) => void;
}

type Persist = <T>(
  config: StateCreator<T, [], []>,
  options: PersistOptions<T>
) => StateCreator<T, [], []>;

/**
 * Create a persisted store with MMKV
 */
export const persist = (<T>(
    config: StateCreator<T, [], []>,
    options: PersistOptions<T>
  ) =>
  (set, get, api) => {
    const {
      name,
      version = 0,
      migrate,
      partialize,
      onRehydrateStorage,
    } = options;

    // Storage key with version
    const storageKey = `${name}-v${version}`;

    // Rehydrate state from storage
    const rehydrateState = (): void => {
      try {
        const persistedState = storageUtils.getObject<any>(storageKey);

        if (persistedState) {
          let stateToRestore = persistedState;

          // Handle migration if needed
          if (migrate && persistedState._version !== version) {
            stateToRestore = migrate(
              persistedState,
              persistedState._version || 0
            );
          }

          // Call onRehydrateStorage before rehydration
          // @ts-expect-error - Zustand's generic types are complex and this is safe in practice
          const onRehydrate = onRehydrateStorage?.(get());

          // Merge persisted state with initial state
          set(stateToRestore, true);

          // Call onRehydrateStorage after rehydration
          // @ts-expect-error - Zustand's generic types are complex and this is safe in practice
          onRehydrate?.(get(), undefined);
        }
      } catch (error) {
        console.error(`Error rehydrating store ${name}:`, error);
        // @ts-expect-error - Zustand's generic types are complex and this is safe in practice
        const onRehydrate = onRehydrateStorage?.(get());
        onRehydrate?.(undefined, error);
      }
    };

    // Initialize the store with the config
    const initialState = config(
      (partial, replace) => {
        // @ts-expect-error - Zustand's generic types are complex and this is safe in practice
        set(partial, replace);

        // Persist state after every update
        try {
          const currentState = get();
          const stateToPersist = partialize
            ? // @ts-expect-error - Zustand's generic types are complex and this is safe in practice
              partialize(currentState)
            : currentState;

          storageUtils.setObject(storageKey, {
            ...stateToPersist,
            _version: version,
          });
        } catch (error) {
          console.error(`Error persisting store ${name}:`, error);
        }
      },
      // @ts-expect-error - Zustand's generic StateCreator types conflict with middleware implementation
      get,
      api
    );

    // Rehydrate on initialization
    rehydrateState();

    return initialState;
  }) as Persist;

/**
 * Type helper for creating persisted stores
 */
export type PersistedState<T> = T & {
  _hasHydrated: boolean;
  _rehydrate: () => void;
};
