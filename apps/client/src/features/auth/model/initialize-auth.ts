import { userApi } from '@/entities/user';

import { setAuthFailureHandler } from '@/shared/api';
import { tokenStorage } from '@/shared/lib/tokens';

import { authApi } from '../api/api';
import { useAuthStore } from './store';

let initializationPromise: Promise<void> | null = null;

export const initializeAuth = () => {
  if (initializationPromise) {
    return initializationPromise;
  }

  setAuthFailureHandler(() => {
    useAuthStore.getState().logout();
  });

  initializationPromise = (async () => {
    const refreshToken = tokenStorage.getRefreshToken();

    if (!refreshToken) {
      return;
    }

    try {
      const tokens = await authApi.refresh(refreshToken);

      tokenStorage.setTokens(tokens.accessToken, tokens.refreshToken);

      const user = await userApi.getCurrentUser();

      useAuthStore.getState().setUser(user);
    } catch {
      tokenStorage.clear();
      useAuthStore.getState().logout();
    }
  })();

  return initializationPromise;
};
