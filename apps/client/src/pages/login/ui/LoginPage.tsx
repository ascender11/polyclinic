import { LoginForm } from '@/features/auth';

export const LoginPage = () => (
  <main className="flex h-dvh w-full items-center justify-center overflow-hidden bg-slate-50 px-4">
    <section className="w-full max-w-md rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9">
      <div className="mb-8">
        <div className="mb-7 flex size-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-7">
            <path d="M12 4v16M4 12h16" strokeLinecap="round" />
            <rect x="3" y="3" width="18" height="18" rx="5" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-gray-900">С возвращением</h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">
          Войдите в систему поликлиники, чтобы продолжить работу
        </p>
      </div>

      <LoginForm />

      <p className="mt-8 text-center text-xs text-gray-400">Информационная система поликлиники</p>
    </section>
  </main>
);
