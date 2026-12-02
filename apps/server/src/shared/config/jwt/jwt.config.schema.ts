import type { StringValue } from 'ms';
import { z } from 'zod';

export const JwtConfigSchema = z.object({
  secret: z.string().min(32),
  expiresIn: z
    .string()
    .default('15m')
    .transform((value) => value as StringValue),
});

export type JwtConfig = z.infer<typeof JwtConfigSchema>;
