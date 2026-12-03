import { type SubmitEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router';

import { routes } from '@/shared/config';

import { useLogin } from '../model/use-login';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const { login, isLoading, error } = useLogin();

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const success = await login(email, password);

    if (success) {
      navigate('/', { replace: true });
    }
  };

  return (
    <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <label htmlFor="login-email" className="text-sm font-medium text-gray-700">
          Электронная почта
        </label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="name@example.com"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition outline-none placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="login-password" className="text-sm font-medium text-gray-700">
          Пароль
        </label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Введите пароль"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition outline-none placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />

        <div className="flex justify-end">
          <Link to={routes.forgotPassword} className="text-sm text-gray-500 transition hover:text-blue-600">
            Забыли пароль?
          </Link>
        </div>
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={isLoading}
        className="mt-1 flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 focus:ring-4 focus:ring-blue-500/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? 'Входим...' : 'Войти в аккаунт'}
      </button>

      <p className="text-center text-sm text-gray-500">
        Ещё нет аккаунта?{' '}
        <Link to="/register" className="font-semibold text-blue-600 transition hover:text-blue-700">
          Зарегистрироваться
        </Link>
      </p>
    </form>
  );
};
