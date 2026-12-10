import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router';

import { userRoleConfig } from '@/entities/user';
import { useAuthStore, useLogout } from '@/features/auth';

import { routes } from '@/shared/config';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

export const UserProfile = () => {
  const user = useAuthStore((state) => state.user);
  const { logout } = useLogout();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();

    navigate(routes.login, { replace: true });
  };

  const initials = user?.email.charAt(0).toUpperCase() ?? 'П';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Открыть профиль">
        <Avatar size="lg" className="bg-primary/10 cursor-pointer">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">{initials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-2">
            <p className="text-foreground truncate text-sm font-semibold">{user?.email}</p>
            {user && (
              <p className="text-muted-foreground mt-1 text-xs font-normal">{userRoleConfig[user.role].label}</p>
            )}
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem variant="destructive" onClick={handleLogout}>
          <LogOut />
          Выйти из аккаунта
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
