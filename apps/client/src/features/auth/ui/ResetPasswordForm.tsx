import { type SubmitEvent, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';

import { routes } from '@/shared/config';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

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
        <p className="text-destructive text-sm">Ссылка для сброса пароля недействительна.</p>

        <Link
          to={routes.forgotPassword}
          className="text-primary text-center text-sm font-semibold transition hover:underline"
        >
          Запросить новую ссылку
        </Link>
      </div>
    );
  }

  return (
    <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="reset-password">Новый пароль</Label>
        <Input
          id="reset-password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Не менее 8 символов"
          className="bg-muted/30 h-11 rounded-xl px-4"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="reset-password-confirm">Подтверждение пароля</Label>
        <Input
          id="reset-password-confirm"
          type="password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Повторите новый пароль"
          className="bg-muted/30 h-11 rounded-xl px-4"
        />
      </div>

      {(validationError || error) && (
        <p className="bg-destructive/10 text-destructive rounded-lg px-3 py-2 text-sm">{validationError || error}</p>
      )}

      <Button type="submit" disabled={isLoading} className="h-11 w-full rounded-xl">
        {isLoading ? 'Сохраняем...' : 'Сохранить новый пароль'}
      </Button>
    </form>
  );
};
