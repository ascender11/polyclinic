import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';

import { routes } from '@/shared/config';

import { RegisterSchema } from '../model/contracts';
import { useRegister } from '../model/use-register';

export const RegisterForm = () => {
  const navigate = useNavigate();
  const { register, isLoading, error } = useRegister();

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: { email: string; password: string; confirmPassword: string }) => {
    const success = await register(values.email, values.password);

    if (success) {
      navigate('/', { replace: true });
    }
  };

  return (
    <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="register-email" className="text-sm font-medium">
          Электронная почта
        </label>
        <input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          {...registerField('email')}
          className="rounded-lg border border-gray-300 px-3 py-2.5 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="register-password" className="text-sm font-medium">
          Пароль
        </label>
        <input
          id="register-password"
          type="password"
          autoComplete="new-password"
          placeholder="Не менее 8 символов"
          {...registerField('password')}
          className="rounded-lg border border-gray-300 px-3 py-2.5 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirm-password" className="text-sm font-medium">
          Подтверждение пароля
        </label>
        <input
          id="confirm-password"
          type="password"
          autoComplete="new-password"
          placeholder="Повторите пароль"
          {...registerField('confirmPassword')}
          className="rounded-lg border border-gray-300 px-3 py-2.5 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={isLoading}
        className="rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? 'Создаём аккаунт...' : 'Зарегистрироваться'}
      </button>

      <p className="text-center text-sm text-gray-600">
        Уже есть аккаунт?{' '}
        <Link to={routes.login} className="font-medium text-blue-600 hover:underline">
          Войти
        </Link>
      </p>
    </form>
  );
};
