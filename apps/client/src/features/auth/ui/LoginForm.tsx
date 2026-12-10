import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';

import { routes } from '@/shared/config';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

import { LoginSchema } from '../model/contracts';
import { useLogin } from '../model/use-login';

export const LoginForm = () => {
  const navigate = useNavigate();
  const { login, isLoading, error } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: { email: string; password: string }) => {
    const success = await login(values.email, values.password);

    if (success) {
      navigate('/', { replace: true });
    }
  };

  return (
    <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="login-email">Электронная почта</Label>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          aria-invalid={!!errors.email}
          {...register('email')}
          className="bg-muted/30 h-11 rounded-xl px-4"
        />
        {errors.email && <p className="text-destructive text-sm">{errors.email.message}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="login-password">Пароль</Label>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          placeholder="Введите пароль"
          aria-invalid={!!errors.password}
          {...register('password')}
          className="bg-muted/30 h-11 rounded-xl px-4"
        />
        {errors.password && <p className="text-destructive text-sm">{errors.password.message}</p>}

        <div className="flex justify-end">
          <Link to={routes.forgotPassword} className="text-muted-foreground hover:text-primary text-sm transition">
            Забыли пароль?
          </Link>
        </div>
      </div>

      {error && <p className="bg-destructive/10 text-destructive rounded-lg px-3 py-2 text-sm">{error}</p>}

      <Button type="submit" disabled={isLoading} className="mt-1 h-11 w-full rounded-xl">
        {isLoading ? 'Входим...' : 'Войти в аккаунт'}
      </Button>

      <p className="text-muted-foreground text-center text-sm">
        Ещё нет аккаунта?{' '}
        <Link to={routes.register} className="text-primary font-semibold transition hover:underline">
          Зарегистрироваться
        </Link>
      </p>
    </form>
  );
};
