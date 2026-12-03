import { useState } from 'react';
import { useNavigate } from 'react-router';

import { userRoleConfig } from '@/entities/user';
import { useAuthStore, useLogout } from '@/features/auth';

import { routes } from '@/shared/config';

export const UserProfile = () => {
  const [isOpen, setIsOpen] = useState(false);

  const user = useAuthStore((state) => state.user);
  const { logout } = useLogout();
  const navigate = useNavigate();

  const handleLogout = async () => {
    setIsOpen(false);

    await logout();

    navigate(routes.login, { replace: true });
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Открыть профиль"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className="flex size-10 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-700 transition hover:bg-blue-100"
      >
        {user?.email.charAt(0).toUpperCase() ?? 'П'}
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
          <div className="border-b border-slate-100 px-4 py-3">
            <p className="truncate text-sm font-semibold text-slate-900">{user?.email}</p>
            {user && <p className="mt-1 text-xs text-slate-500">{userRoleConfig[user.role].label}</p>}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Выйти из аккаунта
          </button>
        </div>
      )}
    </div>
  );
};
