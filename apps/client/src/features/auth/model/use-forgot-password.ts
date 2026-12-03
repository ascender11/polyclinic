import { useState } from 'react';

import { authApi } from '../api/api';

export const useForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetUrl, setResetUrl] = useState<string | null>(null);

  const forgotPassword = async (email: string) => {
    setIsLoading(true);
    setError(null);
    setResetUrl(null);

    try {
      const response = await authApi.forgotPassword(email);

      setResetUrl(response.resetUrl ?? null);

      return true;
    } catch {
      setError('Не удалось отправить запрос. Проверьте email и попробуйте ещё раз.');

      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { forgotPassword, isLoading, error, resetUrl };
};
