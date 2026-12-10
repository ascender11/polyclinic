import { routes } from '@/shared/config';

export const HOME_SECTIONS = [
  {
    title: 'Врачи',
    description: 'Управление врачами, специальностями и категориями.',
    path: routes.doctors.root,
    icon: 'stethoscope',
  },
  {
    title: 'Пациенты',
    description: 'Медицинские карты и информация о пациентах.',
    path: routes.patients,
    icon: 'users',
  },
  {
    title: 'Приёмы',
    description: 'Талоны, посещения и история приёмов.',
    path: routes.appointments,
    icon: 'calendar-days',
  },
  {
    title: 'Диагнозы',
    description: 'Справочник диагнозов и их наименований.',
    path: routes.diagnoses,
    icon: 'clipboard-list',
  },
] as const;
