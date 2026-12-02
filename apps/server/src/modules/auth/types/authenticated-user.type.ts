import type { UserRole } from '@/generated/client';

export type AuthenticatedUser = {
  id: number;
  email: string;
  role: UserRole;
};
