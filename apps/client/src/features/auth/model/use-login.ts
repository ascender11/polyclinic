import { useState } from 'react';

import { tokenStorage } from '@/shared/lib/tokens';

import { authApi } from '../api/api';
import { useAuthStore } from './store';

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await authApi.login({ email, password });

      tokenStorage.setTokens(response.accessToken, response.refreshToken);
      useAuthStore.getState().setUser(response.user);

      return true;
    } catch {
      setError('Неверный email или пароль');

      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { login, isLoading, error };
};
