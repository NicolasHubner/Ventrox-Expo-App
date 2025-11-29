/**
 * Auth Domain - Public API
 * Export only the necessary types and hooks for consumers
 */

// Entities
export type {
  User,
  AuthTokens,
  AuthResponse,
  LoginCredentials,
  SignupData,
  PhoneVerification,
} from './entities/User';

// Use Cases (React Query hooks)
export { useLogin } from './useCases/useLogin';
export { useSignup } from './useCases/useSignup';
export { useCurrentUser } from './useCases/useCurrentUser';

// Services and adapters are kept internal - not exported
