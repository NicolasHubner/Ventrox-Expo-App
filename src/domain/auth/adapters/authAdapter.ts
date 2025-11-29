import type {
  ApiAuthResponse,
  ApiAuthTokens,
  ApiUser,
  ApiLoginRequest,
  ApiSignupRequest,
  ApiVerifyPhoneRequest,
} from '../entities/ApiTypes';
import type {
  User,
  AuthTokens,
  AuthResponse,
  LoginCredentials,
  SignupData,
  PhoneVerification,
} from '../entities/User';

/**
 * Auth Adapter - Data transformation layer
 * Converts between API types and domain entities
 */

export const authAdapter = {
  /**
   * Convert API user to domain User entity
   */
  toUser: (apiUser: ApiUser): User => ({
    id: apiUser.user_id,
    email: apiUser.email_address,
    phoneNumber: apiUser.phone_number,
    displayName: apiUser.display_name,
    avatarUrl: apiUser.avatar_url,
    isVerified: apiUser.is_verified,
    createdAt: new Date(apiUser.created_at),
    updatedAt: new Date(apiUser.updated_at),
  }),

  /**
   * Convert API auth tokens to domain AuthTokens entity
   */
  toAuthTokens: (apiTokens: ApiAuthTokens): AuthTokens => ({
    accessToken: apiTokens.access_token,
    refreshToken: apiTokens.refresh_token,
    expiresAt: new Date(apiTokens.expires_at),
  }),

  /**
   * Convert API auth response to domain AuthResponse
   */
  toAuthResponse: (apiResponse: ApiAuthResponse): AuthResponse => ({
    user: authAdapter.toUser(apiResponse.user),
    tokens: authAdapter.toAuthTokens(apiResponse.tokens),
  }),

  /**
   * Convert domain LoginCredentials to API request format
   */
  toApiLoginRequest: (credentials: LoginCredentials): ApiLoginRequest => ({
    email: credentials.email,
    password: credentials.password,
  }),

  /**
   * Convert domain SignupData to API request format
   */
  toApiSignupRequest: (data: SignupData): ApiSignupRequest => ({
    email: data.email,
    password: data.password,
    phone_number: data.phoneNumber,
    display_name: data.displayName,
  }),

  /**
   * Convert domain PhoneVerification to API request format
   */
  toApiVerifyPhoneRequest: (
    data: PhoneVerification
  ): ApiVerifyPhoneRequest => ({
    phone_number: data.phoneNumber,
    verification_code: data.code,
  }),
};
