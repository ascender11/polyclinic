import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';

import { routes } from '@/shared/config';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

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
      <div className="flex flex-col gap-2">
        <Label htmlFor="register-email">Электронная почта</Label>
        <Input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          aria-invalid={!!errors.email}
          {...registerField('email')}
          className="bg-muted/30 h-11 rounded-xl px-4"
        />
        {errors.email && <p className="text-destructive text-sm">{errors.email.message}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="register-password">Пароль</Label>
        <Input
          id="register-password"
          type="password"
          autoComplete="new-password"
          placeholder="Не менее 8 символов"
          aria-invalid={!!errors.password}
          {...registerField('password')}
          className="bg-muted/30 h-11 rounded-xl px-4"
        />
        {errors.password && <p className="text-destructive text-sm">{errors.password.message}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="confirm-password">Подтверждение пароля</Label>
        <Input
          id="confirm-password"
          type="password"
          autoComplete="new-password"
          placeholder="Повторите пароль"
          aria-invalid={!!errors.confirmPassword}
          {...registerField('confirmPassword')}
          className="bg-muted/30 h-11 rounded-xl px-4"
        />
        {errors.confirmPassword && <p className="text-destructive text-sm">{errors.confirmPassword.message}</p>}
      </div>

      {error && <p className="bg-destructive/10 text-destructive rounded-lg px-3 py-2 text-sm">{error}</p>}

      <Button type="submit" disabled={isLoading} className="h-11 w-full rounded-xl">
        {isLoading ? 'Создаём аккаунт...' : 'Зарегистрироваться'}
      </Button>

      <p className="text-muted-foreground text-center text-sm">
        Уже есть аккаунт?{' '}
        <Link to={routes.login} className="text-primary font-medium transition hover:underline">
          Войти
        </Link>
      </p>
    </form>
  );
};
