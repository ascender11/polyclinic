import { type SubmitEvent, useState } from 'react';
import { Link } from 'react-router';

import { routes } from '@/shared/config';

import { useForgotPassword } from '../model/use-forgot-password';

export const ForgotPasswordForm = () => {
  const [email, setEmail] = useState('');

  const { forgotPassword, isLoading, error, resetUrl } = useForgotPassword();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const success = await forgotPassword(email);

    setIsSubmitted(success);
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col gap-5">
        <p className="text-sm leading-6 text-gray-600">
          Если аккаунт с таким email существует, ссылка для сброса пароля была сформирована.
        </p>

        {resetUrl && (
          <a href={resetUrl} className="text-sm font-semibold break-all text-blue-600 transition hover:text-blue-700">
            Перейти к сбросу пароля
          </a>
        )}

        <Link
          to={routes.login}
          className="text-center text-sm font-semibold text-blue-600 transition hover:text-blue-700"
        >
          Вернуться ко входу
        </Link>
      </div>
    );
  }

  return (
    <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <label htmlFor="forgot-password-email" className="text-sm font-medium text-gray-700">
          Электронная почта
        </label>
        <input
          id="forgot-password-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="name@example.com"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition outline-none placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={isLoading}
        className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 focus:ring-4 focus:ring-blue-500/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? 'Отправляем...' : 'Отправить ссылку'}
      </button>

      <p className="text-center text-sm text-gray-500">
        Вспомнили пароль?{' '}
        <Link to={routes.login} className="font-semibold text-blue-600 transition hover:text-blue-700">
          Войти
        </Link>
      </p>
    </form>
  );
};
