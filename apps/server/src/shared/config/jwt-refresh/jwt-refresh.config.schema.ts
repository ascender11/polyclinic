import type { StringValue } from 'ms';
import { z } from 'zod';

export const JwtRefreshConfigSchema = z.object({
  secret: z.string().min(32),
  expiresIn: z
    .string()
    .default('7d')
    .transform((value) => value as StringValue),
});

export type JwtRefreshConfig = z.infer<typeof JwtRefreshConfigSchema>;
