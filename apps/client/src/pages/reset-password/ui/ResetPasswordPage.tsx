import { ResetPasswordForm } from '@/features/auth';

export const ResetPasswordPage = () => (
  <main className="flex h-dvh w-full items-center justify-center overflow-hidden bg-slate-50 px-4">
    <section className="w-full max-w-md rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Новый пароль</h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">Придумайте новый пароль для своего аккаунта</p>
      </div>

      <ResetPasswordForm />

      <p className="mt-8 text-center text-xs text-gray-400">Информационная система поликлиники</p>
    </section>
  </main>
);
