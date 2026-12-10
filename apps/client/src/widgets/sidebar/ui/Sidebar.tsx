import { CalendarDays, ChartNoAxesCombined, ClipboardList, House, Stethoscope, Users } from 'lucide-react';
import { NavLink } from 'react-router';

import { cn } from '@/shared/lib/cn';

import { SIDEBAR_NAVIGATION } from '../model/constants';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationIcons = {
  house: House,
  stethoscope: Stethoscope,
  users: Users,
  'calendar-days': CalendarDays,
  'clipboard-list': ClipboardList,
  'chart-no-axes-combined': ChartNoAxesCombined,
};

const SidebarContent = ({ onNavigate }: { onNavigate: () => void }) => (
  <>
    <div className="flex h-20 items-center gap-3 border-b px-6">
      <div className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-xl text-xl font-bold">
        +
      </div>

      <div>
        <p className="text-base font-bold tracking-tight">Поликлиника</p>
        <p className="text-muted-foreground text-xs">Панель управления</p>
      </div>
    </div>

    <nav className="flex-1 space-y-1 px-3 py-6">
      <p className="text-muted-foreground mb-3 px-3 text-xs font-semibold tracking-wider uppercase">Меню</p>

      {SIDEBAR_NAVIGATION.map((item) => {
        const Icon = navigationIcons[item.icon];

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors',
                isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )
            }
          >
            <Icon className="size-5 shrink-0" />
            {item.label}
          </NavLink>
        );
      })}
    </nav>

    <div className="border-t p-5">
      <p className="text-muted-foreground text-xs">Система управления</p>
      <p className="mt-1 text-sm font-medium">Поликлиника</p>
    </div>
  </>
);

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => (
  <>
    <aside className="bg-background sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-r lg:flex">
      <SidebarContent onNavigate={() => undefined} />
    </aside>

    {isOpen && (
      <div className="fixed inset-0 z-50 flex lg:hidden">
        <button type="button" aria-label="Закрыть меню" className="absolute inset-0 bg-black/40" onClick={onClose} />

        <aside className="bg-background relative flex w-72 max-w-[85vw] flex-col shadow-xl">
          <SidebarContent onNavigate={onClose} />
        </aside>
      </div>
    )}
  </>
);
