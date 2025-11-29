import { z } from 'zod';

export const phoneSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, 'Phone number is required.')
    .refine(
      val => {
        const cleaned = val.replace(/[\s()-.]/g, '');
        return cleaned.length >= 10 && cleaned.length <= 11;
      },
      {
        message: 'Phone number must be 10 or 11 digits long.',
      }
    ),
});

export type TPhoneSchema = z.infer<typeof phoneSchema>;
