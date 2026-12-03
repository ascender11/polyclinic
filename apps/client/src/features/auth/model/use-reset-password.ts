import { useState } from 'react';

import { authApi } from '../api/api';

export const useResetPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetPassword = async (token: string, newPassword: string) => {
    setIsLoading(true);
    setError(null);

    try {
      await authApi.resetPassword(token, newPassword);

      return true;
    } catch {
      setError('Ссылка для сброса пароля недействительна или срок её действия истёк.');

      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { resetPassword, isLoading, error };
};
