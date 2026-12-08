import { routes } from '@/shared/config';

export const PAGE_TITLES: Record<string, string> = {
  [routes.home]: 'Главная',
  [routes.doctors.root]: 'Врачи',
  [routes.patients]: 'Пациенты',
  [routes.appointments]: 'Приёмы',
  [routes.diagnoses]: 'Диагнозы',
  [routes.analytics]: 'Аналитика',
};
