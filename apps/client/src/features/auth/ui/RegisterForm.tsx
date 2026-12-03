import { type SubmitEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router';

import { routes } from '@/shared/config';

import { useRegister } from '../model/use-register';

export const RegisterForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const navigate = useNavigate();
  const { register, isLoading, error } = useRegister();

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError(null);

    if (password !== confirmPassword) {
      setValidationError('Пароли не совпадают');
      return;
    }

    const success = await register(email, password);

    if (success) {
      navigate('/', { replace: true });
    }
  };

  return (
    <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="register-email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="register-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="name@example.com"
          className="rounded-lg border border-gray-300 px-3 py-2.5 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="register-password" className="text-sm font-medium">
          Пароль
        </label>
        <input
          id="register-password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Не менее 8 символов"
          className="rounded-lg border border-gray-300 px-3 py-2.5 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        <div className="flex justify-end">
          <Link to={routes.forgotPassword} className="text-sm text-gray-500 transition hover:text-blue-600">
            Забыли пароль?
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirm-password" className="text-sm font-medium">
          Подтверждение пароля
        </label>
        <input
          id="confirm-password"
          type="password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Повторите пароль"
          className="rounded-lg border border-gray-300 px-3 py-2.5 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {(validationError || error) && <p className="text-sm text-red-600">{validationError || error}</p>}

      <button
        type="submit"
        disabled={isLoading}
        className="rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? 'Создаём аккаунт...' : 'Зарегистрироваться'}
      </button>

      <p className="text-center text-sm text-gray-600">
        Уже есть аккаунт?{' '}
        <Link to="/login" className="font-medium text-blue-600 hover:underline">
          Войти
        </Link>
      </p>
    </form>
  );
};
