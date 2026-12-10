import { Plus } from 'lucide-react';

import { RegisterForm } from '@/features/auth';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';

export const RegisterPage = () => (
  <main className="bg-background flex h-dvh w-full items-center justify-center overflow-hidden px-4 py-3">
    <Card className="shadow-foreground/5 w-full max-w-md gap-5 p-5 shadow-xl sm:p-8">
      <CardHeader className="p-0">
        <div className="flex items-center gap-3">
          <div className="bg-primary text-primary-foreground shadow-primary/20 flex size-10 shrink-0 items-center justify-center rounded-xl shadow-lg">
            <Plus className="size-6" strokeWidth={2.5} />
          </div>

          <CardTitle className="text-2xl font-bold tracking-tight">Создание аккаунта</CardTitle>
        </div>

        <CardDescription className="mt-2 leading-relaxed">
          Зарегистрируйтесь для работы с системой поликлиники
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <RegisterForm />
      </CardContent>

      <p className="text-muted-foreground text-center text-xs">Информационная система поликлиники</p>
    </Card>
  </main>
);
