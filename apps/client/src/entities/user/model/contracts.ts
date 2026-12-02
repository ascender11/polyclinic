import { z } from 'zod';

export const UserRoleSchema = z.enum(['ADMIN', 'DOCTOR', 'REGISTRAR']);

export const UserSchema = z.object({
  id: z.number().int().positive(),
  email: z.email(),
  role: UserRoleSchema,
});
