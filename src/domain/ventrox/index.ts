/**
 * Ventrox Domain - Public API
 * Export only the necessary types and hooks for consumers
 */

// Entities
export type { Ventrox, VentroxStats, CreateVentroxRequest } from './entities/Ventrox';
export { VentroxStatus, VentroxType } from './entities/Ventrox';

// Use Cases (React Query hooks)
export { useUserVentroxs } from './useCases/useUserVentroxs';
export { useVentroxStats } from './useCases/useVentroxStats';
export { useCreateVentrox } from './useCases/useCreateVentrox';
export { useUpdateVentroxStatus } from './useCases/useUpdateVentroxStatus';

// Services and adapters are kept internal - not exported
