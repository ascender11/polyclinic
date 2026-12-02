import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(8).max(72),
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    path: ['newPassword'],
    message: 'New password must differ from current password',
  });

export class ChangePasswordDto extends createZodDto(changePasswordSchema) {}
