import { z } from 'zod';

export const TwilioOtpCodeSchema = z
  .string()
  .nonempty('OTP code is required.')
  .regex(/^\d{6}$/, 'OTP must be exactly 6 digits.');

export type TTwilioOtpCodeSchema = z.infer<typeof TwilioOtpCodeSchema>;
