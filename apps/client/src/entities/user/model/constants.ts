import type { UserRole } from './types';

export const userRoleConfig = {
  ADMIN: {
    label: 'Администратор',
  },
  DOCTOR: {
    label: 'Врач',
  },
  REGISTRAR: {
    label: 'Регистратор',
  },
} satisfies Record<UserRole, { label: string }>;

export const userRoles = Object.keys(userRoleConfig) as UserRole[];
