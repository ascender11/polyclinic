import type { z } from 'zod';

import type { UserRoleSchema, UserSchema } from './contracts';

export type UserRole = z.infer<typeof UserRoleSchema>;

export type User = z.infer<typeof UserSchema>;
