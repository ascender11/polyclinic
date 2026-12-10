import { type SubmitEvent, useState } from 'react';
import { Link } from 'react-router';

import { routes } from '@/shared/config';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

import { useForgotPassword } from '../model/use-forgot-password';

export const ForgotPasswordForm = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { forgotPassword, isLoading, error, resetUrl } = useForgotPassword();

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const success = await forgotPassword(email);

    setIsSubmitted(success);
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col gap-5">
        <p className="text-muted-foreground text-sm leading-6">
          Если аккаунт с таким email существует, ссылка для сброса пароля была сформирована.
        </p>

        {resetUrl && (
          <a href={resetUrl} className="text-primary text-sm font-semibold break-all transition hover:underline">
            Перейти к сбросу пароля
          </a>
        )}

        <Link to={routes.login} className="text-primary text-center text-sm font-semibold transition hover:underline">
          Вернуться ко входу
        </Link>
      </div>
    );
  }

  return (
    <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="forgot-password-email">Электронная почта</Label>
        <Input
          id="forgot-password-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="name@example.com"
          className="bg-muted/30 h-11 rounded-xl px-4"
        />
      </div>

      {error && <p className="bg-destructive/10 text-destructive rounded-lg px-3 py-2 text-sm">{error}</p>}

      <Button type="submit" disabled={isLoading} className="h-11 w-full rounded-xl">
        {isLoading ? 'Отправляем...' : 'Отправить ссылку'}
      </Button>

      <p className="text-muted-foreground text-center text-sm">
        Вспомнили пароль?{' '}
        <Link to={routes.login} className="text-primary font-semibold transition hover:underline">
          Войти
        </Link>
      </p>
    </form>
  );
};
