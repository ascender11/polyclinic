import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const forgotPasswordSchema = z.object({
  email: z.email().trim().toLowerCase(),
});

export class ForgotPasswordDto extends createZodDto(forgotPasswordSchema) {}
