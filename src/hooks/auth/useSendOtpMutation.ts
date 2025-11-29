import {
  useMutation,
  UseMutationOptions,
  UseMutationResult,
} from '@tanstack/react-query';

import { sendOtp } from '@/src/api/auth';

interface SendOtpPayload {
  phoneNumber: string;
}

interface SendOtpResponse {
  message: string;
  success: boolean;
}

interface SendOtpError {
  message: string;
  statusCode: number;
}

export const useSendOtpMutation = (
  options?: UseMutationOptions<SendOtpResponse, SendOtpError, SendOtpPayload>
): UseMutationResult<SendOtpResponse, SendOtpError, SendOtpPayload> =>
  useMutation<SendOtpResponse, SendOtpError, SendOtpPayload>({
    mutationFn: sendOtp,
    ...options,
  });
