import axios from 'axios';

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || 'https://test-api.callimar.com';

interface SendOtpPayload {
  phoneNumber: string;
}

interface VerifyOtpPayload {
  phoneNumber: string;
  code: string;
}

export interface UserStats {
  totalMatches: number;
  wins: number;
  losses: number;
  experience: number;
  inGameCurrency: number;
}

export interface UserProfile {
  [key: string]: any;
}

export interface ApiUser {
  userId: string;
  phoneNumber: string;
  userName?: string;
  stats: UserStats;
  profile: UserProfile;
}

export interface VerifyOtpResponse {
  message: string;
  accessToken: string;
  refreshToken: string;
  user: ApiUser;
}

export async function sendOtp(data: SendOtpPayload): Promise<any> {
  const response = await axios.post(`${BASE_URL}/auth/send-otp`, data, {
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return response.data;
}

export async function verifyOtp(
  data: VerifyOtpPayload
): Promise<VerifyOtpResponse> {
  const response = await axios.post(
    `${BASE_URL}/auth/verify-otp`,
    {
      phoneNumber: data.phoneNumber,
      code: data.code,
    },
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data;
}
