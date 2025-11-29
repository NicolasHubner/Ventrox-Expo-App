/**
 * User Entity - Core user domain model
 */
export interface User {
  id: string;
  email: string;
  phoneNumber: string;
  displayName: string;
  avatarUrl?: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Authentication tokens
 */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
}

/**
 * Authentication response after login/signup
 */
export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

/**
 * Login credentials
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Signup data
 */
export interface SignupData {
  email: string;
  password: string;
  phoneNumber: string;
  displayName: string;
}

/**
 * Phone verification data
 */
export interface PhoneVerification {
  phoneNumber: string;
  code: string;
}
