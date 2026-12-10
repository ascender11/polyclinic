import { routes } from '@/shared/config';

export const SIDEBAR_NAVIGATION = [
  { label: 'Главная', path: routes.home, icon: 'house' },
  { label: 'Врачи', path: routes.doctors.root, icon: 'stethoscope' },
  { label: 'Пациенты', path: routes.patients, icon: 'users' },
  { label: 'Приёмы', path: routes.appointments, icon: 'calendar-days' },
  { label: 'Диагнозы', path: routes.diagnoses, icon: 'clipboard-list' },
  { label: 'Аналитика', path: routes.analytics, icon: 'chart-no-axes-combined' },
] as const;
