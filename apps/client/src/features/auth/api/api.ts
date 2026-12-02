import { axiosInstance } from '@/shared/api';

import { AuthResponseSchema, LoginSchema, RefreshTokenSchema, RegisterSchema } from '../model/contracts';

export const authApi = {
  async login(input: unknown) {
    const payload = LoginSchema.parse(input);
    const { data } = await axiosInstance.post('/auth/login', payload);

    return AuthResponseSchema.parse(data);
  },

  async register(input: unknown) {
    const payload = RegisterSchema.parse(input);
    const { data } = await axiosInstance.post('/auth/register', payload);

    return AuthResponseSchema.parse(data);
  },

  async refresh(refreshToken: string) {
    const payload = RefreshTokenSchema.parse({ refreshToken });
    const { data } = await axiosInstance.post('/auth/refresh', payload);

    return AuthResponseSchema.parse(data);
  },

  async logout(refreshToken: string) {
    const payload = RefreshTokenSchema.parse({ refreshToken });

    await axiosInstance.post('/auth/logout', payload);
  },
};
