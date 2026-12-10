import { Plus } from 'lucide-react';

import { LoginForm } from '@/features/auth';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';

export const LoginPage = () => (
  <main className="bg-background flex h-dvh w-full items-center justify-center overflow-hidden px-4">
    <Card className="shadow-foreground/5 w-full max-w-md gap-6 p-6 shadow-xl sm:p-9">
      <CardHeader className="p-0">
        <div className="flex items-center gap-3">
          <div className="bg-primary text-primary-foreground shadow-primary/20 flex size-11 shrink-0 items-center justify-center rounded-xl shadow-lg">
            <Plus className="size-7" strokeWidth={2.5} />
          </div>

          <CardTitle className="text-2xl font-bold tracking-tight">С возвращением</CardTitle>
        </div>

        <CardDescription className="mt-2 leading-relaxed">
          Войдите в систему поликлиники, чтобы продолжить работу
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <LoginForm />
      </CardContent>

      <p className="text-muted-foreground text-center text-xs">Информационная система поликлиники</p>
    </Card>
  </main>
);
