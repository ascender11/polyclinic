import { type SubmitEvent, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';

import { routes } from '@/shared/config';

import { useResetPassword } from '../model/use-reset-password';

export const ResetPasswordForm = () => {
  const [searchParams] = useSearchParams();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const token = searchParams.get('token');
  const navigate = useNavigate();

  const { resetPassword, isLoading, error } = useResetPassword();

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError(null);

    if (password !== confirmPassword) {
      setValidationError('Пароли не совпадают');
      return;
    }

    if (!token) {
      setValidationError('В ссылке отсутствует токен сброса пароля');
      return;
    }

    const success = await resetPassword(token, password);

    if (success) {
      navigate(routes.login, { replace: true });
    }
  };

  if (!token) {
    return (
      <div className="flex flex-col gap-5">
        <p className="text-sm text-red-600">Ссылка для сброса пароля недействительна.</p>

        <Link
          to={routes.forgotPassword}
          className="text-center text-sm font-semibold text-blue-600 transition hover:text-blue-700"
        >
          Запросить новую ссылку
        </Link>
      </div>
    );
  }

  return (
    <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <label htmlFor="reset-password" className="text-sm font-medium text-gray-700">
          Новый пароль
        </label>
        <input
          id="reset-password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Не менее 8 символов"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition outline-none placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="reset-password-confirm" className="text-sm font-medium text-gray-700">
          Подтверждение пароля
        </label>
        <input
          id="reset-password-confirm"
          type="password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Повторите новый пароль"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition outline-none placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />
      </div>

      {(validationError || error) && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{validationError || error}</p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 focus:ring-4 focus:ring-blue-500/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? 'Сохраняем...' : 'Сохранить новый пароль'}
      </button>
    </form>
  );
};
