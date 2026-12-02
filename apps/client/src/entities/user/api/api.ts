import { axiosInstance } from '@/shared/api';

import { UserSchema } from '../model/contracts';

export const userApi = {
  async getCurrentUser() {
    const { data } = await axiosInstance.get('/auth/me');

    return UserSchema.parse(data);
  },
};
