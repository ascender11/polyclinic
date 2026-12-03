import type { z } from 'zod';

import type {
  AuthResponseSchema,
  ForgotPasswordResponseSchema,
  ForgotPasswordSchema,
  LoginSchema,
  MessageResponseSchema,
  RefreshTokenSchema,
  RegisterSchema,
  ResetPasswordSchema,
} from './contracts';

export type AuthResponse = z.infer<typeof AuthResponseSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type RefreshTokenInput = z.infer<typeof RefreshTokenSchema>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;
export type ForgotPasswordResponse = z.infer<typeof ForgotPasswordResponseSchema>;
export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;
export type MessageResponse = z.infer<typeof MessageResponseSchema>;
