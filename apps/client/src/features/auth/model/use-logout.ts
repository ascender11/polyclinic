import { tokenStorage } from '@/shared/lib/tokens';

import { authApi } from '../api/api';
import { useAuthStore } from './store';

export const useLogout = () => {
  const logout = async () => {
    const refreshToken = tokenStorage.getRefreshToken();

    if (refreshToken) {
      await authApi.logout(refreshToken).catch(() => undefined);
    }

    tokenStorage.clear();
    useAuthStore.getState().logout();
  };

  return { logout };
};
