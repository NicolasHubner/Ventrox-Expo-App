import { z } from 'zod';

export const UpdateUsernameSchema = z
  .object({
    username: z
      .string()
      .min(3, { message: 'Username must be at least 3 characters long' })
      .max(32, { message: 'Username cannot exceed 32 characters' })
      .regex(/^[a-zA-Z0-9_-]+$/, {
        message:
          'Username can only contain letters, numbers, hyphens, and underscores',
      }),
  })
  .strict();

export type TUpdateUsernameSchema = z.infer<typeof UpdateUsernameSchema>;
