import { ResetPasswordForm } from '@/features/auth';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';

export const ResetPasswordPage = () => (
  <main className="bg-background flex h-dvh w-full items-center justify-center overflow-hidden px-4">
    <Card className="shadow-foreground/5 w-full max-w-md gap-6 p-6 shadow-xl sm:p-9">
      <CardHeader className="p-0">
        <CardTitle className="text-2xl font-bold tracking-tight">Новый пароль</CardTitle>
        <CardDescription className="mt-2 leading-relaxed">Придумайте новый пароль для своего аккаунта</CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <ResetPasswordForm />
      </CardContent>

      <p className="text-muted-foreground text-center text-xs">Информационная система поликлиники</p>
    </Card>
  </main>
);
