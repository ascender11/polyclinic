import { z } from 'zod';

import { UserSchema } from '@/entities/user';

export const LoginSchema = z.object({
  email: z.email({ error: 'Введите корректный email' }).trim().toLowerCase(),
  password: z.string().min(1, { error: 'Введите пароль' }),
});

export const RegisterSchema = z
  .object({
    email: z.email({ error: 'Введите корректный email' }).trim().toLowerCase(),
    password: z
      .string()
      .min(8, { error: 'Пароль должен содержать не менее 8 символов' })
      .max(72, { error: 'Пароль не должен превышать 72 символа' }),
    confirmPassword: z.string().min(1, { error: 'Подтвердите пароль' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Пароли не совпадают',
    path: ['confirmPassword'],
  });

export const AuthResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  user: UserSchema,
});

export const RefreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});

export const ForgotPasswordSchema = z.object({
  email: z.email().trim().toLowerCase(),
});

export const ResetPasswordSchema = z.object({
  token: z.string().min(1),
  newPassword: z.string().min(8).max(72),
});

export const ForgotPasswordResponseSchema = z.object({
  message: z.string(),
  resetUrl: z.url().optional(),
  expiresAt: z.iso.datetime().optional(),
});

export const MessageResponseSchema = z.object({
  message: z.string(),
});
