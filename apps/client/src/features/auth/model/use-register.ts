import { useState } from 'react';

import { tokenStorage } from '@/shared/lib/tokens';

import { authApi } from '../api/api';
import { useAuthStore } from './store';

export const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await authApi.register({ email, password });

      tokenStorage.setTokens(response.accessToken, response.refreshToken);
      useAuthStore.getState().setUser(response.user);

      return true;
    } catch {
      setError('Не удалось создать аккаунт. Возможно, этот email уже используется.');

      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { register, isLoading, error };
};
