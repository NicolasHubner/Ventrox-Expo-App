/**
 * API Types - Raw API response structures
 * These represent what the backend actually returns
 */

export interface ApiUser {
  user_id: string;
  email_address: string;
  phone_number: string;
  display_name: string;
  avatar_url?: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface ApiAuthTokens {
  access_token: string;
  refresh_token: string;
  expires_at: string;
}

export interface ApiAuthResponse {
  user: ApiUser;
  tokens: ApiAuthTokens;
}

export interface ApiLoginRequest {
  email: string;
  password: string;
}

export interface ApiSignupRequest {
  email: string;
  password: string;
  phone_number: string;
  display_name: string;
}

export interface ApiVerifyPhoneRequest {
  phone_number: string;
  verification_code: string;
}
