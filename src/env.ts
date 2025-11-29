// src/env.ts
import Constants from 'expo-constants';
import { z } from 'zod';

export const clientEnvSchema = z.object({
  BASE_API_URL: z.string().url({ message: 'BASE_API_URL must be a valid URL' }),
});

const extra = Constants.expoConfig?.extra ?? {};

export const env = clientEnvSchema.parse({
  BASE_API_URL: extra.BASE_API_URL ?? 'https://dev-api.callimar.com',
});

export type Env = z.infer<typeof clientEnvSchema>;
