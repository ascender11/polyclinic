import { UserRole } from '@/shared/constants/enums';

export type AuthenticatedUser = {
  id: number;
  email: string;
  role: UserRole;
};
